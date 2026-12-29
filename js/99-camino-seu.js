'use strict';
/* ============ Seul: el festival de los faroles ============ */
{
Object.assign(WD, {
  "만두": [20,10,"#####..#....#######.","#...#..#....#.......","#...#..##...#.......","#...#..#....#######.","#####..#............",".......#...#########",".#.....#.......#....",".#.............#....",".#.............#....",".#######.......#...."],
  "호떡": [19,10,"....#......######.#","#########..#..#...#","...........#..#..##","..#####....#..#...#",".#.....#...########","..#####............","....#........######","#########.........#","..................#","..................#"],
  "빈대떡": [29,10,"#...#.#...#####.#.#..######.#","#...#.#...#.....#.#..#..#...#","#####.#...#.....#.#..#..#..##","#...#.#...#.....#.#..#..#...#","#...#.#...#.....###..########","#####.#...#.....#.#..........","......#...#####.#.#....######",".#..............#.#.........#",".#..............#.#.........#",".#######........#.#.........#"],
  "국수": [20,10,".#######.......#....",".......#.......#....",".......#.....##.##..",".......#...###...###","#########...........","....#......#########",".#######.......#....",".......#.......#....",".......#.......#....",".......#.......#...."],
  "차": [10,10,"..#....#..","######.#..","..#....#..","..#....#..","..##...###",".###...#..","##..#..#..","#....#.#..",".......#..",".......#.."],
  "한복": [20,10,"..#....#....#.....#.","######.#....#######.",".......#....#.....#.",".####..#....#######.","#...#..##......#....","#...#..#...#########",".####..#............",".......#....#######.",".#................#.",".#######..........#."],
  "광장시장": [42,10,"######.#...######.#.....#....#...######.#.",".....#.#.....#....#.....#....#.....#....#.","..#..#.#.....##...#.....#....#.....##...#.","..#....###..#.#...##....##...#....#.#...##","######.#...#...##.#.....##...#...#...##.#.",".......#..........#....#..#..#..........#.","..#####......#####....#....#.#.....#####..",".#.....#....#.....#..........#....#.....#.",".#.....#....#.....#..........#....#.....#.","..#####......#####...........#.....#####.."],
  "북촌": [20,10,".#.....#.......#....",".#######....#######.",".#.....#......###...",".#######...###...###","...............#....","#########..#########","....#...............",".#######....#.......",".......#....#.......",".......#....#######."],
  "남산": [20,10,"#......#.....#....#.","#......#.....#....#.","#......##....#....#.","#......#......#...##","######.#....#..#..#.","...........#....#.#.",".#######..........#.",".#.....#....#.......",".#.....#....#.......",".#######....#######."],
  "등불축제": [42,10,".#######....#.....#.......#......#####.#.#",".#..........#######....#######.....#...#.#",".#..........#.....#......###.......#...#.#",".#######...#########..###...###....#.###.#","...............#..................###..#.#","#########...#######...#########...#.#..#.#","..................#.......#......#...#.#.#","..#####.....#######....#######.........#.#",".#.....#....#................#.........#.#","..#####.....#######..........#.........#.#"],
  "청계천": [31,10,"..#....#...####..#.#....#....#.","######.#......#..#.#..######.#.","..#....#......####.#....#....#.","..##.###......#..#.#....##.###.",".####..#.....#...#.#...####..#.","#....#.#....#..###.#..#....#.#.","...#####...#.....#.#.........#.","..#....#.........#.#....#....#.","..#....#.........#.#....#......","...####..........#.#....#######"],
  "책": [9,10,"..#...#.#","#####.#.#","..#...###",".###..#.#","##.##.#.#",".........","..#######","........#","........#","........#"],
  "꽃": [9,10,".#######.","...#...#.","..#.#..#.","....#....","#########","....#....",".#######.","....#....","..##.##..",".##...###"],
  "어묵": [20,10,".####..#....#######.",".#..#..#....#.....#.","#....#.#....#.....#.","#....###....#######.","#....#.#............",".#..#..#...#########",".####..#.......#....",".......#....#######.",".......#..........#.",".......#..........#."],
  "복": [9,10,".#.....#.",".#######.",".#.....#.",".#######.","....#....","#########",".........",".#######.",".......#.",".......#."],
  "소원": [20,10,"....#.......#####.#.","....#.......#...#.#.","...#.#......#####.#.","..#...#...........#.","##.....##..########.","....#.........#...#.","....#........##.###.","#########....#....#.",".............#......",".............#######"],
  "한지": [19,10,"..#....#...######.#","######.#.....#....#",".......#.....##...#",".####..#.....##...#","#...#..##....##...#","#...#..#....#..#..#",".####..#...#....#.#",".......#..........#",".#................#",".#######..........#"],
  "붕어빵": [32,10,".#.....#....####..#...#.##.#.#..",".#######....#..#..#...#.##.#.#..",".#.....#...#....#.#...######.###",".#######...#....###...#.##.#.#..","...........#....#.#...######.#..","#########...#..#..#..........#..","....#.......####..#.....#####...","..#####...........#....#.....#..",".#.....#..........#....#.....#..","..#####...........#.....#####..."]
});
const SEU = { esc: {} };
/* Seúl, parte A: el anochecer sobre la ciudad (lejos), la puerta del palacio (inicio), el cerro Namsan (final) y la cola. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const md0=(a,b)=>((a%b)+b)%b,sua=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
const NO='#2a2c5c',TE='#5a6078',MA='#7a4a3a',VD='#3f8a78',RO='#c8504a',GK='#f0c048',RS='#ff90a8',AM='#ffc070',CE='#90e0f0',ME='#a0e8c0',PI_='#a8a0a8',LU='#ffd890',BL='#f8f0ec',AZ='#4668b0',PIEL=['#f4cca8','#e8b890','#f8d8bc'],FA=[RS,AM,CE,ME,'#fff0c0'];
const GAT=['#e8954a','#6a6480','#f4e6d8','#a89cac','#c88a58'];
const sh=(c,k=.25)=>mix(c,'#34366c',k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const halo=(x,y,r,c='#ffd080')=>{for(const [m,a] of [[1,'14'],[.66,'20'],[.38,'30']])EB(x-r*m,y-r*m,r*2*m,r*2*m,c+a)};

/* ---------- techo de teja coreano: cumbrera cóncava, puntas que se levantan y, debajo, las vigas dancheong ----------
   x = centro, y = alero, m = medio ancho, h = alto, r = cuánto ocupa la cumbrera, s = cuánto suben las puntas */
const techo=(x,y,m,h,o={})=>{const c=o.c||TE,r=o.r??.55,s=o.s??5,luz=o.luz||'#b4b8cc',al=u=>y-s*abs(u)**3,ar=u=>{const a=abs(u);return a<=r?y-h-3*(r?(a/r)**2:0):y-h-3+(h+3-s-2)*((a-r)/(1-r))**.6};
  if(o.dan)for(let i=-m+3;i<m-2;i++){const Y=rd(al(i/m)),q=md0(i,4);R(x+i,Y+1,1,5,sh('#2c5a58',.3));R(x+i,Y+2,1,2,q<2?VD:q===2?'#e8a060':RO);if(q===1)P(x+i,Y+3,BL);R(x+i,Y+5,1,1,md0(i,8)<4?RO:AZ)}
  for(let i=-m;i<=m;i++){const u=i/m,a=rd(ar(u)),b=rd(al(u)),q=md0(i,4);R(x+i,a,1,b-a,q===0?lt(c,.24):q===2?dk(c,.28):c);for(let Y=a+3;Y<b;Y+=4)P(x+i,Y+(q>1),dk(c,.4));if(abs(u)>r&&i>0)R(x+i,a,1,b-a,'#24264c30');R(x+i,b-1,1,2,q===0||q===1?luz:dk(c,.45))}
  for(const d of [-1,1])for(let i=rd(m*r);i<=m;i++){const Y=rd(ar(i/m*d));R(x+i*d,Y-1,1,2,luz);if(o.fig&&i%4===0&&i>m*.72)R(x+i*d,Y-4,2,3,'#d0ccd4')}
  if(r){const k=rd(m*r);for(let i=-k;i<=k;i++){const Y=rd(ar(i/m));R(x+i,Y-3,1,4,luz);P(x+i,Y-1,dk(c,.2))}for(const d of [-1,1]){const X=x+k*d-(d>0?1:2),Y=rd(ar(k/m));R(X,Y-7,3,8,luz);R(X+(d>0?-1:2),Y-6,2,2,luz)}}};
// torre de Namsan entera: base, fuste, miradores redondos y antena roja y blanca. y = pie, h = alto
const torre=(x,y,h,v)=>{const c=mix('#e8e8f4','#34366c',v),r=(a,b,w,k)=>{const W=max(1,rd(w*h)),Y1=rd(y-a*h),Y0=rd(y-b*h);R(x-fl(W/2),Y1,W,max(1,Y0-Y1),k);if(W>3)R(x-fl(W/2)+ce(W*.66),Y1,W-ce(W*.66),max(1,Y0-Y1),mix(k,'#24265c',.34));if(W>2)R(x-fl(W/2),Y1,1,max(1,Y0-Y1),mix(k,'#ffffff',.3))};
  r(.07,0,.26,mix(c,'#6a78b8',.3));r(.045,.02,.2,LU);r(.09,.07,.2,c);r(.13,.09,.1,c);r(.5,.12,.052,c);r(.34,.12,.052,mix(c,'#50c0e0',.45));r(.2,.12,.052,mix(c,'#60f0e0',.62));
  r(.53,.5,.1,c);r(.56,.53,.17,c);r(.58,.555,.2,LU);r(.605,.58,.21,c);r(.625,.605,.19,'#70d8f0');r(.65,.625,.17,c);r(.67,.65,.1,LU);r(.7,.67,.12,c);
  N(7,i=>r(.7+(i+1)*.04,.7+i*.04,i<3?.034:.02,i%2?c:RO));r(1,.97,.01,c);R(x-1,y-h-1,2,2,'#ff7060')};

/* ---------- lejos: tres momentos (anochece, hora azul, noche) que se funden con av. Bukhansan, la ciudad, techos de hanok y Namsan que se acerca ---------- */
const LZ=[
 {ci:['#4c5cae','#6a78b8','#8e8cc6','#c0a0c8','#eeb8bc','#fcd4b4'],mo:['#b4b0d4','#8c90c4','#747cb4'],ci2:'#8488bc',ed:['#6c74ac','#5e66a0','#7a7cb0'],n:.16,te:'#565e90',ho:'#6a5a80'},
 {ci:['#28327a','#3e4894','#5e5aa4','#8a6ca8','#c0809c','#e8a490'],mo:['#8c8cc0','#6468a8','#50589a'],ci2:'#5a5e9c',ed:['#484e8c','#3e447e','#565690'],n:.42,te:'#3e4474',ho:'#544870'},
 {ci:['#10143c','#1c2250','#283068','#3c3c7c','#5a487c','#7c5a80'],mo:['#5a5c98','#3e4480','#30366e'],ci2:'#343a70',ed:['#2a3064','#242858','#363a70'],n:.66,te:'#2c3060',ho:'#40365e'}];
const PF=480;
const cielo=(q,n)=>draw(W,H,()=>{const v=H>W,h=GY-34;GRAD(0,0,W,h,q.ci,q.ci.length*4);R(0,h,W,H,q.ci[5]);
  if(n)N((v?120:80)*n,i=>{const y=hs(i,52)**1.2*h*.72;P(hs(i,51)*W,y,i%4?'#a8b0e8':BL);if(i%23===0){R(hs(i,51)*W-1,y,3,1,'#c8d0ff');P(hs(i,51)*W,y,BL)}});
  // nubes largas de otoño
  N(v?9:4,i=>{const x=hs(i,3)*W-40,y=(v?20+i*30:14+i*21)+hs(i,4)*8,w=46+hs(i,5)*60,c=n?mix(q.ci[2],'#e8a0b8',.3-n*.1):'#dcb4cc';R(x+6,y,w-16,2,c+'a0');R(x,y+2,w,2,c+'c0');R(x+14,y+4,w-20,1,(n?q.ci[1]:'#a098c8')+'c0');R(x+w*.3,y-2,w*.3,2,c+'80')});
  const x=rd(W*.8),y=v?88:62,r=v?13:10;halo(x,y,r*2.6,'#fff0d0');EB(x-r,y-r,r*2,r*2,n?'#fff4d8':'#fbe8dc');EB(x-r*.5,y-r*.5,r*.6,r*.5,'#ecd4bc');EB(x+r*.1,y+r*.2,r*.6,r*.4,'#ecd4bc');EB(x+r*.2,y-r*.6,r*.3,r*.3,'#ecd4bc')});
// Bukhansan: domos de granito pelado (Insubong, Baegundae) con bosque al pie
const monte=(q,n)=>draw(PF,130,()=>{const D0=[[70,52,60],[118,86,34],[150,98,40],[186,78,44],[246,58,56],[310,72,40],[346,88,30],[384,64,46],[446,48,56]],f=x=>{let m=20;for(const [a,h,w] of D0)for(const d of [-PF,0,PF]){const u=abs(x-a-d)/w;if(u<1.5)m=max(m,h*(u<1?sqrt(1-u*u*.82):.424-(u-1)*.85))}return m+2*sin(x*PI*2/48)+1.2*sin(x*PI*2/15)};
  const pie=x=>30+7*sin(x*PI*2/PF*3+1)+5*sin(x*PI*2/PF*7)+2*sin(x*PI*2/PF*23),cara=(x,y)=>sin(x*PI*2/PF*7+y*.05+2.4*sin(x*PI*2/PF*4+y*.03));
  for(let x=0;x<PF;x++){const h=f(x),T=rd(124-h),l=f(x+4)-f(x-4),bo=124-pie(x);for(let y=T;y<130;y++){const k=l*.16+cara(x,y);P(x,y,y>bo?(hs(x>>1,y>>1)>.6?mix(q.mo[1],q.mo[2],.7):q.mo[2]):k>.75?mix(q.mo[0],'#ffffff',.14):k>-.35?q.mo[0]:k>-1?mix(q.mo[0],q.mo[1],.55):q.mo[1])}P(x,T,mix(q.mo[0],'#fff0e8',.35));if(bo>T&&x%3===0)R(x,bo-2,2,3,q.mo[2])}
  N(34,i=>{let x=70+hs(i,11)*390,y=124-f(x)+4+hs(i,12)*12;const d=f(x+6)>f(x-6)?-1:1;N(6+hs(i,13)*14,j=>{x+=d*(hs(i,j)>.62?1:0);y+=1;if(y<124-pie(x)-3){P(x,y,q.mo[1]);if(j%4===0)P(x-d,y,mix(q.mo[0],'#ffffff',.22))}})}); // grietas del granito
  R(0,104,PF,26,q.ci2+'60');R(0,114,PF,16,q.ci2+'70')});
// la ciudad: monobloques numerados, torres de vidrio y la torre finita de Jamsil. Cada vez más ventanas prendidas
const urbe=(q,n)=>draw(PF,150,()=>{const v=(x,w,h,c,s,p=3)=>{const T=148-h;R(x,T,w,h+2,c);R(x,T,1,h,lt(c,.25));R(x+w-2,T,2,h,dk(c,.16));for(let j=T+3;j<146;j+=p)for(let i=x+2;i<x+w-2;i+=2)if(hs(i+s,j)<q.n)P(i,j,hs(j,i)>.8?CE:hs(j,i)>.25?'#ffdc98':'#ffb870');return T};
  N(30,i=>v(i*16+rd(hs(i,1)*5),9+rd(hs(i,2)*7),22+rd(hs(i,3)*22),mix(q.ed[0],q.mo[1],.45),i)); // fila de atrás
  {const x=330;for(let j=0;j<96;j++){const w=4+j*.075;R(x-w,52+j,w*2,1,mix(q.ed[2],'#c8d8f8',.22));R(x+w*.3,52+j,w*.7,1,q.ed[0]);if(j>6&&j%3===0)N(w,i=>{if(hs(i,j+9)<q.n)P(x-w+1+i*2,52+j,'#ffe8b0')})}R(x-3,48,1,5,'#c8d0f0');R(x+2,48,1,5,'#c8d0f0');P(x,51,'#ff8070')}
  for(const [x,w,h] of [[4,15,48],[58,13,58],[74,18,40],[196,15,62],[214,20,44],[264,14,50],[282,22,38],[360,16,54],[380,24,42],[448,14,46]]){const T=v(x,w,h,q.ed[hs(x)>.5?1:2],x);if(w<15){R(x+w/2,T-6,1,6,q.ed[1]);P(x+w/2,T-7,'#ff8070')}else R(x+3,T-3,w-8,3,q.ed[1])}
  for(const [x,k] of [[24,101],[106,102],[150,103],[236,104],[408,105]]){const T=v(x,27,34,mix(q.ed[2],'#d0c0d8',.24),x+5);R(x+1,T,25,8,mix(q.ed[2],'#d0c0d8',.4));txt(k,x+14,T+2,q.ed[1],1,.5);R(x+4,T-3,5,3,q.ed[1]);R(x+18,T-3,5,3,q.ed[1])} // monobloques
  R(0,132,PF,18,q.ci2+'50');N(90,i=>P(hs(i,7)*PF,138+hs(i,8)*10,n?'#ffc878':'#f0c0a0'))});
// techos de hanok encimados, con papel de arroz encendido
const hanok=(q,n)=>draw(PF,58,()=>{const c=q.te,W0=mix('#e8d8d0',q.te,.35+n*.12);
  for(const [f,d] of [[0,0],[1,20]])N(9-f,i=>{const x=(f?30:4)+i*(f?60:53)+rd(hs(i,f)*8),y=18+d+rd(hs(i,f+3)*6),m=24+rd(hs(i,f+5)*7);for(const e of [-PF,0,PF]){const X=x+e;R(X-m+6,y,m*2-12,40,f?W0:mix(W0,c,.3));N(4,j=>{const a=X-m+9+j*fl((m*2-16)/4);R(a,y+4,8,9,hs(i+f*9,j)<.35+n*.3?'#ffd48c':q.ho);R(a+4,y+4,1,9,q.ho);R(a,y+8,8,1,q.ho)});techo(X,y,m,9,{c:f?c:mix(c,q.ed[2],.4),r:.7,s:3,luz:mix(c,'#d8d4ec',.4)})}});
  N(7,i=>{const x=34+i*66,y=34+rd(hs(i,9)*8);EB(x-6,y-9,13,12,mix(GK,c,.35+n*.13));EB(x-4,y-9,7,5,mix(GK,c,.15+n*.13));R(x,y+2,1,5,q.ho)})}); // ginkgos
// desde el cerro: toda la ciudad de luces, con el río Han y sus puentes
const manto=()=>draw(PF,140,()=>{R(0,12,PF,128,'#262c60');GRAD(0,12,PF,26,['#54487e','#3a3a74','#282e64'],8);
  N(69,i=>{const x=i*7,w=5+rd(hs(i,21)*4),h=3+rd(hs(i,22)**2*13);R(x,13-h,w,h+4,i%2?'#343a70':'#3e4278');for(let j=0;j<h;j+=2)for(let k=1;k<w;k+=2)if(hs(x+k,j)>.45)P(x+k,13-h+1+j,hs(k,x+j)>.8?CE:'#ffd08a')});
  for(let y=16;y<140;y++){if(y>35&&y<57)continue;const c=2+y*.05,p=.34-y*.0012;for(let x=0;x<PF;x++){const b=hs(fl(x/(c*4)),fl(y/(2+y*.05))),q=hs(x,y);if(q<p*(b>.55?1:b>.25?.42:.12)){const v=q*97%1;P(x,y,v>.92?RS:v>.84?CE:v>.4?'#ffc470':'#d8805c')}}}
  R(0,36,PF,21,'#1c2658');R(0,36,PF,1,'#6a78b8');R(0,56,PF,1,'#6a78b8');for(let x=0;x<PF;x+=4){P(x,35,'#ffe0a0');P(x+1,57,'#ffd090')}
  N(150,i=>{const x=hs(i,35)*PF,y=38+hs(i,36)*17;R(x,y,3+hs(i,37)*7,1,i%3?'#2e3c78':['#c88860','#70a8c8','#d87898'][i%9/3])});
  for(const [x,c] of [[50,CE],[205,AM],[368,RS]]){for(let j=0;j<44;j++){const X=x+j,Y=57-fl(j*.5);R(X,Y,2,2,'#e8e0f0');P(X,Y+2,'#50589a');if(j%6===0)R(X,Y+2,1,4,'#50589a');if(j%2===0)R(X,Y+5+(j%3),1,2,c+'50')}
    for(let k=0;k<3;k++)for(let j=0;j<=14;j++){const u=j/14,X=x+1+k*14.4+u*14,Z=8*4*u*(1-u),Y=57-(X-x)*.5-Z;P(X,Y-1,c);if(j%3===1)R(X,Y,1,Z,c+'60')}} // puentes con arcos de colores
  for(const [x,y,w,h] of [[14,84,12,26],[96,92,16,22],[150,78,11,32],[262,88,16,24],[330,82,13,30],[430,86,14,28]]){EB(x-8,y-6,w+16,10,'#ffc07028');R(x,y-h,w,h,'#3e4484');R(x+w-3,y-h,3,h,'#2c3268');R(x,y-h,w,1,'#7078b0');for(let j=3;j<h-1;j+=3)for(let i=1;i<w-3;i+=2)if(hs(x+i,j)>.35)P(x+i,y-h+j,'#ffd890')}
  N(5,i=>{const x=20+i*92,y=66+i%3*13;for(let j=0;j<44;j++){const X=x+j,Y=y+j*.3*(i%2?1:-1);P(X,Y,j%2?'#ffe8b0':'#ff9060');P(X,Y+2,j%2?'#ffb070':'#fff0c8')}})}); // avenidas
// farolito volador de papel hanji: 3 tamaños
const vuela=(c,k)=>memo('vu'+c+k,()=>{const w=[5,8,13][k],h=[6,10,16][k];return draw(w*3,h*3,()=>{const x=rd(w*1.5),y=h*2;halo(x,y-h*.4,w*1.35,c);pg(mix(c,'#ffffff',.1),x-w/2,y-h*.75,x-w*.3,y-h,x+w*.3,y-h,x+w/2,y-h*.75,x+w*.36,y,x-w*.36,y);if(k){pg(mix(c,'#fff8e0',.65),x-w*.26,y-h*.55,x+w*.26,y-h*.55,x+w*.3,y,x-w*.3,y);R(x-w*.36,y-1,w*.72,1,sh(c,.3))}if(k>1){R(x-w/2,y-h*.75,w,1,lt(c,.5));R(x,y-h,1,h*.8,mix(c,'#ffffff',.4))}R(x-(k>1),y-2,1+(k>1),2,'#fffbe0')})});
const ganso=f=>memo('ga'+f,()=>draw(9,5,()=>{tl('#3c4080',1,0,f?0:3,4,2,8,f?0:3);R(3,2,3,1,'#3c4080')}));
const cerro=(n,p)=>memo('na'+n+p,()=>{const h=44+p*4;return draw(220,150,()=>{const q=LZ[n],b=150,f=x=>(34+p*2)*(.5+.5*cos((x-110)/110*PI))**.8;for(let x=0;x<220;x++){const m=f(x)+hs(x)*2;for(let y=0;y<m;y++)P(x,b-y,(x+y*2)%7<2?mix(q.ed[1],'#4a8078',.35):hs(x>>1,y>>1)>.86?mix(GK,q.ed[1],.55):mix(q.ed[1],'#306068',.3));P(x,b-rd(m),mix(q.ed[2],'#8ab0a0',.2))}torre(110,b-f(110)+2,h,.34-n*.1);N(26,i=>P(112+i*3.2,b-f(112+i*3.2)*(.92-hs(i)*.08),i%2?'#ffd890':q.ed[2]))})});
// el Cheonggyecheon al pie de los techos: solo asoma en el vacío de las piedras de cruzar
const rio=(q,n)=>draw(PF,150,()=>{const A=mix(q.ci[0],'#4a78c8',.45),B=mix(q.ci[0],'#1c2458',.6),pi=mix('#a49cb8',q.ci[0],.2+n*.08);
  for(let i=0;i<PF;i+=2)EB(i-4,3+3*hs(i,71)-(i%60<18?4:0),9,9,['#3e6470','#4e7c7c','#5a8a80'][fl(hs(i,72)*3)]); // matas de la orilla
  R(0,9,PF,11,sh(pi,.35));for(let j=0;j<2;j++)for(let i=0;i<PF;i+=12)R(i,10+j*5,11,4,sh(pi,.1+hs(i,j+73)*.22));R(0,8,PF,2,lt(pi,.3));
  for(let y=20;y<150;y++)R(0,y,PF,1,mix(A,B,fl(min(1,(y-20)/70)*9)/9));R(0,20,PF,1,'#a8c0f0');
  N(150,i=>{const x=hs(i,74)*(PF-34),y=22+hs(i,75)**1.3*120;R(x,y,5+hs(i,76)*(8+y*.14),1,i%4?lt(A,.16):i%8?'#a8c0f0':B)});
  N(16,i=>{const x=12+i*30,c=FA[i%5];N(5,j=>R(x-4+j%2*2+hs(i,j)*2,23+j*4,9-j,1,c+'70'))}); // las luces de la ciudad en el agua
  N(8,i=>{const x=28+i*58,y=34+i*7%5*9,c=FA[(i*2)%5];halo(x,y,11,c);R(x-6,y+3,13,2,'#dce8ff90');pg(c,x-4,y-7,x+5,y-7,x+6,y+3,x-5,y+3);R(x-3,y-5,7,6,mix(c,'#fff4c8',.65));R(x,y-7,1,9,sh(c,.2));N(4,j=>R(x-3+j%2,y+6+j*3,6-j,1,c+'80'))})}); // barquitos de papel
SEU.lejos=(F,u,av)=>{SEU.av=av;const v=H>W,id=W+'x'+H,k=clamp((av-.05)/.68,0,1)*2,a=min(1,fl(k)),e=sua(k-a),es=v?1:0;if(!M.on){M.on=1;for(let p=0;p<9;p++)N(3,n=>cerro(n,p));FA.forEach(c=>N(3,k=>vuela(c,k)))} // todo horneado de entrada
  const capa=(n,f)=>LZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
  const pone=(c,Q,off,y)=>{const x0=-md0(rd(off),Q),o=g.globalAlpha;for(const [cv,al] of [[c[a],1],[c[a+1],e]]){if(al<=0)continue;g.globalAlpha=al*o;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=o};
  const sube=sua((av-.72)/.15); // el camino trepa al cerro: los techos quedan abajo y aparece la ciudad entera
  pone(capa('ci',cielo),W,0,0);
  N(7,i=>{const m=md0(t*5+20,W+120)-60,j=i-3;D(ganso((fl(t*3)+i)%2),m-abs(j)*8,(v?150:44)+j*5)}); // gansos en V
  pone(capa('mo',monte),PF,u*.03,F-130-es*20+sube*4);
  {const mt=memo('manto',manto);if(sube>0){g.globalAlpha=min(1,sube*2.5);for(let x=-md0(rd(u*.09),PF);x<W;x+=PF)D(mt,x,F-82-es*18);g.globalAlpha=1}}
  if(sube<1)pone(capa('ur',urbe),PF,u*.09,F-154-es*12+sube*122);
  // Namsan con su torre crece de a poco, pasa de largo y vuelve, de cerca, en la escena final
  const ida=sua((av-.48)/.17);if(ida<1){const p=min(8,fl(av*16)),X=W*(.72-.5*av)-ida*(W*.42+112);pone([0,1,2].map(n=>cerro(n,p)),1e5,-(X-110),F-150-es*4)}
  if(sube<1)pone(capa('ha',hanok),PF,u*.26,F-46+sube*70);
  if(av<.9)pone(capa('ri',rio),PF,u*.7,F-6);
  // los farolitos que suben, cada vez más
  const n=2+av*(v?40:26);for(let i=0;i<n;i++){const s=i%7===3?2:i%3?0:1,w=W+40,x=md0(hs(i,61)*w-u*(.04+s*.05)+sin(t*.5+i)*5,w)-20,y=(1-md0(hs(i,62)+t*(.012+s*.006),1))*(F+10)-20;if(n-i<1)g.globalAlpha=n-i;D(vuela(FA[i%5],s),x-10,y);g.globalAlpha=1}
};

/* ---------- vecinos y cosas del barrio (x = centro, y = pie) ---------- */
// persona de 21 px. o: hanbok [chaqueta, falda], guardia, top, bot, pelo, largo, rod(ete), br brazos, ch (nene)
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?16:21,s=PIEL[o.sk||0],T=y-al,top=o.top||AZ,pe=o.pelo||'#3a3048',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),hh=n?6:7,z='#3c365c';
  if(o.falda){pg(o.falda,x-2,T+hh+3,x+3,T+hh+3,x+7,y-1,x-6,y-1);R(x-6,y-2,13,1,lt(o.falda,.35));R(x+2,T+hh+6,1,al-hh-8,sh(o.falda,.25));F(-3,hh-1,7,n?4:5,top);F(0,hh,1,5,o.cinta||RO)}
  else{const bo=o.guardia?'#3c4a8c':o.bot||'#4a5080',py=al-(n?5:7);F(-2,py,2,al-py,bo);F(1,py,2,al-py,bo);F(-2,al-1,3,1,z);F(1,al-1,3,1,z);F(-3,hh-1,7,py-hh+1,top);F(-3,hh-1,1,py-hh+1,sh(top,.3));if(o.guardia){F(-3,py-1,7,5,top);F(-1,hh,3,py-hh+3,AZ);F(-3,hh+5,7,1,GK)}}
  if(o.largo)F(-4,2,3,9,pe);EB(x-3,T,7,hh+1,s);F(-3,0,7,2,pe);F(-3,1,2,4,pe);if(o.rod)EB(x-d*3-1,T+2,4,4,pe);if(o.tr){F(-4,3,1,8,pe);P(x-d*4,T+11,RO)}P(x+d,T+4,INK);P(x+d*3,T+4,INK);P(x,T+5,'#f0a0a0');
  if(o.guardia){R(x-6,T,13,1,INK);R(x-3,T-3,7,3,INK);R(x-3,T-1,7,1,RO);tl(RO,1,x-d*2,T-4,x-d*5,T-5);P(x-2,T+7,GK);P(x+2,T+7,GK)}
  (o.br||[[-4,al*.62],[4,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
// michi vecino, 20 px
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
  if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(!top)EB(x-1,T+10,5,6,cl);else R(x-4,T+12,9,1,lt(top,.4));
  pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
  const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);if(o.zz){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
  if(o.gat){R(x-9,T+1,19,1,INK);R(x-4,T-4,9,5,INK);R(x-4,T-1,9,1,o.gat);pg(c,x-8,T+1,x-7,T-4,x-4,T);pg(c,x+5,T,x+8,T-4,x+9,T+1)}
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// michi de espaldas, sentado, mirando lejos
const espalda=(x,y,c)=>{tl(sh(c,.3),2,x+4,y-1,x+9,y-2,x+11,y-7);EB(x-6,y-11,13,11,c);EB(x-3,y-9,6,9,lt(c,.12));pg(c,x-6,y-12,x-6,y-19,x-1,y-15);pg(c,x+2,y-15,x+7,y-19,x+7,y-12);EB(x-7,y-17,15,9,c);for(const a of [-3,0,3])R(x+a,y-17,1,3,sh(c,.35))};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x+1,y-7,1,3,s);R(x+4,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-3,'#d06a6a')};
const urraca=(x,y,d=1)=>{L(x-d*3,y-4,x-d*9,y-2,'#34406c',2);EB(x-4,y-7,8,6,'#2c2c50');EB(x-2,y-5,5,4,BL);EB(x+d*3-2,y-9,5,5,'#2c2c50');P(x+d*3,y-7,BL);P(x+d*6,y-7,'#8a8498');R(x-1,y-1,1,1,INK);R(x+1,y-1,1,1,INK)};
const cart=(s,x,y,c,f=BL)=>{const w=tw(s)+8,a=rd(x-w/2);R(a-2,y-2,w+4,19,sh(c,.5));R(a,y,w,15,c);R(a,y,w,1,lt(c,.35));R(a,y+14,w,1,sh(c,.3));txt(s,x,y+5,f,1,.5)};
// farol de seda del palacio (cheongsachorong): rojo arriba, azul abajo, con borla
const seda=(x,y)=>{R(x,y,1,3,MA);R(x-3,y+3,7,1,GK);EB(x-5,y+3,11,14,'#e86058');R(x-5,y+11,11,4,'#4878d0');pg('#4878d0',x-5,y+14,x+6,y+14,x+4,y+17,x-3,y+17);R(x-2,y+5,3,9,'#ffd0a0a0');for(const a of [-3,3])R(x+a,y+5,1,10,'#2a2c5c30');R(x-3,y+17,7,1,GK);R(x,y+18,1,4,RO)};
const granito=(x,y,w,h,c='#b0a6b4',al=8,an=17)=>{R(x,y,w,h,sh(c,.28));for(let j=0;j*al<h;j++)for(let i=-1;i*an<w;i++){const a=max(x,x+i*an+(j%2)*rd(an/2)),b=min(x+w,x+i*an+(j%2)*rd(an/2)+an-1),k=min(al-1,h-j*al);if(b<=a||k<=0)continue;const q=hs(i+x,j+y);R(a,y+j*al,b-a,k,q>.7?lt(c,.12):q<.25?sh(c,.12):c);R(a,y+j*al,b-a,1,lt(c,.22));if(q>.5)R(a+3+q*4,y+j*al+3,3,1,sh(c,.14))}};
const ginkgo=(x,y,h,r,s=1)=>{tl('#6a5268',3,x,y,x-1,y-h*.5,x+1,y-h);L(x,y-h*.55,x-r*.6,y-h,'#6a5268',2);L(x,y-h*.6,x+r*.6,y-h*.95,'#6a5268',2);const c='#d8a848';N(9,i=>{const a=i*2.4,m=r*(.15+i*.085);EB(x+cos(a)*m-r*.42,y-h-r*.35+sin(a)*m*.75-r*.36,r*.84,r*.72,i%3?c:sh(c,.14))});N(r*r*.7,i=>{const a=hs(i,x)*PI*2,m=sqrt(hs(i,s+7))*r*1.12,X=x+cos(a)*m,Y=y-h-r*.35+sin(a)*m*.86,v=sin(a)*m/r+cos(a)*m/r*.3;R(X,Y,2,1,v<-.2?'#fce48c':v<.4?GK:'#a87c50')})};
const pino=(x,y,h)=>{tl('#5c4460',3,x,y,x+3,y-h*.4,x-2,y-h*.75,x+1,y-h);for(const [a,b,w] of [[1,1,26],[-9,.78,22],[10,.66,22],[-7,.5,16]]){EB(x+a-w/2,y-h*b-6,w,10,'#386868');EB(x+a-w/2+2,y-h*b-6,w-6,5,'#569080');N(w/3,i=>P(x+a-w/2+2+i*3,y-h*b-6+(i%2),'#8abca0'))}};
// muro del palacio: granito, una franja de ladrillo y su techito de tejas
const muro=(x,w,h,o=0)=>{granito(x,-h+9,w,h-9,'#aca2b2');R(x,-h+9,w,7,'#a8746c');for(let i=0;i<w;i+=6)R(x+i,-h+9,1,7,'#d0a89c');R(x,-h+12,w,1,'#d0a89c');for(let i=0;i<w;i++){const q=i%5;R(x+i,-h,1,8,q===0?lt(TE,.28):q===2?dk(TE,.26):TE);R(x+i,-h+7,1,2,q<2?'#b4b8cc':dk(TE,.4))}R(x,-h-2,w,3,'#b4b8cc');R(x,-h+1,w,1,dk(TE,.2))};
/* suelo de laja y, debajo, el metro: estación con gente de verdad y algún michi */
const lajas=(w,h,c='#c4b8c4')=>{R(0,0,w,h,'#4a4468');R(0,3,w,9,sh(c,.3));for(let i=0;i<=w/20;i++){R(i*20,3,min(19,w-i*20),8,sh(c,.12+hs(i,9)*.12));R(i*20,4,min(12,w-i*20),1,c)}R(0,0,w,1,'#fff4e4');R(0,1,w,1,'#ecdcd8');R(0,2,w,1,c);for(let i=0;i<w/20;i++)P(i*20,1,sh(c,.2))};

/* ---------- palacio: Gwanghwamun, la puerta de tres arcos. Haetae, relevo de la guardia, chicas con hanbok y faroles de seda ---------- */
const haetae=(x,y,d)=>{const c='#dccfcc',s='#a898ac',l='#f6ece2';granito(x-14,y-14,28,14,'#c8bcc0',7,15);R(x-16,y-16,32,3,l);R(x-16,y-13,32,1,s);
  const cv=memo('haet',()=>S(29,31,()=>{EB(0,8,8,9,s);EB(1,9,5,5,c);EB(4,12,18,18,c);EB(2,18,14,12,s);EB(3,18,12,11,c);EB(6,21,6,6,l);R(16,17,6,13,c);R(20,17,2,13,s);R(15,28,9,3,l);R(4,28,11,3,l);N(3,i=>P(17+i*3,29,s));
    for(const [u,v] of [[7,2],[5,6],[5,10],[7,14],[11,16]]){EB(u,v,7,6,s);EB(u+1,v+1,4,3,l)} // melena de rulos
    EB(9,0,17,16,c);EB(18,6,11,8,l);R(19,12,9,2,'#6a5470');for(const i of [20,23,26])P(i,12,l);EB(24,4,4,4,s);EB(12,3,6,6,'#ffffff');EB(19,2,6,6,'#ffffff');R(15,5,2,3,INK);R(21,4,2,3,INK);R(11,2,7,1,s);R(19,1,6,1,s);EB(11,-1,5,5,s);R(13,17,9,2,'#c85a50');EB(16,17,4,5,GK)},{ol:'#7c6c8c'}));
  D(d>0?cv:memo('haeI',()=>flipX(cv)),x-15,y-47)};
const guardia=(n,d)=>memo('gua'+n+d,()=>draw(24,38,()=>{const x=11;L(x+5,2,x+5,30,MA);pg(d>0?GK:'#58a898',x+6,3,x+13,5+n,x+13,14-n,x+6,13);R(x+8,7,3,3,RO);gente(x,37-n%2,{guardia:1,d,top:'#d85850',br:[[-4,12],[4,11]]});if(n){R(x-3,36,2,2,'#3c365c')}}));
const tamborero=n=>memo('tam'+n,()=>draw(34,34,()=>{gente(12,33,{guardia:1,top:'#d8a048',br:n?[[7,3],[8,12]]:[[6,12],[9,3]]});L(20,n?16:15,27,n?21:19,'#f0d8a8');L(20,n?25:25,27,n?26:22,'#f0d8a8');if(n)L(19,15,25,9,'#f0d8a8')}));
const chicas=n=>memo('chi'+n,()=>draw(46,26,()=>{gente(11,25,{falda:'#e87c98',top:'#fff0d0',tr:1,sk:0,br:[[-5,13],[n?6:5,n?3:12]]});gente(29,25,{d:-1,falda:'#58a8a0',top:'#f4b0b8',cinta:'#7060b0',sk:2,rod:1,br:[[-5,n?4:12],[5,13]]});if(n){R(18,6,1,2,BL);R(22,7,1,2,BL)}}));
const fotog=n=>memo('fot'+n,()=>draw(34,30,()=>{gente(17,29,{d:-1,top:'#7c68b0',bot:'#444a78',sk:1,br:[[-5,6],[-3,8]]});R(9,13,6,5,INK);R(8,14,1,3,CE);if(n){halo(8,15,8,'#ffffff');R(7,11,1,9,BL);R(3,15,9,1,BL)}}));
const nene=n=>memo('nen'+n,()=>draw(20,20,()=>gente(9,18,{ch:1,d:-1,top:'#5cb088',bot:'#8a5c98',sk:1,br:[[-5,n?3:5],[4,n?9:8]]})));
const cometa=n=>memo('com'+n,()=>draw(24,46,()=>{pg('#f8f0e8',3,2+n,19,2-n+1,19,24,3,24);R(3,2,16,4,'#d85850');R(3,20,16,4,'#4878d0');EB(6,8,10,10,'#d85850');EB(6,13,10,5,'#4878d0');EB(9,11,4,4,'#fff0d8');L(3,3,19,23,'#c8b0b880');L(19,3,3,23,'#c8b0b880');for(const a of [4,17])tl(a>9?'#d85850':'#4878d0',1,a,24,a+(n?2:-2),32,a+(n?-1:1),38,a+(n?2:-1),44)}));
// el barrilete con su hilo, en 16 poses horneadas
const volar=n=>memo('vol'+n,()=>draw(70,142,()=>{const a=n*PI/8,x=16+rd(sin(a)*7),y=9+rd(sin(a*2)*4);L(x+11,y+24,63,138,'#d8d0e8');D(cometa(n%2),x,y)}));
const farolon=n=>memo('fsed'+n,()=>draw(20,26,()=>{g.translate(n,0);halo(9,11,10,'#ffb070');seda(9,0)}));
const PA={w:420,
fondo(w){
  // detrás del muro: salones del palacio, pinos y ginkgos
  R(4,-74,96,40,'#94707c');for(let i=0;i<8;i++)R(6+i*13,-70,3,34,'#b05c58');for(let i=0;i<7;i++){R(10+i*13,-66,9,20,LU);R(14+i*13,-66,1,20,'#a87060');R(10+i*13,-60,9,1,'#a87060')}techo(50,-75,62,20,{dan:1,c:'#6c7494',r:.6});
  R(318,-78,86,40,'#94707c');for(let i=0;i<7;i++)R(320+i*13,-74,3,34,'#b05c58');for(let i=0;i<6;i++){R(324+i*13,-70,9,22,LU);R(328+i*13,-70,1,22,'#a87060');R(324+i*13,-63,9,1,'#a87060')}techo(361,-79,55,22,{dan:1,c:'#6c7494',r:.55});
  encima(()=>R(-24,-200,470,220,'#7c88c868'));
  ginkgo(14,-30,34,22);pino(308,-34,52);ginkgo(406,-26,36,17,3);
  muro(0,100,46);muro(286,134,46);
  // la puerta: base de granito con tres arcos
  granito(88,-58,204,58,'#b8aeb8',8,19);R(284,-58,8,58,'#34366c38');R(88,-58,204,1,lt(PI_,.5));
  for(const [x,m,h] of [[135,12,34],[190,16,42],[245,12,34]]){const y=-h+m;EB(x-m-4,y-m-4,m*2+8,m*2+8,'#d8ccd0');R(x-m-4,y,m*2+8,-y,'#d8ccd0');N(9,i=>{const a=PI*i/8;L(x+cos(a)*(m+1),y-sin(a)*(m+1),x+cos(a)*(m+4),y-sin(a)*(m+4),'#9c90a4')});for(let j=y+6;j<0;j+=8)R(x-m-4,j,m*2+8,1,'#9c90a4');
    EB(x-m,y-m,m*2,m*2,'#4c4068');R(x-m,y,m*2,-y,'#4c4068');EB(x-m+4,y-m+5,m*2-8,m*2-6,'#ffcf90');R(x-m+4,y+1,m*2-8,-y-1,'#ffcf90');EB(x-m+6,y-m+9,m*2-12,m*2-8,'#fff0c8'); // luz del patio
    for(const d of [-1,1]){const X=d<0?x-m:x+m-6;R(X,y-2,6,-y+2,'#b04c4c');R(d<0?X+5:X,y-2,1,-y+2,'#7a3448');for(let j=y+2;j<-2;j+=5){P(X+1,j,GK);P(X+3,j,GK)}}
    R(x-m+7,-9,m*2-14,1,'#d8a070');pg('#e8b880',x-m+6,0,x-m+9,-8,x+m-9,-8,x+m-6,0);seda(x,y-m+1)}
  for(const x of [163,217])for(let j=0;j<2;j++){R(x-3,-46+j*18,7,3,'#8a7e92');R(x-3,-46+j*18,7,1,lt(PI_,.4))}
  R(84,-61,212,4,'#d4c8cc');R(84,-58,212,1,'#8c8098');
  // almena de ladrillo
  R(90,-70,200,9,'#a87870');for(let j=0;j<3;j++)for(let i=0;i<34;i++)R(91+i*6-(j%2)*2,-70+j*3,5,2,hs(i,j)>.6?'#c0948a':'#b4847c');for(let i=0;i<17;i++)R(92+i*12,-68,3,5,'#5a4868');R(88,-72,204,3,'#b4b8cc');R(88,-70,204,1,dk(TE,.2));
  // dos pisos de madera pintada
  R(116,-92,148,21,'#8c5c64');for(let i=0;i<11;i++){R(119+i*13,-90,11,16,'#c8584c');R(120+i*13,-89,9,14,LU);R(124+i*13,-89,1,14,'#a86858');for(let j=0;j<3;j++)R(120+i*13,-86+j*4,9,1,'#a86858')}for(let i=0;i<12;i++)R(116+i*13,-92,3,21,i%2?'#b84c48':'#c85c50');R(114,-75,152,3,VD);R(114,-75,152,1,'#78b8a0');
  techo(190,-94,98,15,{dan:1,r:.62,s:6,fig:1});
  R(134,-120,112,12,'#8c5c64');for(let i=0;i<9;i++){R(137+i*12,-119,10,10,'#4c9080');R(138+i*12,-118,8,8,LU);R(141+i*12,-118,1,8,'#3a7068')}for(let i=0;i<10;i++)R(134+i*12,-120,2,12,'#c85c50');
  techo(190,-119,80,20,{dan:1,r:.6,s:7,fig:1});
  {const x=190;R(x-15,-121,30,17,GK);R(x-14,-120,28,15,'#2c2848');txt('서울',x,-115,'#ffd878',1,.5)} // la tabla del nombre
  halo(190,-30,40,'#ffc880');
  // estandarte del festival, colgado de la base entre los dos arcos
  cart('등불축제',190,-60,'#b84850','#fff0c8');
  haetae(103,0,1);haetae(277,0,-1);
  // el tambor grande en su marco
  R(40,-40,3,40,'#b84c48');R(67,-40,3,40,'#b84c48');R(36,-42,38,4,'#c85c50');R(36,-42,38,1,'#f09080');R(38,-3,34,3,'#8c4048');pg(VD,34,-42,40,-47,70,-47,76,-42);
  EB(41,-35,28,28,'#7a4a3a');EB(43,-33,24,24,'#f4e4c8');EB(48,-28,14,14,'#d85850');pg('#4878d0',48,-21,62,-21,59,-15,51,-15);EB(48,-25,7,7,'#d85850');EB(55,-24,7,7,'#4878d0');N(12,i=>P(55+cos(i*PI/6)*12.5,-21+sin(i*PI/6)*12.5,GK));
  // cierre: pilares de piedra con linterna
  for(const x of [0,411]){granito(x,-52,9,52,'#b8aeb8',8,20);R(x-1,-55,11,3,'#d4c8cc');R(x+1,-62,7,7,LU);R(x+4,-62,1,7,MA);R(x-1,-64,11,2,TE);R(x+2,-67,5,3,TE);halo(x+4,-58,12)}
  // sogas de los faroles de seda
  for(const x of [303,402]){R(x,-88,2,88,MA);R(x-1,-90,4,3,GK)}tl('#5a3c50',1,304,-86,335,-80,370,-80,403,-86);
  dorm(330,-48,GAT[2]);urraca(232,-72);urraca(243,-72,-1);urraca(60,-103,-1);
  encima(()=>{R(-24,-200,470,210,'#6a78b820');R(-24,-44,470,44,'#6a70b014')});
},
piso(w,h){lajas(w,h);
  // el metro: vagones con vecinos y algún michi, y después los rieles y la tierra vieja
  R(0,12,w,46,'#34305c');R(0,12,w,2,'#6a6490');for(let i=0;i<w/14;i++)R(i*14,15,13,3,i%2?'#4a4878':'#444070');
  for(let k=0;k<2;k++){const x=16+k*196,m=190;R(x,18,m,30,'#d8d4e0');R(x,18,m,2,'#f8f4f4');R(x,46,m,3,'#6a6488');for(let i=0;i<6;i++){const a=x+7+i*31,X=a+12,s=(i+k*6)%9;if(i%3===1){R(a,22,20,24,'#a8a4c0');for(const e of [1,11])R(a+e,23,8,16,'#ffe8b0');R(a+9,22,1,24,'#6a6488');continue}
      R(a,21,24,18,'#5a5080');R(a+1,22,22,16,'#ffe8b0');R(a+1,22,22,1,'#d8a878');R(a+5,23,1,4,'#a87860');EB(a+4,26,3,3,'#a87860');
      if(s===3)michi(X,44,{c:GAT[1],top:'#e87c98'});else if(s===5)michi(X-3,44,{c:GAT[0]});else if(s===8)michi(X,44,{c:GAT[2],zz:1,top:AZ});else gente(X+1-(s%2)*3,46,{sk:s%3,top:[RS,VD,'#7c68b0','#d8a048'][s%4],largo:s%2,d:s%2?1:-1});
      R(a,38,24,8,'#d8d4e0');R(a,38,24,1,'#5a5080')}R(x,40,m,3,'#f08848');for(let i of [1,4]){const a=x+7+i*31;R(a+9,22,1,24,'#6a6488')}
    for(const a of [18,40,150,172]){EB(x+a-4,46,9,8,'#24224a');EB(x+a-2,48,5,4,'#8a84a8')}}
  R(0,54,w,2,'#a8a0c0');R(0,56,w,h,'#3c365c');for(let i=0;i<w/9;i++)R(i*9,56,5,2,'#6a4a58');
  for(let y=61;y<h;y+=2)for(let i=0;i<w/26;i++){const x=hs(i,y)*w;R(x,y,6+hs(y,i)*12,1,hs(i+3,y)>.5?'#4c4470':'#2e2a50')}
  // cimientos viejos, una vasija celadón que nadie encontró y una siesta
  for(const [x,y,n] of [[24,74,5],[180,84,6],[318,72,6]])N(n,i=>{R(x+i*13,y+(i%2)*2,12,8,'#7c7494');R(x+i*13,y+(i%2)*2,12,1,'#a098b0')});EB(125,72,16,15,'#6c9c98');R(129,69,8,4,'#6c9c98');R(128,69,10,1,'#b0d8cc');EB(128,74,5,8,'#a0c8c0');EB(240,68,48,22,'#282448');dorm(264,87,GAT[3]);R(248,87,32,1,'#8c84a8')},
vivo(w,t){const pa=fl(t*4)%2;N(2,i=>{tamborero(i);chicas(i);fotog(i);nene(i);cometa(i);guardia(i,1);guardia(i,-1)});
  D(tamborero(pa),16,-33);const f=t%3.2<.45?1:0;D(chicas(t%3.2>2.4||f?1:0),118,-25);D(fotog(f),156,-29);
  const q=md0(t*9,120),d=q<60?1:-1,X=d>0?q:120-q;N(3,i=>D(guardia((pa+i)%2,d),198+X*.35+i*17,-37));
  for(let i=0;i<5;i++)D(farolon(rd(sin(t*1.6+i*.9)*1.4)),314+i*18-9,-86+[2,5,6,5,2][i]);
  N(16,volar);D(volar(fl(t*2.2)%16),340,-150);D(nene(fl(t*1.5)%2),399,-18)},
piezas:[{x:314,f:()=>S(80,54,()=>{ // arcón de nácar y palanquín
  R(0,26,42,28,'#3c2a4c');R(0,26,42,3,CREAM);R(0,29,42,1,'#1c1838');for(const a of [2,37])R(a,31,3,22,GK);R(3,51,36,2,'#241c3c');for(const [a,b,c] of [[12,37,'#ff90a8'],[21,41,'#90e0f0'],[30,37,'#a0e8c0']]){for(const [i,j] of [[-2,0],[2,0],[0,-2],[0,2]])R(a+i-1,b+j-1,2,2,c);P(a,b,'#fff0c0')}tl('#a0e8c0',1,8,47,14,43,22,47,30,43,35,46);R(18,48,6,4,GK);P(21,50,INK);
  R(44,6,34,44,'#c8403c');R(42,0,38,3,CREAM);R(43,3,36,4,'#2c7a68');for(let i=0;i<9;i++)R(44+i*4,4,2,2,i%2?'#ffc848':'#ff6858');R(44,7,3,41,'#8c2838');R(75,7,3,41,'#8c2838');R(49,11,24,24,'#ffe0a0');for(let i=0;i<4;i++)R(52+i*6,11,1,24,'#c87840');for(let j=0;j<4;j++)R(49,14+j*6,24,1,'#c87840');EB(56,18,10,10,'#ffe0a0');EB(57,19,8,8,'#e84858');pg('#3c70d8',57,23,65,23,63,27,59,27);
  R(48,38,26,8,'#2c7a68');for(let i=0;i<4;i++)R(50+i*6,40,4,4,i%2?'#ffc848':'#ff90a8');R(43,48,36,3,'#5a2c38');R(46,51,4,3,'#5a2c38');R(72,51,4,3,'#5a2c38')}),pl:[[0,42,28],[42,80,54]]}],
obst:[
 {b:'rl',v:32,n:8,fps:10,x:236,f:i=>memo('buk',()=>giro(8,(u,v,rr)=>{if(rr>42)return fl((Math.atan2(v,u)+PI)*3.2)%2?'#ffd050':'#d86838';const a=Math.atan2(v,u)+sqrt(rr)*.3;return ['#e84848','#3c78e0','#ffc83c'][fl((a+PI*3)/(PI*2)*3)%3]}))[i]}, // tambor buk con el samtaegeuk
 {b:'st',x:262,f:()=>S(16,15,()=>{R(0,6,16,9,'#ff5c90');R(11,6,5,9,'#d83878');R(0,6,16,2,'#ff94b8');R(6,6,4,9,'#48d0b0');pg('#48d0b0',8,6,0,0,5,0);pg('#30a890',8,6,16,0,11,0);EB(5,2,6,6,'#80f0d0');R(3,10,2,2,'#ffd050');R(12,11,2,2,'#ffd050')})}, // regalo envuelto en bojagi
 {b:'hg',x:210,y:[7,7],hb:[14,12],f:()=>S(17,46,()=>{pg('#fff0c0',2,3,5,0,12,0,15,3,13,14,4,14);pg('#ffc060',4,5,13,5,12,13,5,13);R(4,13,9,1,'#c87040');R(7,11,3,2,'#ffffff');L(8,15,8,24,'#fff0d8');R(5,24,7,2,'#ffd050');EB(1,25,15,16,'#ff5850');R(1,33,15,5,'#3c80f0');R(4,28,3,9,'#ffc0a0');R(5,41,7,2,'#ffd050');R(8,43,1,3,'#ff5850')})} // farol de seda que lleva un farolito volador
]};
SEU.esc.palacio=PA;

/* ---------- namsan: la escalinata junto a la muralla, la torre, el pabellón de ocho lados y el mirador de los candados ---------- */
const CAN=['#ff7888','#ffd060','#78d8f0','#a0e8a8','#c8a0f0','#ff9c58','#fff0e0'];
const candado=(x,y,i)=>{const c=CAN[i%7];R(x,y-2,1,2,'#c8c4d8');R(x+2,y-2,1,2,'#c8c4d8');P(x+1,y-3,'#c8c4d8');R(x,y,3,3,c);P(x+1,y+1,sh(c,.6))};
const cesped=(x,y,n,k=0)=>N(n*2,i=>{const a=x+i*1.7,h=9+hs(i,x)*12,d=hs(i,3)*5-2+k,f=i%2;tl(f?'#8c88a0':'#686884',1,a,y,a+d*.4,y-h*.6,a+d,y-h);if(f||i%4===0){const X=rd(a+d),Y=rd(y-h);N(6,j=>R(X+(j<2?2:j<4?1:0)+(k>0&&j<3?1:0),Y-5+j,j===0||j===5?1:2,1,j<3?'#fff0e4':'#d8c0c8'))}}); // pasto plateado (eoksae)
// lienzo de muralla: bloques, almenas con tapa de laja y troneras. f da la altura del piso
const muralla=(x0,x1,al,f)=>{for(let x=x0;x<x1;x+=22){const n=min(22,x1-x),b=f(x)+2,T=min(f(x+n-1),f(x))-al,q=f(x+n-1);granito(x,T,n,b-T+4,'#8e86a4',7,13);R(x,T-1,n,2,'#c0b8cc');R(x+1,T-12,n-3,11,'#847ca0');for(let j=0;j<3;j++)R(x+1,T-12+j*4,n-3,1,'#a49cb8');R(x+1+n/2-2,T-9,3,5,'#2c2c58');R(x,T-14,n-1,3,'#b8b0c4');R(x,T-11,n-1,1,'#5c5880');if(hs(x)>.55)R(x+3,T+6,7,2,'#6c8c80')}};
const pareja=n=>memo('par'+n,()=>draw(48,40,()=>{const a=n?1:0;for(const [x,o,c] of [[13,{falda:'#7c68b0',top:'#f4b0b8',largo:1,sk:2},RS],[33,{top:'#4c8c80',sk:1},AM]]){gente(x,38-(x>20?a:0),{...o,br:[[-4,13],[7,8]]});L(x+7,25-(x>20?a:0),x+9,19,MA);halo(x+9,26,8,c);EB(x+6,20,7,9,c);R(x+8,22,3,5,mix(c,'#fff8e0',.7));R(x+7,20,5,1,MA)}}));
const papa=n=>memo('papa'+n,()=>draw(38,30,()=>{gente(11,29,{top:'#c86858',bot:'#3c4478',sk:1,br:[[4,n?1:4],[8,n?2:5]]});gente(27,29,{ch:1,d:-1,falda:'#ffd070',top:'#f8f0ec',cinta:RS,tr:1,br:[[-5,n?-1:2],[-2,n?-2:1]]})}));
const alza=n=>memo('alz'+n,()=>draw(22,28,()=>gente(10,27,{d:n>1?-1:1,top:n>1?'#e8dcd0':'#6c80c0',falda:n>1?'#58a898':0,sk:2,rod:n>1,br:[[-4,n%2?0:3],[6,n%2?-1:3]]})));
const cola2=(n,c)=>memo('esp'+n+c,()=>draw(28,24,()=>{espalda(10,22,GAT[c]);L(20,17,n?24:18,n?11:10,sh(GAT[c],.3),2)}));
const NA={w:420,perfil:[[64,50,116,5]],
fondo(w){const e=NA,py=x=>-rd(perfilE(e,x)),P0=-50;
  // la ladera con su bosque de otoño y la torre arriba
  for(let x=-2;x<206;x++){const T=-34-30*sua(x/96)+rd(1.5*sin(x*.3))+(x>150?(x-150)*.3:0);R(x,T,1,py(x)-T,'#2c3c60');R(x,T,1,2,'#40587c')}
  N(26,i=>{const x=4+i*7.6,y=-30-30*sua(x/96)+hs(i,4)*8,r=8+hs(i,5)*5,c=['#3c6470','#b8884c','#34586c','#a05458','#48707c'][i%5];EB(x-r,y-r*1.3,r*2,r*1.7,sh(c,.25));EB(x-r+1,y-r*1.3,r*1.5,r,c);N(6,k=>R(x-r+2+hs(i,k)*r*1.4,y-r*1.2+hs(k,i)*r,2,1,lt(c,.25)))});
  halo(104,-140,58,'#70c8f0');torre(104,-62,132,.12);
  N(9,i=>{const x=62+i*10;EB(x-6,-66+i%3*2,13,13,['#48707c','#c0904c','#a05458'][i%3]);R(x-3,-65+i%3*2,5,1,'#e0b878')});
  muralla(0,186,22,py);
  // luces al pie de la muralla y mojón de piedra
  N(6,i=>{const x=20+i*30,y=py(x+4);halo(x,y-6,17,'#ffc070');R(x-2,y-4,5,4,'#4c4468');R(x-1,y-4,3,2,'#fff0b8')});
  pg('#8c84a0',14,2,12,-24,16,-30,40,-31,45,-26,46,2);pg('#b4acc0',14,-3,14,-23,17,-28,39,-29,43,-25,43,-3);R(12,-2,36,3,'#6c6488');txt('남산',29,-17,'#3c2c50',1,.5);
  // pabellón de ocho lados (Palgakjeong)
  {const X=228,Y=P0;R(X-41,Y-6,82,8,'#8c84a4');R(X-41,Y-6,82,1,'#d8d0dc');R(X-46,Y-2,92,3,'#a8a0b8');
    R(X-30,Y-34,60,28,'#5c3c5c');EB(X-22,Y-34,44,36,'#ffc88040');for(let i=0;i<7;i++){const x=X-31+i*9;R(x,Y-20,8,1,'#c85c50');R(x,Y-13,8,1,VD);R(x+3,Y-19,1,6,VD);R(x,Y-19,1,6,VD)}
    for(const x of [-34,-18,-1,15,31]){R(X+x,Y-34,4,28,'#c85850');R(X+x,Y-34,1,28,'#f08878');R(X+x-1,Y-8,6,2,'#d0c8d4')}
    michi(X-9,Y-6,{c:GAT[2],gat:RO,top:'#5c80c0'});michi(X+9,Y-6,{c:GAT[1],d:-1,top:'#d87888',sit:1});R(X-2,Y-13,5,1,MA);R(X,Y-12,1,6,MA);R(X-1,Y-16,3,3,'#b8e8d8');
    seda(X-26,Y-33);seda(X+25,Y-33);halo(X,Y-20,34,'#ffc070');
    techo(X,Y-36,48,25,{dan:1,r:0,s:7,c:'#5c6488'});for(const a of [-.4,.42])for(let j=0;j<24;j++){const u=(j/23)**1.6;R(X+a*48*u,Y-63+j*1.12,2,1,'#b0b4cc')}EB(X-3,Y-71,7,7,'#b8b8cc');R(X-1,Y-75,3,5,'#b8b8cc');P(X,Y-76,GK)}
  // baranda de candados
  R(270,P0-18,150,2,'#8c94b8');R(270,P0-3,150,2,'#6c7498');for(let x=272;x<420;x+=3)R(x,P0-16,1,13,'#6c7498a0');for(let y=P0-14;y<P0-3;y+=3)R(270,y,150,1,'#6c749880');for(let x=270;x<420;x+=25){R(x,P0-20,3,22,'#7c84ac');R(x,P0-21,3,1,'#d0d4e8')}
  N(150,i=>candado(271+rd(hs(i,71)*144),P0-15+rd(hs(i,72)*10),i));
  // árbol de candados
  {const X=290,Y=P0;R(X-1,Y-42,2,42,'#4c5478');for(let j=0;j<36;j++){const m=2+j*.3;R(X-m,Y-41+j,m*2,1,j%2?'#3c5c6c':'#48707c')}N(64,i=>{const j=rd(hs(i,74)**.7*34),m=2+j*.3;candado(rd(X-m+hs(i,75)*(m*2-2)),Y-40+j,i+2)});halo(X,Y-24,22,'#ffd8a0');pg('#ff7888',X-4,Y-47,X-2,Y-49,X,Y-47,X+2,Y-49,X+4,Y-47,X,Y-42)}
  // cierre: pilar con linterna
  granito(411,P0-34,9,36,'#a098b0',8,20);R(410,P0-37,11,3,'#d0c8d0');halo(415,P0-41,16);R(412,P0-44,7,7,LU);R(415,P0-44,1,7,MA);R(410,P0-46,11,2,'#a0a8c8');R(413,P0-49,5,3,'#a0a8c8');
  dorm(168,py(170)-39,GAT[4]);urraca(400,P0-20,-1);
  encima(()=>R(-24,-260,470,330,'#20286020'));
},
piso(w,h){lajas(w,h,'#a49cb4');R(0,12,w,h,'#3c3460');
  // roca y raíces del cerro
  for(let y=12;y<h;y++)for(let x=0;x<w;x+=2){const q=sin(x*.05+y*.16)+sin(x*.021-y*.09+2);if(q>.9)R(x,y,2,1,'#4c4474');else if(q<-1)R(x,y,2,1,'#302a54');}
  N(46,i=>{const x=hs(i,81)*w,y=26+hs(i,82)*(h-30),r=4+hs(i,83)*8;EB(x-r,y,r*2,r*1.1,'#5c5480');EB(x-r+1,y,r*1.6,r*.7,'#7c74a0');R(x-r*.4,y+1,r*.8,1,'#a098bc')});
  N(11,i=>{let x=10+i*39,y=12;N(16+hs(i,84)*14,j=>{R(x,y,j<8?2:1,2,'#8c6c68');y+=2;x+=rd(sin(i*2+j*.7)*1.4);if(j===7)tl('#7c5c60',1,x,y,x+6,y+5,x+7,y+11)})});
  granito(0,12,w,12,'#6c6490',6,20);
  // despensa de la ardilla y mapache coreano (neoguri) con las llaves que tira la gente
  g.save();g.translate(0,7);EB(214,20,58,28,'#241e48');EB(217,22,52,23,'#30284e');halo(243,31,15);R(242,22,1,5,MA);EB(240,26,6,8,AM);N(9,i=>{EB(220+i*3.4+(i>5?-17:0),40-(i>5?4:0),4,4,'#b8784c');R(220+i*3.4+(i>5?-17:0),40-(i>5?4:0),4,1,'#e0b080')});{const x=257,y=45;tl('#c07048',3,x+5,y-2,x+9,y-6,x+7,y-11);EB(x-4,y-8,9,8,'#c07048');EB(x-7,y-13,8,7,'#c07048');R(x-6,y-15,1,3,'#c07048');R(x-2,y-15,1,3,'#c07048');P(x-5,y-10,INK);EB(x-4,y-6,4,5,'#f0d8c0')}
g.restore();EB(330,58,66,30,'#241e48');EB(333,60,60,25,'#30284e');halo(382,70,12);EB(380,67,5,6,RS);{const x=352,y=84;EB(x-10,y-12,20,12,'#7c7088');EB(x-14,y-17,14,11,'#a898a4');EB(x-14,y-13,6,5,'#3c3454');EB(x-7,y-13,6,5,'#3c3454');P(x-11,y-11,BL);P(x-5,y-11,BL);R(x-9,y-9,3,2,INK);pg('#7c7088',x-14,y-15,x-13,y-20,x-9,y-16);pg('#7c7088',x-5,y-16,x-1,y-20,x,y-15);tl('#5c5070',4,x+8,y-4,x+14,y-6)}N(12,i=>{const x=367+hs(i,86)*18,y=80+hs(i,87)*4;EB(x,y-1,3,3,GK);R(x+3,y,4,1,GK);P(x+5,y+1,GK)});
  EB(6,52,52,24,'#241e48');dorm(34,74,GAT[2]);R(16,74,34,1,'#8c84a8');for(const [x,y] of [[140,60],[186,84],[300,36],[24,90]]){EB(x,y,3,3,GK);R(x+3,y+1,5,1,GK);P(x+6,y+2,GK)}},
vivo(w,t){N(2,i=>{pareja(i);papa(i);alza(i);alza(i+2);cola2(i,0)});FA.forEach(c=>vuela(c,2));
  {const X=70+md0(t*7,44),y=-rd(perfilE(NA,X+22));D(pareja(fl(t*3)%2),X,y-38)}
  const q=md0(t,5),a=q<1?1:0;D(papa(a),352,-79);D(alza(a),390,-77);
  N(3,i=>{const v=md0(t+i*1.7,5),x=[372,398,384][i]+sin(t+i*2)*3;if(v<4.6){g.globalAlpha=min(1,(4.6-v)*1.2);D(vuela(FA[i],2),x-19,-86-v*24-32);g.globalAlpha=1}});
  D(cola2(fl(t*1.4)%2,0),257,-72)},
piezas:[{x:303,f:()=>S(54,52,()=>{ // carrito que reparte farolitos de papel
  R(0,24,31,20,'#3c8cb8');R(0,24,31,3,CREAM);R(0,27,31,1,'#1c5078');for(let i=0;i<4;i++){const c=['#ff6c88','#ffc850','#58e0c8','#c890ff'][i];EB(2+i*7,31,6,9,c);R(3+i*7,33,2,4,'#fff4d8');R(3+i*7,30,3,1,'#5a3040')}R(0,42,31,2,'#1c5078');
  R(31,0,23,46,'#c84c58');R(29,0,27,3,CREAM);R(31,3,23,1,'#7c2038');R(33,5,19,17,'#4c2448');R(33,25,19,17,'#4c2448');for(const [a,b,c] of [[34,7,'#ffc850'],[43,7,'#ff88b0'],[34,27,'#58e0c8'],[43,27,'#ffa050']]){pg(c,a+1,b+3,a+3,b,a+5,b,a+8,b+3,a+6,b+13,a+2,b+13);R(a+3,b+5,3,7,'#fff4c8')}
  for(const x of [3,38]){EB(x,41,11,11,'#5a3040');EB(x+2,43,7,7,'#e8b060');R(x+5,43,1,7,'#5a3040');R(x+2,46,7,1,'#5a3040')}}),pl:[[0,29,28],[29,56,52]]}],
obst:[
 {b:'hp',v:24,bh:15,per:.85,n:2,x:214,hb:[14,11],f:i=>S(21,17,()=>{ // ardilla con bellota
   pg('#d85820',12,13,20,12,21,4,17,0,14,2,16,6,12,9);pg('#ff9040',14,11,18,10,18,4,16,3,17,7,13,10);EB(6,6,10,10,'#f07028');EB(1,2,10,9,'#f07028');pg('#f07028',5,4,6,0,8,3);R(2,6,2,2,INK);P(0,8,INK);EB(5,9,6,6,'#ffe8c8');R(i?3:5,15,4,2,'#d85820');R(i?12:10,15,4,2,'#d85820');EB(1,10,5,5,'#ffc850');R(1,10,5,2,'#8c4c20')})},
 {b:'st',x:252,f:()=>S(15,19,()=>{EB(0,0,15,9,'#ff3c48');R(0,4,15,13,'#ff3c48');R(11,4,4,13,'#c01c38');R(0,3,15,1,'#ff8c88');R(2,6,8,2,INK);R(2,10,8,5,CREAM);pg('#ff3c48',3,11,5,11,6,12,7,11,9,11,6,14);R(-1,17,17,2,'#8c1c34');R(2,1,5,1,'#ffb0a8')})}, // buzón rojo de cartas lentas
 {b:'fl',v:52,n:2,y:[7,9],amp:1,x:386,hb:[16,10],f:i=>S(28,17,()=>{ // barrilete escudo a ras del piso
   pg('#fff8f0',0,2,13,0,15,15,1,16);pg('#ff4858',0,2,4,1,5,16,1,16);pg('#2c7cf0',10,1,13,0,15,15,11,15);EB(4,5,7,7,'#2c2c60');EB(6,7,3,3,'#fff8f0');tl('#ff4858',2,14,4,19,i?2:5,23,i?5:2,27,i?2:5);tl('#ffd050',2,14,12,19,i?14:10,23,i?10:14,27,i?14:11)})}
]};
SEU.esc.namsan=NA;

/* ---------- cola: la muralla baja sobre la ciudad, faroles y pasto plateado. Se repite cada 240 px ---------- */
const mece=(n,k)=>memo('mec'+n+k,()=>draw(52,28,()=>cesped(8,28,10,n)));
const farq=(n,c)=>memo('faq'+n+c,()=>draw(24,28,()=>{const x=12+n,k=FA[c];halo(x,14,12,k);R(12,0,1,4,MA);R(x-3,4,7,1,MA);EB(x-6,5,13,15,k);EB(x-3,7,7,11,mix(k,'#fff8e0',.65));for(const a of [-4,0,4])R(x+a,6,1,13,sh(k,.18)+'90');R(x-3,20,7,1,MA);R(x,21,1,4,k)}));
SEU.esc.cola={w:240,
fondo(w){granito(0,-17,w,19,'#8e86a4',7,20);R(0,-20,w,4,'#c0b8cc');R(0,-17,w,1,'#5c5880');for(let x=0;x<w;x+=20)R(x+19,-20,1,3,'#8880a0');N(12,i=>R(8+i*20,-13+i%3*3,6,2,'#6c8c80'));
  for(const x of [60,180]){halo(x,-66,20);pg(LU,x-4,-70,x+5,-70,x+3,-61,x-2,-61);R(x-5,-72,11,2,'#a0a8c8');R(x-2,-74,5,2,'#a0a8c8');R(x,-70,1,9,MA);R(x-1,-58,3,60,MA);R(x-1,-58,1,60,'#b07c68');R(x-3,-2,7,3,'#5c4868');R(x-3,-60,7,2,GK)}
  for(let x=0;x<w;x++){const u=md0(x-60,120)/120;P(x,-59+rd(4*u*(1-u)*7),'#9c8098')}
  for(const [x,n] of [[4,7],[84,8],[146,6],[214,7]])cesped(x,0,n);
  dorm(118,-19,GAT[0]);espalda(38,-19,GAT[4]);espalda(200,-19,GAT[2]);urraca(158,-20);
  encima(()=>R(-24,-200,290,210,'#20286024'))},
piso(w,h){lajas(w,h,'#a49cb4');granito(0,12,w,12,'#6c6490',6,20);R(0,24,w,h,'#3c3460');for(let y=24;y<h;y++)for(let x=0;x<w;x+=2){const q=sin(x*PI/60+y*.2)+sin(x*PI/40-y*.11);if(q>1)R(x,y,2,1,'#4c4474');else if(q<-1.1)R(x,y,2,1,'#302a54')}
  N(16,i=>{const x=8+i*14,y=30+hs(i,91)*(h-40),r=3+hs(i,92)*5;EB(x-r,y,r*2,r*1.1,'#5c5480');EB(x-r+1,y,r*1.6,r*.6,'#8078a4')});N(6,i=>{let x=16+i*40,y=24;N(14,j=>{R(x,y,1,2,'#8c6c68');y+=2;x+=rd(sin(i*2+j*.7)*1.3)})});
  EB(92,42,54,24,'#241e48');EB(95,44,48,20,'#30284e');halo(134,54,10);EB(132,51,5,6,AM);dorm(114,64,GAT[1])},
vivo(w,t){N(3,n=>{mece(n-1,0);N(4,c=>farq(n-1,c))});
  N(4,i=>{const x=[20,100,140,220][i],u=md0(x-60,120)/120;D(farq(rd(sin(t*1.5+i)*1.3),i),x-12,-59+4*u*(1-u)*7)});
  for(const [x,f] of [[58,0],[168,1.5]])D(mece(rd(sin(t*1.2+f)),0),x,-28)}
};
}
/* Seúl: la callecita de Bukchon, el arroyo Cheonggyecheon y el taller de los faroles */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),po=(k,w,h,f)=>memo(k,()=>draw(w,h,f)),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},E=EB;
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.3)*43758.5453;return q-fl(q)};
const pr=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(pr(l),c),tl=(c,k,...l)=>TL(pr(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),so=(c,k=.25)=>mix(c,'#2c2a60',k),ai=(c,k=.14)=>mix(c,'#8088c0',k);
const T0='#949cbc',T1='#6a7092',T2='#4e5478',T3='#383a60',MA='#8a5644',MB='#b07a58',MC='#523448',CL='#dcd2e6',CS='#b0a6cc',LU='#ffdc98',AM='#ffb860',RO='#ff90a8',CE='#90e0f0',ME='#a0e8b8',VE='#3f8a78',RJ='#c8504a',HO='#3a305c',PI1='#a8a0b0',PI2='#8c86a0',PI3='#6e6a8c',ZZ='#fff6ea',P0='#c8c0cc',P4='#ffc070',W1='#c08a60',M1='#5a3a48',M2='#3a2c44',M3='#8c5a4c',V1='#c8c0d0',V2='#ffffff',V3='#ffd890',P5='#ff8030',O1='#fff4e0',O2='#f0c8a8',P6='#f4e6d0',O3='#ffc040',M4='#ffd0a0',O4='#b4acc4',R1='#7c769c',R2='#e8506a',B1='#c08468',B2='#8c84a0',QA='#7a84bc',QB='#c4bed0',QC='#b8aeb8',QD='#5e5678',QE='#5a80c8',QF='#e8c8a0',QG='#94685c',QH='#c8946c',QI='#34264a',QJ='#c8b8a8',QK='#4a9a70',QL='#fff4c8',QM='#e8705c',QN='#a8604c',QO='#e0b888',QP='#ff7c74',QQ='#54466c',QR='#5c8c84',QS='#7aa890',QT='#a8c0f0',QU='#ff6080',QV='#a87058',QW='#a4664e',QX='#7a4a50',QY='#6a4050',QZ='#d8a070';
// luz de farol: tres discos de aire tibio
const halo=(x,y,r,c='#ffc878')=>{for(const [k,a] of [[1,'14'],[.68,'1c'],[.4,'30']])E(x-r*k,y-r*k,r*k*2,r*k*2,c+a)};
/* ---------- hanok ---------- */
// techo de tejas grises: x = borde izquierdo, y = línea del alero, w y h; las puntas se levantan. o.k = ancho de la cumbrera (1 = dos aguas)
const techo=(x,y,w,h,o={})=>{const kc=o.k??.66,a=o.a||0,c=w/2,t=[T0,T1,T2,T3].map(q=>a?mix(q,QA,a):q),al=o.al??7;
for(let i=0;i<w;i++){const u=abs(i+.5-c)/c,le=al*u**3.2,q=u>kc?(u-kc)/(1-kc):0,yr=y-h-3*min(u/kc,1)**3,top=q?yr+3+(y-le-yr-3)*(1-(1-q)**1.9):yr,b=y-le,m=i%4;
if(b-top<1)continue;R(x+i,top,1,b-top,[t[0],t[1],t[3],t[2]][m]);
for(let j=top+3+(m===2?2:0);j<b-1;j+=4)P(x+i,j,m===2?t[2]:m===0?t[1]:t[2]);
if(q){R(x+i,top-2,1,3,t[1]);P(x+i,top-2,t[0])}else{R(x+i,top-3,1,4,t[2]);P(x+i,top-3,t[0]);if(i%3)P(x+i,top-1,a?mix(CL,QA,a+.2):'#c8c4dc')}
R(x+i,b,1,2,m<2?t[0]:t[3]);if(m===1)P(x+i,b+1,t[2]);R(x+i,b+2,1,1,T3);R(x+i,b+3,1,2,m<2?(o.v||mix(MB,QA,a)):so(MC,.2));R(x+i,b+5,1,1,T3)}
for(const s of [-1,1]){const p=c+s*(c*kc);R(x+p-(s<0?0:3),y-h-8,3,5,t[1]);R(x+p-(s<0?0:3),y-h-8,3,1,t[0])}};
// ventana de papel con rejilla de madera
const vent=(x,y,w,h,l=1,o={})=>{const c=l?LU:'#9a94c4',m=o.m||MA;R(x-2,y-2,w+4,h+4,so(m,.25));R(x-2,y-2,w+4,1,MB);R(x,y,w,h,c);if(l)R(x,y+h*.6,w,h*.4,'#ffcf88');if(o.f)o.f(x,y);for(let i=3;i<w;i+=4)R(x+i,y,1,h,m);R(x,y+2,w,1,m);R(x,y+h-4,w,1,m);R(x,y+rd(h/2)-1,w,1,m);if(o.p)R(x+w/2-1,y,2,h,so(m,.2))};
// pared a la calle: sillares con junta blanca, ladrillo gris y revoque
const pared=(x,y,w,h,o={})=>{const p=o.p??12,b=o.b??9;R(x,y-h,w,h,CL);R(x,y-h,w,5,CS);N(w*h/160,i=>R(x+hs(i,x)*(w-8),y-h+7+hs(i,x+1)*(h-p-b-9),4+hs(i,3)*5,1,i%2?CS:'#ece4f2'));
R(x,y-p-b,w,b,'#a8a4bc');for(let j=0;j<b;j+=3)for(let i=-(j%2)*4;i<w;i+=8){const q=max(0,i);R(x+q,y-p-b+j,min(w,i+7)-q,2,hs(i,j+x)>.5?'#6c7094':'#7c7ea2')}
R(x,y-p,w,p,QB);for(let j=0;j<p;j+=6)for(let i=-(j%4)*2;i<w;i+=9){const q=max(0,i),n=min(w,i+8)-q;R(x+q,y-p+j,n,5,[PI1,PI2,QC][fl(hs(i,j+x+1)*3)]);R(x+q,y-p+j+4,n,1,PI3)}
for(let i=0;i<=w;i+=o.q||w){const a=min(x+w-4,x+i);R(a,y-h,4,h-p,MA);R(a,y-h,1,h-p,MB);R(a+3,y-h,1,h-p,MC)}R(x,y-h,w,4,MA);R(x,y-h+4,w,1,MC);R(x,y-h,w,1,MC)};
const onggi=(x,y,h,c='#8a5444')=>{const w=rd(h*.86);E(x-w/2,y-h+2,w,h*.78,c);pg(c,x-w/2+.5,y-h*.55,x+w/2,y-h*.55,x+w*.28,y,x-w*.28,y);E(x+w*.1,y-h+3,w*.36,h*.7,so(c,.3));E(x-w*.36,y-h*.8,w*.2,h*.4,lt(c,.32));R(x-w/2+1,y-h*.5,w-2,1,lt(c,.14));E(x-w*.36,y-h-1,w*.72,5,so(c,.2));R(x-w*.3,y-h-1,w*.6,1,lt(c,.4));R(x-1,y-h-3,3,2,c)};
// farolito de seda azul y rojo, con su borla
const faro=(x,y,c=RJ,d='#4a6ac0')=>{R(x,y,1,3,MC);R(x-2,y+3,5,1,GOLD);E(x-4,y+3,9,11,c);R(x-4,y+8,9,3,lt(c,.45));E(x-4,y+9,9,6,d);R(x-2,y+5,2,8,'#fff0c890');R(x-2,y+14,5,1,GOLD);R(x,y+15,1,4,c)};
/* ---------- vecinos ---------- */
const GC=['#e8985c','#8c88a4','#f0e4d8',QD,'#d4ac88'],ga=k=>ai(GC[k%5],.1);
const dorm=(x,y,k=0,d=1)=>{const c=ga(k),F=(a,b,w,h,q)=>E(d>0?x+a:x-a-w,y+b,w,h,q);F(-9,-8,18,8,c);F(-5,-8,10,3,lt(c,.22));F(-4,-3,13,3,so(c));F(4,-9,8,8,c);for(const a of [5,9])pg(c,x+d*a-1,y-6,x+d*a+(a>5?1:0),y-12,x+d*a+3,y-6);R(d>0?x+6:x-8,y-5,2,1,INK);R(d>0?x+9:x-11,y-5,2,1,INK);N(3,i=>F(-7+i*4,-8,2,4,so(c,.22)))};
const cara=(x,y,k,o={})=>{const c=ga(k),l=lt(c,.4),e=o.d||0;for(const s of [-1,1]){pg(c,x+s*6+.5,y+5,x+s*6+.5,y-3,x+.5+s*1,y+1);P(x+s*4,y+1,'#f0a0a8')}E(x-6,y,13,11,c);E(x-3+e,y+6,7,4,l);if(k%5<2)for(const a of [-2,0,2])R(x+a,y,1,2,so(c,.35));if(o.z){R(x-4+e,y+5,3,1,INK);R(x+2+e,y+5,3,1,INK)}else for(const a of [-3,3])R(x+a+e,y+4,1,2,INK);P(x+e,y+6,'#e87a8a')};
// michi de pie, vestido: br = manos [izq, der] respecto de los pies
const mi=(x,y,k=0,o={})=>{const c=ga(k),t=ai(o.t||RJ,.06),b=o.b||so(t,.35);tl(c,2,x-3,y-4,x-7,y-4,x-8,y-9);for(const a of [-3,1]){R(x+a,y-5,3,5,b);R(x+a,y-1,3,1,c)}E(x-5,y-13,11,10,t);if(o.fa)pg(ai(o.fa,.06),x-4,y-9,x+5,y-9,x+7,y-1,x-6,y-1);if(o.de)R(x-3,y-10,7,7,o.de);cara(x,y-21,k,o);if(o.g)o.g(x,y-21);(o.br||[[-6,-6],[6,-6]]).forEach((m,i)=>{L(x+(i?4:-5),y-10,x+m[0],y+m[1],so(t,.14),2);R(x+m[0],y+m[1],2,2,c)})};
const sent=(x,y,k=0,o={})=>{const c=ga(k);tl(c,2,x+4,y-1,x+8,y-2,x+8,y-7);E(x-5,y-11,11,12,c);E(x-3,y-8,6,8,lt(c,.35));cara(x,y-20,k,o)};
// persona de 21 px. f = pollera de hanbok, ro = rodete, tr = trenza con cinta
const ge=(x,y,o={})=>{const d=o.d||1,s=o.s||O2,t=ai(o.t||RJ,.08),h=o.h||M2,F=(a,b,w,q,c)=>R(d>0?x+a:x-a-w+1,y+b,w,q,c);
if(o.f){const c=ai(o.f,.06);pg(c,x-2,y-12,x+3,y-12,x+7,y-1,x-6,y-1);R(x-6,y-1,13,1,so(c,.2));for(const a of [-3,0,3])L(x+a*.3,y-10,x+a,y-2,so(c,.14))}else{F(-3,-8,3,7,o.b||'#5a5a8a');F(1,-8,3,7,o.b||'#5a5a8a');F(-3,-1,3,1,ZZ);F(1,-1,3,1,ZZ)}
F(-3,-15,7,o.f?5:8,t);F(-3,-15,1,o.f?5:8,so(t,.3));if(o.mo)F(1,-13,1,6,o.mo);if(o.de)F(-1,-12,5,9,o.de);E(x-3,y-21,7,7,s);F(-3,-21,7,2,h);F(-3,-20,2,4,h);F(1,-18,1,1,INK);F(3,-18,1,1,INK);if(o.r)F(1,-16,2,1,'#b84a5a');if(o.ro)E(x-d*3-2,y-20,5,5,h);if(o.tr){F(-4,-18,2,8,h);F(-4,-11,2,3,'#f05a6a')}if(o.g)o.g(x,y);
(o.br||[[-4,-8],[4,-8]]).forEach((m,i)=>{L(x+(i?3:-3),y-14,x+m[0],y+m[1],so(t,i?.06:.24),2);R(x+m[0],y+m[1],2,2,s)})};
const urraca=(x,y,d=1,k=0)=>{const F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w,y+b,w,h,c);F(-10,-4-k*2,7,2,'#3a5a9a');E(x-4,y-7,9,6,'#5c5c9c');F(-2,-4,5,3,ZZ);F(2,-9,4,4,'#5c5c9c');F(6,-7,2,1,'#6a6480');P(x+d*4,y-8,ZZ);F(-3,-6,4,2,QE);F(0,-1,1,1,INK);F(2,-1,1,1,INK)};
// piso: filo claro, losas y lo que haya debajo
const filo=(w,c=[ZZ,'#dcd4e4','#a49cb8'])=>c.forEach((q,i)=>R(0,i,w,1,q));
const tabla=(x,y,w)=>{R(x,y,w,1,CREAM);R(x,y+1,w,2,'#e0a868')};
const piedras=(w,y0,y1,cs,m,s=1)=>{R(0,y0,w,y1-y0,m);for(let y=y0,j=0;y<y1;j++){const h=5+fl(hs(j,s)*4);for(let x=-hs(j,s+1)*10,i=0;x<w;i++){const a=8+hs(i,j+s)*10,c=cs[fl(hs(i,j*3+s)*cs.length)],q=max(0,x),n=min(w,x+a-1)-q,t=min(h-1,y1-y);R(q,y,n,t,c);R(q+1,y,n-2,1,lt(c,.22));R(q,y+t-1,n,1,so(c,.22));P(q,y,m);P(q+n-1,y,m);x+=a}y+=h}};

/* ============ 1. BUKCHON: la callecita de hanoks que sube, el patio de las tinajas y el pedido de silencio ============ */
const eB={w:420,perfil:[[120,36,80],[312,-20,48]],
fondo(w){const py=x=>-rd(perfilE(eB,x)),Y=-36,Z=-16;
// la hilera de techos de más arriba, en el aire
techo(96,-104,86,16,{a:.55});R(104,-98,70,60,'#7c80b2');techo(176,-116,70,15,{a:.62});R(184,-110,54,60,'#8084b6');techo(292,-98,84,15,{a:.55});R(300,-92,68,90,'#7c80b2');
N(4,i=>R(114+i*15,-94,6,7,QF));N(3,i=>R(192+i*15,-107,6,7,'#e0c0a4'));N(4,i=>R(310+i*13,-88,6,7,QF));
for(const x of [300,321,343])R(x,-92,3,44,'#686ca2');R(300,-70,62,2,'#686ca2');for(const x of [305,326,346]){R(x,-66,14,12,x===326?'#8c90c0':'#e0c0a4');for(const a of [4,9])R(x+a,-66,1,12,'#686ca2');R(x,-61,14,1,'#686ca2')}R(300,-46,68,46,'#8a8cba');for(let j=0;j<7;j++)N(8,i=>R(300+i*9-j%2*4+(i?0:4),-45+j*6,8,5,hs(i,j+90)>.5?'#9498c4':'#8084b4'));techito(299,-46,66);
// ginkgo detrás de la primera casa
ginkgo(92,-52,48,1);
// la casa grande con su portón de aldabas
pared(0,0,118,54,{q:39});techo(-2,-52,122,27);
vent(66,-42,18,15,1,{f:(x,y)=>{E(x+5,y+3,7,7,W1);pg(W1,x+5,y+5,x+5,y,x+8,y+3);pg(W1,x+9,y+3,x+12,y,x+12,y+5);R(x+4,y+9,9,6,W1)}});vent(94,-42,16,15);
R(6,-64,54,64,MC);R(6,-64,5,64,MA);R(55,-64,5,64,MA);R(6,-64,1,64,MB);R(55,-64,1,64,MB);R(6,-46,54,5,MA);R(6,-46,54,1,MB);R(12,-58,42,11,CS);N(9,i=>R(14+i*4.6,-58,1,11,MA));
techo(-1,-64,68,20,{k:.8,al:6});
for(const x of [12,33]){R(x,-41,21,40,x<20?'#9a6450':M3);N(4,i=>R(x+i*5,-41,1,40,'#6a4048'));for(const y of [-35,-10]){R(x,y,21,3,M1);N(4,i=>P(x+2+i*5,y+1,GOLD))}}R(32,-41,2,40,MC);
for(const x of [27,38]){E(x-3,-25,7,7,GOLD);E(x-1,-23,3,3,'#7a4a44');E(x-2,-21,5,6,'#d89a40');E(x-1,-20,3,4,M3)} // aldabas
pg('#c8b0a8',20,-51,33,-64,46,-51,33,-38);pg(ZZ,21,-51,33,-63,45,-51,33,-39);txt('복',33.5,-53.5,M2,1,.5);
R(4,-3,58,3,PI1);R(4,-3,58,1,P0);
// casas pegadas que suben con la calle
for(const [x,q,l] of [[120,1,0],[161,0,1]]){const b=py(x+40),f=py(x);pared(x,b,40,44);for(let i=0;i<40;i++){const y=py(x+i);R(x+i,b-1,1,y-b+2,i%9===8?QB:[PI1,PI2,QC][fl(hs(fl(i/9),x)*3)]);if((y-b)>6)R(x+i,b+5,1,1,QB)}
if(q)vent(x+12,b-36,16,13,1,{f:(a,c)=>{R(a+6,c+4,5,5,W1);R(a+5,c+9,7,4,W1)}});else{R(x+20,b-31,16,31,MC);R(x+21,b-30,7,30,'#6a8a94');R(x+28,b-30,7,30,'#5a7a88');P(x+26,b-14,GOLD);P(x+29,b-14,GOLD);R(x+5,b-35,13,15,MC);R(x+6,b-34,11,13,ZZ);txt('책',x+7,b-30,'#5a4a70');for(const [a,c] of [[5,RJ],[8,ME],[11,AM],[14,CE]])R(x+a,b-9,3,9,ai(c,.25));R(x+4,b,15,1,MA)}
techo(x-2,b-43,45,17,{k:1,al:4});}
R(126,-56,27,16,M1);R(127,-55,25,14,'#3f6a88');txt('북촌',129.5,-51,ZZ);
// el patio: la casa de adentro, el murito con tejas, las tinajas y el caqui
{R(204,Y-50,96,50,ai(CL,.2));for(const x of [204,235,266,296])R(x,Y-50,4,50,ai(MA,.2));R(204,Y-50,96,4,ai(MA,.2));vent(211,Y-42,20,20,1,{m:QG,p:1});vent(242,Y-42,20,20,1,{m:QG,p:1,f:(x,y)=>{E(x+7,y+6,6,6,QH);R(x+5,y+12,10,8,QH);R(x+15,y+13,4,1,QH)}});vent(273,Y-42,20,20,0,{m:QG});techo(198,Y-48,110,25,{a:.18})}
R(200,Y-20,112,20,V1);for(let j=0;j<3;j++)N(13,i=>E(200+i*9-j%2*4+(i?0:4),Y-19+j*6,9,7,[PI1,PI2,'#b4a8ac'][fl(hs(i,j+60)*3)]));techito(200,Y-20,112);
caqui(250,Y);
R(258,Y-6,52,6,PI2);R(258,Y-6,52,1,P0);N(6,i=>R(264+i*9,Y-5,1,5,PI3));
for(const [x,h,c] of [[266,19,'#74506a'],[284,21,'#6c4a62'],[302,18,'#74506a']])onggi(x,Y-6,h,c);for(const [x,h,c] of [[261,9,'#b87854'],[275,11,'#c08058'],[294,12,'#b06c50'],[308,8,'#c08058']])onggi(x,Y-3,h,c);dorm(284,Y-27,0);
// bajada: el ginkgo grande y la casita de té
ginkgo(342,py(342),92,2);
pared(360,Z,60,48,{p:10,b:7});R(384,Z-32,22,32,MC);R(386,Z-30,18,29,LU);R(386,Z-12,18,11,'#ffc880');for(let i=0;i<18;i+=4)R(386+i,Z-30,1,29,MA);R(386,Z-22,18,1,MA);R(386,Z-13,18,1,MA);R(394,Z-30,2,29,MA);
techo(354,Z-46,66,23);R(365,Z-39,15,16,M1);R(366,Z-38,13,14,P6);txt('차',367.5,Z-34,'#5a7a60');faro(411,Z-40,AM,RO);
R(410,Z-14,10,14,PI1);R(409,Z-16,11,3,P0);R(410,Z-6,10,1,PI3);
// pedido de silencio: un michi con el dedo en la boca
{const x=318,y=py(x);R(x-1,y-26,3,28,MA);R(x-13,y-50,27,26,MC);R(x-12,y-49,25,24,'#f4e8d8');for(const s of [-1,1]){pg('#7c78a0',x+s*8+.5,y-38,x+s*8+.5,y-49,x+.5+s*1,y-43);R(x+s*4-1,y-40,2,3,INK);P(x+s*4-1,y-40,ZZ)}E(x-8,y-45,17,14,'#7c78a0');for(const s of [-1,1])R(x+s*4-(s<0?1:0),y-40,2,3,INK);E(x-4,y-36,9,5,'#c8c4dc');R(x-1,y-36,3,1,'#e87a8a');R(x-1,y-37,3,11,INK);R(x,y-37,1,10,ZZ);E(x-4,y-31,9,7,ZZ);R(x-4,y-26,9,2,ZZ);for(const s of [-1,1])tl(RJ,1,x+s*9,y-29,x+s*11,y-31,x+s*9,y-33)}
for(const [x,y] of [[88,-30],[180,-58]])halo(x,y,26);halo(251,Y-32,30);halo(395,Z-18,30);
for(let i=0;i<w;i++)R(i,py(i)-26,1,26,'#8088c816');
N(40,i=>{const x=300+hs(i,81)*80,y=py(x);R(x,y-1-hs(i,82)*2,2,1,i%3?'#f0c048':'#d8983c')})},
piso(w,h){filo(w);R(0,3,w,7,'#8c86a4');for(let i=0;i<w;i+=14){R(i,3,13,6,i%28?'#a49cb4':'#988fa8');R(i,3,13,1,'#bcb4c8')}piedras(w,10,24,[PI1,PI2,'#9a909c','#847c98'],'#5a5478',3);
R(0,24,w,h,'#5c4458');for(let i=0;i<w;i++){const a=26+2*sin(i*.12)+hs(i)*2;R(i,24,1,a-24,'#46345a');R(i,56+4*sin(i*.05),1,h,'#4c3854');R(i,86+5*sin(i*.04+1),1,h,'#3e3050')}N(w/3,i=>{const x=hs(i,21)*w,y=28+hs(i,22)*(h-34);R(x,y,3+hs(i,23)*5,1+i%2,i%3?'#6e5264':'#806474')});
N(9,i=>{const x=128+i*9+hs(i,24)*4;tl('#7c5c5c',1,x,24,x+3-hs(i,25)*8,36+hs(i,26)*14,x+hs(i,27)*10-5,48+hs(i,28)*20)});
// tinajas de kimchi enterradas: así pasan el invierno
const tin=(x,k)=>{E(x-13,18,26,7,'#46345a');E(x-13,22,26,36,'#8a5444');E(x-10,24,20,31,QI);E(x-9,34,18,20,k?'#e8d8c0':'#d8584a');N(9,i=>{const a=x-7+i%3*5,b=36+fl(i/3)*6;E(a,b,5,5,k?'#f8f0e0':'#f0805a');P(a+2,b+1,k?'#8ac088':'#fff0c0')});R(x-10,30,20,1,'#6a5480');E(x-9,16,18,5,'#a06448');R(x-6,16,12,1,'#d09a78');R(x-1,14,3,2,'#a06448');R(x-12,30,2,14,'#c08a70')};
tin(40,0);tin(72,1);tin(226,0);tin(258,0);tin(290,1);
E(232,64,62,28,QI);halo(262,72,14);R(262,65,1,5,MB);E(260,69,5,5,LU);R(250,82,24,2,MB);R(253,84,2,5,MC);R(269,84,2,5,MC);E(256,79,6,3,ZZ);E(263,79,6,3,ZZ);R(240,89,46,1,'#806474');for(const [x,d,c] of [[244,1,'#b8a8b8'],[281,-1,'#d0a888']]){E(x-4,81,8,8,c);E(x-3+d,76,7,6,c);E(x-4,74,4,4,lt(c,.2));E(x+1,74,4,4,lt(c,.2));P(x+d*2,78,INK);P(x+d*4,79,'#f08090');tl(c,1,x-d*4,87,x-d*8,86,x-d*9,82)} // ratones a la mesa
R(28,76,22,12,'#7a4a44');R(28,76,22,2,'#b07a58');R(38,79,3,4,GOLD);N(5,i=>{E(62+i*5,82+i%2*3,6,6,'#c89a50');R(64+i*5,84+i%2*3,2,2,QI)}); // cofrecito y monedas viejas
dorm(386,46,1);E(370,30,34,18,QI);dorm(386,47,1);R(372,47,30,2,'#806474');txt('Z',399,33,'#b8b0d8')},
vivo(w,t){const q=fl(t*2)%2,n=fl(t*4)%4,Y=-36;
// la abuela barre hojas de ginkgo
D(po('ab'+q,44,32,()=>{ge(26,30,{d:-1,t:'#f0b8c0',f:'#6a80b8',ro:1,h:'#d8d4e4',r:1,br:[[-6,-9],[-3,-12]]});L(26,12,10+q*4,27,'#c89868',1);pg('#e8c078',9+q*4,24,14+q*4,26,12+q*5,31,3+q*5,31);N(5,i=>R(1+i*3-q*(i%2),29+i%2,2,1,'#f0c048'))}),Y?288:0,Y-31+1);
D(po('ur'+(n%4===1),26,14,()=>urraca(13,13,-1,n%4===1?1:0)),229,-137);
// barrilete escudo desde la cumbrera
D(po('mk',24,24,()=>mi(12,23,1,{t:QE,b:ZZ,d:1,br:[[-6,-8],[8,-13]]})),38,-107);
{const vu=n=>po('vu'+n,60,60,()=>{const a=n*PI/8,x=43+rd(6*sin(a)),y=16+rd(4*sin(a*2));L(4,58,x,y+10,'#e8e0f0');g.save();g.translate(x-8,y-10);R(0,0,17,20,ZZ);R(0,0,17,5,'#4a6ac0');R(0,15,17,5,RJ);E(6,1,5,3,GOLD);L(0,0,16,19,QJ);L(16,0,0,19,QJ);E(5,6,7,7,'#6a78b8');g.restore();L(x-6,y+10,x-8+rd(2*sin(a*3)),y+18,RO);L(x+6,y+10,x+5+rd(2*sin(a*3+1)),y+18,CE)});N(16,vu);D(vu(fl(t*2.4)%16),55,-156)}
N(7,i=>{const u=(t*.09+i*.143)%1,x=312+hs(i,70)*50+sin(t*1.3+i*2)*6;R(x,-118+u*(92+perfilE(eB,x)*-1+16),2,sin(t*4+i)>0?1:2,i%3?'#ffd860':'#e8a840')});
D(po('te'+q,30,24,()=>{sent(9,23,2,{z:q,d:1});R(18,15,8,1,MA);R(21,16,2,7,MA);R(20,11,4,4,ME);R(21,7-q,1,3,'#ffffff90')}),358,-16-23);
D(po('fa'+n,24,22,()=>{const s=[-1,0,1,0][n];faro(12+s,1,RO,P4)}),144,-66+0)},
piezas:[{x:64,f:()=>S(54,46,()=>{ // tarima de madera con el arcón de las mantas
tabla(0,22,54);R(1,25,52,4,'#b06a3c');R(1,28,52,1,'#7a4030');for(const x of [3,25,46]){R(x,29,5,17,'#a05c38');R(x,29,1,17,'#d89058')}R(3,38,48,2,'#7a4030');
R(9,3,38,19,'#c84a48');R(9,3,38,2,'#f07a68');R(43,3,4,19,'#8c3048');tabla(7,0,42);R(26,5,1,17,'#8c3048');for(const x of [12,32])E(x,8,10,10,GOLD);for(const x of [14,34])E(x,10,6,6,'#c84a48');R(24,10,5,6,GOLD);P(26,13,INK);for(const [x,y] of [[9,5],[43,5],[9,18],[43,18]])R(x,y,4,4,GOLD)}),pl:[[0,54,24],[8,48,46]]},
{x:206,f:()=>S(40,30,()=>{ // murito de ladrillo con flores
tabla(0,0,40);R(1,3,38,4,'#5a6a98');N(10,i=>{E(i*4-1,3,4,5,'#8c9ac8');P(i*4+1,4,'#c8d0f0')});R(3,8,34,22,'#d87a58');for(let j=0;j<22;j+=4)N(6,i=>R(3+(i*7+(j%8?3:0))%34,8+j,1,3,'#a84c48'));for(let j=3;j<22;j+=4)R(3,8+j,34,1,'#a84c48');R(8,11,24,14,'#fff0d8');tl(QK,1,20,25,20,17);E(16,13,9,7,'#ff7a9a');E(19,15,3,3,GOLD);E(12,18,6,4,QK);E(23,18,6,4,QK)}),pl:[[0,40,30]]}],
obst:[{b:'st',x:42,f:()=>S(15,17,()=>{E(0,3,15,12,'#c8602c');pg('#c8602c',1,9,14,9,11,17,4,17);E(9,5,5,9,'#8c3830');E(2,5,3,6,'#ffb070');R(1,9,13,1,'#ffd070');E(2,0,11,5,'#e88840');R(4,0,7,1,'#ffd8a0');R(6,-1,3,2,'#e88840')})},
{b:'rl',v:34,x:160,n:8,fps:9,f:i=>memo('caq',()=>giro(7,(u,v,r)=>v<-3&&abs(u)<5?(abs(u)<2&&v<-5?'#7a5030':'#4aa858'):(u===3&&v>0)?'#e85a20':r>42?'#f07820':'#ff9830'))[i]},
{b:'fl',v:54,n:2,fps:7,y:[8,9],amp:1,x:266,f:i=>S(26,15,()=>{R(17,8,9,3,'#3a70d8');E(5,5,14,8,'#30305c');E(7,8,9,5,V2);E(1,3,8,8,'#30305c');R(-1,7,3,2,O3);R(3,5,2,2,V2);P(3,6,INK);pg('#4a90f0',8,7,16,7,i?17:18,i?14:-1,i?13:13,i?15:0);pg(V2,10,7,14,7,i?14:15,i?12:3,12,i?12:3)})}]};
// de noche las paredes se apagan y las ventanas no: una silueta horneada, con más fuerza según av
{const v0=eB.vivo;eB.vivo=(w,t)=>{const c=memo('noche',()=>draw(w+48,220,()=>{g.translate(24,180);eB.fondo(w);const q=g.getImageData(0,0,w+48,220),d=q.data;for(let i=0;i<d.length;i+=4){const l=d[i]>205&&d[i+2]<d[i]-38;if(l)d[i+3]=0;else if(d[i+3]){d[i]=22;d[i+1]=24;d[i+2]=78}}g.putImageData(q,0,0);
g.globalCompositeOperation='destination-out';for(let x=-24;x<w+24;x++)R(x,-rd(perfilE(eB,clamp(x,0,w)+.5)),1,60,INK);eB.piezas.forEach(p=>{const s=p.f();g.drawImage(s,p.x,1-s.height-rd(perfilE(eB,p.x+s.width/2)))});g.globalCompositeOperation='source-over'})),k=clamp(((SEU.av||0)-.3)/.5,0,1)*.36;if(k>.02){const o=g.globalAlpha;g.globalAlpha=o*k;g.drawImage(c,-24,-180);g.globalAlpha=o}v0(w,t)}}
SEU.esc.bukchon=eB;
/* ============ 2. ARROYO: Cheonggyecheon hundido en la ciudad, el puente de cinco arcos y los faroles grandes del festival sobre el agua ============ */
const papel=(c,k)=>mix(c,QL,k);
// armazón de alambre sobre papel encendido: f pinta el papel, y encima van las varillas
const barco=()=>draw(76,72,()=>{const h=QM,v=V3;R(26,8,2,46,QN);R(50,16,2,38,QN);
for(const [x,y,w,q] of [[14,8,26,36],[42,16,20,28]]){pg(v,x+3,y,x+w-2,y+3,x+w,y+q,x,y+q-2);pg('#fff2c0',x+7,y+6,x+w-6,y+8,x+w-6,y+q-7,x+5,y+q-8);for(let j=7;j<q;j+=7)L(x+1,y+j,x+w-1,y+j+1,'#d89058');L(x+w/2,y+2,x+w/2,y+q-2,'#e0a468')}
pg(h,2,46,12,52,60,52,72,42,64,66,14,66);pg('#ffa07c',10,55,62,55,59,62,16,62);pg(M4,20,57,54,57,52,60,22,60);for(let i=14;i<66;i+=8)L(i,53,i+1,65,'#b84c50');tl(GOLD,2,3,46,12,52,60,52,71,43);R(14,65,50,2,'#b84c50');N(5,i=>E(17+i*9,54,5,5,'#fff0b0'));pg(RJ,28,2,40,5,28,9);R(27,1,1,9,QN)});
const grulla=()=>draw(66,66,()=>{const w='#fff6e4',s='#c8d4f4',b='#4a4a88';const ala=(o,c,e)=>{pg(c,18+o,48,8+o,34,1+o,18,2+o,5,9+o,3,17+o,9,24+o,18,31+o,30,36+o,46);N(6,i=>{const x=2+i*4.4+o,y=6+i*3.2+(i<1?0:-3);pg(b,x-1,y+9,x-2,y,x+2,y-3,x+4,y+4);L(x+2,y+7,20+o+i*2,42,e)})};ala(9,s,'#9aa4d8');ala(0,w,QF);
E(16,38,34,18,w);E(22,42,24,10,'#ffe8b0');pg(b,18,44,6,52,4,58,22,52);tl(w,5,46,46,54,36,50,24,52,16);tl(b,3,52,34,49,25,51,18);E(47,9,11,10,w);R(49,8,7,3,'#f0585c');pg('#ffc060',57,13,65,16,57,17);R(54,13,2,2,INK);for(let i=20;i<46;i+=6)L(i,40,i-1,54,QO);L(18,47,48,47,QO);
E(14,54,38,8,'#58b090');N(7,i=>pg(i%2?RO:'#ffb8c4',13+i*5,60,16+i*5,51,20+i*5,60))});
const carpa=()=>draw(72,52,()=>{const c='#ff9a6c';pg(QP,50,26,70,4,66,24,71,46,50,32);for(const [x,y] of [[66,10],[65,24],[67,40]])L(52,28,x,y,M4);pg(QP,22,14,34,1,46,14);for(const x of [28,34,40])L(x,14,34,3,M4);E(4,10,52,34,c);E(8,16,44,24,'#ffc488');E(12,24,36,14,'#ffe8b0');
for(let j=0;j<4;j++)N(5,i=>{const x=22+i*7+(j%2)*3,y=15+j*6;if(x<50)tl(QM,1,x,y,x+3,y+2,x+3,y+4,x,y+6)});E(4,14,18,26,'#ffb080');L(20,15,22,38,QM);E(9,19,8,8,ZZ);E(11,21,4,5,INK);P(12,21,ZZ);R(3,29,5,2,'#d85058');tl(V3,1,6,32,2,38,4,42);pg(QP,26,36,38,36,34,47,24,45);L(30,37,30,45,M4);E(20,43,30,6,'#5a9ac8')});
const flota=c=>draw(15,15,()=>{E(1,10,13,5,'#5a78c0');pg(c,3,3,12,3,13,12,2,12);R(4,5,7,5,papel(c,.6));R(3,3,9,1,lt(c,.5));R(7,3,1,9,mix(c,'#a04a60',.4))});
function sauce(x,y,w,s){tl(QQ,5,x,y,x-2,y-22,x+4,y-40);tl(QQ,3,x-1,y-20,x-w*.3,y-38);N(26,i=>{const a=hs(i,s),X=x-w/2+a*w,Y=y-32-10*sin(a*PI)-hs(i,s+1)*6;E(X-8,Y-5,16,11,i%3?QR:QS)});N(w/2,i=>{const a=(i+.5)/(w/2),X=x-w/2+a*w,Y=y-32-10*sin(a*PI),l=26+hs(i,s+2)*34;const c=[QR,QS,'#4a7478','#98bc98'][i%4];for(let j=0;j<l;j++)if((j+i)%5)R(X+1.6*sin(j*.12+i),Y+j,j%3?1:2,1,c)})}
const eA={w:400,perfil:[],cruce:{t:'fija',n:3,f:w=>draw(w+2,66,()=>{ // piedra cuadrada de granito plantada en el arroyo; el agua la pone lejos
g.drawImage(S(w,36,()=>{R(0,3,w,33,'#8c84a8');R(0,3,3,33,'#c4bcd4');R(w-7,3,7,33,'#6a648e');N(w,i=>R(4+hs(i,1)*(w-13),8+hs(i,2)*22,3,1,i%2?'#b0a8c4':'#726c96'));R(0,19,w,1,'#5c5684');R(rd(w*.55),8,1,11,'#5c5684');R(rd(w*.3),20,1,12,'#5c5684');R(0,0,w,1,CREAM);R(0,1,w,4,'#dcd4e6');R(0,5,w,2,'#9890b0');N(6,i=>E(hs(i,4)*(w-7),26+hs(i,5)*3,7,5,i%2?'#4a8a88':'#5c9c88'))}),0,0);
R(0,31,w+2,35,'#3a5298');g.clearRect(0,34,w+2,32);R(0,31,w+2,1,'#e4f4ff');R(0,32,w+2,2,'#7098d8');R(4,33,w*.5,1,'#c8e4ff');
for(let y=34;y<64;y++){const a=rd(110*(1-(y-34)/30)),o=rd(1.5+1.5*sin(y*.9));if(a>5&&y%4)R(1+o,y,w-o*2,1,'#8c84b0'+a.toString(16).padStart(2,'0'))}R(w*.3,38,w*.5,1,'#c8e4ffa0');R(w*.15,44,w*.4,1,'#a8c8f880')})},
fondo(w){const ag=['#7080c0','#5868b0','#4656a0','#3a4a92'];
// la calle de arriba: árboles con luces, baranda y gente que mira
N(5,i=>{const x=[18,150,196,246,398][i];if(i%4){E(x-14,-136,28,24,'#4e6c84');E(x-10,-139,18,16,'#64889a');R(x-1,-116,3,16,QQ);N(8,j=>P(x-10+hs(j,x)*20,-134+hs(j,x+1)*18,'#ffe0a0'))}});
sauce(20,-92,56,7);
// muro de piedra del canal
R(0,-98,w,58,'#5e5a86');for(let y=-98,j=0;y<-40;y+=7,j++)for(let x=-(j%2)*9,i=0;x<w;x+=18,i++){const q=max(0,x),n=min(w,x+17)-q;R(q,y,n,6,['#8480a8','#7a769e','#8e88ac','#726e98'][fl(hs(i,j)*4)]);R(q,y,n,1,'#9a94b8')}
R(0,-101,w,4,O4);R(0,-97,w,1,'#54507e');N(26,i=>{const x=i*16;R(x,-111,2,11,'#8a88b0')});R(0,-111,w,2,'#a8a6c8');R(0,-106,w,1,'#8a88b0');
N(60,i=>{const x=280+hs(i,31)*56,y=-96+hs(i,32)**1.6*34;E(x,y,6,5,['#4e7c7c','#64948a','#3e6470'][i%3])}); // hiedra
// cascadita que sale del muro
R(20,-88,26,5,O4);R(24,-84,18,42,'#7a9ad8');N(9,i=>R(24+i*2,-84,1,42,i%2?'#b8d8f8':'#90b4e8'));
// el puente de cinco arcos
{const bx=64,bw=236,c=['#a49cb8','#9890b0','#b0a8c0'];R(bx,-102,bw,62,'#746e98');for(let y=-100,j=0;y<-42;y+=8,j++)for(let x=bx-(j%2)*8,i=0;x<bx+bw;x+=16,i++){const q=max(bx,x),n=min(bx+bw,x+15)-q;R(q,y,n,7,c[fl(hs(i,j+9)*3)]);R(q,y,n,1,'#c4bccc')}
N(5,i=>{const x=88+i*47,r=18;for(let a=0;a<=12;a++){const q=PI*a/12;R(x-cos(q)*(r+3)-3,-62-sin(q)*(r+3)-2,6,6,a%2?V1:O4)}for(const s of [-1,1])R(x+s*(r+2)-2,-62,5,22,O4);E(x-r,-62-r,r*2,r*2,'#2e3070');R(x-r,-62,r*2,22,'#2e3070');R(x-r,-50,r*2,10,'#3c4690');E(x-7,-70,14,20,'#4a4a90');R(x-7,-58,14,10,'#4a4a90');R(x-1,-79,1,8,'#8a7ab0');E(x-4,-72,8,8,[RO,P4,CE,ME,P4][i]);R(x-2,-70,3,3,ZZ);halo(x,-68,13);R(x-5,-47,10,1,'#ffc890');R(x-3,-44,7,1,'#e8a890')});
R(bx-3,-104,bw+6,5,'#d0c8d8');R(bx-3,-99,bw+6,2,'#6a6490');
for(const [x,o] of [[84,{t:'#f0c060',f:'#c85a78',tr:1,d:1}],[93,{t:QE,b:'#d8d0e0',d:-1}],[152,{t:'#a0d8b8',f:'#e87888',ro:1,d:-1}],[212,{t:'#e8785a',b:'#4a5a90'}],[264,{t:'#d8a0d0',f:'#5a68b0',tr:1}]])ge(x,-98,{...o,br:[[-5,-10],[5,-10]]});mi(222,-98,0,{t:'#5a9a90',br:[[-6,-9],[6,-14]]});
R(bx-3,-114,bw+6,3,V1);R(bx-3,-111,bw+6,1,'#6a6490');N(31,i=>R(bx+i*8,-110,3,7,i%4?'#a8a0bc':V1));N(6,i=>{const x=bx-4+i*47;R(x,-116,6,14,V1);R(x+4,-116,2,14,'#8c86a8');E(x,-121,6,7,'#d8d0dc')});
R(162,-101,43,17,M1);R(163,-100,41,15,P6);txt('청계천',168,-95.5,'#3f6a88')}
// guirnalda de farolitos entre dos postes
for(const x of [66,298]){R(x-1,-150,3,50,'#5a4a70');R(x-1,-150,1,50,'#8878a0')}{const y=u=>-146+22*(1-(2*u-1)**2);for(let i=0;i<232;i++)P(66+i,y(i/232),'#d8c8d8');N(10,i=>{const u=(i+.8)/10.6,x=66+u*232,Y=y(u),c=[RO,P4,CE,ME][i%4];halo(x,Y+7,11);R(x,Y,1,3,'#d8c8d8');E(x-4,Y+2,9,9,c);E(x-2,Y+4,5,5,papel(c,.7));R(x-1,Y+11,3,2,'#c87860')})}
// el agua
R(0,-42,w,42,ag[1]);for(let y=-42;y<0;y++){const u=(y+42)/42;R(0,y,w,1,mix(ag[0],ag[3],fl(u*7)/7))}R(0,-42,w,1,'#a8b8e8');N(130,i=>{const y=-41+hs(i,41)*40,x=hs(i,42)*w,l=4+hs(i,43)*(6+(y+42)*.4);R(x,y,min(l,w-x),1,i%4?'#7c90d0':i%8?QT:'#33428a')});
N(5,i=>{const x=88+i*47,c=[RO,P4,CE,ME,P4][i];N(5,j=>R(x-5+j%2*2,-40+j*4,9-j,1,c+'90'))});N(7,i=>R(22+i*3,-41+i%2*2,5,2,'#d8ecff'));
// piedras de cruzar a lo lejos y sauce de la orilla
N(5,i=>{const y=-34+i*7,k=9+i*3,x=350+i*3;R(x-k/2-1,y+2,k+3,3,'#33428a');R(x-k/2,y-2,k,5,'#8c84a8');R(x-k/2,y-3,k,2,'#d0c8dc');R(x-k/2-1,y+3,k+2,1,QT)});
sauce(362,-92,92,3);
// cartel del deseo: se tira una moneda en el cuenco de piedra
R(4,-34,3,34,MA);R(28,-34,3,34,MA);R(1,-42,33,19,M1);R(2,-41,31,17,P6);txt('소원',7.5,-35.5,'#a8506a');techito(-0,-43,35);
pg(PI1,38,-9,62,-9,57,0,43,0);R(36,-11,28,3,P0);R(39,-10,22,1,'#5a80d0');for(const x of [43,50,56])P(x,-10,GOLD);
// juncos y farolito de piedra del final
for(const [x,n] of [[126,6],[204,6],[330,5]])N(n,i=>{L(x+i*2,0,x+i*3-4,-8-hs(i,x)*9,i%2?QR:QS);if(i%3===0)R(x+i*3-5,-13-hs(i,x)*6,2,5,'#a87860')});
R(378,-6,18,6,PI2);R(376,-7,22,2,P0);R(384,-22,6,16,PI1);R(384,-22,2,16,P0);R(379,-25,16,3,P0);R(380,-36,14,11,PI2);R(383,-34,8,8,LU);R(386,-34,1,8,PI3);pg(PI1,374,-36,400,-36,392,-43,382,-43);R(374,-37,26,2,P0);E(384,-48,6,6,PI1);halo(387,-30,24);
R(0,-20,w,20,'#8088c812')},
piso(w,h){filo(w);R(0,3,w,9,R1);for(let i=0;i<w;i+=22){R(i,3,21,8,i%44?'#a098b4':'#9690ac');R(i,3,21,1,'#c0b8cc');P(i+4,7,R1);P(i+15,6,R1)}N(w/40,i=>{R(i*40+18,8,6,2,'#ffe0a0');R(i*40+16,10,10,1,'#ffd08050')});piedras(w,12,26,[R1,'#6e6892','#867ea2'],'#46427a',11);
R(0,26,w,h,'#3a5a9c');for(let y=26;y<h;y++)R(0,y,w,1,mix('#4668b0','#232a62',fl(min(1,(y-26)/64)*8)/8));R(0,26,w,1,'#c8e4ff');R(0,27,w,1,'#7098d8');N(w/4,i=>{const x=hs(i,51)*w,y=30+hs(i,52)*(h-40);R(x,y,5+hs(i,53)*14,1,i%3?'#5a80c410':'#7ca4dc70')});
N(6,i=>{const x=30+i*68;N(6,j=>R(x-4+j%2*2,28+j*4,9-j,1,[RO,P4,CE][i%3]+'80'))});
const pez=(x,y,c,d)=>{const F=(a,b,q,r,k)=>E(d>0?x+a:x-a-q,y+b,q,r,k);F(-8,-3,17,7,c);F(-5,-3,7,3,ZZ);F(1,-2,5,3,lt(c,.4));pg(c,x-d*6,y,x-d*14,y-5,x-d*12,y,x-d*14,y+5);R(x+d*6,y-1,1,1,INK);pg(lt(c,.3),x-2,y+3,x+3,y+3,x-1,y+6)};
for(const [x,y,c,d] of [[52,42,'#f07850',1],[118,56,'#f4e8e0',-1],[176,40,'#f0a848',1],[238,52,'#f07850',-1],[290,38,'#f4e8e0',1],[352,54,'#f0a848',-1],[90,78,'#c86878',1],[210,80,'#8898d0',1],[320,82,'#c86878',-1]])pez(x,y,c,d);
// monedas de los deseos en el fondo, algas y cantos
for(let i=0;i<w;i++)R(i,94+3*sin(i*.07)+2*sin(i*.19),1,h,'#2c2c5c');N(w/7,i=>E(i*7+hs(i,54)*4,90+hs(i,55)*7,6+hs(i,56)*5,5,['#5a5a90','#4c4c82','#6c6a9c'][i%3]));N(26,i=>R(20+hs(i,57)*70,88+hs(i,58)*6,3,1,GOLD));N(14,i=>{const x=130+i*19;tl('#4a8a88',1,x,96,x+2,86,x-1,76-hs(i,59)*10)})},
vivo(w,t){const q=fl(t*2)%2,n=fl(t*3)%4;
// los tres faroles grandes se mecen, con su reflejo
[['bar',barco,130,72,-6,0],['gru',grulla,206,66,-8,2],['car',carpa,262,52,-8,4]].forEach(([k,f,x,h,b,p],i)=>{const y=rd(1.2*sin(t*1.4+p));N(5,j=>{const a=26-j*4+3*sin(t*2+j+p);R(x+34-a/2+(j%2)*2,b-3+j*2,a,1,[V3,'#fff0c8','#ffa888'][i]+'a0')});D(po('hal'+i,110,90,()=>halo(55,45,45)),x-20,b-h/2-50);D(memo(k,f),x,b-h+y)});
// la gente cruza el puente con su farolito
N(3,i=>{const x=rd(292-((t*9+i*74)%222)),k=fl(t*4+i)%2;D(po('pas'+i+k,30,17,()=>{ge(18,25+k,{d:-1,t:['#e87888','#f0c060','#7ab8d8'][i],h:i===1?'#d8d4e4':M2,ro:i===1,tr:i===2,br:[[-6,-13],[3,-9]]});L(13,12+k,5,4+k,'#c8a080');E(1,5+k,8,8,[ P4,CE,RO][i]);E(3,7+k,4,4,ZZ)}),x-18,-128)});
// barquitos de papel que cabecean en los claros
[[47,-33],[119,-35],[326,-35],[335,-20],[364,-37]].forEach(([x,y],i)=>D(memo('fl'+i%4,()=>flota([RO,P4,CE,ME][i%4])),x+2*sin(t*.6+i*2),y-9+rd(sin(t*2+i))));
// la que pide un deseo, la nena que salta las piedras y los patitos dormidos
D(po('des'+(n===1),26,30,()=>{ge(9,29,{t:'#f0b0c0',f:'#5a9a90',tr:1,r:1,br:n===1?[[-4,-8],[8,-17]]:[[-4,-8],[6,-9]]})}),32,-29);if(n===2)R(54,-26,2,2,GOLD);if(n===3)R(53,-17,2,2,GOLD);
{const u=(t*.8)%5,i=fl(u),v=u-i,a=i%5,y=-34+a*7,x=350+a*3;D(po('nen'+(v<.4),20,20,()=>{const c=v<.4;E(6,2,7,7,O2);R(6,2,7,3,M2);R(5,9,9,5,AM);R(7,6,1,1,INK);R(10,6,1,1,INK);pg('#e8785a',6,13,13,13,15,17,4,17);R(7,17,2,c?1:3,ZZ);R(11,17,2,c?1:3,ZZ);if(c){R(2,6,3,2,AM);R(14,6,3,2,AM)}}),x-9,y-21-(v<.4?rd(sin(v/.4*PI)*7):0))}
D(po('pat'+q,40,14,()=>{for(const [x,c] of [[2,'#8a7a74'],[21,QJ]]){E(x,4+q,15,8,c);E(x+2,5+q,9,4,lt(c,.3));E(x+8,1+q,7,6,x<9?VE:'#a89080');R(x+5,4+q,4,2,'#f0b048');R(x+10,4+q,2,1,INK);R(x-1,12,17,1,QT)}}),318,-13)},
piezas:[{x:66,f:()=>S(62,50,()=>{ // carrito de farolitos
tabla(0,24,62);R(2,27,58,14,'#3f8a90');R(2,27,58,2,'#7ad0c8');R(2,38,58,3,'#2a5a70');N(5,i=>{const x=6+i*11,c=['#ff7090','#ffc050','#70d8f0','#80e0a0','#ffa060'][i];E(x,28,9,10,c);E(x+2,30,5,5,QL)});for(const x of [7,43]){E(x,38,12,12,'#5a3040');E(x+3,41,6,6,'#ffc050')}
R(16,3,34,21,R2);R(16,3,34,2,'#ff98a0');for(const x of [16,46])R(x,3,4,21,'#a83050');tabla(14,0,38);E(25,6,16,16,'#ffd870');E(28,9,10,10,'#fff8dc');E(31,6,10,10,R2)}),pl:[[0,62,26],[14,52,50]]}],
obst:[{b:'wk',v:26,n:2,fps:6,hb:[13,12],x:236,f:i=>S(19,17,()=>{R(8-i,13,2,4,P5);R(11+i,13,2,4,P5);R(6-i,16,4,1,P5);R(9+i,16,4,1,P5);E(5,6,13,8,'#ffd838');pg('#ffd838',15,8,19,4,18,11);E(9,7,7,5,'#f0a820');E(1,0,10,9,'#ffe868');R(-1,4,4,2,P5);R(4,3,2,2,INK);R(4,-1,5,2,R2);P(6,-2,R2)})},
{b:'hg',y:[7,7],x:180,f:()=>S(18,30,()=>{R(8,0,1,8,'#fff0d0');R(5,7,8,2,O3);E(0,8,18,17,'#38b060');for(const x of [3,8,13])tl('#187048',2,x+1,9,x<8?x-1:x>8?x+3:x+1,16,x+1,24);E(5,12,8,8,'#d8ffb0');R(5,24,8,2,O3);R(6,26,1,4,QU);R(8,26,1,4,QU);R(10,26,1,4,QU)})}, // farol de sandía
{b:'st',x:318,f:()=>S(20,14,()=>{pg('#ff4058',2,0,9,5,11,5,18,0,18,14,11,9,9,9,2,14);pg('#ffc040',8,4,12,4,12,10,8,10);tl('#fff8e8',1,2,2,6,11,10,5,14,11,18,3);E(-1,0,5,14,'#fff4d8');E(16,0,5,14,'#fff4d8');E(0,3,3,8,'#3c80f0');E(17,3,3,8,'#3c80f0')})}]}; // janggu, el tambor con forma de reloj de arena
SEU.esc.arroyo=eA;
/* ============ 3. PAPEL: el taller donde nacen los faroles. Afuera se seca el hanji; adentro, la luna a medio empapelar y el tigre de la pintura popular ============ */
const TI=['#fff4e4','#ffc8d0','#fff4e4','#c0e4ec','#ffe0a8'];
const pliego=(i,n)=>po('pli'+i+n,28,44,()=>{const c=TI[i],s=[0,1,2,1][n];for(let j=0;j<38;j++){const o=rd(s*sin(j*.13)*j/30);R(3+o,3+j,21,1,c);R(3+o,3+j,2,1,lt(c,.5));R(20+o,3+j,4,1,so(c,.13));if(j%7===3)R(8+o+j%5,3+j,5,1,so(c,.09))}for(const x of [6,19])R(x,1,2,4,'#b07858')});
// farolitos terminados que cuelgan de la viga: loto, estrella, tinaja, pez, flor
const hecho=(i,n)=>po('hec'+i+n,24,30,()=>{const x=12+[-1,0,1,0][n],c=[RO,'#ffd070',CE,ME,ME][i];L(12,0,x,9,'#e8d0b8');if(i===0||i===4){E(x-8,10,16,11,c);for(const a of [-8,-3,2])pg(papel(c,.45),x+a,17,x+a+3,8,x+a+6,17);E(x-6,17,12,5,'#7ac890')}else if(i===1){for(let k=0;k<5;k++){const a=k*1.2566-1.57;pg(c,x+cos(a)*10,17+sin(a)*10,x+cos(a+1)*5,17+sin(a+1)*5,x+cos(a-1)*5,17+sin(a-1)*5)}E(x-4,13,9,9,QL)}else if(i===2){R(x-3,8,7,3,c);E(x-7,10,15,15,c);E(x-4,13,9,9,papel(c,.7));R(x-7,17,15,1,'#5aa0c0')}R(x,24,1,5,c)});
const llama=n=>po('lla'+n,26,18,()=>{for(const [x,h,c] of [[13,16,'#e8584a'],[8,11,'#ff9040'],[18,12,'#ff9040'],[13,10,'#ffd060'],[12,5,'#fff4c0']]){const k=h-(n+x)%3;pg(c,x-5,18,x-4,18-k*.5,x+[-1,1,2][n],18-k,x+4,18-k*.5,x+5,18)}});
const eP={w:400,perfil:[[140,16,26,4]],
fondo(w){const Y=-16,PA='#d8a88c',PS='#a87c84';
// el patio: cañas de bambú, murito de tejas y pilas de corteza de morera
N(7,i=>{const x=3+i*5,h=96+hs(i,61)*34;R(x,-h,2,h,i%2?'#5a8c80':'#74a48c');for(let j=8;j<h;j+=13)R(x-1,-j,4,1,'#a0c4a0');N(5,k=>{const y=-h+k*11;L(x,y,x+(k%2?9:-7),y+4+hs(i,k)*3,'#6a9c88',1);L(x,y+2,x+(k%2?7:-6),y+8,'#84b498',1)})});
R(0,-24,140,24,'#c0b8cc');for(let j=0;j<4;j++)N(16,i=>E(i*9-(j%2)*4,-24+j*6,9,7,[PI1,PI2,QC][fl(hs(i,j+70)*3)]));techito(0,-24,140);
for(const x of [28,133]){R(x,-106,3,106,'#a07860');R(x,-106,1,106,'#c8a080')}R(24,-100,116,2,'#b88c68');R(24,-100,116,1,QO);
R(1,-52,29,18,M1);R(2,-51,27,16,P6);txt('한지',6,-48,'#a8506a');R(13,-34,3,34,MA);
// fogón de barro con la olla de hierro donde hierve la corteza
pg('#b88470',100,0,102,-20,138,-20,140,0);pg('#d0a084',100,0,102,-20,108,-20,107,0);R(100,-22,40,3,'#d8b094');E(112,-13,18,20,'#4a2c40');R(112,-3,18,3,'#4a2c40');E(105,-33,30,18,'#3c3858');R(103,-26,34,3,'#5a5680');E(107,-34,26,6,'#c8c0a8');for(const x of [110,117,124])tl('#e8dcc0',1,x,-31,x+3,-33,x+6,-31);halo(121,-5,26,'#ff9a50');
// la sala abierta: pared tibia, postes y vigas
R(146,-112,254,96,PA);R(146,-112,254,10,'#7c5468');N(16,i=>{R(150+i*16,-110,6,9,QV);R(150+i*16,-110,2,9,'#c89070')});R(146,-101,254,3,'#6a4458');R(146,-98,254,7,QW);R(146,-98,254,1,'#d8966c');R(146,-91,254,2,QX);for(const [x,l] of [[146,34],[360,40]])R(x,-89,l,73,PS+'50');
N(60,i=>R(152+hs(i,63)*240,-86+hs(i,64)*62,5+hs(i,65)*6,1,i%2?'#e4bc9c':'#c8987c'));R(140,Y,26,18,PI2);N(4,i=>R(140,Y+i*5,26,1,P0));R(146,Y-10,254,10,'#8c5a54');R(146,Y-10,254,1,B1);N(16,i=>R(150+i*16,Y-8,1,8,'#6a4450'));
// el tigre y la urraca, en papel colgado con cintas de seda
{const x=174,y=-88;R(x-2,y,54,2,QY);R(x,y+2,50,62,'#5a78a8');R(x,y+2,50,4,RJ);R(x,y+60,50,4,RJ);R(x+4,y+8,42,50,'#f8ecd0');R(x-2,y+64,54,3,QY);
tl('#8a5c50',3,x+45,y+30,x+38,y+20,x+42,y+9);tl('#8a5c50',2,x+39,y+20,x+28,y+15);for(const [a,b] of [[24,10],[33,8],[36,15]]){E(x+a,y+b,10,6,'#4a8a70');for(let k=0;k<4;k++)L(x+a+1+k*2,y+b+4,x+a+k*2.5,y+b-1,'#7ab890')}urraca(x+30,y+15,-1);
const c='#f0a040';E(x+12,y+30,24,25,c);E(x+26,y+38,14,17,c);R(x+12,y+44,6,12,c);R(x+20,y+45,6,11,c);E(x+15,y+36,10,18,O1);for(const a of [11,19])E(x+a,y+52,8,5,O1);E(x+7,y+17,24,20,c);for(const a of [7,25]){E(x+a,y+14,7,7,c);E(x+a+2,y+16,3,3,'#e88080')}
for(const a of [10,20]){E(x+a,y+22,8,8,ZZ);E(x+a+2,y+24,4,5,'#4a8a58');R(x+a+(a<15?4:3),y+25,2,3,INK)}E(x+12,y+29,14,8,O1);R(x+17,y+29,4,2,'#e87070');tl(INK,1,x+14,y+33,x+19,y+32,x+24,y+33);R(x+17,y+34,4,2,'#e8585a');for(const [a,b,q] of [[17,18,4],[14,19,2],[23,19,2]])R(x+a,y+b,q,1,INK);R(x+18,y+16,2,5,INK);for(const [a,b,e] of [[28,33,34],[30,38,37],[29,43,39],[30,48,39]])tl('#5a3040',2,x+a,y+b,x+e,y+b+1);for(const a of [7,29])for(const b of [27,30])R(x+a,y+b,3,1,INK);N(12,i=>P(x+40+2.5*sin(i*.6),y+52-i*2,'#a89080'))}
// ventana a la noche y pinceles colgados por tamaño
R(236,-84,44,42,QX);R(238,-82,40,38,'#4a5498');R(238,-58,40,14,'#6a68a8');N(7,i=>P(241+hs(i,66)*34,-80+hs(i,67)*20,ZZ));for(let i=0;i<5;i++)R(238+i*10-1,-82,1,38,QW);for(const y of [-70,-57])R(238,y,40,1,QW);R(234,-86,48,3,B1);
R(234,-80,48,2,B1);N(8,i=>{const x=237+i*6,h=10+i%4*3;R(x,-78,1,3,'#e8d0b8');R(x-1,-75,2,h,[RJ,'#e0b070','#5a8cb0',QZ][i%4]);pg(ZZ,x-2,-75+h,x+2,-75+h,x,-67+h);P(x,-68+h,INK)});
// la luna de caña: la mitad ya tiene papel y se ve el conejo que muele arroz
{const x=327,y=-55,k=31;halo(x-6,y,56);R(x-2,Y-12,4,12,M3);pg(M3,x-22,Y,x-16,Y-6,x+16,Y-6,x+22,Y);R(x-16,Y-6,32,1,QZ);
E(x-k,y-k,k*2,k*2,(i,j)=>{const u=i-k,v=j-k,f=u<5+2.5*sin(j*.5);return f?(u*u+v*v>780?V3:(u+12)**2+(v+8)**2<200?'#fffbe4':'#fff0c0'):null});
for(const [a,b,q] of [[-26,-14,6],[-14,20,7],[-6,-27,7]])E(x+a,y+b,q,q-1,'#f8dc9c');{const c='#a87c94';E(x-23,y-1,13,15,c);E(x-20,y-10,11,10,c);for(const a of [-19,-14]){R(x+a,y-19,3,11,c);R(x+a+1,y-17,1,7,'#e8b8b0')}R(x-13,y-6,1,2,ZZ);E(x-25,y+8,5,5,c);tl(c,3,x-12,y+3,x-6,y);R(x-5,y-13,2,18,c);R(x-7,y-13,6,5,c);pg(c,x-10,y+5,x+1,y+5,x-2,y+14,x-7,y+14)}
for(const m of [1,.62,.22])for(let a=-90;a<=90;a+=3){const q=a*PI/180;P(x+cos(q)*(k-1)*m,y+sin(q)*(k-1),'#7a4a44');P(x+cos(q)*(k-1)*m+1,y+sin(q)*(k-1),'#e8b880')}for(const v of [-20,-10,0,10,20]){const m=sqrt((k-1)**2-v*v);L(x+6,y+v,x+m,y+v,'#c88c60');for(let i=-m;i<4;i+=2)P(x+i,y+v,'#e8c078')}}
// escalerita y estante de frascos de color
for(const x of [354,365])L(x,Y,x-3,-66,QV,2);N(5,i=>R(354-i*.6,Y-8-i*9,11,1,QZ));
R(370,-54,22,2,M3);N(5,i=>{const c=['#e8686a','#f0b850','#5aa0c0','#68b088','#c080c0'][i];if(i<3){E(371+i*7,-61,6,7,lt(c,.25));R(372+i*7,-55,4,1,so(c))}});
for(const x of [146,392]){R(x,-112,8,96,'#8c5448');R(x,-112,2,96,B1);R(x+6,-112,2,96,'#5a3448');R(x-1,Y-5,10,5,PI1);R(x-1,Y-5,10,1,P0)}
techo(138,-114,262,29,{k:.9,al:8});
R(146,Y-28,254,28,'#a8809018');halo(184,-60,34)},
piso(w,h){filo(w,[O1,'#e8c8a8','#a87460']);
R(0,3,146,h,'#604858');R(0,0,146,1,ZZ);R(0,1,146,1,'#d8ccd8');R(0,2,146,1,'#a094b0');R(0,3,146,6,'#8a7484');N(40,i=>E(hs(i,71)*138,4+hs(i,72)*4,6,4,['#a498a8','#9488a0','#b0a4b0'][i%3]));for(let i=0;i<140;i++){R(i,9,1,2+hs(i,73)*3,'#8a7484');R(i,46+4*sin(i*.07),1,h,'#4e3c54');R(i,84+4*sin(i*.05),1,h,'#403250')}N(50,i=>R(hs(i,74)*136,14+hs(i,75)*h,4,1,'#78606c'));
// raíces de morera
for(const [x,d] of [[22,1],[48,-1],[74,1]]){tl('#a88474',2,x,8,x+4*d,24,x-2*d,44,x+5*d,66);tl('#a88474',1,x+3*d,20,x+14*d,32,x+17*d,50);tl('#a88474',1,x,34,x-10*d,46,x-9*d,60)}
// piso de tablas y, debajo, el ondol: el humo tibio del fogón corre entre las piedras y calienta la casa
R(140,3,w,8,'#b87c5c');for(let x=140,i=0;x<w;x+=15,i++){R(x,3,14,7,['#c08464','#b47858','#c88e6c'][i%3]);R(x,3,14,1,'#e0a884');R(x+3,6,7,1,'#a06c54')}R(140,10,w,2,QY);
R(140,12,w,7,B2);for(let x=140,i=0;x<w;x+=23,i++){R(x,12,22,6,i%2?'#a89cb0':'#988ea8');R(x,12,22,1,'#c4bccc')}
R(96,19,w,18,'#4a2c48');for(let x=100;x<w;x++){const k=clamp((x-120)/260,0,1),c=mix('#ff9a50','#6a4870',k);R(x,20+2*sin(x*.13),1,5,mix(c,'#4a2c48',.25));R(x,27+2*sin(x*.1+2),1,3,mix(c,'#4a2c48',.5))}for(let x=162;x<w;x+=34){R(x,19,10,19,B2);R(x,19,3,19,'#b0a4b8');R(x+8,19,2,19,QD);R(x,28,10,1,QD)}
g.save();g.translate(92,0);piedras(w-92,37,50,['#746a8c','#847a98','#6a6084'],'#40305a',31);g.restore();R(92,14,9,36,B2);R(92,14,2,36,'#b0a4b8');R(100,14,46,5,B2);
R(92,50,w,h,'#604858');for(let i=92;i<w;i++){R(i,50,1,2+hs(i,76)*4,'#40305a');R(i,84+4*sin(i*.05),1,h,'#403250')}N(60,i=>R(100+hs(i,77)*(w-110),56+hs(i,78)*h,4,1,'#6e5468'));
E(300,56,64,26,QI);R(306,77,52,2,'#8a6a70');R(308,60,14,1,QV);for(const [x,c] of [[309,RO],[314,CE],[319,P4]]){R(x,54,1,3,'#8a6a70');E(x-2,56,5,5,c)}dorm(338,77,4);dorm(350,77,1,-1);txt('Z',328,62,'#d0b8d0')},
vivo(w,t){const q=fl(t*2)%2,n=fl(t*3)%4,Y=-16;
N(4,i=>D(pliego(i+(i>2),fl(t*1.6+i)%4),32+i*25,-101));
N(4,i=>D(hecho(i>2?4:i,fl(t*1.5+i*.7)%4),[150,226,266,370][i],-91));
D(llama(fl(t*7)%3),108,-18);N(4,i=>{const u=(t*.35+i*.25)%1,r=4+fl(u*5)*2;D(po('nub'+r,r,r,()=>E(0,0,r,r,'#fff4f0'+(u<.5?'48':'24'))),118+sin(t+i*2)*3-r/2+u*6,-38-u*46)});
D(llama(fl(t*6+1)%3),104,20);
// la artesana le pinta la cola al tigre
D(po('art'+(n%2),36,34,()=>{ge(22,33,{d:-1,t:'#f4e4d8',f:'#5a7ab0',ro:1,h:'#c8c4d8',de:'#e8a0a8',br:[[-9,-17+n%2*3],[4,-7]]});L(13,15+n%2*3,5,10+n%2*4,'#8c4a48',1);R(4,9+n%2*4,2,2,INK);E(23,24,8,4,ZZ);R(25,24,4,1,RJ)}),212,Y-33);
// un michi pega el papel de la luna desde la escalera
D(po('peg'+q,34,30,()=>{mi(20,29,0,{d:-1,t:'#5aa0a8',de:'#f4e4d8',br:[[-12,-15+q*4],[6,-8]]});R(4,10+q*4,6,9,'#fff4d0');R(4,10+q*4,6,1,ZZ)}),338,-81);
// chicos que pegan pétalos en un farol de loto
D(po('chi'+q,44,26,()=>{for(const [x,c,h,d] of [[6,'#f0b850',M2,1],[37,'#d878a0','#4a3440',-1]]){E(x-4,16,10,9,c);E(x-3,8-(d>0?q:0),7,7,O2);E(x-4,7-(d>0?q:0),9,5,h);R(x+d*2,12-(d>0?q:0),1,1,INK);L(x+d*3,17,x+d*8,13+(d>0?q:1-q)*2,O2,2)}R(12,20,20,2,'#a86850');R(12,20,20,1,'#e0a880');for(const x of [14,28])R(x,22,2,4,QX);E(15,10,14,10,RO);for(const a of [14,19,24])pg('#ffd0d8',a,18,a+3,8,a+6,18);E(16,17,12,4,'#7ac890');pg('#ff7090',q?10:32,17,q?12:34,12,q?14:36,17)}),354,Y-26)},
piezas:[{x:40,f:()=>S(56,48,()=>{ // resmas de hanji atadas
const r=(x,y,w,h,c)=>{R(x,y,w,h,c);for(let j=2;j<h;j+=2)R(x,y+j,w,1,j%4?dk(c,.1):lt(c,.35));R(x+w-4,y,4,h,dk(c,.16));for(const a of [8,w-12]){R(x+a,y,4,h,'#e84868');R(x+a,y,1,h,'#ff90a0')}};r(1,25,54,20,'#f8dca8');R(3,45,50,3,'#8a5038');tabla(0,22,56);r(11,3,36,19,'#9cdce8');tabla(9,0,40);E(23,8,12,10,'#e84868');R(26,11,6,4,'#fff4d8')}),pl:[[0,56,26],[9,49,48]]},
{x:250,f:()=>S(42,30,()=>{ // cajonera de papeles
tabla(0,0,42);R(2,3,38,24,'#c0603c');R(2,3,2,24,'#f09868');R(36,3,4,24,'#8a3c38');for(const x of [3,35])R(x,27,4,3,'#7a3438');for(let j=0;j<3;j++)N(3,i=>{R(5+i*11,5+j*7,9,6,'#e08850');R(5+i*11,5+j*7,9,1,'#ffb880');R(8+i*11,8+j*7,3,2,GOLD)})}),pl:[[0,42,30]]}],
obst:[{b:'rl',v:32,x:120,n:8,fps:9,f:i=>memo('rol',()=>giro(7,(u,v,r)=>{const a=(Math.atan2(v,u)/6.283+1)%1,q=(sqrt(r)*.42+a)%1;return r<3?'#7a3050':q<.34?'#e84878':u>3&&v>-2&&v<3?'#ffd040':'#fff6e0'}))[i]},
{b:'st',x:306,f:()=>S(14,20,()=>{for(const [x,y,c] of [[2,1,'#e8485a'],[6,-1,O3],[10,2,'#40b070']]){R(x,y+4,2,9,c);E(x-1,y,4,6,O1);R(x,y,2,2,INK)}E(0,8,14,12,'#f4f8ff');R(2,8,10,2,'#c8d8f4');R(0,13,14,2,'#2c68d0');E(4,11,6,6,'#2c68d0');E(6,12,2,3,V2);R(11,11,2,7,'#b8c8ec');R(3,18,8,2,'#2c68d0')})},
{b:'hg',y:[7,7],x:340,f:()=>S(14,34,()=>{R(6,0,1,6,'#fff0d8');R(5,5,4,14,'#e84848');R(5,5,1,14,'#ff9890');R(4,8,6,2,GOLD);R(4,17,6,3,GOLD);pg('#fff6e0',2,20,12,20,14,25,8,34,6,34,0,25);pg('#3a2c60',2,28,12,28,8,34,6,34);R(4,21,2,7,'#e0c8b8')})}]}; // pincel grande de caligrafía
SEU.esc.papel=eP;
// tejitas sobre un muro bajo
function techito(x,y,w){R(x,y-3,w,5,T2);N(w/4,i=>{R(x+i*4,y-4,2,5,T0);R(x+i*4+1,y-3,1,4,T1);P(x+i*4,y+1,'#b8bcd8')});R(x,y-6,w,3,T1);R(x,y-6,w,1,T0);R(x,y+2,w,1,T3)}
function ginkgo(x,y,h,s){tl('#7a5a64',5,x,y+2,x+1,y-h*.5,x-3,y-h*.8);tl('#7a5a64',3,x+1,y-h*.45,x+h*.2,y-h*.75);tl('#947080',1,x-2,y,x-1,y-h*.5);const r=h*.36;N(46,j=>{const i=45-j,a=i*2.4+s,m=sqrt((i+.5)/46),X=x+cos(a)*r*m*1.05,Y=y-h*.82+sin(a)*r*m*.95,v=(Y-(y-h*.82))/r+(X-x)/r*.4;E(X-6,Y-4,12,9,v<-.3?'#f6d070':v<.45?'#e2ae50':'#c08c54')});N(h*2.2,i=>{const a=hs(i,s+30)*6.28,m=sqrt(hs(i,s+40)),X=x+cos(a)*r*m*1.2,Y=y-h*.82+sin(a)*r*m*1.1;R(X,Y,2,1,i%3?'#ffe490':'#c8944c')})}
function caqui(x,y){const c='#5e4660';tl(c,4,x,y,x-1,y-34,x-6,y-58);tl(c,3,x-1,y-36,x+14,y-58,x+24,y-68);tl(c,2,x-6,y-56,x-20,y-70,x-30,y-72);tl(c,2,x-6,y-56,x-4,y-80,x+4,y-92);tl(c,2,x+12,y-56,x+10,y-76,x+16,y-88);tl(c,1,x-18,y-69,x-20,y-84);tl(c,1,x+22,y-67,x+34,y-62);tl(c,1,x-28,y-72,x-34,y-64);
for(const [a,b] of [[-32,-64],[-26,-70],[-20,-66],[-20,-84],[-13,-62],[-4,-78],[3,-90],[8,-74],[15,-86],[17,-64],[25,-66],[33,-60],[10,-55],[-11,-74],[1,-68],[22,-76]]){R(x+a,y+b-2,1,3,c);E(x+a-2,y+b,6,6,'#f08840');E(x+a+1,y+b+2,3,3,'#c85c3c');P(x+a-1,y+b+1,'#ffd098');R(x+a-1,y+b-1,3,1,'#6a8a5c')}}
}
/* Seúl, tercera parte: el mercado techado de Gwangjang (mercado), el patio de los farolitos de loto (loto) y la calle de los estudiantes (bailes). */
{
const M={},me=(k,f)=>M['seuc_'+k]||(M['seuc_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.3)*43758.5453;return q-fl(q)},D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),Z=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const MA='#7a4a3a',M2='#a06a4c',TJ='#5a6078',VE='#3f8a78',RO='#c8504a',GI='#f0c048',RS='#ff90a8',AM='#ffc070',CE='#90e0f0',ME='#a0e8c0',PB='#a8a0a8',NO='#34305c',LU='#ffe0a0',BL='#fff4e0',AZ='#4a78b8',VI='#8a70c0',
c0='#f0c8a0',c1='#4a4478',c2='#ffe8b8',c3='#ffffff',c4='#5a8a80',c5='#b8b0bc',c6='#ffd23a',c7='#2c2050',c8='#e8305a',c9='#ff9a4a',ca='#f0c890',cb='#c8c0c8',cc='#38305c',cd='#5a2c30',ce='#6a6490',cf='#6a6498'; // colores que se repiten
const no=(c,k=.2)=>mix(c,'#54509a',k),osc=(c,k=.3)=>mix(c,NO,k);
const ha=(x,y,r,c=AM)=>{for(const [k,a] of [[1,'12'],[.72,'16'],[.45,'22']])EB(x-r*k,y-r*k,2*r*k,2*r*k,c+a)};
const ve=(x,y,w,h,c='#6a68b0')=>{for(const [k,a] of [[0,'10'],[.25,'10'],[.5,'12'],[.75,'12']])R(x,y+h*k,w,h*(1-k),c+a)}; // aire detrás de lo jugable
const kt=(s,x,y,c=RO,f=BL)=>{const w=tw(s)+9;R(x,y,w,16,osc(c));R(x+1,y+1,w-2,14,c);R(x+1,y+1,w-2,1,lt(c,.35));txt(s,x+5,y+5,f);return w};
// persona de 21 px: x = centro, y = pies. falda = hanbok, b = de espaldas, sen = sentada
const ge=(x,y,o={})=>{const d=o.d||1,s=o.sk||c0,top=no(o.top||AZ,.1),pe=o.pelo||'#2f2840',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c);
if(o.falda){const c=no(o.falda,.08);PG([[x-3,y-12],[x+4,y-12],[x+7,y-1],[x-6,y-1]],c);R(x-6,y-2,13,2,c);for(const a of [-3,0,3])R(x+a,y-8,1,7,osc(c,.18));R(x-5,y-1,11,1,lt(c,.3))}
else if(!o.sen){F(-2,-7,2,6,no(o.bot||c1));F(1,-7,2,6,no(o.bot||c1));F(-2,-1,3,1,NO);F(1,-1,3,1,NO)}
F(-3,-15,7,o.falda?5:8,top);F(-3,-15,1,o.falda?5:8,osc(top,.25));if(o.falda&&!o.b){F(0,-14,1,7,no(o.cinta||RO,.05));F(1,-13,2,1,no(o.cinta||RO,.05))}if(o.del){F(-2,-12,6,9,o.del);F(-2,-12,6,1,osc(o.del,.2))}
EB(x-3,y-21,7,7,s);if(o.b){EB(x-3,y-21,7,6,pe);if(o.trenza){R(x,y-16,2,8,pe);P(x,y-8,RO);P(x+1,y-8,RO)}}else{F(-3,-21,7,2,pe);F(-3,-20,2,4,pe);if(o.largo)F(-4,-19,2,8,pe);if(o.ríe){F(0,-18,2,1,INK);F(3,-18,1,1,INK);F(1,-16,3,2,'#a83a50')}else{F(1,-18,1,1,INK);F(3,-18,1,1,INK);F(2,-16,1,1,'#c87868')}}
if(o.rod)EB(x-d*3-2,y-23,5,5,pe);if(o.gorra){F(-3,-22,7,3,o.gorra);F(3,-20,3,1,osc(o.gorra))}if(o.pa){F(-3,-22,7,3,o.pa);F(-5,-20,2,3,o.pa)}
for(const [i,m] of (o.br||[[-4,-8],[4,-8]]).entries()){L(x+(i?3:-3),y-14,x+m[0],y+m[1],i?top:osc(top,.2),2);R(x+m[0],y+m[1],2,2,s)}};
const GA=['#e8965a','#8a88a0','#f2e6d4','#5a5270','#d8b088'];
// michi vestido y parado, 21 px
const mi=(x,y,o={})=>{const c=no(GA[(o.k||0)%5],.06),l=lt(c,.4),d=o.d||0,top=no(o.top||VE,.06);TL([[x-3,y-5],[x-7,y-4],[x-8,y-9]],c,2);if(!o.sen){R(x-3,y-5,3,5,osc(top));R(x+1,y-5,3,5,osc(top))}R(x-4,y-1,4,1,c);R(x+1,y-1,4,1,c);EB(x-5,y-13,11,10,top);if(o.del)R(x-3,y-10,7,7,o.del);
for(const s of [-1,1]){PG([[x+s*6,y-15],[x+s*6,y-23],[x+s*1,y-18]],c);P(x+s*4,y-19,'#f0a0a8')}EB(x-6,y-20,13,11,c);
if(o.b){for(const s of [-2,0,2])R(x+s,y-19,1,3,osc(c,.25))}else{EB(x-3+d,y-14,7,4,l);if(o.dor){R(x-4+d,y-15,3,1,INK);R(x+2+d,y-15,3,1,INK)}else{R(x-3+d,y-16,1,2,INK);R(x+3+d,y-16,1,2,INK)}P(x+d,y-14,'#e87a8a')}
if(o.pa){R(x-5,y-19,11,2,o.pa);R(x-7,y-18,2,3,o.pa)}if(o.br!==0)for(const [i,m] of (o.br||[[-6,-7],[6,-7]]).entries()){L(x+(i?4:-5),y-10,x+m[0],y+m[1],osc(top,.15),2);R(x+m[0],y+m[1],2,2,c)}};
const zz=(x,y,k=0,d=1)=>{const c=no(GA[k%5],.1),F=(a,b,w,h,q)=>EB(d>0?x+a:x-a-w,y+b,w,h,q);F(-9,-8,18,8,c);F(-4,-3,13,3,osc(c,.2));F(4,-9,8,7,c);PG([[x+d*5,y-6],[x+d*5,y-11],[x+d*8,y-8]],c);PG([[x+d*9,y-8],[x+d*11,y-11],[x+d*12,y-6]],c);F(6,-5,2,1,INK);F(9,-5,2,1,INK);Z(3,i=>F(-7+i*4,-8,2,4,osc(c,.22)))};
const bombita=(x,y,c=LU)=>{ha(x,y+2,7,c);R(x-1,y-1,2,1,NO);R(x-1,y,3,3,c);P(x,y+3,BL)};
const cab=(x0,x1,y,co,n,cs=[LU])=>{for(let x=x0;x<=x1;x++){const u=(x-x0)/(x1-x0);P(x,rd(y+co*4*u*(1-u)),NO)}for(let i=1;i<n;i++){const u=i/n;bombita(rd(x0+u*(x1-x0)),rd(y+co*4*u*(1-u))+2,cs[i%cs.length])}};
const bq=(x,y,c='#d85a5a')=>{c=no(c);R(x-4,y-8,9,2,lt(c,.2));R(x-3,y-6,1,6,c);R(x+3,y-6,1,6,osc(c));R(x-3,y-3,7,1,osc(c,.2))};
const tb=(x,y,w)=>{R(x,y,w,3,'#e8dcc0');R(x,y,w,1,CREAM);R(x,y+2,w,1,'#a88c8c')};
const pl_=(x,y,c)=>{R(x-4,y-1,9,1,'#e8e4f0');EB(x-3,y-4,7,4,c);R(x-2,y-4,3,1,lt(c,.35))};

/* ============ 1. MERCADO: el pasillo techado, con las barras abajo y las telas de hanbok arriba ============ */
const TELA=['#e86a88','#f0c058','#5aa890','#6a90d0','#a880c8','#f0e0d0','#d8584e','#88c8d8','#e89058'];
const rol=(x,y,w,c)=>{c=no(c,.22);R(x,y,w,4,c);R(x,y,w,1,lt(c,.35));R(x,y+3,w,1,osc(c));EB(x+w-3,y,4,4,lt(c,.5));P(x+w-2,y+1,osc(c))};
// el fondo iluminado de un puesto: azulejo, repisas y cuencos
const pto=(x,w,c,s,cs)=>{R(x,-44,w,44,'#8a6470');R(x,-44,w,30,'#e8b888');for(let j=0;j<4;j++)R(x,-42+j*7,w,1,'#d09c78');for(let i=6;i<w;i+=9)R(x+i,-44,1,30,'#d8a880');
for(const y of [-33]){R(x+2,y,w-4,2,no(M2));Z(fl(w/8)-1,i=>{const q=i%4;if(q===3){R(x+6+i*8,y-6,4,6,no('#b8584a'));R(x+7+i*8,y-7,2,1,BL)}else Z(2+i%2,j=>R(x+5+i*8,y-2-j*2,6,1,j%2?'#a8c0d8':BL))})}
R(x-2,-48,w+4,5,no(c));for(let i=0;i<w+4;i+=6){R(x-2+i,-43,min(6,w+2-i),4,i%12?no(c):no(BL));R(x-1+i,-39,min(4,w-i),1,i%12?no(c):no(BL))}const cw=tw(s)+9;ha(x+w/2,-55,cw*.7,cs);kt(s,rd(x+w/2-cw/2),-62,cs)};
const bar=(x,w,c)=>{c=no(c);R(x,-13,w,13,c);R(x,-13,w,2,osc(c,.2));R(x-2,-15,w+4,3,'#c8c8dc');R(x-2,-15,w+4,1,c3);for(let i=4;i<w-4;i+=11){R(x+i,-9,8,7,lt(c,.18));R(x+i,-9,8,1,lt(c,.4))}R(x,-1,w,1,osc(c,.4))};
const COC1=n=>me('coc1'+n,()=>draw(44,44,()=>{ge(14,42,{top:'#d87898',del:BL,rod:1,pelo:'#6a6478',pa:BL,br:[[-5,-9],[9,[-11,-15,-13,-11][n]]]});const y=[-10,-19,-25,-17][n]+42;L(23,42+[-10,-14,-12,-10][n],30,42+[-10,-13,-12,-10][n],NO,1);R(29,42+[-11,-14,-13,-11][n],8,1,NO);EB(29,y-3,9,n===2?5:3,'#f0b040');R(31,y-3,4,1,'#ffe090')})); // da vuelta la tortilla
const COC2=n=>me('coc2'+n,()=>draw(56,34,()=>{const a=[9,13,17,13][n],b=[-14,-15,-17,-13][n];ge(28,32,{top:'#5a9a90',del:BL,rod:1,ríe:1,br:[[-a-1,b],[a,b]]});for(let j=0;j<4;j++){const s=[9,7,3,8][n]+j*1.6;let py=0;for(let i=-a;i<=a;i++){const u=i/a,y=32+b+1+s*(1-u*u);for(let k=py&&abs(y-py)>1?min(py,y):y;k<=max(py||y,y);k++)P(28+i,k,j%2?'#fff0c8':ca);py=y}}})); // estira fideos
const LENGUA=n=>me('lengua'+n,()=>draw(34,32,()=>{mi(14,28,{k:0,top:'#4a70a8',sen:1,br:[[-6,-6],[8,n%2?-13:-9]]});R(13,14,4,2,'#8a2a3a');R(14,15+0,2,3+n%2,'#ff6a80');P(9,9,CE);if(n%2){P(7,11,CE);R(23,13,3,2,BL)}else R(23,18,3,2,BL);R(6,2-0,1,3,RO);R(20,3,1,3,RO)}));
const VAPOR=n=>me('vap'+n,()=>draw(20,34,()=>{Z(6,i=>{const u=((i/6)+n/24)%1,r=3+u*7;EB(10+3*sin(i*2.4+u*5)-r/2,30-u*30,r,r*.8,BL+(u<.25?'50':u<.6?'3c':'1c'))})}));
const COSE=n=>me('cose'+n,()=>draw(38,24,()=>{ge(12,24,{top:'#e8b0c0',pelo:'#8a8498',rod:1,br:[[-3,-8],[10,-7-n]]});R(18,16,19,2,no(M2));R(20,18,1,6,NO);R(34,18,1,6,NO);R(24,9,9,3,NO);R(30,9,3,7,NO);R(24,11+n,1,5-n,'#c8c8dc');EB(32,9,4,4,GI);R(19,15,10,1,RS);PG([[19,16],[24,16],[22,22],[17,22]],RS)}));
const COME=(k,o,n)=>me('come'+k+n,()=>draw(24,26,()=>{ge(12,22,{...o,b:1,sen:1,br:[[-4,-8],[5,n?-14:-9]]});bq(12,24,o.q)}));
SEU.esc.mercado={w:400,
fondo(w){
// el techo: vidrios con la última luz, cabriadas y la canaleta
R(0,-146,w,108,'#5a5088');Z(6,j=>R(0,-144+j*6,w,6,['#5a68a8','#6a74b4','#7c80bc','#9088c0','#a890c0','#b898bc'][j]));for(let x=0;x<w;x+=20){R(x,-144,1,36,c1);PG([[x+4,-109],[x+12,-143],[x+16,-143],[x+8,-109]],'#ffffff14')}R(0,-127,w,1,c1);
R(0,-148,w,4,'#8088b0');R(0,-148,w,1,'#c0c4e0');Z(w/50,i=>{R(i*50+20,-150,12,2,'#8088b0')});
for(let x=0;x<w;x+=20){L(x,-109,x+10,-121,'#8890b8');L(x+10,-121,x+20,-109,'#8890b8')}R(0,-122,w,2,'#a8b0d0');R(0,-110,w,3,'#a8b0d0');R(0,-107,w,1,c1);
// el cartel del mercado, colgado del techo entre faroles
ha(202,-131,44,AM);for(const x of [150,176,228,254])R(x,-144,1,8,NO);R(168,-141,68,20,osc(MA));R(169,-140,66,18,no(RO,.05));R(170,-139,64,16,'#7a2c44');txt('광장시장',203,-134,c2,1,.5);for(let i=0;i<11;i++){P(170+i*6,-140,LU);P(170+i*6,-123,LU)}
Z(12,i=>{const x=[18,40,62,84,106,150,254,286,308,330,352,376][i],c=[RS,GI,ME,CE][i%4];R(x,-144,1,9,NO);ha(x,-132,10,c);EB(x-4,-136,9,8,no(c,.12));EB(x-3,-135,4,5,lt(c,.5));R(x-2,-137,5,1,NO);R(x-1,-128,3,2,RO)});
// planta alta: tiendas de telas
R(0,-106,w,42,'#6a5480');for(const [x,l] of [[14,78],[106,74],[202,76],[296,88]]){R(x,-102,l,38,'#c89a88');R(x,-102,l,6,'#a87c80');ha(x+l/2,-92,30,AM);
for(let j=0;j<4;j++){R(x+2,-91+j*8,l-4,1,no(MA));for(let i=0;i*11<l-14;i++)rol(x+3+i*11,-95+j*8,10,TELA[(i*4+j*3+x)%9])}}
// vestidos de hanbok en exhibición
const vest=(x,a,b)=>{R(x-9,-101,19,37,c0);R(x-7,-97,15,1,MA);PG([[x-3,-89],[x+4,-89],[x+8,-67],[x-7,-67]],no(b,.1));for(const q of [-4,-1,2,5])R(x+q,-82,1,14,osc(no(b),.15));PG([[x-3,-96],[x+4,-96],[x+9,-88],[x+7,-86],[x+3,-90],[x+3,-87],[x-2,-87],[x-2,-90],[x-6,-86],[x-8,-88]],no(a,.1));R(x,-95,1,3,BL);R(x+1,-92,1,9,no(RO));R(x+1,-92,3,1,no(RO));R(x-7,-69,15,1,no(GI))};
vest(56,'#f0d060','#d85068');vest(128,'#a8e0d0','#e87898');vest(222,BL,'#5a78c0');vest(262,'#f0a0b0','#5aa088');vest(366,'#d0a0e0','#f0d070');
zz(161,-88,2);R(148,-88,30,2,no(M2));
// telas que cuelgan de la cabriada
Z(26,i=>{const x=6+i*15+rd(hs(i,3)*5),c=no(TELA[(i*5+2)%9],.18),h=10+rd(hs(i,4)*8);if(i%7===6)return;R(x,-107,7,h,c);R(x,-107,1,h,lt(c,.3));R(x+5,-107,2,h,osc(c,.15));R(x,-107+h-2,7,1,lt(c,.45));P(x+1,-107+h,c);P(x+4,-107+h,c)});
// baranda y riel de donde se cuelga todo
for(let x=2;x<w;x+=5)R(x,-73,1,9,c1);R(0,-74,w,2,'#9a98c0');R(0,-65,w,3,'#8a88b8');R(0,-65,w,1,'#c4c0e0');R(0,-62,w,2,c1);
// el pasillo: penumbra tibia con más puestos lejos
R(0,-60,w,60,'#6a5078');Z(24,i=>{const x=i*17+3,c=TELA[i%9];R(x,-34+i%3*2,12,24,no('#d8a080',.3));R(x,-37+i%3*2,12,4,no(c,.3));R(x+3,-24,4,12,'#5a4470');EB(x+3,-28,4,5,'#7a5a78')});R(0,-12,w,12,'#7a5c80');for(let i=0;i<w;i+=13)R(i,-10+i%3*3,9,1,'#8a6c8c');
pto(12,94,VE,'빈대떡',RO);pto(190,92,AZ,'국수',AZ);pto(342,46,RO,'떡볶이',RO);
// puesto 1: piedra de moler, pila de tortillas y plancha
EB(16,-20,16,6,no(PB));R(16,-24,16,7,no(c5));EB(16,-27,16,6,no(cb));R(30,-29,2,6,MA);R(20,-15,2,3,'#f0dca0');ge(27,-7,{top:'#8a80b8',del:BL,pa:'#e8a0b0',pelo:c5,br:[[-5,-13],[4,-17]]});
bar(12,94,VE);EB(16,-23,17,8,no(PB));R(16,-20,17,4,no(PB,.3));EB(16,-25,17,6,no(cb,.1));R(30,-28,2,5,MA);R(18,-16,3,2,c2);
for(const [x,n] of [[42,5],[53,7],[64,4]])Z(n,j=>{EB(x-5,-17-j*2,11,3,j%2?'#d89038':GI);R(x-3,-17-j*2,5,1,'#ffe090')});R(73,-17,26,2,NO);R(75,-18,9,1,GI);R(87,-18,8,1,GI);
// detrás de la barra de mandu: la escalera de las telas
Z(6,i=>{const x=112+i*12,c=no(TELA[(i*2+1)%9],.4);R(x,-46,9,46,c);R(x,-46,2,46,lt(c,.15));R(x+7,-46,2,46,osc(c,.15));EB(x,-49,9,5,lt(c,.3))});kt('만두',112,-62,'#e09040');
// puesto 2: ollas y fideos
Z(5,i=>R(256+i*4,-31,2,11+i%2*2,c2));R(253,-32,24,1,MA);bar(190,92,AZ);for(const x of [198,214]){R(x-6,-22,14,7,'#a8a8c0');R(x-6,-22,3,7,'#dcdcec');R(x-7,-23,16,2,'#e8e8f4');R(x-5,-23,12,1,c2)}for(const x of [252,264])pl_(x,-15,c2);EB(272,-19,8,5,BL);R(270,-16,11,1,AZ);
Z(5,i=>{const x=290+i*10,c=no(TELA[(i*4+3)%9],.4);R(x,-40,8,40,c);R(x,-40,1,40,lt(c,.2));EB(x,-43,8,5,lt(c,.3))});kt('한복',267,-82,'#a860a0');
// puesto 3: pastelitos rojos y brochetas
ge(366,-3,{top:RO,del:'#f0e0c0',gorra:BL,ríe:1,br:[[-7,-12],[7,-13]]});bar(342,46,RO);R(345,-18,18,3,'#a8a8c0');Z(8,i=>R(346+i*2,-20+i%2,2,2,i%3?'#e8503a':'#ff8a60'));Z(5,i=>{R(368+i*4,-25,1,10,'#c89a68');R(367+i*4,-24,3,7,i%2?ca:'#e0b070')});
cab(8,196,-58+16,3,9,[LU,AM]);cab(196,392,-42,3,9,[AM,LU]);
// gente de paso y columnas de los extremos
ge(323,0,{top:'#f0d8a0',falda:'#d86a88',largo:1,d:-1,br:[[-7,-9],[4,-8]]});
for(const x of [0,w-9]){R(x,-146,9,146,'#7a80ac');R(x,-146,2,146,'#a8b0d0');R(x+7,-146,2,146,'#50548c');R(x,-10,9,10,'#a090b4');R(x,-10,9,1,'#d0c0d8');R(x+7,-9,2,9,ce);for(let y=-140;y<-10;y+=12)P(x+4,y,'#50548c')}for(let i=0;i<14;i++){R(9,-107+i,14-i,1,'#7a80ac');R(w-9-14+i,-107+i,14-i,1,'#7a80ac')}
ve(108,-60,80,60);ve(286,-60,56,60)},
piso(w,h){R(0,0,w,h,'#4c4068');R(0,0,w,3,'#f4e4d4');R(0,3,w,1,'#a890a8');for(let i=0;i*10<w;i++){R(i*10,4,9,5,i%2?PB:'#9488a8');R(i*10,4,9,1,c5)}R(0,9,w,3,'#5a4c78');
// el sótano: despensa de tinajas, repollos y bolsas; más abajo, el subte
R(0,12,w,42,'#6a5474');for(let j=0;j<7;j++)for(let i=0;i<w/14+1;i++)R(max(0,i*14-j%2*7),13+j*6,13,5,(i*5+j*3)%4?'#745c7c':'#7e6684');
for(let k=0;k<4;k++){const x=k*100;R(x,12,7,42,'#8a7a9c');R(x,12,2,42,'#a898b8');R(x+93,12,7,42,'#5c4c74');EB(x+44,13,12,8,'#ffe0a050');ha(x+50,18,26,AM);R(x+49,12,1,4,NO);R(x+48,16,3,3,LU)}
R(14,24,72,2,MA);for(const x of [14,84])R(x,24,2,30,MA);Z(16,i=>{const x=18+i*4;R(x,25,2,19+i%3*2,i%2?c2:c0)});R(18,49,24,5,no(BL));Z(5,i=>EB(19+i*4,47,5,4,BL));Z(8,i=>{const x=112+i*9,y=47-(i%2)*0;EB(x,y,9,7,'#7ab088');EB(x+1,y,5,4,'#d0ecb8')});Z(6,i=>{EB(117+i*10,41,9,7,'#6aa07c');EB(118+i*10,41,5,4,'#c0e4ac')});Z(3,i=>EB(128+i*10,35,9,7,'#88bc90'));
for(const [x,c] of [[212,'#d8bc90'],[230,'#c8a880'],[248,'#d8bc90'],[221,'#c8a880']]){const y=x===221?30:42;EB(x,y,18,13,c);R(x+2,y+10,14,2,osc(c));R(x+7,y-2,4,3,osc(c,.2));EB(x+3,y+2,5,5,lt(c,.3))}zz(245,42,1);
R(306,30,82,2,MA);R(306,42,82,2,MA);Z(9,i=>{rol(310+i*8.5,26,8,TELA[i]);const c=[RO,GI,'#d07848'][i%3];R(311+i*9,36,5,6,no(c));R(311+i*9,35,5,1,BL)});Z(6,i=>{R(311+i*13,46,10,7,no(M2));R(311+i*13,49,10,1,osc(M2))});
R(0,54,w,4,'#8a7a9c');R(0,54,w,1,'#b0a0c0');R(0,58,w,h-58,c7);for(let i=0;i<w;i+=20)R(i,61,12,1,c1);
// tren de la línea 1
for(const x of [0,200]){R(x+3,66,194,28,'#c4cce0');R(x+3,66,194,2,'#eef2fc');R(x+3,86,194,3,AZ);R(x+3,92,194,2,'#7a80a8');for(let i=0;i<6;i++){const q=x+10+i*32;if(i%2){R(q,70,18,22,'#a8b0cc');R(q+1,72,7,11,c2);R(q+10,72,7,11,c2);R(q+9,70,1,22,ce)}else{R(q,72,22,11,c2);const o=[{k:0},{k:3},{k:2}][i/2];EB(q+3,75,9,8,no(GA[(i+x/100)%5]));PG([[q+3,78],[q+3,73],[q+6,76]],no(GA[(i+x/100)%5]));PG([[q+12,78],[q+12,73],[q+9,76]],no(GA[(i+x/100)%5]));P(q+6,79,INK);P(q+9,79,INK);EB(q+14,75,6,6,c0);R(q+14,74,6,2,NO);R(q+13,80,8,3,TELA[i+1])}}for(const a of [24,40,150,166])EB(x+a,92,9,9,'#50548c')}
R(0,101,w,2,'#9a98c0');for(let i=0;i<w;i+=10)R(i,103,6,3,'#5a4c78');R(0,107,w,h,cc);},
vivo(w,t){const n=fl(t*4),q=fl(t*2);Z(24,VAPOR);D(COC1(n%4),62,-46);D(COC2(n%4),203,-39);D(COSE(n%2),318,-88);
D(LENGUA(fl(t*5)%2),233,-29);D(me('bq1',()=>draw(20,12,()=>bq(10,10))),238,-10);
D(COME(1,{top:'#e8c060',q:'#5a8ad0'},(q>>1)%2),22,-24);D(COME(2,{top:VI,trenza:1},((q+1)>>1)%2),44,-24);D(COME(3,{top:'#5a90c0',q:'#e0b040',pelo:'#8a8498'},(q+(q>>2))%2),204,-24);D(COME(4,{top:'#60a888'},q%3===0?1:0),356,-24);
D(VAPOR(fl(t*8)%24),190,-54);D(VAPOR(fl(t*8+9)%24),206,-54);D(VAPOR(fl(t*8+5)%24),80,-50);D(VAPOR(fl(t*8+14)%24),344,-52)},
piezas:[{x:110,f:()=>S(74,52,()=>{ // barra de mandu con la torre de vaporeras de bambú
R(2,28,70,24,'#d8503f');R(2,28,4,24,'#ff8a68');R(66,28,6,24,'#a03448');R(2,48,70,4,'#8a2c40');Z(5,i=>{const x=8+i*12;R(x,34,10,10,c2);EB(x+1,37,8,6,BL);R(x+3,38,1,2,'#d8b890');R(x+5,38,1,2,'#d8b890')});tb(0,26,74);
for(const y of [2,10,18]){R(43,y,28,8,'#e0a850');R(43,y,3,8,'#ffd890');R(66,y,5,8,'#b07834');R(43,y+6,28,2,'#9a6430');Z(5,i=>R(48+i*4,y+2,1,3,'#b07834'))}tb(41,0,32)}),pl:[[0,74,26],[41,73,52]]},
{x:290,f:()=>S(50,50,()=>{ // mostrador de sedas con los rollos apilados
R(2,27,46,23,'#a85a3a');R(2,27,3,23,'#e09060');R(44,27,4,23,'#743848');R(2,47,46,3,'#743848');Z(3,i=>{const x=7+i*13;R(x,31,11,13,'#5a2c40');Z(3,k=>{const c=['#ff6a90','#ffd050','#4ac0a0','#60a0ff','#c080ff',BL,'#ff8040','#60d8e0','#f05050'][i*3+k];R(x+k*4,32,3,12,c);R(x+k*4,32,3,2,lt(c,.6))})});tb(0,24,50);
Z(3,k=>{const y=3+k*7,c=['#ff5a88',c6,'#3f9aff'][k];R(8,y,34,7,c);R(8,y,34,2,lt(c,.4));R(8,y+6,34,1,osc(c));EB(37,y,7,7,lt(c,.65));EB(39,y+2,3,3,osc(c));Z(5,i=>P(12+i*5,y+4,lt(c,.55)))});tb(8,0,36)}),pl:[[0,50,26],[8,44,50]]}],
obst:[{b:'st',x:86,f:()=>S(16,16,()=>{R(1,11,14,5,ce);R(1,11,14,1,'#b0b0cc');for(const x of [4,8,11])PG([[x-1,11],[x+1,7],[x+3,11]],'#ff9a2a');EB(1,3,14,8,c6);R(1,4,14,3,c6);R(2,5,3,4,c2);R(12,5,2,4,'#d8901a');EB(1,0,14,6,'#ffe98a');R(6,-1,4,2,c8);R(-1,5,2,2,c8);R(15,5,2,2,c8)})},
{b:'wk',v:26,x:212,f:i=>S(20,20,()=>{for(const [x,d] of [[6,i],[12,1-i]])R(x-d,16,3,4-d,'#c8602a');EB(4,11,13,7,'#3f7ae0');R(9,12,3,5,c3);PG([[2,10],[2,3],[7,7]],c9);PG([[15,10],[15,3],[10,7]],c9);EB(2,5,14,9,c9);EB(4,9,7,4,c2);R(5,8,1,2,INK);R(10,8,1,2,INK);P(7,10,'#e84a6a');R(0,3,19,2,'#f0f0ff');R(0,4,19,1,'#a0a0c8');EB(2,-1,6,5,'#ff5a4a');EB(11,-1,6,5,'#ffe07a');R(16,10,3,2,c9)})},
{b:'hg',n:2,fps:3,x:262,f:i=>S(18,56,()=>{const x=8+i;L(8,0,x,31,BL,1);PG([[x-2,48],[x+3,48],[x+7,56],[x+.5,52],[x-6,56]],'#2c68d8');PG([[x+4,37],[x+9,41],[x+4,46]],'#2c68d8');EB(x-6,31,13,20,'#4a98f0');EB(x-6,33,7,16,'#e8f4ff');R(x-2,29,5,3,'#ffd050');EB(x-4,34,4,4,c3);R(x-3,35,2,2,INK);TL([[x-5,41],[x-1,42],[x+4,40]],'#2c68d8',1);for(const [a,b] of [[0,44],[3,44],[1,47],[-2,46]])R(x+a,b,2,1,'#a0d0ff')})}]};

/* ============ 2. LOTO: el patio del templo bajo el techo de farolitos ============ */
const LOT=[RS,GI,ME,'#fff0f0',CE,'#ffa868'];
// farolito de loto, en cuatro tamaños: x = centro, y = medio
const LO=['..L..|cLLLc|ccccc|.ggg.','...L...|.cLLLc.|ccLLLcc|cLLLLLc|.dcccd.|..ggg..','.....L.....|....LLL....|c...LLL...c|cc.LLLLL.cc|cccLLLLLccc|cLLcLLLcLLc|dLLLcLcLLLd|.dLLLcLLLd.|...ggggg...','.......L.......|......LLL......|......LLL......|.c...LLLLL...c.|.cc..LLLLL..cc.|cccc.LWWWL.cccc|ccccLLWWWLLcccc|cLLccLLLLLccLLc|cLLLLcLLLcLLLLc|dLLLLLcLcLLLLLd|.ddLLLLcLLLLdd.|....ggggggg....'].map(q=>q.split('|'));
const loti=(x,y,n,c)=>{const m=LO[n],q={L:lt(c,.45),c,d:osc(c,.22),g:'#4a9a80',W:BL};x-=m[0].length>>1;y-=m.length>>1;m.forEach((f,j)=>[...f].forEach((k,i)=>{if(q[k])P(x+i,y+j,q[k])}))};
const FILA=[[-93,0,7],[-101,1,9],[-111,1,12],[-123,2,15],[-138,3,20]]; // de lejos a cerca
const TECHO=n=>me('techo'+n,()=>draw(400,66,()=>{g.translate(0,150);FILA.forEach(([y,k,d],j)=>{const m=[0,-1,0,1][n]*(j>2?1:j>0?.6:0),r=[3,4,6,8][k];R(122,y-r,276,1,c1);for(let i=-34;i<34;i++){const x=rd(258+i*d);if(x<126+r||x>393-r)continue;const c=LOT[((i+j*2)%6+6)%6],b=(i+n)%4===0&&j>1?1:0;if(j>2)EB(x-r*1.5,y-r*1.4,r*3+1,r*3,c+'22');P(x,y-r+1,NO);loti(rd(x+m),y+b,k,j<2?mix(c,'#6a5490',.3-j*.12):c);if(j>2){R(x+m,y+r-1+b,1,2,NO);R(x+m-1,y+r+1+b,3,4,BL);P(x+m,y+r+2+b,RO)}}})}));
// techo de tejas: alero de x0 a x1 en ya, cumbrera en yc
const tej=(x0,x1,ya,yc,ins,c=TJ)=>{const m=(x0+x1)/2,W2=(x1-x0)/2,al=x=>ya-rd(6*abs((x-m)/W2)**4),cu=x=>{const d=min(x-x0,x1-x);return d>=ins?yc:rd(yc+(al(x)-3-yc)*(1-d/ins)**.62)};
for(let x=x0;x<=x1;x++){const a=cu(x),b=al(x),q=(x-x0)%5;R(x,a,1,b-a,q<2?lt(c,.16):q===4?osc(c,.35):c);for(let y=a+4;y<b-1;y+=5)if(q>1)P(x,y+(x%3?0:1),osc(c,.25));R(x,b,1,3,q<3?lt(c,.35):osc(c,.4));R(x,b+3,1,2,q<3?no(VE):NO);R(x,a-1,1,2,lt(c,.3))}
R(x0+ins-2,yc-4,x1-x0-ins*2+5,4,osc(c,.15));R(x0+ins-2,yc-4,x1-x0-ins*2+5,1,lt(c,.4));for(const x of [x0+ins-5,x1-ins+1]){R(x,yc-7,5,7,osc(c,.2));R(x,yc-7,5,1,lt(c,.4))}};
// aleros pintados: dancheong
const dan=(x,y,w)=>{R(x,y,w,12,no(VE,.12));R(x,y,w,3,no('#3a5a98',.1));for(let i=0;i<w;i+=8){const k=min(8,w-i);R(x+i+1,y+3,min(5,k),5,no(RO,.08));R(x+i+2,y+4,min(3,k),3,ca);P(x+i+3,y+5,no(AZ));R(x+i+6,y+3,min(1,k),6,'#7ac0a8');P(x+i+3,y+1,RS)}R(x,y+8,w,1,BL);R(x,y+9,w,4,no('#a84848',.1));for(let i=2;i<w-3;i+=8){R(x+i,y+10,4,1,ca);P(x+i+5,y+11,ME)}};
const col=(x,y,h)=>{R(x,y-h,6,h,no('#b04a48',.12));R(x,y-h,2,h,no('#e07868',.1));R(x+5,y-h,1,h,no('#702c48'));R(x-1,y-3,8,3,no(PB,.1));R(x,y-h,6,5,no(VE,.1));R(x,y-h+5,6,1,BL)};
const MONJE=n=>me('monje'+n,()=>draw(58,48,()=>{const a=[0,3,-4,-10][n]+22;L(a+4,10,16,0,NO,1);L(a+22,10,34,0,NO,1);R(a,10,28,6,no('#b07a50',.1));R(a,10,28,2,'#e0a878');R(a,15,28,1,no(MA));R(a,10,3,6,ca);R(a+24,10,2,6,RO);
ge(47,46,{d:-1,pelo:'#c8a890',top:'#9a96b0',falda:'#8a86a4',cinta:MA,br:[[5,-10],[a+20-47,-31]]});PG([[43,31],[46,31],[51,40],[51,45],[48,45]],M2);if(n===3)for(const [x,y,h] of [[5,6,14],[1,3,20]])for(let j=0;j<h;j++)P(x+rd(((j/h-.5)*2)**2*3),y+j,LU)}));
const REZA=n=>me('reza'+n,()=>draw(22,26,()=>{if(n)ge(10,24,{top:'#e8a8b8',falda:'#8a80b8',rod:1,pelo:cb,br:[[4,-12],[5,-12]]});else{PG([[2,24],[4,14],[12,11],[13,24]],no('#8a80b8'));PG([[4,16],[13,9],[17,13],[11,19]],no('#e8a8b8'));EB(13,9,7,7,c0);EB(12,8,7,5,cb);EB(10,8,4,4,cb);P(18,13,INK);L(12,14,18,18,no('#e8a8b8'),2);R(18,17,2,2,c0)}}));
const CUELGA=n=>me('cuelga'+n,()=>draw(28,48,()=>{ge(12,46,{top:'#5a88b8',bot:c1,ríe:1,br:[[-3,-17],[6,-17]]});ge(13,34,{top:GI,sen:1,ríe:1,pelo:'#4a3040',br:[[-5,-11],[5+n,-21+n]]});R(10,26,2,7,no('#c05878'));R(15,26,2,7,no('#c05878'));L(18+n,12+n,19+n,4,NO,1);loti(19+n,6+n,2,RS)}));
const eLo={w:400,perfil:[[118,24,48,4]],
fondo(w){const Y=-24;
// copa oscura del árbol viejo, por detrás de los faroles
Z(230,i=>{const a=hs(i,1),x=134+a*122,y=-143+hs(i,2)**.8*(50-abs(a-.5)*44),k=(y+143)/50;EB(x,y,9,6,no(mix('#6a9084','#34505e',k),.3));R(x+2,y+1,4,1,no(mix('#8cb09a','#4a6c70',k),.25))});
// tronco de la sófora, con sus puntales
PG([[176,Y],[183,-46],[182,-74],[172,-100],[180,-102],[190,-84],[196,-112],[204,-112],[202,-82],[218,-104],[224,-100],[208,-70],[207,-46],[216,Y]],no('#6a4c50',.15));PG([[183,Y],[188,-50],[187,-76],[192,-78],[194,-50],[193,Y]],no('#94706a',.15));for(let i=0;i<14;i++)L(186+i%5*4,-30-i*4,187+i%5*4,-36-i*4,no('#4c3444'),1);TL([[172,-100],[158,-112],[142,-114]],no('#6a4c50',.2),4);L(152,-24-0,156,-108,no(M2,.25),2);R(180,-62,29,2,GI);Z(5,i=>PG([[182+i*5,-60],[186+i*5,-60],[184+i*5,-54]],[BL,RO,CE][i%3]));
// pabellón de la campana
R(4,-10,110,10,no(c5,.1));Z(8,i=>{R(4+i*14,-10,13,5,no(i%2?cb:c5,.08));R(max(4,-3+i*14),-5,13,5,no(i%2?PB:c5,.08))});R(2,-12,114,3,'#d8d0d8');
R(12,-62,94,50,c1);ha(58,-40,48,AM);R(12,-22,94,1,no(MA));for(let i=0;i<94;i+=6)R(12+i,-22,1,10,no('#a84848'));R(12,-23,94,2,no('#c86058'));
dan(6,-73,106);col(10,-12,49);col(100,-12,49);tej(-0,118,-78,-108,30);
R(57,-61,3,5,NO);EB(52,-61,12,7,no(c4));R(54,-59,2,2,GI);PG([[46,-55],[70,-55],[74,-20],[42,-20]],no(c4,.1));EB(46,-59,24,9,no(c4,.1));PG([[48,-55],[53,-56],[51,-20],[45,-20]],'#a0ccb0');PG([[66,-55],[70,-55],[74,-20],[68,-20]],no('#38605c'));for(const [y,a] of [[-53,24],[-25,31]]){R(58-a/2,y,a,3,'#88b8a0');for(let i=1;i<a-1;i+=3)P(58-a/2+i,y+1,no('#38605c'))}for(const x of [51,60])Z(9,i=>P(x+i%3*2,-48+fl(i/3)*2,'#c8e8c8'));EB(54,-37,9,9,'#c0dcb0');EB(56,-35,5,5,no(c4));R(41,-21,35,2,'#a0ccb0');
for(const x of [122,395]){const y=-rd(perfilE(eLo,x));R(x,-147,3,147+y,no(M2,.25));R(x,-147,1,147+y,no('#d8a070',.25));R(x-1,-149,5,3,GI)}
// la escalera y su farol de piedra
for(let x=118;x<166;x++){const y=-rd(perfilE(eLo,x+.5));R(x,y-9,1,9,no(PB,.15));R(x,y-10,1,2,'#d8d0dc')}for(const [x,y] of [[122,0],[160,-24]]){R(x-3,y-14,7,14,no(c5));R(x-4,y-16,9,3,'#d8d0dc')}ha(160,-48,16);R(158,-46,5,6,no(PB));R(155,-52,11,7,no(c5));R(158,-51,5,5,LU);PG([[152,-52],[160.5,-59],[169,-52]],no(cb));R(159,-61,3,3,no(cb));
// salón: basamento, puertas de flores y techo
R(262,Y-9,138,9,no(c5));Z(10,i=>{R(262+i*14,Y-9,13,8,no(i%2?cb:c5,.1))});R(260,Y-11,140,3,'#dcd4dc');
R(268,Y-47,126,36,no(M2,.15));ha(331,Y-28,56,AM);
const flo=(x,c)=>{R(x,Y-44,15,33,no(VE,.1));R(x+1,Y-42,13,22,LU);for(let j=0;j<5;j++)for(let i=0;i<3;i++){const q=x+2+i*4+(j%2?1:0),y=Y-41+j*4;P(q+1,y,c);P(q+1,y+2,c);P(q,y+1,c);P(q+2,y+1,c);P(q+1,y+1,BL)}R(x+1,Y-18,13,6,no(RO,.1));EB(x+5,Y-17,5,4,ca);R(x,Y-44,1,33,'#7ac0a8')};
[[276,RO],[291,'#d06090'],[356,RO],[371,'#d06090']].forEach(q=>flo(...q));R(312,Y-45,38,34,no(MA));R(314,Y-43,34,32,'#ffd078');R(314,Y-43,34,9,c2);Z(5,i=>{const x=319+i*6;R(x,Y-24,2,8,BL);PG([[x-1,Y-25],[x+1,Y-30],[x+3,Y-25]],c9);P(x,Y-26,BL)});R(314,Y-16,34,5,no(RO));for(let i=0;i<34;i+=5)P(316+i,Y-14,GI);loti(323,Y-19,1,RS);loti(338,Y-19,1,RS);
dan(264,Y-59,134);for(const x of [268,307,350,389])col(x,Y-11,37);tej(258,399,Y-64,-128,34);
// zapatos en fila sobre el escalón, y uno que se durmió esperando
R(296,Y-4,72,4,no(cb,.05));R(296,Y-4,72,1,BL);Z(8,i=>{const x=299+i*7,c=[RO,BL,AZ,GI,'#6a4a5a',RS,ME,c1][i];R(x,Y-6,2,2,c);R(x+3,Y-6,2,2,c);P(x,Y-7,osc(c));P(x+3,Y-7,osc(c))});zz(380,Y-11,0,-1);
// pagoda de piedra
{const x=242,c=no(c5,.1),q=osc(c,.18);R(x-14,Y-5,28,5,q);R(x-14,Y-5,28,1,lt(c,.3));R(x-10,Y-10,20,5,c);let y=Y-10;[[18,10],[15,7],[12,6],[10,5],[8,4]].forEach(([a,h])=>{R(x-a/2,y-h,a,h,c);R(x-a/2,y-h,2,h,lt(c,.25));R(x+a/2-2,y-h,2,h,q);y-=h;PG([[x-a/2-6,y-1],[x-a/2,y-4],[x+a/2,y-4],[x+a/2+6,y-1]],c);R(x-a/2-6,y-1,a+12,1,q);P(x-a/2-6,y-2,c);P(x+a/2+5,y-2,c);y-=4});R(x-3,Y-17,6,6,NO);P(x,Y-15,LU);R(x-1,y-7,2,7,q);EB(x-3,y-6,6,3,c);P(x,y-8,c);R(x-13,Y-7,3,2,GI);EB(x+9,Y-8,4,3,'#d8d0dc')}
mi(226,Y,{k:3,top:'#9a96b0',b:1,br:[[-3,-13],[4,-13]]});
ve(166,Y-56,64,56);ve(262,Y-16,132,16,'#4a4488')},
piso(w,h){R(0,0,w,h,'#54405c');R(0,0,w,3,'#f0e6ec');R(0,3,w,1,PB);Z(w/20,i=>{R(i*20,4,19,6,i%3?c5:PB);R(i*20,4,19,1,cb);if(i%2){EB(i*20+13,3,7,4,'#6a9a80');P(i*20+15,3,'#a0d0a0')}});R(0,10,w,2,'#6a5c80');
// muro de contención de piedra encastrada
for(let j=0;j<5;j++)for(let i=-1;i<w/15+1;i++){const x=i*15+(j%2)*7+rd(hs(i,j)*3),y=12+j*7,a=min(w,x+13+rd(hs(i,j+9)*2));if(a<=0||x>=w)continue;const c=mix('#9a90a8',ce,hs(i,j+3));R(max(0,x),y,a-max(0,x),6,c);R(max(0,x),y,a-max(0,x),1,lt(c,.22));if(hs(i,j+5)>.85)R(max(0,x),y,6,2,'#6a9a80')}
for(let x=0;x<w;x++){const b=47+rd(2*sin(x/w*PI*6)+sin(x/w*PI*22));R(x,b,1,h,'#54405c');P(x,b,'#7a5c70');R(x,b+34+rd(3*sin(x/w*PI*8+1)),1,h,'#44344e');R(x,b+72+rd(3*sin(x/w*PI*4)),1,h,'#3a2a40')}
Z(50,i=>{EB(hs(i,1)*(w-8),54+hs(i,2)*(h-60),4+i%4,3,i%2?'#6a5468':'#3e2e48')});
for(const [x,d] of [[190,-1],[204,1],[216,1],[176,-1]])TL([[x,46],[x+d*7,60],[x+d*5,74],[x+d*18,92],[x+d*15,112]],'#8a6a68',2);
// la fuente de agua de vertiente, con sus cucharones de calabaza
R(34,13,54,36,cb);R(37,16,48,33,cc);ha(61,26,20);R(60,16,1,5,NO);loti(61,24,2,GI);R(44,40,34,9,c5);R(44,40,34,2,'#e0d8e4');R(47,41,28,3,'#7ac0d8');R(37,30,14,3,'#9ab070');R(37,30,14,1,'#c8d898');R(50,32,2,9,'#c0f0f8');for(const x of [58,66]){EB(x,37,6,5,'#e8b868');L(x+5,38,x+10,34,'#c89048',1)}zz(100,48,2);
// tejas con flor de loto y un jarrón celadón, enterrados desde hace siglos
for(const [x,y] of [[290,62],[316,70],[58,74]]){EB(x-8,y-8,17,17,'#7a7090');EB(x-6,y-6,13,13,'#94889c');for(const [a,b] of [[0,-4],[3,-2],[4,1],[2,4],[-2,4],[-4,1],[-3,-2]])R(x+a,y+b,2,2,c5);R(x,y,2,2,'#e0d4d8')}
// la madriguera de la ardilla, con su reserva de bellotas
EB(228,54,46,26,'#33283f');ha(251,66,16);R(250,55,1,5,'#8a6a68');R(249,60,3,3,LU);Z(9,i=>{EB(234+i%5*5,73-fl(i/5)*4,5,5,'#c08040');R(234+i%5*5,72-fl(i/5)*4,5,2,'#e8c070')});TL([[266,77],[270,72],[267,67]],'#c87848',3);EB(256,70,11,8,'#d88848');EB(252,67,8,7,'#d88848');R(258,72,7,1,cd);P(254,70,INK);R(253,66,2,2,'#a85a34');
for(const [x,y,d] of [[197,66,-1],[211,70,1],[183,66,-1],[218,86,1],[208,90,-1],[170,84,-1]])TL([[x,y],[x+d*6,y+5],[x+d*8,y+12]],'#7a5c62',1);
Z(16,i=>{const x=hs(i,31)*(w-20),y=92+hs(i,32)*(h-100);EB(x,y,12+i%3*4,8,TJ);EB(x+1,y,7,3,'#80708a')});
EB(350,60,18,20,'#7ab0a0');R(355,76,9,10,'#7ab0a0');R(356,56,6,5,'#7ab0a0');R(355,55,8,2,'#a8d8c0');EB(352,63,6,9,'#b0dcc8');L(360,66,364,72,BL,1);P(361,65,BL);R(353,85,13,1,c4)},
vivo(w,t){D(TECHO([0,1,2,3][fl(t*1.6)%4]),0,-150);const c=t%3.2,m=c<1.6?0:c<2.2?1:c<2.4?2:c<2.7?3:0;D(MONJE(m),52,-58);
D(REZA(fl(t*.8)%2),284,-59);D(CUELGA(fl(t*1.5)%2),364,-70);D(me('fam',()=>draw(40,26,()=>{ge(10,24,{top:'#f0e0c8',falda:'#5a9a88',largo:1,br:[[-4,-8],[7,-9]]});ge(26,24,{top:'#6a80b8',d:-1,br:[[-6,-9],[4,-8]]});loti(18,15,1,GI)})),18,-36);
Z(5,i=>{const u=(t*.12+i*.2)%1;P(rd(200+i*36+8*sin(u*6+i)),rd(-86+u*56),[GI,LU][i%2])})},
piezas:[{x:172,f:()=>S(60,52,()=>{ // mesa donde se escriben los deseos
R(2,28,56,24,'#d85a80');R(2,28,3,24,'#ff9ab8');R(53,28,5,24,'#a03a68');Z(8,i=>PG([[2+i*7,52],[5.5+i*7,47],[9+i*7,52]],'#ffd050'));R(9,32,30,15,BL);txt('꽃',24,37,'#c83a5a',1,.5);loti(13,40,0,'#ff80a8');loti(35,40,0,'#ffb040');tb(0,26,60);R(27,3,30,23,'#3f9a88');R(27,3,3,23,'#8ae0c0');R(53,3,4,23,'#2a6a68');for(const [x,c] of [[32,'#ff80a8'],[43,'#ffd050']]){R(x,8,9,14,'#1c4a50');loti(x+4,16,1,c)}tb(25,0,34)}),pl:[[0,60,26],[25,59,52]]}],
obst:[{b:'st',x:90,f:()=>S(18,13,()=>{for(const [x,y,c] of [[5,0,'#f04a88'],[0,4,'#ff80ac']]){PG([[x,y+1],[x+2,y+3],[x+5,y+3],[x+8,y+1],[x+13,y],[x+13,y+8],[x+2,y+8],[x,y+5]],c);EB(x+5,y,7,3,'#7a3458');R(x+1,y+7,12,1,BL);R(x+11,y+2,1,4,lt(c,.4));P(x+3,y+5,'#ffe070');P(x+2,y+4,'#ffe070');P(x+4,y+4,'#ffe070')}})},
{b:'wk',v:26,fps:7,x:148,f:i=>S([18,1],[12,4],()=>{for(const [x,d] of [[5,i],[12,1-i]])R(x-d,10,3,2,'#ffb070');PG([[4,11],[3,5],[5,1],[8,2],[9,-1],[12,1],[14,0],[15,3],[18,4],[17,7],[18,10],[15,11]],'#a85830');for(const [x,y] of [[7,4],[10,2],[13,4],[9,7],[12,8],[15,7]])R(x,y,1,2,'#f0b080');EB(0,4,8,8,'#ffdcb0');R(-1,8,2,2,INK);R(3,6,2,2,INK);EB(5,3,3,3,'#e09060');for(const [x,y,c] of [[8,-2,c6],[13,-1,'#ff5a4a']]){PG([[x,y+3],[x-3,y-1],[x+3,y-1]],c);L(x,y+2,x,y+5,'#fff0a0',1)}})}, // erizo con hojas de otoño pinchadas
{b:'hg',n:2,fps:2,x:352,f:i=>S(20,60,()=>{L(9,0,9+i,42,BL,1);const x=9+i,c='#ff5a94';EB(x-8,43,18,13,c);R(x-2,45,6,8,'#fff6b0');PG([[x-8,53],[x-8,43],[x-1,53]],'#ff9ac0');PG([[x+9,53],[x+9,43],[x+2,53]],'#d83a78');PG([[x-4,54],[x+.5,42],[x+5,54]],'#ffc0d8');R(x-6,54,14,3,'#3fb080');R(x-1,57,3,2,c6)})}]};
SEU.esc.loto=eLo;

/* ============ 3. BAILES: la calle de los estudiantes, con pantalla, cabinas de karaoke y una tarima que empuja ============ */
const gk=(x,y)=>{PG([[x-3,y],[x-2,y-44],[x-9,y-62],[x-6,y-63],[x,y-50],[x+6,y-64],[x+9,y-62],[x+3,y-42],[x+4,y]],no('#6a4c50'));R(x-1,y-44,1,44,no('#a07868'));Z(9,i=>{L(x-3,y-6-i*5,x+4,y-9-i*5,'#8a5a50');P(x-2+i%3*2,y-7-i*5,BL)});ha(x,y-74,40,GI);
Z(120,i=>{const a=hs(i,x)*6.283,r=hs(i,x+1)**.5,X=x+cos(a)*r*27,Y=y-74+sin(a)*r*23,k=clamp((Y-y+97)/46,0,1);EB(X-4,Y-3,8,6,no(mix('#ffd860','#b87840',k),.12));P(X-1,Y-2,no(LU,.05))});Z(20,i=>{const a=i*2.4,r=sqrt(i/20)*24;P(x+cos(a)*r,y-74+sin(a)*r*.85,BL);P(x+cos(a)*r+1,y-74+sin(a)*r*.85,LU)})};
// quien baila: p = pose
const POS=[[0,[-9,-19],[7,-17],-4,3],[0,[7,-13],[11,-14],-2,5],[3,[-9,-9],[9,-9],-6,6],[-4,[-7,-22],[8,-22],-4,4]];
const baila=(x,y,p,o)=>{const [d,a,b,f1,f2]=POS[p],Y=y+min(0,d),c=no(o.top,.05),q=no(o.bot||'#3a3a70',.1),h=y-21+d;L(x-2,h+13,x+f1,Y-2,q,3);L(x+2,h+13,x+f2,Y-2,osc(q,.15),3);R(x+f1-1,Y-2,4,2,BL);R(x+f2-1,Y-2,4,2,BL);R(x-3,h+6,7,8,c);R(x-3,h+6,2,8,osc(c,.2));R(x-3,h+10,7,1,lt(c,.45));L(x-3,h+8,x+a[0],y+a[1]+d,osc(c,.15),2);L(x+3,h+8,x+b[0],y+b[1]+d,c,2);R(x+a[0],y+a[1]+d,2,2,c0);R(x+b[0],y+b[1]+d,2,2,c0);
EB(x-3,h,7,7,c0);R(x-3,h,7,2,o.pelo||NO);R(x-3,h,1,4,o.pelo||NO);R(x+3,h,1,3,o.pelo||NO);P(x-1,h+3,INK);P(x+2,h+3,INK);R(x,h+5,2,1,'#a83a50');if(o.gorra){R(x-3,h-1,7,3,o.gorra);R(x+(p%2?2:-5),h+1,4,1,osc(o.gorra))}if(o.col){R(x-5,h+1,2,p===3?3:7,o.pelo||NO);R(x+4,h+1,2,p===3?3:7,o.pelo||NO)}};
const RONDA=n=>me('ronda'+n,()=>draw(132,38,()=>{const y=33;baila(14,y,n,{top:'#ff80a8',col:1,pelo:'#8a4a5a'});baila(37,y,(n+1)%4,{top:'#60c8d8',gorra:GI});baila(95,y,(n+1)%4,{top:'#ffc860',bot:'#7a4a8a',col:1});baila(118,y,n,{top:'#8ad8a0',gorra:'#e8586a'});
EB(48,y,37,5,'#fff0a830');if(n===2){g.save();g.translate(66,y-21);g.scale(1,-1);mi(0,2,{k:0,top:'#7a60d0',br:[[-8,-17],[8,-17]]});g.restore()}else mi(66,y+[1,-1,0,-5][n],{k:0,top:'#7a60d0',br:[[[-10,-16],[8,-6],0,[-8,-20]][n],[[7,-5],[11,-15],0,[8,-20]][n]]})}));
const ONDA=n=>me('onda'+n,()=>draw(100,42,()=>{R(0,0,100,42,c7);for(let i=0;i<10;i++)R(0,i*4+2,100,1,'#30286a');Z(20,i=>{const a=4+rd((.5+.5*sin(i*.9+n*1.05))*(.5+.5*sin(i*.37-n*1.05*2))*24)+rd(hs(i,n%3)*4);for(let j=0;j<a;j+=3)R(1+i*5,38-j,4,2,mix('#50e0f0','#ff70c0',clamp(j/24,0,1)))});for(let k=0;k<2;k++){let py=0;for(let x=0;x<100;x++){const y=rd(12+k*3+(5-k)*sin(x*(.12+k*.05)+n*PI/3*(k?-1:1)));for(let q=min(py||y,y);q<=max(py||y,y);q++)P(x,q,k?'#ffd060':c3);py=y}}}));
const CANTA=(k,n)=>me('canta'+k+n,()=>draw(24,28,()=>{const c=NO;if(k===1){mi(8,27,{k:3,top:c,br:[[-5,-6],[5,-13]]});R(13,12,2,3,GI)}else{EB(6,5-n,7,7,c);R(5,12-n,9,8,c);R(6,20-n,3,8+n,c);R(11,20-n,3,8+n,c);L(13,14-n,16,10-n,c,2);R(15,7-n,2,3,GI);L(6,14-n,n?0:2,n?4:17,c,2);if(k===2){EB(4,3-n,4,5,c);EB(11,3-n,4,5,c)}}if(n){R(20,1,1,5,BL);R(18,5,3,2,BL);R(20,1,3,1,BL)}R(18,4+n*3,1,5,BL);R(16,8+n*3,3,2,BL);R(19,4+n*3,2,1,BL)}));
const TECLA=n=>me('tecla'+n,()=>draw(46,34,()=>{ge(15,32-n,{top:'#e8a860',gorra:'#5a88b8',ríe:1,br:[[4+n*3,-10],[13-n*3,-10]]});R(14,22,28,4,cc);R(15,21,26,2,BL);Z(8,i=>R(17+i*3,21,1,1,INK));L(20,26,34,33,ce);L(36,26,22,33,ce);R(38,18,1,4,'#8a84b0');L(38,18,30,13,'#8a84b0');R(28,12,3,3,NO);R(n?34:39,4+n*2,1,6,CE);R(n?32:37,9+n*2,3,2,CE);R(n?35:40,4+n*2,2,2,CE)}));
const FLE=n=>me('fle'+n,()=>draw(120,22,()=>{for(let i=-1;i<8;i++)for(const [k,c] of [[0,c3],[1,'#ffe060'],[2,'#ff80c0']]){const x=i*18+n*3+k*3;for(let j=0;j<9;j++){const a=x+(j<5?j:8-j);if(a>=0&&a<118)R(a,7+j,2,1,c)}}}));
const eBa={w:420,cintas:[[176,120,1.35]],
fondo(w){
// edificio de las cabinas: ladrillo, ventanas de estudiantes y terraza verde con su tanque amarillo
R(0,-128,96,128,no('#a0686c',.25));for(let j=0;j<30;j++)Z(12,i=>{if(hs(i,j)>.5)R(2+i*7+j%2*3,-126+j*4,5,2,no(hs(i,j+3)>.5?'#b87c78':'#8a5868',.25))});R(88,-128,8,128,no('#7a5060',.35));R(-0,-132,98,5,no(c5));R(0,-132,98,1,'#d8d0e0');R(0,-134,96,2,no('#5aa080'));
EB(12,-148,24,8,no('#f0c860'));R(12,-144,24,10,no(GI));R(12,-144,4,10,no('#ffe090'));R(31,-144,5,10,no('#a87a48'));R(12,-139,24,1,no('#a87a48'));Z(4,i=>{R(50+i*9,-138,7,4,no('#c86850'));EB(50+i*9,-144,7,7,no('#5a9a70'));P(52+i*9,-142,RO);P(55+i*9,-140,RO)});
const ven=(x,y,l,q)=>{R(x-2,y-2,24,26,no(c5));R(x,y,20,22,l?LU:'#545090');if(l)R(x,y,20,7,c2);q&&q(x+10,y+22);R(x+9,y,1,22,no('#d8c8d8'));R(x-3,y+23,26,2,'#d8d0e0')};
ven(8,-120,1,(x,y)=>{ge(x+4,y+8,{top:'#6a90c8',pelo:'#4a3040'});R(x-9,y-6,11,6,no(M2));R(x-8,y-9,3,3,RO);R(x-4,y-10,2,4,AZ)});ven(37,-120,1,(x,y)=>{mi(x,y+6,{k:2,top:RS,dor:1})});ven(66,-120,0);
ven(8,-90,0);ven(37,-90,1,(x,y)=>{Z(4,i=>R(x-9+i*5,y-14+i%2*2,4,14,[RS,CE,GI,ME][i]))});ven(66,-90,1,(x,y)=>ge(x,y+7,{top:ME,d:-1,largo:1,br:[[-6,-12],[5,-15]]}));
R(29,-104,7,9,c5);EB(30,-102,5,5,ce);R(29,-74,7,9,c5);EB(30,-72,5,5,ce);
// cartel de neón y las tres cabinas de vidrio
R(8,-62,80,18,c7);for(const [x,y,a,b] of [[8,-62,80,1],[8,-45,80,1],[8,-62,1,18],[87,-62,1,18]])R(x,y,a,b,'#ff70b8');R(10,-60,76,14,NO);ha(48,-54,46,'#ff70b8');txt('노래방',50,-56,'#ffc0e0',1,.5);for(const x of [16,76]){EB(x,-57,5,5,CE);L(x+2,-53,x+1,-48,CE,2)}
R(4,-42,88,42,cc);Z(3,i=>{const x=6+i*29,c=['#ff80b0','#70c8f0','#ffb860'][i];R(x,-40,26,40,c);R(x,-40,26,14,lt(c,.35));for(let j=0;j<9;j++)P(x+3+(j*7)%21,-37+j%4*3,BL);R(x+19,-31,6,9,c7);R(x+20,-30,4,6,lt(c,.6));R(x,-6,26,6,osc(c,.25));R(x+25,-40,1,40,BL);L(x+2,-10,x+12,-38,'#ffffff30',2)});R(4,-43,88,2,'#c8c0e0');
// calle del fondo: casitas con luz y el puestito de comidas
Z(9,i=>{const x=98+i*24,h=44+rd(hs(i,7)*26);R(x,-h,24,h,no(['#7a6490','#8a6c8c',cf][i%3],.35));R(x,-h,24,2,no('#a898b8',.3));for(let j=0;j<fl((h-20)/12);j++)for(const a of [4,14])R(x+a,-h+6+j*12,6,7,hs(i*2+a,j)>.35?LU:'#545090')});R(98,-14,226,14,'#5a4c80');
R(100,-42,78,42,'#e0a080');R(100,-42,78,12,'#c08078');R(100,-44,78,4,no(ME));for(let i=0;i<78;i+=6)R(100+i,-40,6,5,i%12?no(ME):BL);kt('분식',104,-62,'#3f9a88');Z(9,i=>pl_(106+i*8,-20,i%2?RO:GI));R(100,-14,78,14,no(VE));
// la pantalla en su torre de caños, con parlantes
for(const x of [178,290]){R(x,-128,2,122,'#8a88b8');R(x+6,-128,2,122,cf);for(let y=-126;y<-8;y+=8)L(x+1,y,x+7,y+8,'#8a88b8')}R(178,-130,120,4,'#a8a6d0');ha(238,-98,66,'#c080f0');R(186,-124,104,46,cc);R(186,-124,104,1,'#a8a6d0');
for(const x of [172,292]){Z(2,i=>{const y=-44+i*20;R(x,y,16,19,NO);R(x,y,16,1,'#8a84b0');EB(x+3,y+3,10,10,cf);EB(x+6,y+6,4,4,c7);R(x+3,y+15,10,1,cf)})}for(const [x,c] of [[196,RS],[220,CE],[254,GI],[278,ME]]){R(x-3,-77,7,5,cc);R(x-2,-72,5,2,c);PG([[x-2,-70],[x+3,-70],[x+12,-8],[x-11,-8]],c+'18')}
R(172,-6,128,6,c1);R(172,-6,128,1,'#c0a8f0');for(let i=0;i<128;i+=6)P(174+i,-3,[RS,CE,GI][i%3]);
// librería y casa de té
R(318,-86,102,86,no('#7a5a78',.25));R(318,-90,102,4,no(c5));R(318,-90,102,1,'#e0d8e8');Z(3,i=>ven(326+i*32,-80,i!==1,i===2?(x,y)=>zz(x,y,0):0));R(322,-46,94,46,no(M2,.3));R(325,-42,52,30,LU);Z(3,j=>{Z(16,i=>{const h=5+rd(hs(i,j+60)*3);R(326+i*3.2,-33+j*10-h,2,h,no(TELA[(i*4+j)%9],.15))});R(325,-33+j*10,52,1,no(MA))});R(382,-40,24,40,LU);R(384,-38,20,38,no(c4));R(386,-35,16,20,c2);ge(394,-8,{top:'#f0e0c8',pelo:cb});R(384,-14,20,14,no(c4));P(387,-10,GI);
cab(94,420,-68,3,21,[RS,LU,CE,LU]);cab(94,320,-100,6,12,[LU,GI]);
gk(323,0);gk(406,0);R(348,-64,18,16,'#34406c');R(349,-63,16,14,'#4a68a8');PG([[351,-60],[357,-58],[363,-60],[363,-52],[357,-50],[351,-52]],BL);R(357,-58,1,8,'#8a94c0');for(const y of [-57,-55]){R(352,y,4,1,'#a0a8c8');R(359,y,4,1,'#a0a8c8')}kt('호떡',368,-64,VE);R(416,-6,4,6,no(PB));
// carrito de batatas asadas
R(360,-24,26,17,no(ce,.1));EB(360,-28,26,9,no('#8a8ab0',.1));R(360,-24,3,17,'#a8a8c8');for(const x of [364,372,379]){EB(x,-20,6,6,NO);EB(x+1,-19,4,4,c9)}R(382,-42,3,16,no(ce));R(381,-43,5,2,NO);for(const x of [362,378])EB(x,-8,8,8,'#4a3c60');Z(4,i=>EB(362+i*5,-30,6,4,no('#b0587a',.1)));
ve(100,-60,74,60);ve(172,-30,128,24,'#5a48a0');ve(318,-38,102,38,c1)},
piso(w,h){R(0,0,w,h,NO);R(0,0,w,3,'#ece0f0');R(0,3,w,1,'#9a8cb8');Z(w/14+1,i=>{R(i*14,4,13,4,i%2?'#a094bc':'#8c80ac');R(i*14,4,13,1,'#beb2d2');R(i*14-7<0?0:i*14-7,9,13,4,i%2?'#8c80ac':'#9a8eb6')});R(0,14,w,2,'#5a4c80');Z(30,i=>{const x=hs(i,2)*(w-4);if(x>170&&x<300)return;P(x,2,GI);R(x+3,5+i%6,2,1,GI)});
// las salas de karaoke del subsuelo
R(0,16,w,38,c1);Z(4,k=>{const x=4+k*105,c=['#d8609a','#5a80d0','#d08850','#58a890'][k];R(x,18,98,34,osc(c,.25));R(x,18,98,8,osc(c,.45));Z(12,i=>R(x+4+(i*23)%90,21+(i*11)%24,2,2,lt(c,.5)));R(x+49,18,1,4,NO);EB(x+45,21,9,9,'#c8c0e8');for(const [a,b,q] of [[46,23,BL],[50,24,CE],[48,27,RS],[51,27,GI]])R(x+a,b,2,1,q);R(x+4,26,20,13,c7);R(x+5,27,18,11,lt(c,.45));R(x+7,34,14,1,BL);R(x+7,36,9,1,c);
R(x+56,42,38,10,osc(c,.5));R(x+56,38,38,5,osc(c,.35));R(x+56,38,38,1,lt(c,.2));mi(x+34,52,{k,top:lt(c,.5),br:[[-7,-15],[5,-12]]});R(x+38,37,2,4,GI);if(k%2)ge(x+68,54,{top:BL,sen:1,ríe:1,d:-1,br:[[-3,-15],[1,-15]]});else mi(x+66,49,{k:k+1,top:GI,sen:1,dor:1});ge(x+83,54,{top:[ME,RS,CE,AM][k],sen:1,ríe:1,d:-1,largo:1,br:[[-7,-18],[5,-17]]})});
// más abajo, la sala de ensayo
R(0,54,w,4,'#8a7cac');R(0,58,w,h,NO);Z(w/12,i=>Z(3,j=>{R(i*12,59+j*12,11,11,(i+j)%2?c1:c1);R(i*12,59+j*12,11,1,'#5c5088')}));Z(3,i=>{ha(70+i*140,62,26);R(66+i*140,58,9,3,LU)});R(0,96,w,2,'#a87a68');R(0,98,w,h,'#5c4058');for(let j=0;j<12;j++)Z(w/30+1,i=>R(max(0,i*30-j%3*9),100+j*8,28,7,j%2?'#543a54':'#4a344e'));
for(const X of [0,210]){mi(X+40,96,{k:1,top:RO,br:[[-7,-12],[8,-12]]});R(X+26,84,28,12,no('#e85a7a'));R(X+26,84,28,1,BL);EB(X+32,82,14,14,'#f0e8f0');EB(X+35,85,8,8,no(GI));R(X+20,76,10,1,GI);R(X+50,75,10,1,GI);R(X+24,77,1,19,PB);R(X+55,76,1,20,PB);
ge(X+92,96,{top:'#6a90d8',pelo:'#c86a4a',br:[[2,-8],[9,-13]]});EB(X+88,82,9,8,'#e8a040');L(X+95,85,X+103,81,MA,2);mi(X+128,96,{k:4,top:ME,br:[[-7,-7],[6,-12]]});R(X+133,82,2,14,PB);R(X+132,79,4,4,NO);R(X+152,78,20,18,NO);R(X+152,78,20,1,PB);EB(X+156,82,12,12,cf);R(X+178,84,22,12,c1);for(let i=0;i<4;i++)P(X+181+i*4,87,[RO,GI,ME,CE][i])}
// la tarima que empuja: canto de luz y panel oscuro por donde corren las flechas
R(174,0,124,16,c7);R(174,0,124,3,'#80f0ff');R(174,0,124,1,c3);R(174,3,124,1,'#ff70c0');R(174,14,124,2,'#8060d0');for(const x of [174,295]){R(x,0,3,16,'#ffe060');R(x,0,1,16,'#fff8d0')}},
vivo(w,t){D(ONDA(fl(t*7)%6),188,-122);D(RONDA(fl(t*3.4)%4),170,-39);D(FLE(fl(t*14)%6),176,-3);
Z(3,i=>D(CANTA(i,(fl(t*2.5)+i)%2),7+i*29,-28));D(TECLA(fl(t*4)%2),320,-33);
D(me('pub'+fl(t*3)%2,()=>draw(36,30,()=>{const n=fl(t*3)%2;ge(10,28,{b:1,top:'#c87898',trenza:1,br:[[-6,-20-n],[5,-19]]});ge(26,28-n,{b:1,top:'#6a90b8',br:[[-5,-19],[6,-21+n]]});R(5,4-n,4,5,NO);R(6,5-n,2,3,CE)})),289,-29);
D(VAPOR(fl(t*8)%24),374,-70);Z(5,i=>{const u=(t*.11+i*.2)%1;R(rd((i%2?323:404)-16+i*7+5*sin(u*9+i)),rd(-56+u*54),2,1,i%2?GI:'#ffe490')});Z(3,i=>{const u=(t*.4+i/3)%1;R(rd(180+u*110),-9-i*3,rd(6+u*4),1,'#ffffff70')})},
piezas:[{x:104,f:()=>S(62,50,()=>{ // cajas de viaje de los músicos
const a=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,2,'#e8e8f8');R(x,y+h-2,w,2,'#a8a8c8');for(const q of [x,x+w-3]){R(q,y,3,h,'#d0d0e8');R(q,y,1,h,c3)}R(x+3,y+rd(h/2)-1,w-6,1,osc(c));for(const q of [x+9,x+w-14])R(q,y+rd(h/2)-3,5,5,'#ffd060')};a(1,26,60,24,'#5a50d8');EB(25,32,11,11,'#ff80b8');EB(28,35,5,5,c3);tb(0,24,62);a(22,2,36,22,'#e8587a');EB(35,13,5,5,c3);EB(42,12,5,5,c3);R(39,6,1,10,c3);R(46,5,1,10,c3);R(39,5,8,3,c3);tb(21,0,38)}),pl:[[0,62,26],[21,59,50]]}],
obst:[{b:'st',x:66,f:()=>S(14,17,()=>{R(0,0,14,17,'#8a50f0');R(0,0,14,1,'#d0b0ff');R(0,0,2,17,'#b080ff');R(12,0,2,17,'#5a2cb0');EB(3,2,8,5,c7);EB(5,3,4,3,'#60f0ff');EB(2,7,10,9,c7);EB(3,8,8,7,'#ffe050');EB(5,10,4,3,'#ff5a90')})},
{b:'rl',n:8,fps:10,v:34,x:228,f:i=>me('disco',()=>giro(8,(u,v,r)=>r<2?c3:r<14?(u>0?'#ff5a90':c6):r>52?'#8a80d0':v<-abs(u)*1.2?'#60f0ff':v>abs(u)*1.6?'#ff90d0':fl(sqrt(r))%2?'#4a3c98':'#342878'))[i]},
{b:'hg',n:4,fps:5,x:376,f:i=>S(18,58,()=>{L(8,0,8,40,BL,1);R(6,39,6,3,c6);EB(1,41,16,16,'#c8d8ff');EB(9,43,8,13,'#8a90e0');for(let j=0;j<5;j++)for(let k=0;k<5;k++){if((j===0||j===4)&&(k===0||k===4))continue;const q=(j*2+k*3+i)%5;R(3+k*3-(k>2?0:1),43+j*3,2,2,[c3,'#80f0ff','#ff90d0','#ffe880','#a0b0ff'][q])}})}]};
SEU.esc.bailes=eBa;
}
camino(33, { st: 'faroles', say: ['LOS FAROLES', 'THE LANTERNS', 'AS LANTERNAS'], cartel: ['등불축제', '#7a4a3a', '#ffd8a0', '#c8504a'], base: '#6a78b8', bajo: '#2c2840',
  salida: () => RK.salida({ wall: '#e8dcc8', line: '#c0b0a0', cap: '#5a6078', capS: '#40465c', frame: '#c8504a', door: '#3f8a78', plain: 1 }),
  inicio: 'palacio', final: 'namsan', mazo: ['bukchon', 'arroyo', 'mercado', 'loto', 'bailes', 'papel'], foto: ['bukchon', 20], ...SEU });
}
