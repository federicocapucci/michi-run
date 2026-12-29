'use strict';
/* ============ Dubai: de las dunas al lago ============ */
{
Object.assign(WD, {
  "بهارات": [31,12,"..........##......##...........","..........##......##...........","..........##......##...........","...#.#....##......##...........","..........##......##...###.....","#.......#.##...##.##...#.##...#","#.......#.##....#.##...#.#....#","#......##.##....#.##...###....#",".######...##....#..#####..####.","................#......###.....","...............#.......##....#.",".............###.......#......."],
  "قهوة": [24,12,"..#.#...............###.","........................","....................###.","..#................##.#.","...#...###....###..##.##",".####..#.##..##.#...####","##..##.#..#..##.#.....##",".#..##.##.#..####.....#.",".####...#######..#####..","..........#..####.......",".........#...###........","......###....##........."],
  "تمر": [16,10,"..............##","................","........###.....","..##...#..#....#","...#...#..##...#","...##.###.##...#","...####.###.###.","...#............","..##............","###............."],
  "لؤلؤ": [18,12,".##....##..##....#",".......##........#",".##....##..##....#",".......##........#",".###...##..##....#","##.#...##.#..#...#","##.##..##.#..#...#",".#..#..##.##.#...#","..######...######.","...##........#....","..##........##....","###......####....."],
  "عبرة": [23,12,"..#.#..................",".......................",".......................","..#...............####.","...#.............##....",".####....#.......#.....","##..##...#...#...##....",".#..##...##..##...##.##",".####....#############.",".........#.............",".........#....#........","......###.............."],
  "زعفران": [36,12,".........##.........................",".........##.........#...............","....#....##.........................",".........##...............####....#.",".#.....#.##........###...##.........","##.....#.##...##..##.##..#........#.",".#.....#.##....#..##.##..#........##",".#....##.##....#...###....#.###...##","..#####..##....#####.########.....##","...............#..................##","..............#...................#.","............##.................###.."],
  "مرحبا": [28,12,"#...........................","#...........................","#...........................","#...........................","#.......####............###.","#...........####..##...#..#.","#...##.......##....#...#..##","#...##....###......##.###.#.",".#########.........####.###.","...................#........",".....#............##........","................###........."],
  "سجاد": [31,11,".......#.......................",".......#.......................",".......#.......................","..#....#.......................","..##...#...###.................","...##..#......####............#","....#..#.......##.....##..##..#","....#..#.....###......##..##.##","#####...#####..###############.","...............................","..............#................"]
});
const DUB = { esc: {} };
/* Dubái (a): el cielo y la ciudad que se acerca (lejos), el campamento en las dunas (inicio), el lago de la torre (final) y su paseo (cola). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),rz=Math.sqrt,at=Math.atan2,hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)},Fn=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const CR='#fff4d8',OR='#ffd880',AM='#ffc040',BA='#d8b088',MA='#8a5a3c',MO='#5c3c38',TQ='#4aa0a0',LI='#a88098',RJ='#c8483c',GR='#b8323f',AZ='#2f6a90',NU='#fffaf0',VD='#5c8a58',HI='#3c4468';
const G0='#e8954a',G1='#5a5468',G2='#f4e6d0',G3='#a89cac',G4='#c88a58';
const sh=(c,k=.22)=>mix(c,'#5a4a80',k),encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};

/* ---------- lejos: amanecer malva, mediodía de bruma, atardecer y noche encendida. La ciudad crece a medida que se avanza ---------- */
const LUZ=[
 {ci:['#7c80bc','#a894c4','#d0a4bc','#f0b8a0','#ffdcac'],n:['#ffe8cc','#f4c0b4','#c89cbc'],ve:'#e4b0b0',du:['#f0c090','#e0a47c','#a87c98','#ffe4b4'],vi:['#b4a0c4','#9c8cb8','#d8bccc'],lu:'#ffe8b4',ag:['#f0c4b0','#9cb4b8','#5c98a4'],br:'#fff0d4',ba:'#dcaa94',bs:'#a07c98',pa:'#8c7c94'},
 {ci:['#5aa4c4','#84c0cc','#b8dad0','#ecead0','#fcecc4'],n:[NU,'#f0ecdc','#bcd4d8'],ve:'#e4dcc0',du:['#f0d098','#dcb078','#b8948c','#fff0c4'],vi:['#a4bcc8','#8ca8bc','#d4e4e0'],lu:'#eef4e8',ag:['#c8e4d8','#64b0ac','#3a8c94'],br:'#f8fff0',ba:'#e4c094',bs:'#b0907c',pa:'#7c9874'},
 {ci:['#54488c','#94589c','#d87490','#f49a70','#ffcc84'],n:['#ffd0a0','#ec8c88','#94589c'],ve:'#d88884',du:['#e8a070','#c87c68','#7c5c8c','#ffcc90'],vi:['#8c6494','#745488','#e8a490'],lu:'#ffe49c',ag:['#fcb880','#b0788c','#5c6090'],br:'#ffe0a0',ba:'#c88474',bs:'#785080',pa:'#64507c'},
 {ci:['#0c1636','#142248','#22345e','#44487c','#84628c'],n:['#5c5c90','#424a7c','#2c386a'],ve:'#3c4878',du:['#6c608c','#54507c','#343c68','#a08ca4'],vi:['#2e4474','#24365f','#5478a4'],lu:OR,ag:['#5c5c8c','#22406c','#142c54'],br:'#8cb4cc',ba:'#5c5078',bs:'#383a64',pa:'#2c3c5c'}];
const mezc=(a,b,k)=>typeof a==='string'?mix(a,b,k):Array.isArray(a)?a.map((v,i)=>mezc(v,b[i],k)):Object.fromEntries(Object.keys(a).map(q=>[q,mezc(a[q],b[q],k)]));
const luzDe=v=>{const k=clamp((v-.05)/.83,0,1)*3,a=min(2,fl(k));return mezc(LUZ[a],LUZ[a+1],rd((k-a)*16)/16)};
// la torre más alta: tres alas que se van retirando en espiral hasta la aguja. b = pie, h = alto, no = cuánto es de noche
const PASOS=[[0,86,86],[.12,86,72],[.21,70,72],[.3,70,58],[.38,55,58],[.46,55,44],[.54,41,44],[.61,41,31],[.68,28,31],[.74,28,18],[.8,15,18],[.86,9,9],[.91,3,3],[1,0,0]];
const torre=(x,b,h,q,no)=>{const c=mix(mix(q.vi[1],q.ci[3],.12),'#5c80b8',no*.4),l=mix(q.vi[2],NU,.12+no*.16),o=mix(q.vi[1],'#1c2450',.22);
  for(let j=0;j<h;j++){const u=j/h,i=max(0,PASOS.findIndex(p=>p[0]>u)-1),a=max(.5,PASOS[i][1]*h/1000),d=max(.5,PASOS[i][2]*h/1000),y=b-j,n=PASOS.findIndex(p=>p[0]>(j+1)/h)-1!==i,ci=h>90&&[.17,.34,.5,.65].some(v=>abs(u-v)<1.3/h);
    R(x-a,y,a+d,1,ci?o:c);R(x-a,y,max(1,a*.28),1,l);if(a>2){R(x+d-max(1,d*.3),y,max(1,d*.3),1,o);R(x-max(1,a*.2),y,max(1,a*.42),1,ci?c:mix(l,c,.35));if(h>90&&a>5){R(x-a*.55,y,1,1,o);R(x+d*.42,y,1,1,l)}}
    if(n&&a>1){const p=PASOS[i+1],cl=mix(l,no>.3?OR:NU,h<130?.45:.8);if(p[1]<PASOS[i][1])R(x-a,y,a*.6,1,cl);if(p[2]<PASOS[i][2])R(x+d*.4,y,d*.6+1,1,cl)}
    if(no>.15&&a>1.5&&j%3===1)for(let k=-fl(a)+1;k<d-1;k+=2)if(hs(k+99,j)<no*.62)P(x+k,y,hs(k,j+3)>.75?NU:q.lu)}
  };
// un edificio de vidrio: tipo 0 recto, 1 techo inclinado, 2 escalonado, 3 punta, 4 vela del hotel junto al mar
const edif=(x,b,w,h,k,q,no,s)=>{const c=mix(q.vi[s%2],q.ve,.16),l=mix(q.vi[2],q.ve,.2),o=mix(c,q.vi[1],.7);w=max(2,w);
  const top=i=>k===1?h*(1-.16*i/w):k===2?h*(abs(i-w/2)<w*.3?1:.86):k===3?h*(1-.42*(abs(i-w/2)/(w/2))**2):k===4?h*rz(max(0,1-(i/w)**2.4)):h;
  for(let i=0;i<w;i++){const t=rd(top(i));R(x+i,b-t,1,t+3,i<w*.3?l:i>=w*.7?o:c);if(no>.12&&(i+s)%2)for(let y=2;y<t-1;y+=2)if(hs(x+i,y+s)<no*.55)P(x+i,b-y,q.lu)}
  if(k===3||k===2)R(x+w/2,b-h-h*.14,1,h*.16,l);if(k===4)R(x-1,b-h*1.12,1,h*1.12,l)};
const NC=13,altoT=v=>rd(36+((H>W?min(hzDe()-62,230):hzDe()-6)-36)*v**1.45);
const ciudad=v=>draw(W,altoT(v)+26,(w,h)=>{const q=luzDe(v),no=clamp((v-.52)/.34,0,1),A=altoT(v),e=.42+A/150,X=rd(W*(H>W?.62:.71)),b=h-6;
  for(let j=0;j<2;j++)Fn(74,i=>{const u=(i-37)*13+hs(i,j+3)*8,x=X+u*e*(j?1:.7);if(x<-30||x>W+20||(j&&abs(u)<13)||hs(i,j+40)<.12)return;const al=(16+hs(i,j+5)*34+20*max(0,1-abs(u)/190))*(j?.9:1.05)*max(.3,A/150)+4;edif(rd(x),b,rd((5+hs(i,j+6)*6)*e),al,[0,1,2,3,0,3][fl(hs(i,j+7)*6)],j?q:{...q,vi:q.vi.map(c=>mix(c,q.ve,.4))},no*(j?1:.7),i)});
  edif(rd(X-118*e),b,rd(13*e),A*.3+6,4,q,no,3);torre(X,b,A,q,no);
  Fn(5,i=>R(0,b-1-i*3,W,3,q.ve+['c8','90','60','38','18'][i]));R(0,b,W,8,q.ve)});
// dunas de cresta filosa: a la izquierda del filo pega el sol, a la derecha queda la sombra lila. ds = [x, y de la cima, media base]
const dunas=(x0,x1,ds,bot,q,ai,cr)=>{const m=c=>mix(c,q.ve,ai),[cl,cs,co,cf]=q.du.map(m),cm=m(mix(q.du[2],q.du[1],.4)),L0=[...ds].sort((a,b)=>b[1]-a[1]);
  for(let x=x0;x<x1;x++){let lim=bot;for(const [X,Y,w,h] of L0){const u=(x-X)/w;if(u<-1.5||u>3.2)continue;const T=rd(Y+(u<0?h*(1-(1+max(-1,u*.66))**1.7)+max(0,-u-1.4)*90:h*u*.8*(1+u*.12)));if(T>=lim)continue;let y1=T,cu=cf;
    for(let y=T+1;y<=lim;y++){const p=y-Y,f=X+p*.42+sin(p*.1+X)*6*min(1,p/16),an=w*1.15-p*.2,c=y===lim?'':x>f&&x-f<an?((x+y*2+rd(sin(x*.1)*3))%13===0||x-f>an-5&&(x+y)%2?cm:co):abs(x-f+1)<1.5?cf:(y+rd(sin(x*.07+X)*3))%8===0&&(x+y*7)%23<17?cs:cl;if(c!==cu){R(x,y1,1,y-y1,cu);cu=c;y1=y}}
    lim=T}if(cr&&lim<bot)cr[x]=lim}};
const palma=(x,y,h,c,l=lt(c,.2),r=9)=>{L(x,y,x+h*.06,y-h,sh(c,.3),h>40?2:1);const X=x+h*.06,Y=y-h;for(const [a,b] of [[-1,.35],[-.95,-.15],[-.55,-.6],[0,-.75],[.55,-.6],[.95,-.15],[1,.35]]){L(X,Y,X+a*r*.6,Y+b*r-1,l);L(X+a*r*.6,Y+b*r-1,X+a*r,Y+b*r+3,c)}};
const barjeel=(x,b,w,h,q,no)=>{const c=q.ba,o=q.bs,l=lt(c,.22);R(x,b-h,w,h,c);R(x+w-2,b-h,2,h,o);R(x,b-h,1,h,l);R(x-1,b-h-2,w+2,2,l);const v=h*.42;for(let i=2;i<w-3;i+=3)R(x+i,b-h+3,2,v,o);R(x,b-h+3+v*.5,w,1,c);for(const y of [b-h+2,b-h+4+v]){P(x-2,y,o);P(x-1,y,o);P(x+w,y,o);P(x+w+1,y,o)}if(no&&h>16)R(x+w/2-1,b-6,2,3,OR)};
const UP=84,PA=()=>W+460,PB=()=>W+1050; // dos panoramas largos que corren con av: lejano y cercano
const CRE=[],lejano=(q,z)=>draw(PA(),UP+150,w=>{g.translate(0,UP);const X=v=>v*460+W/2,ho=c=>mix(c,q.ve,.3),no=z>2;R(0,3,w,200,q.ag[0]);
  const a=rd(X(.34));for(let x=a;x<w;x++)R(x,3,1,200,mix(q.ag[0],q.ag[1],.4));
  // la otra orilla: barrio de torres de viento, con su mezquita al fondo; después, los palacios bajos y las palmeras del lago
  const Q={...q,ba:ho(q.ba),bs:ho(q.bs)};for(let i=0,x=a-26;x<X(.8);i++){const ww=14+rd(hs(i,21)*16),hh=8+rd(hs(i,22)*10);R(x,4-hh,ww,hh+2,Q.ba);R(x,4-hh,ww,1,lt(Q.ba,.25));R(x+ww-3,4-hh,3,hh,Q.bs);for(let k=3;k<ww-4;k+=5)R(x+k,6-hh+2,2,3,no||hs(i,k)>.8?q.lu:Q.bs);if(i%3!==1)barjeel(x+3,4-hh+2,9,13+hs(i,23)*9,Q,0);if(i%4===2)palma(x+ww,4,15+hs(i,24)*6,ho(q.pa),undefined,6);x+=ww+(i%5===4?6:0)}
  {const x=rd(X(.56)),c=mix(q.vi[2],q.ve,.25),o=mix(q.vi[0],q.ve,.25);R(x-12,-12,24,16,c);for(let j=0;j<9;j++)R(x-8*rz(1-(j/9)**2),-13-j,16*rz(1-(j/9)**2),1,j&1?c:mix(c,o,.3));R(x,-25,1,4,o);for(const d of [-17,15]){R(x+d,-30,3,34,c);R(x+d+2,-30,1,34,o);R(x+d-1,-22,5,1,o);R(x+d+1,-34,1,4,c)}}
  for(let i=0,x=rd(X(.82));x<w;i++){R(x,-4,20,8,Q.ba);R(x,-5,20,1,no?OR:lt(Q.ba,.3));for(let k=2;k<18;k+=5){EB(x+k,-3,4,4,no?OR:Q.bs);R(x+k,-1,4,4,no?q.lu:Q.bs)}if(i%2)palma(x+22,4,16,ho(q.pa),undefined,7);x+=26}
  // dunas del amanecer
  const ds=[];Fn(9,i=>ds.push([rd(-20+i*(X(.36)/8)+hs(i,31)*20),rd(-19+hs(i,32)*16+max(0,i-5)*7),46+hs(i,33)*20,26]));dunas(0,X(.42),ds,70,q,.34,CRE);Fn(5,i=>R(0,4-i*4,w,4,q.ve+['60','48','30','20','10'][i]))});
const olitas=(q,x0,w,y0,n,s)=>Fn(n,i=>{const y=y0+hs(i,s)**1.3*60,k=i%4;R(x0+hs(i,s+1)*(w-x0),y,2+y*.1+hs(i,s+2)*7,1,k?mix(q.ag[1],q.br,k>2?.45:.2):mix(q.ag[1],q.ag[2],.7))});
const dhow=(x,y,k,c,q)=>{const o=mix(c,q.ag[2],.45);pg(c,x,y-9*k,x+8*k,y-4*k,x+34*k,y-4*k,x+44*k,y-11*k,x+38*k,y+2*k,x+7*k,y+2*k);pg(o,x+4*k,y-2*k,x+40*k,y-2*k,x+38*k,y+2*k,x+7*k,y+2*k);R(x+28*k,y-11*k,9*k,7*k,mix(CR,q.ve,.4));R(x+27*k,y-12*k,11*k,1,o);R(x+16*k,y-26*k,1,22*k,o);tl(o,1,x+4*k,y-14*k,x+26*k,y-27*k);Fn(3,i=>R(x+(9+i*5)*k,y-8*k,4*k,4*k,mix([RJ,AM,TQ][i],q.ve,.45)))};
const cercano=(q,z)=>draw(PB(),UP+200,w=>{g.translate(0,UP);const X=v=>v*1050+W/2,no=z>2,a=rd(X(.25)),f=rd(X(.8));
  for(let y=16;y<200;y++){const k=clamp((y-16)/46,0,1);const b=a-14-(y-16)*1.5+sin(y*.3)*5;R(b,y,w,1,k<.5?mix(q.ag[0],q.ag[1],.4+k*1.2):mix(q.ag[1],q.ag[2],k*2-1));R(b,y,5+sin(y)*3,1,q.br)}olitas(q,a-30,w,18,420,50);
  // dhows y abras amarradas de la mitad del Creek, con sus postes
  Fn(7,i=>{const x=X(.31+i*.073),y=rd(27+hs(i,61)*9);if(i%2){dhow(x,y,1,mix(MA,q.ve,.35),q);R(x+4,y+3,34,1,q.ag[2])}else Fn(3,k=>{const c=mix(MA,q.ve,.42),X2=x+k*15;pg(c,X2-1,y-3,X2+14,y-3,X2+11,y+1,X2+1,y+1);R(X2+1,y-9,11,1,mix(CR,q.ve,.3));R(X2+3,y-8,1,5,c);R(X2+9,y-8,1,5,c)})});
  // el lago, quieto: reflejos de las torres
  if(no)Fn(150,i=>{const x=f-60+hs(i,71)*(w-f+60),y=18+hs(i,72)**1.3*50;R(x,y,3+y*.12,1,i%4?'#ffd88078':'#a8d0e090')});
  const ds=[];Fn(8,i=>ds.push([rd(-30+i*(X(.24)/7)+hs(i,34)*26),rd(-2+hs(i,35)*16+max(0,i-5)*13),70+hs(i,36)*26,34]));if(!no)dunas(0,X(.36),ds,200,q,.1);
  // ghaf y matas en los bajos, y una hilera de huellas
  if(!no)Fn(6,i=>{const x=30+i*61,y=40+hs(i,37)*10;Fn(6,k=>L(x,y,x-6+k*2.4,y-4-hs(i,k)*4,mix(q.pa,q.du[1],.25)))})});
const nube=(x,y,w,q,n)=>{for(let j=0;j<n;j++){const u=j/n,a=rd(w*.4*(1-u)**1.7+(j%2)*4),b=rd(w*.34*(1-u)+(j%3)*3);R(x+a,y+j*2,w-a-b,2,q.n[u<.5?0:1]);}R(x+w*.12,y+n*2,w*.66,1,q.n[2]);R(x+w*.3,y+n*2+2,w*.3,1,q.n[2])};
const cielo=(q,z)=>draw(W,H,()=>{const h=hzDe()+2;GRAD(0,0,W,h,q.ci,q.ci.length*4);R(0,h,W,H,q.ve);if(z>1)Fn(H>W?80:46,i=>{const x=hs(i,81)*W,y=hs(i,82)*h*(z>2?.8:.35),c=z>2?(i%4?'#b8c4e0':NU):'#c8a0d0';P(x,y,c);if(z>2&&i%13===0){P(x-1,y,'#7888b8');P(x+1,y,'#7888b8');P(x,y-1,'#7888b8');P(x,y+1,'#7888b8')}})});
const nubes=(q,z)=>draw(520,hzDe(),()=>{const h=hzDe(),N=h>170?13:6;Fn(N,i=>{const x=rd((i*203+hs(i,2)*50)%520),y=rd(8+(i+.4)/N*(h-24)),w=rd(34+hs(i,3)*60);for(const d of [-520,0,520])nube(x+d,y,w,q,2+i%2)})});
const hzDe=()=>GY-58-(H>W?26:0);
const globo=(c,d,q)=>draw(19,28,()=>{const m=v=>mix(v,q.ve,.3);EB(0,0,19,19,m(c));EB(4,0,11,19,m(d));EB(7,0,5,19,m(c));EB(12,3,6,13,sh(m(c),.25)+'70');pg(m(c),4,16,15,16,11,21,8,21);L(7,20,7,24,m(MO));L(11,20,11,24,m(MO));R(7,24,5,4,m(MA))});
const flam=(n,q)=>draw(13,7,()=>{const c=mix('#f07890',q.pa,.15);R(0,3,5,1,c);R(4,2,5,2,c);R(9,3,4,1,MO);P(0,2,MO);if(n){tl(c,1,6,2,7,0);R(5,0,3,2,mix(c,MO,.3))}else pg(mix(c,MO,.2),4,3,9,3,6,7)});
const mini=(i,s)=>memo('car'+i%2+s,()=>draw(15,13,()=>{const c=mix(LUZ[0].bs,MO,.4);EB(3,4,9,5,c);EB(5,2,5,5,c);tl(c,2,4,7,2,6,2,2);R(0,1,3,2,c);for(const [x,d] of [[4,s],[6,-s],[9,s],[11,-s]])L(x,8,x+d*(s?1:0),12,c);if(i%2)R(5,2,5,2,mix(RJ,c,.35))}));
const abra=v=>memo('abr'+(v>0),()=>{const c=draw(30,19,()=>{const m=MA;pg(m,0,11,29,11,25,18,4,18);pg(dk(m,.25),2,15,27,15,25,18,4,18);R(0,10,30,1,'#e0b080');R(3,2,23,2,CR);R(3,4,23,1,'#c8a888');for(const x of [5,14,23])R(x,4,1,7,MO);Fn(5,i=>{R(6+i*4,8,3,4,[NU,RJ,TQ,NU,AM][i]);R(6+i*4,6,3,2,[NU,'#c98a5c','#8f5a3c',NU,'#e2a877'][i])})});return v>0?c:flipX(c)});
const flame=n=>memo('fla'+n,()=>flam(n,LUZ[1]));
let va=0,uu=-1e9,tt=0;
DUB.lejos=(F,u,av)=>{
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
  const id=W+'x'+H,hz=F-(GY-hzDe()),k=clamp((va-.05)/.83,0,1)*3,a=min(2,fl(k)),e=k-a,q=LUZ[rd(k)],sx=rd(W*.3),tx=rd(W*(H>W?.62:.71)),hc=hzDe();
  const capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i))),pone=(c,off,y,cruza,Q)=>{for(const [cv,al] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;if(Q)for(let x=-((rd(off)%Q+Q)%Q);x<W;x+=Q)D(cv,x,y);else D(cv,-off,y)}g.globalAlpha=1};
  Fn(4,i=>{mini(i&1,i>>1);abra(i&1?1:-1);flame(i&1)}); // todo horneado desde el primer cuadro
  pone(capa('cie',cielo),0,0);
  // sol del amanecer que sube, y a la tarde baja; de noche, una luna fina
  const so=memo('sol',()=>draw(110,110,()=>{for(const [r,c] of [[54,'#fff0c01c'],[38,'#fff0c02c'],[26,'#fff0c048'],[13,'#fffae4']])EB(55-r,55-r,r*2,r*2,c)})),s2=memo('sol2',()=>draw(110,110,()=>{for(const [r,c] of [[54,'#ffb0681c'],[38,'#ffc07830'],[26,'#ffd08850'],[14,'#fff0b0']])EB(55-r,55-r,r*2,r*2,c)})),y0=-8-(hc*.62)*sin(PI*clamp(va/.7,0,1));
  if(va<.8)D(va<.42?so:s2,sx-55+va*30,hz+y0-55+(va>.7?(va-.7)*300:0));
  const lun=memo('lun',()=>draw(30,30,()=>{EB(0,0,30,30,'#a8c0e018');EB(5,5,20,20,'#a8c0e020');for(let y=0;y<30;y++)for(let x=0;x<30;x++)if((x-15)**2+(y-15)**2<38&&(x-11.5)**2+(y-13.5)**2>36)P(x,y,'#fff4d4')}));if(va>.72)D(lun,W*.2,hz-hc*.72+(1-va)*60);
  pone(capa('nub',nubes),u*.015+t*1.2,hz-hc-3,1,520);
  const gl=[[RJ,CR,.12,.5],[TQ,AM,.44,.3],['#c07ab0','#f4c8a0',.8,.62]].map((l,i)=>[memo('glo'+i,()=>globo(l[0],l[1],LUZ[0])),l]);if(va<.4)for(const [cv,l] of gl)D(cv,W*l[2]+sin(t*.2+l[3]*9)*5-va*40,hz-hc*l[3]*(H>W?.8:.72)-24-va*hc*1.6+sin(t*.5+l[3]*20)*2);
  // la ciudad, en trece tamaños que se funden
  const cs=Array.from({length:NC},(_,i)=>memo('ciu'+i+id,()=>ciudad(i/(NC-1)))),m=clamp(va/.94,0,1)*(NC-1),i0=min(NC-2,fl(m)),f=clamp((m-i0-.35)/.3,0,1);
  for(const [cv,al] of [[cs[i0],1],[cs[i0+1],f]])if(al>0){g.globalAlpha=al;D(cv,0,hz+10-cv.height)}g.globalAlpha=1;
  if(va>.7){const y=hz+4-altoT(i0/(NC-1))*(1-f)-altoT((i0+1)/(NC-1))*f,r=sin(t*2)>0?6:5;EB(tx-r-3,y-r-3,r*2+7,r*2+7,'#ffe0a018');EB(tx-r+2,y-r+2,r*2-3,r*2-3,'#ffe0a048');P(tx,y,NU)}
  const hac=[0,1,2,3,4].map(i=>memo('haz'+i+id,()=>draw(W,hc+30,(w,h)=>{const q=min(w,260)*(.12+i*.07);for(const [m,c] of [[13,'#ffe0a00e'],[7,'#ffe8b812'],[3,'#fff4d816']])for(const s of [-1,1])pg(c,w/2-1,h,w/2+1,h,w/2+s*q+m,0,w/2+s*q-m,0)})));
  if(va>.84){const k=clamp((va-.84)*8,0,1),A=altoT(1),f=2+2*sin(t*.5),i=min(3,fl(f));for(const [j,o] of [[i,1-(f-i)],[i+1,f-i]])if(o>.02){g.globalAlpha=k*o;D(hac[j],tx-W/2,hz-26-hc)}g.globalAlpha=k;for(let i=0;i<7;i++){const u=(t*.22+i/7)%1,n=max(1,A*.075*(1-u)**1.3);R(tx-n,hz+2-u*A*.93,n*2,1,i%2?'#fff8e0':'#ffd070')}g.globalAlpha=1}
  pone(capa('leja',lejano),va*460,hz-UP);
  for(let i=0;i<4;i++)R(((sin(t*.23+i*2)*30+i*97)%W)-40,hz-5+i*3+sin(t*.7+i)*1.5,W*.5,1,q.br+'38'); // bruma de calor
  pone(capa('cerca',cercano),va*1050,hz-UP);
  // la caravana por el filo, las abras que cruzan y una bandada de flamencos
  if(va<.34){const s=fl(t*2.4)%2;Fn(4,i=>{const X=rd(W*.5+20+(t*2.4)%240+i*17-va*460);D(mini(i,s),X,hz+(CRE[rd(X+7+va*460)]??0)-11)})}
  if(va>.2&&va<.94)Fn(3,i=>{const v=i&1?1:-1,P0=W+70,x=((t*(5+i*2)*v+i*150)%P0+P0)%P0-36,ab=abra(v);const al=clamp((x+va*1050-W/2-390)/40,0,1);if(al>0){g.globalAlpha=al;D(ab,x,hz+24+i*9+sin(t*1.5+i)*.8);g.globalAlpha=1}});
  if(va>.6){g.globalAlpha=clamp((va-.6)*4,0,1);Fn(16,i=>{const n=(3+i*.35+3*sin(i*2.1+t*1.6))*1.1;R(tx-n+2*sin(i*1.3+t),hz+17+i*2.4,n*2,1,i%3?OR:'#fff0c0')});g.globalAlpha=1}
  if(va<.66)Fn(H>W?9:6,i=>{const x=(t*13+i*3)%(W+90)-60,j=i-(H>W?4:2.5);D(flame(fl(t*4+i*.7)%2),x-abs(j)*11,hz-hc*(H>W?.52:.56)+j*6+sin(t*.8)*4)});
};
/* ---------- vecinos y cosas (y = pie) ---------- */
const PIEL=['#c98a5c','#e2a877','#8f5a3c','#f6c9a0','#6f4530'];
// persona de 21 px. t: 'k' kandura y pañuelo, 'a' abaya, 'o' overol y casco, 'v' visitante. sit: en el suelo. br: manos [dx,y desde la cabeza]
const gente=(x,y,o={})=>{const d=o.d||1,k=PIEL[o.p||0],T=y-(o.sit?14:21),c=o.c||(o.t==='k'?NU:o.t==='a'?'#4a3c58':TQ),s=sh(c,.24);
  if(o.sit){pg(c,x-5,y,x-4,T+7,x+3,T+7,x+7,y);EB(x-6+(d>0?2:0),y-4,11,4,c);R(x-4,y-1,10,1,s)}
  else if(o.t==='k'||o.t==='a'){pg(c,x-3,T+7,x+4,T+7,x+5,y-1,x-4,y-1);R(x-3,T+8,2,12,s);R(x-3,y-1,3,1,MA);R(x+1,y-1,3,1,MA);if(o.t==='a')R(x-4,y-2,9,1,o.r||OR)}
  else{R(x-3,T+7,7,8,c);R(x-3,T+7,1,8,s);R(x-3,T+14,3,6,o.b||HI);R(x+1,T+14,3,6,o.b||HI);R(x-3,y-1,3,1,MO);R(x+1,y-1,3,1,MO)}
  EB(x-3,T,7,8,k);const e=x+(d>0?1:-2);R(e,T+3,1,2,INK);R(e+2,T+3,1,2,INK);
  if(o.t==='k'){const q=o.g||NU;R(x-3,T-1,7,3,q);R(x-3,T,7,1,INK);R(x+(d>0?-4:2),T,3,9,q);if(o.g)Fn(4,i=>P(x+(d>0?-4:2)+i%2,T+1+i*2,NU))}
  else if(o.t==='a'){EB(x-4,T-1,9,5,c);R(x+(d>0?-4:2),T+1,3,8,c);R(x-3,T+7,7,2,o.r||s)}
  else if(o.t==='o'){EB(x-4,T-2,9,5,AM);R(x-4,T+1,9+(d>0?1:0),1,'#d89a30')}
  else{R(x-3,T-1,7,3,o.h||'#5a3a34');R(x+(d>0?-3:3),T,1,o.l?9:4,o.h||'#5a3a34');if(o.go){EB(x-3,T-2,7,4,o.go);R(x+(d>0?3:-5),T+1,3,1,o.go)}}
  (o.br||[]).forEach((m,i)=>{L(x+(i?2:-2),T+9,x+m[0],T+m[1],i?c:s,2);R(x+m[0],T+m[1],2,2,k)})};
// michi parado o sentado, con las orejas a la vista. pa: pañuelo blanco
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||G0,cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
  if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(!top)EB(x-1,T+10,5,6,cl);
  if(o.pa){R(x-(d>0?8:-2),T+3,6,10,NU);EB(x-8,T-2,17,9,NU)}pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);if(o.pa){R(x-6,T,13,3,NU);R(x-6,T+2,13,1,INK);pg(c,x-7,T+1,x-6,T-3,x-3,T);pg(c,x+3,T,x+6,T-3,x+7,T+1)}
  const e=x+d*2;if(!o.pa){R(x-1,T,1,3,co);R(x+1,T,1,2,co)}EB(e-3,T+6,7,4,cl);if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e,T+7,co);P(e-1,T+8,co);P(e+1,T+8,co);
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-4,y-4,2,1,INK);P(x-6,y-2,'#d06a6a')};
// camello (dromedario) de 33 px, mira a la izquierda. n: 0 parado, 1 y 2 trote; e: echado; m: color de la manta; rob: jinete robot, como en las carreras de verdad
const camello=(x,y,o={})=>{const c=o.c||'#d8a468',l=lt(c,.3),s=sh(c,.32),n=o.n||0,Y=y-(o.e?12:22)-(n===2?1:0),q=dk(c,.35);
  if(!o.e){const pa=[[[-8,0],[-5,0],[8,0],[11,0]],[[-14,-2],[-2,0],[4,0],[16,-3]],[[-8,0],[-10,-3],[12,0],[7,-3]]][n];[[-6,1],[-7,0],[8,1],[9,0]].forEach(([a,z],i)=>{const [px,py]=pa[i],k=z?s:c;tl(k,2,x+a+1,Y+7,x+(a+px)/2+(i<2?-1:1),Y+14,x+px,y+py-1);R(x+px-2,y+py-2,4,2,q);P(x+(a+px)/2+(i<2?-1:1),Y+14,l)})}
  else{EB(x-12,y-4,13,4,s);EB(x+2,y-5,14,5,s);R(x-14,y-2,8,2,c)}
  tl(s,1,x+13,Y+1,x+16,Y+4,x+15,Y+9);EB(x-12,Y-3,27,12,c);EB(x-8,Y+5,19,4,s);pg(c,x-7,Y+1,x-3,Y-5,x+1,Y-10,x+5,Y-9,x+9,Y-4,x+13,Y+2);pg(l,x-6,Y,x-3,Y-5,x+1,Y-10,x+3,Y-9,x-1,Y-3);
  const nx=x-(n?20:17),ny=Y-(n?8:11);tl(c,4,x-9,Y+2,x-14,Y+4,x-17,Y,nx+1,ny+2);tl(s,1,x-10,Y+5,x-15,Y+6,x-18,Y+2);EB(nx-6,ny-2,10,6,c);EB(nx-7,ny,6,4,l);R(nx+2,ny-3,2,2,c);if(o.z)R(nx-3,ny,3,1,INK);else R(nx-2,ny-1,2,2,INK);P(nx-7,ny+1,q);R(nx-6,ny+3,4,1,s);
  if(o.m){pg(o.m,x-5,Y-1,x-1,Y-8,x+5,Y-8,x+9,Y-1,x+9,Y+5,x-5,Y+5);R(x-5,Y+1,14,1,OR);R(x-5,Y+3,14,1,NU);Fn(5,i=>R(x-5+i*3,Y+5,1,3,i%2?OR:o.m));R(x-1,Y-9,6,2,dk(o.m,.25))}
  if(o.rob){R(x-1,Y-17,6,7,o.rob);R(x-1,Y-13,6,1,NU);EB(x-1,Y-22,6,6,'#d8dce4');R(x-1,Y-20,4,2,INK);P(x,Y-20,'#70f0e0');R(x+1,Y-24,1,2,RJ)}
  if(o.br)tl(RJ,1,nx-3,ny+3,nx+2,ny-2)};
// halcón posado, 9 px; ca: con su capuchita
const halcon=(x,y,ca,d=-1)=>{EB(x-2,y-7,5,7,'#7a6a70');R(x-1+(d<0?-1:1),y-5,2,4,CR);P(x+(d<0?-1:1),y-3,'#7a6a70');EB(x-2,y-10,5,5,ca||'#6a5a64');if(ca){P(x,y-11,OR);P(x+d*3,y-7,AM)}else{P(x+d,y-8,INK);P(x+d*3,y-7,AM)}R(x-1,y,3,1,AM);R(x-d*2,y-1,2,3,'#5a4a58')};
const almoh=(x,y,c,w=9)=>{EB(x,y-6,w,6,c);R(x+2,y-5,w-5,1,lt(c,.4));R(x+2,y-3,w-4,1,OR)};
const sadu=(x,y,w,h,c)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.3));for(let i=0;i<w-2;i+=4){P(x+i+1,y+h/2-1,NU);R(x+i,y+h/2,3,1,NU);P(x+i+1,y+h/2+1,NU)}R(x,y+h-1,w,1,INK+'60')};
const cafet=(x,y,c='#c88a3c')=>{pg(c,x-4,y,x+4,y,x+2,y-6,x-2,y-6);R(x-3,y-8,6,2,lt(c,.3));P(x,y-10,c);R(x,y-9,1,1,c);tl(c,1,x-3,y-5,x-7,y-9);tl(sh(c,.3),1,x+3,y-7,x+6,y-6,x+4,y-2);R(x-2,y-5,1,4,lt(c,.4))};

/* ---------- dunas: el campamento al amanecer. Tienda de lana, café sobre las brasas, halconeros y la pista donde entrenan los camellos con jinete robot ---------- */
const Q0=LUZ[0];
const pose=n=>memo('trot'+n,()=>draw(48,48,()=>camello(27,47,{n,m:TQ,rob:RJ,c:'#d0a070'})));
const vuela=n=>memo('hal'+n,()=>draw(19,11,()=>{const c='#6a5a68';EB(5,4,10,4,c);R(12,5,6,2,c);EB(2,3,5,5,c);P(3,5,INK);P(1,6,AM);R(6,6,6,1,CR);if(n)pg(c,7,5,12,5,15,0,11,0);else pg('#584a58',7,6,12,6,15,11,11,10)}));
const sirve=n=>memo('sir'+n,()=>draw(30,24,()=>{gente(8,23,{t:'k',p:2,g:'#d86058',br:[[3,12],[12,n?6:8]]});const y=n?6:9;pg('#d89a40',17,y+6,24,y+6,22,y,19,y);P(20,y-1,AM);tl('#d89a40',1,23,y+1,26,y+3);if(n){R(26,y+4,1,8,'#7a4a30')}R(25,18,3,3,NU)}));
const brasa=n=>memo('bra'+n,()=>draw(34,26,()=>{for(const [r,a] of [[13,'18'],[9,'28']])EB(17-r,24-r,r*2,r*1.3,'#ffa850'+a);Fn(7,i=>EB(4+i*4,20+i%2,5,5,i%2?'#7a6470':'#94808a'));Fn(6,i=>R(8+i*3,20-(i+n)%2,2,2,(i+n)%3?'#ff7a38':'#ffd060'));cafet(11,19,'#b87838');cafet(22,18,'#d89a48');Fn(3,i=>R(22+sin(i*2+n*2)*2,6-i*3+n,2,2,'#ffffff'+['70','50','30'][i]))}));
const E1={w:420,perfil:[[122,18,48],[302,-18,48]],
fondo(w){const py=x=>-rd(perfilE(E1,x));
  dunas(-24,w+24,[[150,-46,70,30],[262,-58,80,34],[372,-34,60,30]],0,{...Q0,ve:'#f0c4a8'},.2);
  for(let x=-24;x<w+24;x++){const y=py(clamp(x,0,w)),h=9+4*sin(x*.05)+2*sin(x*.13);R(x,y-h,1,h+4,mix('#e4b484',Q0.ve,.12));R(x,y-h,1,1,'#ffe0b0');if(hs(x>>2,3)>.7)P(x,y-h+4,'#c89478')}
  // ghaf, el árbol del desierto: tronco torcido y copa liviana
  tl('#7a5858',3,-4,0,-1,-18,-7,-34,2,-54);tl('#7a5858',2,-2,-26,10,-44,14,-58);tl('#7a5858',1,2,-40,-12,-56);for(const [x,y,r] of [[-12,-60,11],[2,-68,13],[16,-62,11],[10,-52,9],[-4,-52,9]]){EB(x-r,y-r*.6,r*2,r*1.2,'#7c8c74')}for(const [x,y,r] of [[-14,-63,9],[0,-72,11],[14,-65,9]])EB(x-r,y-r*.5,r*2,r,'#98a880');Fn(46,i=>R(-22+hs(i,4)*48,-76+hs(i,5)*32,2,1,i%3?'#b8bc90':'#687868'));
  // la tienda de lana de cabra: techo largo de varios palos, franjas tejidas y el interior tibio
  {const n='#54404a',o='#3e3040';pg('#6c4448',22,0,22,-28,116,-28,116,0);R(22,-28,94,28,'#7c4c48');Fn(12,i=>R(23+i*8,-27,1,26,'#90584c'));Fn(3,i=>sadu(22,-26+i*7,94,4,['#a83c40','#5c3444','#c0703c'][i]));
    for(const [r,a] of [[30,'14'],[20,'20'],[11,'38']])EB(72-r,-20-r*.6,r*2,r*1.3,'#ffd890'+a);
    pg(n,8,-24,26,-40,44,-38,62,-47,80,-45,98,-41,112,-40,130,-23,124,-22,110,-32,96,-31,78,-34,62,-36,44,-29,28,-30,14,-21);pg(o,62,-47,80,-45,98,-41,112,-40,130,-23,124,-22,110,-32,96,-34,80,-38);for(const [a,b,c2,d] of [[26,-38,42,-36],[44,-36,61,-44],[63,-44,79,-42],[81,-42,97,-38],[98,-38,111,-37]]){L(a,b,c2,d,'#8c6460');L(a,b+3,c2,d+3,NU+'90')}
    tl('#e8d0a8',1,10,-23,-4,0);tl('#e8d0a8',1,128,-23,136,-3);for(const x of [27,62,111])R(x,x===62?-40:-34,2,x===62?40:34,'#b08058');Fn(16,i=>R(30+i*5,(i<7?-29:-33)+rd(sin(i*.9)*1.5),1,3,i%2?OR:RJ));
    R(71,-32,1,6,MO);pg('#ffe8a8',68,-26,75,-26,74,-20,69,-20);R(68,-27,7,1,'#a87838');R(69,-20,5,1,'#a87838');
    // adentro: alfombra, almohadones y el desayuno de dátiles
    R(28,-3,84,4,'#a83c44');Fn(14,i=>R(30+i*6,-2,3,1,OR));almoh(30,-3,'#c8584c',11);almoh(33,-8,'#4a8c90',9);almoh(98,-3,'#d8903c',11);almoh(101,-8,'#a83c5c',8);
    gente(48,-3,{t:'a',sit:1,p:1,c:'#584468',r:'#e08ca0',br:[[6,9],[8,11]]});michi(88,-3,{sit:1,d:-1,c:G2,pa:1,br:[[-7,11],[-4,12]]});R(76,-6,8,2,'#d8a860');EB(77,-9,6,4,'#6c3c30');P(79,-9,'#a86040');P(81,-8,'#a86040');dorm(110,-2,G3)}
  // cartel de bienvenida, de madera, y el poste del halcón
  // cima: una camella que todavía duerme, con su manta
  {const y=-18;camello(204,y,{e:1,m:'#a83c5c',z:1,c:'#dcae78'});
    // halconero: guante, percha y dos halcones con capucha
  }
  {const y=0;gente(374,y-1,{t:'k',p:0,g:'#d86058',br:[[-5,13],[9,8]]});R(381,y-14,5,3,MA);halcon(384,y-15,0,1);
    for(const [x,c] of [[403,GR]]){R(x,y-9,2,10,MA);EB(x-3,y-12,8,5,'#6c9058');R(x-2,y-12,6,1,'#a0c080');halcon(x+1,y-12,c)}}
  // abajo: la pista de entrenamiento, con baranda blanca, y el entrenador con el control
  {R(304,-9,w-304+24,12,'#f0c898');Fn(18,i=>R(306+hs(i,8)*110,-7+hs(i,9)*6,4,1,'#cc9c74'));const x=397;R(x-2,-54,3,54,'#a87850');R(x+14,-54,3,54,'#a87850');R(x-6,-58,28,17,'#8a4450');R(x-5,-57,26,15,GR);txt('دبي',x+8,-52,CR,1,.5)}
  Fn(5,i=>{const x=312+i*13;if(x<w-4){R(x,-12,2,12,NU);R(x+1,-12,1,12,'#d0b0b0');if(i<4){R(x,-11,13,2,NU);R(x,-6,13,1,'#e8d0c8')}}});
  encima(()=>R(-24,-210,w+48,300,'#f8c8b01c'));
},
piso(w,h){ // arena en láminas cruzadas; abajo, la napa a la que llega la raíz del ghaf
  R(0,0,w,h,'#dca878');const cs=['#e4b484','#d8a474','#cc9470','#bc846c','#a87468','#946468','#7c5464'];for(let y=3;y<h;y++)for(let x=0;x<w;x++){const v=y+4*sin(x*.022+1)+2*sin(x*.06),b=clamp(fl(v/17),0,6),f=b%2?x*.32+v:x*-.2+v*1.3;P(x,y,((f%9)+9)%9<1.4?mix(cs[b],cs[min(6,b+1)],.55):v%17<1?lt(cs[b],.3):hs(x,y)>.985?lt(cs[b],.4):cs[b])}
  R(0,0,w,1,NU);R(0,1,w,2,'#ffe4b4');R(0,3,w,1,'#c89470');
  Fn(17,i=>{const x=12+i*25;EB(x,4,4,2,'#c08c6c');EB(x+7,5,4,2,'#c08c6c')}); // huellas
  tl('#7a5450',3,6,3,10,26,4,54,12,h);tl('#7a5450',1,10,24,30,40,34,70,28,h);tl('#7a5450',1,6,40,-4,60);
  // la madriguera del fénec, con la cría dormida
  EB(196,34,62,30,'#5c4050');EB(199,37,56,25,'#6c4c58');tl('#5c4050',7,216,8,210,24,218,40);{const f='#f0c890',x=226,y=60;EB(x-12,y-9,22,10,f);EB(x+2,y-7,14,7,'#d8a870');P(x+14,y-3,NU);pg(f,x-16,y-6,x-18,y-17,x-10,y-9);pg(f,x-9,y-9,x-3,y-16,x-4,y-6);P(x-15,y-12,'#e89890');P(x-5,y-11,'#e89890');EB(x-17,y-9,14,9,f);R(x-14,y-4,3,1,INK);R(x-8,y-4,2,1,INK);P(x-11,y-2,INK);EB(x+4,y-14,9,7,f);pg(f,x+5,y-11,x+4,y-17,x+8,y-13);pg(f,x+9,y-13,x+13,y-17,x+12,y-11);R(x+6,y-10,2,1,INK);R(x+9,y-10,2,1,INK)}
  // tesoros enterrados: una vasija antigua y conchas de cuando esto era mar
  EB(332,34,20,20,'#c87c54');EB(334,36,10,15,'#e09c6c');R(337,29,10,6,'#c87c54');R(335,28,14,2,'#e09c6c');Fn(6,i=>P(334+i*3,43+i%2,'#6c4048'));for(const [x,y] of [[96,34],[128,58],[290,72],[376,60],[160,80],[70,76]]){pg(CR,x,y+5,x-5,y,x,y-3,x+5,y);for(const a of [-3,0,3])L(x,y+4,x+a,y-1,'#c8a098')}
  for(let x=0;x<w;x++){const m=96+rd(2*sin(x*.08)+sin(x*.21));R(x,m,1,9,'#5c9098');R(x,m+9,1,12,'#4c7c8c');R(x,m+21,1,h,'#406c80');P(x,m,'#b8e0d8');if((x*5)%43<9)P(x,m+4+(x%3)*7,'#9cd0cc');if((x*7)%31<5)P(x,m+7+(x%4)*4,'#8cc0c0')}},
vivo(w,t){const v=(t*.23)%1,s=v<.5,u=s?v*2:2-v*2;Fn(3,i=>{pose(i)});let c=pose(1+fl(t*5)%2);if(!s)c=flipX(c);D(c,rd(296+36*(1-u)),-57);
  D(sirve((t%3.2)<1.4?1:0),58,-26);D(brasa(fl(t*4)%2),128,-24+rd(perfilE(E1,130)*-1));
  const a=t*.75;D(cos(a)<0?vuela(fl(t*5)%2):flipX(vuela(fl(t*5)%2)),rd(222+sin(a)*52),rd(-104+cos(a*2)*9));
  Fn(3,i=>D(memo('ban'+i+fl(t*5+i)%3,()=>draw(14,10,()=>Fn(12,x=>{const y=rd(sin(x*.6+(fl(t*5+i)%3)*2)*1.3)+2;R(x,y,1,7-fl(x*.45),[RJ,TQ,AM][i])}))),[27,62,111][i],[-51,-60,-51][i]))},
piezas:[{x:236,f:()=>S(56,[52,2],()=>{ // baúl de viaje y alfombras enrolladas
  R(0,28,54,24,'#a8603c');R(0,28,54,2,'#d8905c');for(const x of [2,25,48]){R(x,28,4,24,'#6c3838');P(x+1,33,OR);P(x+1,46,OR)}Fn(2,i=>{const x=7+i*23;R(x,33,17,14,'#c87848');pg(TQ,x+8.5,34,x+16,40,x+8.5,46,x+1,40);pg(OR,x+8.5,37,x+13,40,x+8.5,43,x+4,40)});R(0,48,54,1,'#6c3838');R(-1,25,57,4,CR);R(-1,28,57,1,'#b8905c');
  for(const [x,y,c,d] of [[14,4,GR,OR],[14,14,'#3a7ca0',NU]]){R(x,y,38,11,c);for(let i=0;i<34;i+=8){pg(d,x+8+i,y+2,x+11+i,y+5,x+8+i,y+8,x+5+i,y+5);R(x+3+i,y,1,11,sh(c,.3))}EB(x-4,y,10,11,sh(c,.2));EB(x-2,y+2,6,7,lt(c,.35));P(x,y+5,INK);R(x+38,y+1,3,9,d)}R(11,0,43,4,CR);R(11,3,43,1,'#b8905c')}),pl:[[0,55,27],[12,54,52]]}],
obst:[
 {b:'st',x:92,f:()=>S(17,18,()=>{ // la dallah grande, recién sacada del fuego
   const c='#f0a830';pg(c,3,17,14,17,11,8,6,8);R(2,15,13,3,'#c07020');EB(4,4,9,6,lt(c,.35));R(8,0,1,4,'#c07020');P(8,0,RJ);tl(c,2,5,9,1,6,0,4);tl('#c07020',2,12,7,16,8,15,13,13,14);R(6,9,2,6,NU);R(4,12,9,1,RJ)})},
 {b:'wk',v:24,x:374,n:2,fps:6,hb:[17,9],f:i=>S(27,12,()=>{ // dhub, el lagarto de cola espinosa
   const c='#4ab07c',s='#24785c';tl(s,3,17,8,22,7,26,5+i);Fn(4,k=>P(19+k*2,5-(k>2?1:0),OR));EB(5,2,15,8,c);EB(8,5,11,5,'#a8e098');Fn(4,k=>EB(8+k*3,3,2,2,'#f0d050'));EB(0,2,8,7,c);R(2,3,2,2,NU);P(2,4,INK);R(0,7,4,1,s);for(const [x,d] of [[7,i],[15,1-i]]){L(x,8,x-1-d*2,11,s,2);R(x-2-d*2,11,4,1,s)}})},
 {b:'fl',v:54,y:[8,8],x:40,n:2,fps:7,hb:[16,8],f:i=>S(24,[13,1],()=>{ // halcón rasante
   const c='#5a68b0',o='#38407c';EB(5,5,13,6,c);pg(c,16,6,24,4,24,9,17,9);R(20,5,1,4,NU);EB(8,7,8,4,CR);EB(0,3,8,8,c);R(2,8,4,2,CR);R(2,5,2,2,OR);P(2,6,INK);pg(AM,0,7,-1,9,2,9);if(i)pg(o,8,6,14,6,20,-1,15,0);else pg(o,8,7,14,7,19,13,14,13)})}
]};
DUB.esc.dunas=E1;
/* ---------- lago: la explanada al pie de la torre. Dos fuentes que levantan, los chorros que bailan y toda la gente con el celular en alto ---------- */
const NO='#1c3050',PB1='#8c7c94',DO='#e8b04c',AG='#a8dcec';
const farola=(x,y,r=8)=>{for(const [k,a] of [[2.2,'16'],[1.4,'24']])EB(x-r*k,y-r*k,r*k*2,r*k*2,'#ffd880'+a);pg('#ffe8a8',x-3,y-3,x+4,y-3,x+3,y+4,x-2,y+4);R(x-3,y-4,7,1,'#c08038');R(x-2,y+4,5,1,'#c08038');R(x,y-6,1,2,'#c08038');R(x-1,y-2,1,5,'#c08038');R(x+1,y-2,1,5,'#c08038')};
// palmera de paseo con el tronco envuelto en luces
const palmaLuz=(x,h)=>{for(let j=0;j<h;j++){const X=x+rd(j*.05),m=j<4?4:j>h-5?3:2.5;R(X-m,-j,m*2,1,j%4?'#6c5868':'#54445c');if(j%5===2)Fn(3,k=>P(X-2+k*2,-j-k%2,OR))}const X=x+rd(h*.05),Y=-h;EB(X-22,Y-16,44,30,'#ffd88012');
  for(const [a,b,c] of [[-1,.5,0],[1,.5,0],[-.98,.02,1],[.98,.02,1],[-.7,-.42,0],[.7,-.42,1],[-.25,-.66,1],[.3,-.68,0]]){const q=c?'#4c8074':'#386468';let px=X,py=Y;for(let i=1;i<=10;i++){const u=i/10,nx=X+a*23*u,ny=Y+b*18*u-9*sin(PI*u*.85);L(px,py,nx,ny,lt(q,.22),1);R(nx,ny+1,1,5-abs(u-.5)*5,q);R(nx-1,ny+1,1,3,sh(q,.3));px=nx;py=ny}}for(const d of [-5,1,4]){EB(X+d-1,Y+2,5,6,'#a8683c');P(X+d,Y+3,OR)}};
const baranda=(a,b)=>{R(a,-15,b-a,2,'#d8a858');R(a,-15,b-a,1,'#ffe0a0');R(a,-3,b-a,3,'#7c6c88');R(a,-3,b-a,1,'#a898b0');for(let x=a;x<b;x+=10){R(x,-13,1,10,'#b88848');L(x+1,-13,x+9,-4,'#8c6c5c');L(x+1,-4,x+9,-13,'#8c6c5c');P(x+5,-9,OR)}};
const guirn=(a,b,y,f)=>{for(let x=a;x<=b;x++){const u=(x-a)/(b-a),Y=rd(y+u*(1-u)*f*4);P(x,Y,'#4c4468');if((x-a)%10===5){EB(x-3,Y-1,7,7,'#ffd88020');R(x-1,Y+1,3,3,[OR,'#ffb070','#a8e4e0'][((x-a-5)/10)%3])}}};
const losa=(w,h)=>{R(0,0,w,h,'#34446c');R(0,0,w,1,NU);R(0,1,w,2,'#f0d8b8');R(0,3,w,1,'#8c7488');for(let x=0;x<w;x+=20){R(x,4,20,8,(x/20)%2?'#8c7c98':'#9c8ca4');R(x,4,19,1,'#c0acb8');pg(DO,x+10,5,x+13,8,x+10,11,x+7,8);R(x+19,4,1,8,'#5c5478')}R(0,12,w,1,'#54507c');
  for(let y=13;y<27;y+=14)for(let x=0;x<w;x+=14){R(x,y,14,14,(x/14)%2?'#2c6c80':'#286078');for(const c of ['#58b0b0'])pg(c,x+7,y+1,x+9,y+5,x+13,y+7,x+9,y+9,x+7,y+13,x+5,y+9,x+1,y+7,x+5,y+5);R(x+6,y+6,2,2,OR)}R(0,27,w,2,DO);R(0,29,w,2,'#7c5c5c')};
// chorro que baila: a = alto en diez pasos, d = inclinación
const chorro=(a,d)=>memo('ch'+a+d,()=>draw(38,66,()=>{const n=8+a*6;EB(11,61,16,5,'#ffe0a060');for(let j=0;j<n;j++){const u=j/n,x=19+d*u*u*13,m=u>.8?2+(u-.8)*12:1+u*1.4;R(x-m,63-j,m*2,1,u>.8?'#e0f4f8b0':'#a8dcec90');R(x-m*.4,63-j,max(1,m*.8),1,u<.45?'#ffe0a0':NU)}Fn(6,i=>{const x=19+d*13;R(x-6+i*2.4+d*2,63-n+4+hs(i,a)*14,1,3,'#d8f0f8a0')})}));
const baile=(t,x0,n,pa)=>Fn(n,i=>{const k=t*1.1+i*.42,a=clamp(rd(4.2+3*sin(k)+2*sin(k*.5+i)),0,8),d=[-1,0,1][clamp(rd(sin(t*.7+i*.3)*1.4)+1,0,2)];D(chorro(a,d),x0+i*pa-19,-76)});
const hornea=()=>{if(!M.hor){M.hor=1;for(let a=0;a<9;a++)for(const d of [-1,0,1])chorro(a,d);Fn(4,columna)}};
const columna=f=>memo('col'+f,()=>draw(60,92,()=>{ // la fuente que levanta: 44 de ancho
  EB(2,70,56,24,'#ffd88028');for(let j=0;j<70;j++){const u=j/70,m=20+sin(j*.3+f*1.57)*1.6-u*2,y=88-j;R(30-m,y,m*2,1,u<.25?'#ffe0a078':u<.6?'#a8dcec80':'#c8ecf490');R(30-m,y,3,1,'#e8fcffb0');R(30+m-3,y,3,1,'#78b8d8b0')}
  Fn(7,i=>{const x=13+i*5.4,o=(f*6+i*9)%24;for(let j=o;j<66;j+=24){R(x,86-j-10,2,11,'#ffffffc8');P(x,86-j-12,NU)}});
  Fn(3,i=>{const y=80-((i*24+f*6)%66);Fn(7,k=>{R(29-k,y+k*.8,2,3,OR+'e8');R(30+k,y+k*.8,2,3,OR+'e8')})});
  // arriba se abre como una flor y cae a los costados
  Fn(7,i=>{const d=(i-3)/3,al=20-abs(d)*7;for(let j=0;j<=14;j++){const v=j/14,X=30+d*(8+v*18),Y=26-al*sin(PI*Math.pow(v,.7)*.86)+v*v*13;R(X-1.5,Y,3,3,j<9?'#f0fcff':'#c4e8f4c0');if(j>8&&(j+f+i)%3===0)R(X,Y+5,1,3,'#d8f4fc')}});
  Fn(6,i=>{const x=14+i*6.4,b=((i+f)%3);EB(x-4,20+b,8,6,i%2?'#e4f8fc':'#ffffffd0')});
  Fn(8,i=>{const s=i<4?-1:1;R(30+s*(23+hs(i,2)*5),24+((hs(i,3)*60+f*8)%60),2,3,'#c8ecf4')})}));
const publico=()=>memo('pub',()=>draw(420,60,()=>{g.translate(0,58);const cel=(x,y,c='#a8e8f0')=>{R(x,y,4,6,INK);R(x+1,y+1,2,4,c)};
  gente(142,0,{t:'v',p:1,c:'#e07858',b:'#3c4c70',go:'#f0d080',br:[[6,8],[7,1]]});cel(148,-24);gente(158,0,{t:'a',p:0,c:'#54406c',r:'#e8a0b0',d:1,br:[[5,12],[8,3]]});cel(165,-23,OR);
  gente(173,0,{t:'k',p:2,d:1});michi(196,0,{c:G0,top:'#3a8c90',br:[[-6,13],[9,1]]});cel(203,-25);gente(216,0,{t:'v',p:2,c:AM,b:'#54447c',l:1,h:'#2c2438',d:-1,br:[[-8,2],[-4,12]]});cel(207,-24,'#f0b0c0');
  gente(228,0,{t:'v',p:3,c:'#6cb0b0',b:'#6c4c5c',d:-1,h:'#b87848'});michi(302,-15,{sit:1,c:G3,d:-1});gente(316,0,{t:'o',p:2,c:'#d87840',b:'#3c5078',d:-1,br:[[-8,3],[4,14]]});cel(306,-23)}));
const E2={w:420,sopla:[[86,44,60],[240,44,60]],
fondo(w){const y0=-34;
  baranda(0,w);
  // pérgola de madera calada con faroles y un banco
  {const m='#8c5c50',l='#c08c64',o='#5c3c48';R(6,-50,56,50,'#1c284828');for(const x of [5,58]){R(x,-50,5,50,m);R(x,-50,1,50,l);R(x+4,-50,1,50,o);R(x-1,-4,7,4,o)}R(-2,-56,72,5,m);R(-2,-56,72,1,l);R(-2,-51,72,1,o);Fn(10,i=>R(i*7,-60,3,9,i%2?m:l));
    Fn(8,i=>{const x=10+i*6;L(x,-50,x+6,-42,l);L(x+6,-50,x,-42,l)});R(10,-42,48,1,m);for(const [x,y] of [[20,-32],[34,-28],[48,-32]]){R(x,-42,1,-y>30?5:9,o);farola(x,y,6)}
    R(14,-9,40,3,l);R(14,-6,40,1,o);R(17,-6,3,6,o);R(48,-6,3,6,o);gente(28,-7,{t:'a',sit:1,p:1,c:'#40506c',r:OR,d:1});michi(43,-9,{sit:1,d:-1,c:G2,pa:1})}
  farolAlto(78);farolAlto(232);farolAlto(296);palmaLuz(408,84);
  // boquillas de bronce de las dos fuentes
  encima(()=>R(-24,-210,w+48,300,'#28407014'));
},
piso(w,h){losa(w,h);
  // la sala de bombas: tubos de colores, manómetros y el michi que toca la música de las fuentes
  R(0,31,w,h,'#263458');for(let y=32;y<h;y+=9)for(let x=(y%2)*9-9;x<w;x+=18)R(x,y,17,8,hs(x,y)>.6?'#2c3c64':'#283860');R(0,31,w,1,'#54688c');
  const tubo=(c,k,...l)=>{tl(sh(c,.45),k+2,...l);tl(c,k,...l);tl(lt(c,.35),1,...l.map((v,i)=>i%2?v-k/2+1:v-k/2+1))};
  for(const [x,s] of [[108,1],[262,1]]){tubo('#c88440',8,x,30,x,72,x+44,72,x+44,h);for(const y of [38,58]){R(x-7,y,14,4,'#ffc868');R(x-7,y+3,14,1,'#7c4c38')}EB(x-22,44,14,14,DO);EB(x-20,46,10,10,CR);L(x-15,51,x-12,48,RJ);R(x-9,50,5,2,DO)}
  tubo(TQ,5,-4,88,60,88,60,104,w+4,104);tubo('#b85c60',4,-4,40,40,40,40,66,70,66,70,h);
  {const x=196,y=92;R(x-28,y-52,66,52,'#1a2444');R(x-28,y-52,66,2,DO);for(const [r,a] of [[24,'18'],[15,'28']])EB(x-r+6,y-34-r*.6,r*2,r*1.4,'#ffd880'+a);Fn(9,i=>{const k=4+rd(abs(sin(i*1.3))*12);R(x-22+i*6,y-30-k,4,k,[TQ,OR,'#e87c70'][i%3])});R(x-24,y-29,58,1,'#6c7ca0');michi(x-10,y,{c:G1,top:'#e8a040',d:1,br:[[8,11],[13,12]]});R(x+2,y-10,28,4,'#e8e4f0');Fn(9,i=>R(x+4+i*3,y-10,1,2,INK));R(x+2,y-6,28,2,'#7c5c78');R(x+5,y-4,2,4,'#7c5c78');R(x+25,y-4,2,4,'#7c5c78');for(const a of [14,24]){R(x+a,y-22,1,7,OR);EB(x+a-3,y-17,4,3,OR)}R(x+14,y-23,11,2,OR);R(x-28,y,66,3,'#6c5c80')}
  R(350,38,40,30,'#1a2444');dorm(368,64,G4);R(350,65,40,3,'#6c5c80');R(354,42,12,9,TQ);R(355,43,10,7,'#a8e8e0');
  for(const x of [108,262]){R(x-24,0,48,4,'#7c5434');R(x-22,1,44,3,'#142038');for(let i=-20;i<20;i+=8){R(x+i,0,5,1,OR);R(x+i+1,1,3,3,AG)}for(const d of [-25,22])R(x+d,0,4,6,'#ffe8b0')}},
vivo(w,t){hornea();baile(t,148,5,18);D(chorro(clamp(rd(4+3*sin(t*1.4)),0,8),0),289,-76);D(chorro(clamp(rd(4+3*sin(t*1.4+1)),0,8),1),59,-76);D(publico(),0,-58);
  const f=fl(t*12)%4;D(columna(f),78,-88);D(columna((f+2)%4),232,-88);
  const q=(t*.9)%4;if(q<.14){const x=[150,203,206,307][fl(t/4.44)%4];EB(x-5,-29,11,11,'#ffffff80');EB(x-2,-26,5,5,NU)}},
piezas:[{x:326,f:()=>S(62,[52,2],()=>{ // carrito de té con leche y especias
  R(0,28,30,18,'#d86840');R(0,28,30,2,'#f8a870');pg(OR,15,31,23,38,15,45,7,38);pg(RJ,15,34,19,38,15,42,11,38);R(30,8,30,38,'#2c8c94');R(54,8,6,38,'#1c6478');R(33,15,20,13,'#ffe8a8');R(33,26,20,2,CR);EB(35,18,9,8,'#c87c30');R(37,16,5,2,'#8c4c28');Fn(3,i=>R(46+i*2.4,22,2,4,i%2?'#e09050':'#c06c3c'));R(32,31,23,14,NU);txt('شاي',43.5,35,RJ,1,.5);
  for(const x of [10,46]){EB(x-6,40,13,13,INK);EB(x-5,41,11,11,DO);EB(x-2,44,5,5,'#8c4c28');R(x,41,1,11,'#8c4c28');R(x-5,46,11,1,'#8c4c28')}
  R(-1,25,31,4,CR);R(-1,28,31,1,'#b8805c');Fn(8,i=>R(28+i*4,4,4,5,i%2?NU:RJ));R(28,0,33,4,CR);R(28,3,33,1,'#b8805c')}),pl:[[0,30,27],[29,61,52]]}],
obst:[
 {b:'st',x:44,f:()=>S(15,18,()=>{ // rosa del desierto en su maceta
   pg('#28a0b0',2,11,13,11,11,18,4,18);R(1,10,13,3,'#70dce0');EB(5,5,6,7,'#b88860');tl('#b88860',2,7,7,4,3);tl('#b88860',2,9,7,12,4);for(const [x,y] of [[0,1],[4,-1],[9,0],[11,3],[6,3]]){EB(x,y,5,5,'#ff5a90');P(x+2,y+2,NU)}P(3,6,'#60b870');P(12,8,'#60b870')})},
 {b:'wk',v:26,x:180,n:2,fps:6,hb:[15,13],f:i=>S(19,17,()=>{ // robot que barre la explanada
   R(3,2,14,11,'#f8b830');R(3,2,14,2,'#ffe490');R(14,4,3,9,'#c87c20');R(4,5,8,5,INK);R(5,6,2,2,'#70f8e0');R(9,6,2,2,'#70f8e0');R(9,-1,1,3,INK);P(9,-1,i?'#ff5050':'#ffb0b0');R(2,13,16,2,'#4c4c78');for(const x of [5,13])EB(x-1,13,4,4,INK);Fn(4,k=>L(k*1.3+(i?0:1),13,k*1.5-1+(i?1:0),16,'#40c0d0'))})},
 {b:'fl',v:50,y:[8,8],x:222,n:2,fps:12,hb:[16,8],f:i=>S(22,12,()=>{ // dron del espectáculo de luces
   R(i?0:2,0,i?7:3,1,'#d8f0ff');R(i?15:17,0,i?7:3,1,'#d8f0ff');R(3,1,1,3,'#8c94b8');R(18,1,1,3,'#8c94b8');R(2,3,18,2,'#e8ecf8');EB(5,2,12,8,'#d048a0');EB(7,3,6,3,'#ff98d0');EB(7,6,5,5,'#ffe860');P(8,7,NU);R(14,6,2,2,'#70f8e0')})}
]};
const farolAlto=x=>{R(x-2,-3,5,3,'#5c4c68');R(x,-52,1,50,'#8c6c70');R(x-1,-30,3,2,DO);farola(x,-55,8)};
DUB.esc.lago=E2;

/* ---------- cola: el paseo del lago, que se repite sin costura ---------- */
DUB.esc.cola={w:240,
fondo(w){for(const a of [-90,30,150])guirn(a,a+120,-70,5);baranda(-20,w+20);palmaLuz(30,72);palmaLuz(150,72);farolAlto(90);farolAlto(210);
  for(const x of [56,176]){R(x-1,-8,30,2,'#c08c64');R(x-1,-6,30,1,'#5c3c48');R(x+2,-6,2,6,'#5c3c48');R(x+24,-6,2,6,'#5c3c48')}
  encima(()=>R(-24,-210,w+48,300,'#28407014'))},
piso(w,h){losa(w,h);for(let y=31;y<h;y++)R(0,y,w,1,mix('#2c5478','#101c3c',clamp((y-31)/80,0,1)));for(let x=0;x<w;x++){const m=33+rd(1.5*sin(x*PI/20));R(x,31,1,m-31,'#263458');P(x,m,'#a8dcec')}
  // en el agua, las luces de las fuentes y peces dormidos
  for(const x of [40,120,200]){pg('#ffd88020',x-3,64,x+3,64,x+18,34,x-18,34);R(x-6,64,12,4,DO);R(x-4,63,8,1,'#fff0c0');R(x-1,68,2,h,'#54688c')}tl('#54688c',3,0,84,w,84);
  Fn(34,i=>R(hs(i,2)*(w-14),38+hs(i,3)*(h-44),4+hs(i,4)*8,1,i%4?'#4c7c9c60':'#ffd88060'));for(const [x,y,c] of [[70,52,'#f0a050'],[84,58,'#f0a050'],[160,48,'#e87c98'],[226,72,'#8cd0d8'],[20,76,'#e87c98']]){EB(x-5,y-2,9,5,c);pg(c,x+3,y,x+7,y-3,x+7,y+3);P(x-3,y-1,INK)}},
vivo(w,t){hornea();baile(t,20,3,16);baile(t+2,105,3,16);baile(t+4,190,3,16);D(memo('bar',()=>draw(240,34,()=>{g.translate(0,34);baranda(0,240);
  gente(64,-6,{t:'k',sit:1,p:0});gente(76,-6,{t:'a',sit:1,p:1,c:'#54406c',r:'#e8a0b0',d:-1});dorm(192,-8,G0);
  michi(118,0,{c:G1,d:1});michi(133,0,{c:G2,d:-1});for(const x of [8,108,228]){EB(x-8,-9,16,9,'#386468');Fn(6,i=>R(x-7+hs(i,x)*12,-9+hs(i,x+1)*6,2,2,i%2?'#e87c98':'#6ca088'))}})),0,-34)}
};
}
/* Dubái b: el barrio de las torres de viento (fahidi), el muelle de las abras (creek) y el astillero de dhows (astillero). */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const pE=perfilE,D=(...a)=>g.drawImage(...a),tr_=(x,y)=>g.translate(x,y),gco=k=>{g.globalCompositeOperation=k},halo=(x,y,r)=>{EB(x-r,y-r,r*2,r*2,'#ffc86030');EB(x-r/2,y-r/2,r,r,'#ffd88058')},F=(l,f)=>l.forEach(f),RT=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l)},RI=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,1,h,l)},N=(n,f)=>{for(let i=0;i<n;i++)f(i)},par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const c0='#ffd050',c1='#ffffff',c2='#3a3448',c3='#e8a050',c4='#6a5a7a',c5='#3a2a38',c6='#d06a6a',c7='#ffe0a0',c8='#fff4d8',c9='#8a98b0',ca='#d8ac6c',cb='#6a7888',cc='#2a2038',cd='#4a3a58',ce='#ffd880',cf='#ffd070',cg='#a8482c',ch='#a87a4c',ci='#c8f0e4',cj='#d8705a',ck='#7a9ac8',cl='#e8a850',cm='#6a5868',cn='#a87048',co='#f4e0c8',SK=SKINS[3],BA='#d8b088',BC='#f0d6b0',BL='#fff6e4',LI='#a88098',LO='#7a5a80',HO=cd,MA='#8a5a3c',MC='#b98254',MO='#5a3a38',TQ='#4aa0a0',TC='#8ed0c8',RO='#c8504a',MG='#c0487c',OC='#e0a040',VE='#6a9458',VC='#94b466',OR=ce,NG='#3a3048',GAT=['#e8954a','#5a5468','#f4e6d0','#a89c9c','#c88a58'];
const sh=(c,k=.22)=>mix(c,'#6a4a80',k),ai=(c,k=.2)=>mix(c,'#f0d4c4',k);
const velo=(x,y,w,h,a='18',c='#f8e0cc')=>N(4,i=>R(x+i*4,y+i*6,w-i*8,h-i*6,c+a));
// pone un dibujo horneado: x = centro, y = pie. Dentro, (0,0) es el pie
const TP=(k,n,w,h,f)=>memo('v'+k,()=>Array.from({length:n},(_,i)=>draw(w,h,()=>{tr_(w>>1,h-2);f(i)})));
const pon=(cv,x,y)=>D(cv,rd(x-(cv.width>>1)),rd(y-cv.height+2));
const en=(x,y,f)=>{g.save();tr_(rd(x),rd(y));f();g.restore()};
const tabla=(x,y,w,c='#c88a50')=>{RT(x,y,w,4,c,CREAM);R(x,y+3,w,1,dk(c,.35))};

/* vecinos */
// persona de 21 px. o.v: 'k' kandura y gutra blancas, 'a' abaya, sin v = camisa y pantalón (l = lungi). br: manos desde el centro y la cabeza
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?6:0,al=21-n-(o.sit?6:0),T=y-al,s=o.sk||SKINS[2],k=o.v==='k',a=o.v==='a',top=k?BL:a?NG:o.top||TQ,F=(q,b,w,h,c)=>R(d>0?x+q:x-q-w+1,T+b,w,h,c),ho=T+9;
const bt=o.bot||c4,z=k||a?top:bt;if(o.sit){F(-3,al-6,9,5,z);F(-3,al-2,9,2,sh(z,.3));F(5,al-2,3,2,s)}
else if(k||a||o.l){pg(o.l||top,x-3,T+13-n,x+4,T+13-n,x+5,y-1,x-4,y-1);F(-4,13-n,2,al-14+n,sh(o.l||top,.25));if(o.l)F(-4,al-4,9,1,lt(o.l,.4));F(-2,al-1,3,1,MO);F(2,al-1,3,1,MO)}
else{F(-3,14-n,3,al-14+n,bt);F(1,14-n,3,al-14+n,bt);F(-3,al-1,3,1,MO);F(1,al-1,4,1,MO)}
F(-3,7,7,al-(o.sit?6:0)-7-(o.sit?0:6-n)+(k||a?2:0),top);F(-3,7,2,al-(o.sit?6:0)-7-(o.sit?0:5-n),sh(top,.25));if(a&&o.fl)F(3,8,1,al-9,o.fl);
EB(x-(d<0?4:3),T,8,8,s);
if(k){F(-4,0,8,3,c1);F(-5,1,4,9,c1);F(-5,6,2,5,sh(BL,.2));F(-4,2,8,1,INK)}else if(a){F(-4,-1,8,3,NG);F(-5,0,4,9,NG);F(-4,7,8,2,NG);if(o.fl)F(-4,2,8,1,o.fl)}
else{F(-3,0,7,2,c5);F(-4,1,3,4,c5);if(o.g){F(-4,-1,9,3,o.g);F(-5,1,3,3,sh(o.g,.25))}if(o.paja){F(-4,-2,8,3,'#f0d890');F(-6,1,12,1,'#d8b060')}}
F(1,4,1,2,INK);F(3,4,1,2,INK);if(o.ba){F(0,6,5,2,o.ba)};
(o.br||[[-4,14],[5,14]]).forEach((m,i)=>{L(x+(i?3:-3),ho,x+m[0],T+m[1],sh(top,i?.08:.28),2);R(x+m[0],T+m[1],2,2,s)})};
// michi parado o sentado, como persona (20 y 16 px)
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.35),T=y-(o.sit?16:20),h=y-T,p=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else F([-4,2],a=>{R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)})
RI(x-4,T+9,9,h-13,p||c,sh(p||c,.35));if(p)R(x-4,T+12,9,1,lt(p,.4));else EB(x-1,T+10,5,6,cl);
pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);P(e,T+6,c6);P(e-1,T+8,co);P(e+1,T+8,co);
(o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?p||c:sh(p||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);P(x-9,y-4,INK);P(x-8,y-3,INK);P(x-7,y-4,INK);P(x-4,y-4,INK);P(x-3,y-3,INK);P(x-2,y-4,INK);P(x-6,y-2,c6)};
const gav=f=>memo('gv'+f,()=>draw(11,7,()=>{const c=BL;EB(3,3,6,3,c);P(9,4,OC);P(2,4,LO);if(f){L(5,3,2,0,c);L(6,3,9,0,c)}else{L(5,4,1,5,c);L(6,4,10,5,c)}}));

/* barro, yeso y palma */
// muro de barro y piedra de coral: revoque manchado y, donde se cayó, los bloques de coral
const muro=(x,y,w,h,o={})=>{const c=o.c||BA,s=max(3,rd(w*.1));R(x,y,w,h,c);R(x,y,2,h,lt(c,.35));R(x+w-s,y,s,h,sh(c,.28));N(rd(w*h/130),i=>R(x+3+hs(x+i,1)*(w-s-10),y+4+hs(x+i,2)*(h-6),3+hs(i,3)*6,1,i%3?sh(c,.1):lt(c,.3)));
if(o.co)F(o.co,([a,b,n,m])=>N(m,j=>N(n,i=>{const q=hs(a+i,b+j);if((i===0||i===n-1||j===0||j===m-1)&&q<.3)return;const X=x+a+i*7-(j%2)*3,Y=y+b+j*5;R(X,Y,6,4,[lt(c,.28),sh(c,.16),'#e4c8b0'][fl(q*3)]);P(X+2,Y+1,sh(c,.4));P(X+4,Y+2,sh(c,.4));R(X,Y+4,6,1,sh(c,.32))})));
if(!o.liso){R(x-1,y-2,w+2,3,BC);R(x,y+1,w,1,sh(c,.35))}};
const almena=(x,y,w,c=BA)=>{const n=max(1,rd(w/9));N(n,i=>{const a=x+rd(i*w/n);R(a+1,y-6,6,6,c);R(a+2,y-8,4,2,c);R(a+1,y-6,1,6,lt(c,.35));R(a+5,y-6,2,6,sh(c,.25));R(a+3,y-5,1,3,HO)});R(x,y-1,w,2,BC)};
const arco=(x,y,w,h,c)=>{EB(x,y,w,w,c);R(x,y+w/2,w,h-w/2,c)};
// barjeel: la torre de viento. El tercio de arriba, abierto en ranuras con tabique en X; los palos de chandal asoman
const barjeel=(x,top,w,bot,o={})=>{const c=o.c||BA,q=k=>o.v?mix(k,'#e0b8b4',o.v):k,H1=o.h||48,n=o.n||3,C=q(c);
R(x,top,w,bot-top,C);R(x,top,3,bot-top,q(lt(c,.35)));R(x+w-rd(w*.22),top,rd(w*.22),bot-top,q(sh(c,.24)));N(rd((bot-top)*w/140),i=>R(x+4+hs(x+i,4)*(w-14),top+H1+6+hs(x+i,5)*(bot-top-H1-8),3+hs(i,6)*5,1,q(i%2?sh(c,.12):lt(c,.25))));
R(x-2,top-3,w+4,4,q(BC));R(x-2,top+1,w+4,1,q(sh(c,.4)));R(x-1,top-6,w+2,3,C);for(let i=0;i<=w;i+=5)R(x-1+i,top-8,3,2,q(BC));R(x-2,top+H1+2,w+4,3,q(BC));R(x-2,top+H1+5,w+4,1,q(sh(c,.4)));
const m=(w-4)/n;N(n,i=>{const a=rd(x+3+i*m),b=rd(m-3);R(a-1,top+5,b+2,H1-6,q(lt(c,.3)));arco(a,top+5,b,H1-7,q(HO));R(a,top+12,1,H1-14,q('#2e2444'));const y=top+H1*.52;R(a,y,b,2,q(sh(c,.12)));L(a,top+H1-4,a+b-1,y+3,q(LO));L(a+b-1,top+H1-4,a,y+3,q(LO));N(4,j=>R(a,top+H1-9+j*2,b,1,q(sh(c,.2))))});
F([top+13,top+H1-14],y=>{for(let i=0;i<n*2;i++){const a=rd(x+2+i*(w-4)/(n*2-1));R(a,y,2,2,q(MC));P(a+1,y+1,q(MO))}F([top+13,top+H1-14],y=>{R(x-5,y,5,2,q(MC));R(x-5,y+1,5,1,q(MA));R(x+w,y,5,2,q(MA))});
for(let y=top+H1+16;y<bot-12;y+=22)F([.2,.5,.8],a=>{R(x+w*a-1,y,2,2,q(MC));P(x+w*a,y+1,q(MO))})})};
// puerta tallada con postigo, y arriba el medio punto de yeso calado
const puerta=(x,y,w,h,c=MA,o={})=>{R(x-3,y-h-3,w+6,h+3,sh(BC,.1));if(!o.s){EB(x-3,y-h-w/2-3,w+6,w+6,sh(BC,.1));EB(x,y-h-w/2,w,w,HO);for(let j=0;j<w/2;j+=3)for(let i=(j%2)*2;i<w;i+=4){const u=(i-w/2+.5)/(w/2),v=(j-w/2)/(w/2);if(u*u+v*v<.8)R(x+i,y-h-w/2+j,2,2,BC)}}
R(x,y-h,w,h,dk(c,.35));const m=w/2;F([0,m],a=>{RI(x+a+1,y-h+1,m-2,h-1,c,lt(c,.3));N(3,j=>{const Y=y-h+4+j*rd((h-6)/3);R(x+a+3,Y,m-5,rd(h/3)-5,dk(c,.22));EB(x+a+m/2-2,Y+rd(h/6)-4,4,4,lt(c,.35))})});R(x+m-1,y-h,2,h,lt(c,.15));for(let j=3;j<h;j+=5)P(x+m,y-h+j,OR);R(x-3,y-1,w+6,2,BC)};
// ventana de madera con reja, y arriba una celosía de yeso
const vent=(x,y,w,h,o={})=>{R(x-2,y-2,w+4,h+4,BC);R(x,y,w,h,o.luz?cf:'#5a4868');for(let i=2;i<w;i+=3)R(x+i,y,1,h,o.c||MA);R(x,y+h/2,w,1,o.c||MA);R(x-3,y+h+1,w+6,2,BL);R(x-2,y+h+3,w+4,1,sh(BA,.4))};
const palma=(x,y,h,k=1,c=VE)=>{for(let j=0;j<h;j++){const q=x+rd(sin(j/h*2)*3),w=j<5?6:4;R(q-w/2,y-j,w,1,j%4===0?'#7a5444':j%4<2?'#a87a58':'#94684c');P(q+w/2-1,y-j,'#6a4640')}const X=x+rd(sin(2)*3),Y=y-h;
F([[-3.3,1],[-2.9,1.05],[-2.45,1],[-2,.85],[-1.57,.8],[-1.1,.85],[-.7,1],[-.25,1.05],[.15,1]],([a,l])=>{const n=26*l*k;for(let i=0;i<n;i++){const u=i/n,px=X+cos(a)*i,py=Y+sin(a)*i*.8+u*u*20*k,m=5*k*sin(min(1,u*1.5+.25)*PI*.75)+1;R(px,py,1,m,i%2?c:sh(c,.25));P(px,py,VC);if(i%3===0)P(px-(cos(a)>0?1:-1),py+m,c)}});
F([-6,3],q=>{tl('#c88a40',1,X,Y+2,X+q,Y+7);N(9,i=>R(X+q-2+(i%3)*2,Y+7+fl(i/3)*3,2,3,i%2?cg:'#d8783c'))})};
const estera=(x0,x1,y,c=.5)=>{const f=u=>rd(y+sin(u*PI)*5);for(let x=x0;x<x1;x++){const q=f((x-x0)/(x1-x0));R(x,q,1,3,x%4<2?'#c89c5c':ch);P(x,q,'#ecc888');if(x%5===0)R(x,q+3,1,2+hs(x)*4,ch)}};
const cojin=(x,y,w,c)=>{RT(x,y-5,w,5,c,lt(c,.35));for(let i=2;i<w-1;i+=4)R(x+i,y-3,2,1,OR)};
const alfombra=(x,y,w,h,c=RO)=>{R(x,y,w,h,c);R(x+1,y+1,w-2,h-2,NG);R(x+2,y+2,w-4,h-4,c);for(let j=4;j<h-3;j+=5)for(let i=4;i<w-4;i+=6){R(x+i,y+j,3,1,OR);P(x+i+1,y+j-1,TC);P(x+i+1,y+j+1,TC)}for(let i=0;i<w;i+=2){P(x+i,y-1,BL);P(x+i,y+h,BL)}};
const tinaja=(x,y,h,c=MC)=>{const w=h*.68;EB(x-w/2,y-h*.84,w,h*.8,c);EB(x+w*.08,y-h*.76,w*.36,h*.64,sh(c,.25));R(x-w*.2,y-h,w*.4,h*.24,c);R(x-w*.28,y-h,w*.56,2,lt(c,.3));R(x-w*.2,y-2,w*.4,2,sh(c,.3));R(x-w*.34,y-h*.55,w*.6,1,lt(c,.35))};
const cart=(s,x,y,c,f=BL)=>{const w=tw(s)+8,h=WD[s]?16:11,a=rd(x-w/2);R(a-1,y-1,w+2,h+2,sh(c,.5));R(a,y,w,h,c);R(a+1,y+1,w-2,1,lt(c,.3));txt(s,x,y+(WD[s]?fl(h/2)-2:3),f,1,.5)};

/* 1. FAHIDI: torres de viento, un callejón con sombra, el patio de la palmera y la escalera de los gatos */
const FA={w:400,perfil:[[104,24,42,4],[298,-24,42,4]],
fondo(w){const e=FA,py=x=>-rd(pE(e,x));
barjeel(10,-140,40,-70);muro(0,-72,112,74,{co:[[84,8,3,3],[2,50,3,3]]});almena(52,-73,60);almena(0,-73,10);
cart('مرحبا',36,-62,TQ);vent(8,-38,14,16);
puerta(80,0,22,30);R(108,-72,4,74,sh(BA,.3));
RT(0,-9,72,9,BC,BL);R(0,-2,72,2,sh(BA,.3));alfombra(6,-10,60,8,RO);
tl(MO,1,30,-41,50,-39,70,-41);N(3,i=>{const x=34+i*12;R(x,-39,9,12,BL);R(x+1,-38,7,10,'#fff0d0');tl([MG,TQ,HO][i],1,x+2,-31,x+3,-34,x+5,-31,x+7,-35)});
R(44,-16,22,2,MC);R(44,-14,22,1,MO);R(46,-14,2,5,MA);R(62,-14,2,5,MA);R(58,-19,3,3,HO);L(60,-19,62,-23,MO);R(48,-17,8,1,BL);
R(112,-96,48,98,'#8a6a88');muro(112,-112,14,120,{c:'#b48c8c',liso:1});muro(148,-118,14,120,{c:'#a07c88',liso:1});R(126,-92,22,96,'#c89c94');R(131,-84,12,86,'#f4d4a8');barjeel(132,-78,10,-30,{h:18,n:2,v:.4});R(131,-34,12,34,'#e4b890');arco(134,-30,7,22,HO);pg('#fbe6bc',131,0,143,0,152,py(148),124,-4);
F([-88,-70],y=>{R(112,y,50,3,MC);R(112,y+2,50,1,MO)});N(6,i=>R(110+i*9,-112+(i%2),7,3,BC));vent(114,-58,8,12,{luz:1});vent(151,-64,8,12);
const y=-24;barjeel(254,-164,42,-84);muro(152,-84,146,60,{co:[[6,6,3,3],[46,14,3,4]]});almena(152,-85,100);
palma(172,y,94,1.15);
arco(219,-79,40,55,BC);arco(221,-77,36,53,'#6a4a68');R(221,-42,36,18,'#7a5670');R(239,-77,1,8,MO);EB(230,-76,19,19,'#ffd88030');EB(235,-70,9,9,OR);R(235,-70,9,1,MA);N(3,i=>R(237+i*2,-69,1,7,MA));R(221,-42,36,2,TQ);N(9,i=>R(222+i*4,-41,2,1,OR));
cojin(222,y,17,RO);cojin(240,y,17,MG);
R(260,-82,30,58,BC);R(262,-80,26,56,'#54446a');R(262,-80,26,14,'#6a5a80');R(262,-26,26,2,MC);cojin(263,-26,24,TQ);
R(152,-84,5,60,lt(BA,.2));R(292,-88,6,64,BC);
muro(298,-68,40,70,{c:'#e4bc94',co:[[24,6,2,3]]});almena(298,-69,40,'#e4bc94');cart('خبز',318,-60,MG);R(303,-40,31,22,BC);R(305,-38,27,18,'#5a3440');EB(306,-31,14,13,'#e8702a');EB(309,-28,8,9,OR);RT(302,-18,33,3,MC,'#e8b880');N(4,i=>{EB(303+i*7,-21,7,3,'#e8b468');R(305+i*7,-21,3,1,'#fff0c8')});
barjeel(362,-138,26,-66,{h:40,n:2,v:.45});muro(332,-66,68,68,{c:'#d0a482'});R(336,-88,64,24,'#e0b890');almena(336,-88,64,'#d8ac88');puerta(374,-66,14,17,TQ,{s:1});
N(11,i=>{const x=334+i*5,Y=-6-i*6;RT(x,Y,60-i*5+6,6,BC,BL);R(x+5,Y+1,60-i*5,5,'#d8b088')});arco(372,-26,15,26,HO);tinaja(379,0,17,MC);R(393,-96,7,98,sh(BA,.12));R(392,-98,9,3,BC);
dorm(346,-6,GAT[0]);dorm(357,-18,GAT[3]);dorm(367,-30,GAT[1]);dorm(377,-42,GAT[2]);
N(9,i=>{EB(384+hs(i,8)*10,-94+hs(i,9)*22,7,6,i%2?VE:VC);R(386+hs(i,10)*10,-94+hs(i,11)*22,3,2,i%3?MG:'#f088b0')});
estera(50,112,-78);estera(112,163,-104);estera(298,338,-74);
alfombra(61,-69,13,24,MG);
F([[54,112,-66],[112,160,-94],[300,338,-62]],([a,b,y])=>N(5,j=>N(fl((b-a)/7),i=>R(a+i*7+j*2,y+j*5+(i%2),5,2,'#6a408024'))));pg('#6a408020',52,-70,80,-70,112,-30,112,0,96,0);pg('#6a408020',338,-64,362,-64,338,-30);pg('#fff0c820',152,-70,200,-84,180,-24,152,-24)},
piso(w,h){losas(FA,w,h);
sala(186,34,76,44,()=>{N(8,i=>{R(-34+i*6,-6,4,2,BC);R(-34+i*6,-4,4,4,sh(BA,.35))});N(3,j=>N(4-j,i=>{const x=-33+i*11+j*5,y=-14-j*8;RT(x,y,10,8,j%2?'#d0a878':'#c09468','#ecd0a0');R(x+4,y+2,2,3,cg)}));R(-34,-6,50,1,'#a85a28');R(15,-6,2,4,'#a85a28');tinaja(23,0,16,MC);R(20,-15,7,1,'#d88838')});
sala(44,44,46,32,()=>{N(3,i=>tinaja(-15+i*13,0,13+i*2,[MC,TQ,OC][i]));R(-22,-22,44,2,MC);N(5,i=>EB(-20+i*8,-26,6,5,[RO,BL,OC][i%3]))});sala(373,56,42,30,()=>{dorm(-6,0,GAT[4]);RT(8,-12,12,12,MC,OR);R(12,-9,8,1,MO)})},
vivo(w,t){const s2=fl(t*2)%2,py=x=>-rd(pE(FA,x));noche('fahidi',FA,w);
pon(TP('cali',2,40,30,i=>gente(0,0,{v:'k',sit:1,br:[[-3,10],[8+i*3,8]]}))[s2],40,-10);
pon(TP('sies',2,28,20,i=>{EB(-9,-8,19,8,GAT[2]);EB(-4,-8,11,4,BL);R(5-i,-10,2,4,GAT[2]);R(8,-11+i,2,4,GAT[2]);pg(GAT[2],-13,-6,-13,-12,-9,-9);pg(GAT[2],-8,-9,-4,-12,-4,-5);EB(-14,-10,11,9,GAT[2]);R(-12,-6,2,1,INK);R(-8,-6,2,1,INK);P(-10,-4,c6);tl('#c8b8b0',2,9,-3,12,-5-i)})[fl(t*1.4)%2],275,-31);
N(3,i=>{const q=(t*.4+i/3)%1,x=267+i*7+rd(sin(q*6+i)*2),y=rd(-76+q*30);R(x,y,1,5,'#c8f0f080');R(x+1,y+5,2,1,'#c8f0f080');P(x+3,y+4,'#c8f0f080')});
pon(TP('cafe',2,30,32,i=>{gente(0,0,{v:'k',br:[[-5,13],[8,i?5:7]]});const y=i?-17:-15;EB(7,y-1,6,6,OC);R(9,y-4,2,3,OC);tl(OC,1,12,y+1,14,y-1);R(14,y,1,i?10:8,'#7a4a30')})[s2],229,-24);
pon(TP('toma',2,24,26,i=>gente(0,0,{v:'k',sit:1,d:-1,sk:SKINS[1],br:[[-6,i?6:10],[4,12]],ba:'#5a4448'}))[fl(t*.8)%2],250,-28);
pon(TP('pana',2,26,24,i=>{gente(0,2,{top:BL,g:BL,sk:SK,br:[[-7,9-i*2],[7,9-i*2]]});EB(-7,-11-i*2,15,4,'#f0c884')})[s2],325,-15);RT(302,-18,33,3,MC,'#e8b880');
pon(TP('abay',2,20,26,i=>{gente(0,0,{v:'a',fl:MG,br:[[-4,13],[7,10+i]]});R(6,-12+i,5,4,'#e8b468')})[s2],138,py(138));
const bx=300+rd(sin(t*.8)*9),by=-122+rd(cos(t*1.2)*5);N(13,i=>{const u=i/12;R(rd(bx+(343-bx)*u),rd(by+8+(-108-by)*u+sin(u*PI)*8),3,1,'#fff6e0c0')});D(memo('barr',()=>draw(22,28,()=>{const q=c=>ai(c,.35);pg(q(HO),11,0,21,10,11,24,1,10);pg(q(TQ),11,0,11,24,1,10);R(11,0,1,24,BL);R(1,10,21,1,BL);EB(8,6,7,7,q(OC))})),bx-11,by-12);N(4,i=>R(bx-1+rd(sin(t*3+i)*3),by+13+i*4,4,2,[TQ,OC,MG,BL][i]));
pon(TP('nene',2,22,24,i=>gente(0,0,{ch:1,top:'#3a7ac0',bot:BL,d:-1,br:[[-6,1+i],[-4,4-i]]}))[s2],349,-86);
pon(TP('colg',4,14,14,i=>tl(sh(GAT[1],.3),2,-5,-10,-4+[0,1,2,1][i],-5,-3+[0,2,4,2][i],-1))[fl(t*3)%4],362,-22);
N(2,i=>D(gav(fl(t*6+i)%2),rd((t*16+i*150)%(w+20)-15),rd(-132+i*18+sin(t+i)*4)))},
luces(){F([[118,-52],[239,-65],[312,-28]],([x,y])=>halo(x,y,14));R(9,-37,12,14,cf);for(let i=2;i<14;i+=3)R(8+i,-38,1,16,MA)},
piezas:[{x:150,f:()=>S(68,56,()=>{
const c='#a85430';R(2,30,64,24,c);R(2,30,64,3,'#d8804a');R(58,33,8,21,'#7a3a28');R(2,54,8,2,MO);R(58,54,8,2,MO);R(2,40,64,1,'#6a3024');N(3,i=>{R(6+i*20,43,14,9,'#7a3a28');R(7+i*20,44,12,7,'#c06a3a');EB(11+i*20,45,5,5,c0)});N(15,i=>{P(5+i*4,35,'#ffe080');P(5+i*4,37,c0)});R(29,33,9,8,c0);R(32,35,3,4,MO);tabla(0,26,68,'#d8804a');
RI(17,5,40,21,'#f8ecd0',c1);R(53,5,4,21,'#c8a8a0');R(17,24,40,2,'#d8b8a0');N(3,i=>{const x=19+i*11;R(x,8,10,15,'#2a9a9a');R(x,8,10,1,'#146068');pg(c1,x+5,9,x+9,15,x+5,21,x+1,15);pg('#2a9a9a',x+5,12,x+7,15,x+5,18,x+3,15);P(x+5,15,c0);F([[0,8],[9,8],[0,22],[9,22]],([a,b])=>P(x+a,b,c0))});tabla(14,3,46,c3)}),pl:[[0,68,30],[14,60,53]]}],
obst:[{b:'rl',n:8,v:32,fps:10,x:92,f:i=>memo('alf',()=>giro(8,(u,v,r)=>{const a=(Math.atan2(v,u)+PI)/(2*PI),q=(Math.sqrt(r)/2.4+a)%1;return r>50?'#ffe8c0':r<3?MO:q<.45?'#e83a6a':a>.4&&a<.55?c0:'#7a1c58'}))[i]},
{b:'st',x:284,f:()=>S(21,15,()=>{const q=['#ff5a8a','#ffd040','#28b0a8','#ff8a30'];N(12,j=>{const m=1+j*.82;for(let i=-fl(m);i<=m;i++)P(10+i,2+j,q[fl((i+j*1.5+30)/4)%4])});R(9,0,3,3,'#ffe890');R(0,13,21,2,c7);for(let i=1;i<20;i+=3)P(i,14,'#c04a70')})},
{b:'fl',n:2,v:48,fps:5,amp:1,x:366,y:[8,9],hb:[17,12],f:i=>memo('rasa'+i,()=>S(32,17,()=>{pg('#ff3a5a',0,7,9,0,19,8,9,15);pg('#ffd838',9,0,19,8,9,8);pg('#ff8a30',0,7,9,8,9,15);L(0,7,19,8,c8);L(9,0,9,15,c8);const d=i?2:0;tl(c8,1,19,8,23,7+d,27,10-d,31,8+d);R(22,5+d,3,4,'#28b8c0');R(27,8-d,3,4,'#ff5aa0')}))}]};
DUB.esc.fahidi=FA;

/* lo de abajo */
// piso de lajas de coral y, abajo, cimientos de barro y arena en capas
function losas(e,w,h){R(0,0,w,h,'#b88c80');for(let j=0;j*7<h;j++)for(let i=-1;i<w/16+1;i++){const x=i*16+(j%2)*8,q=hs(i,j);if(j<3)R(max(0,x),12+j*7,min(15,w-x,x+15),6,[ '#cfa284','#c49680','#d8ae8c'][fl(q*3)]);}
for(let x=0;x<w;x++)for(let y=33+rd(sin(x*.05)*3+hs(fl(x/3))*2);y<h;y++){const v=y+4*sin(x*.03)+2*sin(x*.11+1),b=fl(v/17)%4,q=hs(x,y);P(x,y,q>.986?'#ecc8a0':q<.014?'#7a5474':['#c49478','#a87a78','#b88874','#946a78'][b])}
N(rd(w/14),i=>{const x=hs(i,21)*w,y=44+hs(i,22)*(h-50);EB(x,y,5+hs(i,23)*5,4,i%2?'#d8b4a0':'#8a6474');R(x+1,y,3,1,'#ecd0b8')});N(8,i=>{const x=20+i*w/8,y=40+hs(i,24)*50;EB(x,y,6,5,BC);L(x+3,y+4,x+1,y+1,LI);L(x+3,y+4,x+4,y+1,LI)});
let p=pE(e,0);N(w,x=>{const q=pE(e,x+.5);if(rd(q)!==rd(p)){R(x-1,3,2,9,BL);R(x+1,3,1,9,LI)}p=q})
R(0,3,w,8,'#d8b090');for(let x=0;x<w;x+=21)R(x,3,1,8,LI);R(0,11,w,1,LO);R(0,0,w,1,'#fffaf0');R(0,1,w,1,BL);R(0,2,w,1,'#c89c88')}
const sala=(x,y,w,h,f)=>{const m=w/2;EB(x-m-3,y-3,w+6,24,BC);R(x-m-3,y+9,w+6,h-6,BC);EB(x-m,y,w,20,'#4a3450');R(x-m,y+10,w,h-10,'#4a3450');R(x-m,y+h-16,w,16,'#5c4058');en(x,y+h,f);R(x-m-4,y+h,w+8,3,BC);R(x-m-4,y+h+3,w+8,1,LO)};

/* 2. CREEK: la estación de abras, un dhow cargado hasta el cielo y el muelle desde donde se cruza de bote en bote */
const AG=['#a8dcd0','#78c0bc','#4aa0a0','#38848c','#2c6878','#245468'];
// el Creek de este lado al otro: casas bajas, torres de viento y un minarete en la bruma, y el agua que se acerca. x0 a x1, con el muelle en y = 15
const creek=(x0,x1)=>{const v=(c,k=.42)=>mix(c,'#d8b0b0',k);for(let x=fl(x0/18)*18;x<x1;x+=18){const i=x/18+40,q=hs(i,31),h=rd(7+q*13);for(const [a,b,c] of [[x,18,v([BA,'#e8c8a0','#c89c88'][fl(q*30)%3])]]){const l=max(x0,a),m=min(x1,a+b)-l;if(m<=0)continue;RT(l,-34-h,m,h,c,v(BC));R(l+m-2,-34-h,2,h,v(LI));for(let j=0;j<h-6;j+=6)for(let k=3;k<15;k+=5)if(hs(i+k,j+3)>.45&&a+k>=x0&&a+k+2<=x1)R(a+k,-30-h+j,2,3,hs(i+k,j)>.7?'#ffdc98':v(LO,.35))}
if(i%5===1&&x+16<x1&&x>=x0){R(x+4,-50-h,9,17,v(BA));R(x+3,-51-h,11,2,v(BC));for(let k=0;k<3;k++)R(x+5+k*3,-48-h,1,9,v(HO))}if(i%11===4&&x+10<x1&&x>=x0){R(x+5,-74,4,40,v(BC,.3));R(x+4,-62,6,2,v(LI));R(x+5,-79,4,6,v(BC,.3));EB(x+5,-82,4,5,v(BC,.3));R(x+7,-85,1,4,v(LI));EB(x-12,-50-h/3,14,12,v(BC,.3))}}
for(let y=-34;y<26;y++){const u=(y+34)/60,q=u*3.2,b=fl(q);R(x0,y,x1-x0,1,mix(AG[b],AG[b+1],fl((q-b)*4)/4))}R(x0,-34,x1-x0,1,'#f0e4c8');
N(rd((x1-x0)*.6),i=>{const y=rd(-32+hs(i,41)**1.3*56),m=3+(y+34)*.16+hs(i,43)*4,x=x0+hs(i,42)*(x1-x0-m);R(x,y,m,1,i%3?'#c8ece0':'#2c7484');if(i%3===1)R(x+2,y+1,m*.6,1,'#2c748480')})};
// el agua en corte: luz que baja, peces y el fondo de arena
const corte=(x0,x1,wl,h,k)=>{for(let x=x0;x<x1;x++){const a=rd(wl(x));for(let y=a;y<h;y++){const q=clamp((y-a)/26,0,3.4)+(hs(x,y)<.08?.12:0),b=fl(q),r=(x+y*.5+k)%46<9&&y-a<58;P(x,y,mix(AG[b+1]||AG[5],r?'#c8f0e0':AG[5],r?.16:.05))}P(x,a,'#f0fff4');P(x,a+1,'#a8e0d4');if((x+k)%13<5)P(x,a+3,ci)}
N(rd((x1-x0)/19),i=>{const x=x0+6+hs(i,51+k)*(x1-x0-18),y=wl(x)+14+hs(i,52+k)*62,c=['#ffb860','#f08a78','#d8f0e8',ce][i%4];EB(x,y,7,4,c);pg(c,x+6,y+2,x+9,y,x+9,y+4);P(x+1,y+1,INK)})};
// abra: el bote de madera del Creek. Banco en el medio, pasajeros espalda con espalda y techo de lona. x = proa izquierda, y = línea de agua
const abra=(x,y,n,o={})=>{const c=o.c||'#a8683c';pg(dk(c,.2),x-4,y-15,x+4,y-9,x+n-4,y-9,x+n+4,y-15,x+n-6,y+1,x+7,y+1);pg(c,x-4,y-15,x+4,y-9,x+n-4,y-9,x+n+4,y-15,x+n-2,y-4,x+3,y-4);R(x+4,y-10,n-8,2,lt(c,.4));R(x+5,y-6,n-10,1,o.f||TQ);
if(!o.vacia)N(fl((n-16)/9),i=>{const q=x+10+i*9,s=SKINS[[1,2,3,0,5][(i+(o.s||0))%5]],k=(i*3+(o.s||0))%5;R(q-3,y-17,7,8,[BL,TQ,NG,cj,ck][k]);EB(q-3,y-24,7,7,s);R(q-3,y-24,7,k===0||k===2?3:2,[BL,c5,NG,'#f0d890',c5][k]);if(k===0||k===2)R(q-4,y-23,2,8,k?NG:BL);P(q-1,y-20,INK);P(q+2,y-20,INK)});
F([x+6,x+n-8],q=>{R(q,y-31,2,22,MC);R(q+1,y-31,1,22,MA)});pg(o.t||BL,x+1,y-30,x+6,y-36,x+n-6,y-36,x+n,y-30);R(x+1,y-31,n-1,2,sh(o.t||BL,.25));for(let i=0;i<n-4;i+=8)R(x+2+i,y-30,4,3,o.f||TQ);R(x+8,y-35,n-18,1,c1)};
const caja=(x,y,w,h,c=MC,o)=>{RT(x,y-h,w,h,c,lt(c,.4));R(x+w-2,y-h,2,h,sh(c,.3));if(o===1){R(x,y-h+rd(h/2),w,1,sh(c,.3));R(x+3,y-h,1,h,sh(c,.2))}else if(o===2){L(x+1,y-2,x+w-3,y-h+1,sh(c,.25));R(x,y-2,w,2,sh(c,.2))}else{R(x+w/2-1,y-h,3,h,'#f0dcb0');R(x+3,y-h+3,4,2,o||RO)}};
const CK={w:400,perfil:[[240,-15,32,5]],
fondo(w){creek(0,w);
const c='#8a5438';pg(dk(c,.25),84,-72,98,-42,150,-34,212,-38,262,-66,284,-98,276,-60,256,-18,246,2,110,2,94,-20);pg(c,84,-72,98,-42,150,-34,212,-38,262,-66,284,-98,272,-64,250,-28,240,-14,104,-14,92,-30);
N(6,j=>{const q=j/6,y=-40+j*6;tl(j%2?dk(c,.25):lt(c,.14),1,90+j*2.6,y-10+j,104+j,y+3,150,y+6,210,y+3,252-j*3,y-14+j*2)});N(26,i=>P(100+i*6,-27+(i%3)*7+rd(abs(i-10)*-.3),dk(c,.4)));
tl(BL,2,86,-70,99,-44,150,-36,212,-40,261,-67,282,-95);tl(TQ,2,88,-65,100,-40,150,-32,212,-36,259,-61,280,-90);R(281,-102,4,10,MA);R(280,-104,6,3,OR);
R(100,-9,150,9,mix('#2c7484','#5a3a48',.4));N(14,i=>R(102+i*10,-6+(i%3)*2,7,1,'#a8dcd0'));F([122,208,232],x=>{EB(x-5,-22,11,11,c2);EB(x-2,-19,5,5,c);L(x,-34,x,-22,'#d8c0a0')})
R(88,-92,52,48,'#e8ecdc');R(134,-92,6,50,'#b8b8c4');RT(84,-95,60,4,TQ,TC);R(94,-116,36,21,'#f4f0e0');R(125,-116,5,21,'#c0bcc8');RT(90,-119,44,4,TQ,TC);F([97,107,117],x=>RT(x,-111,7,9,'#5a7890',OR));F([94,106,118],x=>{R(x,-86,8,9,MA);R(x+1,-85,6,7,'#6a88a0')});R(125,-84,9,24,MA);R(126,-83,7,22,sh(MC));
for(let x=84;x<100;x+=4)R(x,-104,1,10,MA);R(84,-104,16,1,MC);R(88,-76,40,2,OC);for(let i=0;i<9;i++)EB(90+i*4,-74,3,3,[RO,OC,TQ][i%3]);
caja(144,-37,22,16,MC,1);caja(166,-38,18,13,'#d0a068',RO);caja(184,-39,22,18,'#b8845a',2);caja(206,-43,16,14,MC,TQ);caja(146,-53,18,14,'#dcb078',MG);caja(222,-47,14,12,'#d0a068',1);
R(166,-82,16,31,'#f4f8f8');R(178,-82,4,31,'#b8c4d4');R(166,-71,16,1,c9);R(168,-79,1,5,c9);R(168,-68,1,9,c9);R(166,-51,16,1,LO);tl(cl,1,165,-77,183,-60);tl(cl,1,165,-60,183,-77);R(164,-68,20,1,cl);
R(184,-73,17,16,'#e4ecf0');R(197,-73,4,16,'#a8b4c8');EB(186,-69,10,10,c9);EB(188,-67,6,6,'#4a6a88');R(185,-72,6,1,TQ);caja(202,-57,18,15,'#c89060',2);N(3,i=>{EB(148+i*1,-60-i*4,15,6,c2);EB(151+i*1,-59-i*4,9,3,'#6a5a70')});N(4,i=>EB(203+(i%2)*8,-64-fl(i/2)*6,10,8,i%2?'#e8d0a8':'#d8b888'));
tl('#d8b878',1,143,-56,166,-84,184,-78,222,-60,238,-48);dorm(174,-82,GAT[0]);
RI(153,-146,3,94,MA,MC);L(155,-66,208,-128,MA,2);tl('#5a4a58',1,154,-144,208,-128);L(154,-142,284,-100,cm);L(153,-140,94,-119,cm);N(4,i=>{const x=104+i*11,y=-123-i*4.2;R(x,y,7,8,[RO,BL,TQ,OC][i]);R(x,y,7,1,c1)});R(154,-146,9,6,BL);R(154,-144,9,2,RO);
R(0,-54,76,56,'#c89468');N(19,i=>R(i*4,-54,1,56,i%2?MA:sh(MC)));R(0,-12,76,12,cn);R(0,-13,76,2,BC);R(4,-46,40,22,cd);R(4,-46,40,3,'#6a5470');R(2,-24,44,3,BC);R(2,-21,44,1,MO);EB(30,-46,16,16,'#ffd88030');R(36,-46,3,5,OR);
pg(ch,-10,-54,8,-78,68,-78,86,-54);pg(ca,-10,-54,8,-78,14,-78,-2,-54);N(24,i=>{const x=-8+i*4;L(x,-54,8+i*2.6,-78,i%2?'#c89858':'#e8c484')});R(-10,-55,96,3,MA);N(48,i=>R(-10+i*2,-53,1,2+i%3,ca));F([0,72],x=>{RI(x,-52,4,54,MA,MC)});R(6,-80,64,3,MC);
cart('عبرة',58,-49,TQ);cart('1 AED',23,-15,BL,TQ);R(50,-1,24,1,MO);R(47,-52,2,52,MA);barjeel(20,-122,26,-76,{h:36,n:2});R(4,-22,7,3,c1);
abra(286,8,66,{s:2,t:'#f4e0b8',f:RO});R(296,4,48,1,ci);
R(370,-40,3,56,MA);R(394,-50,6,66,MA);R(394,-50,2,66,MC);pg('#b88a54',360,-38,372,-54,400,-54,400,-38);N(20,i=>L(361+i*2,-38,371+i*1.5,-54,i%2?ca:'#e8c484'));N(20,i=>R(360+i*2,-38,1,2+i%3,ca));R(360,-39,40,2,MA);
N(7,i=>L(373+i*3,-36,375+i*3,-6+(i%2)*3,'#e8dcc0a0'));N(5,i=>L(373,-32+i*6,393,-34+i*6,'#e8dcc0a0'));EB(377,-10,5,5,RO);EB(386,-14,5,5,OC);R(374,5,22,3,MC);R(376,8,2,8,MA);R(392,8,2,8,MA);EB(378,-1,14,7,'#7a9ab0');N(4,i=>EB(379+i*3,-3+(i%2),5,3,'#c8dce0'));
F([276,356],x=>{R(x,2,5,14,MA);R(x,2,2,14,MC);R(x-1,0,7,3,BC);R(x,7,5,2,'#e8d8b0')});
velo(90,-40,86,40,'10')},
piso(w,h){const al=x=>25-15+pE(CK,x)+15;
corte(0,w,al,h,0);for(let x=0;x<w;x++)for(let y=h-1,b=al(x)+86+4*sin(x*.04)+2*sin(x*.13);y>b;y--)P(x,y,hs(x,y)<.05?'#c8b088':y<b+3?'#b8a888':'#8a8a80');
for(let x=0;x<272;x++){const b=x<238?al(x)+13:h;for(let y=3;y<b;y++){const j=fl((y-3)/8),i=fl((x+(j%2)*9)/18),e=(x+(j%2)*9)%18===0||(y-3)%8===7,q=hs(i,j);P(x,y,e?'#7a6478':y>al(x)?mix(['#b8a090','#a89088','#c4ac98'][fl(q*3)],AG[3],.55):['#d0b098','#c0a090','#dcc0a4'][fl(q*3)])}}
for(let x=0;x<236;x++)if(hs(fl(x/3),7)<.7)R(x,al(x)+1,1,2+hs(x,8)*5,'#5a9080');
F([28,112,190],x=>{EB(x-8,7,17,17,c2);EB(x-7,8,12,12,'#544a62');EB(x-3,12,7,7,'#c0a090');L(x,3,x,8,'#e8d0a0')});F([70,150],x=>tl('#5a4a60',1,x-3,8,x-4,13,x,15,x+4,13,x+3,8));
for(let x=278;x<w;x+=29){R(x,3,6,h,'#7a5444');R(x,3,2,h,'#a87a58');R(x,al(x)-2,6,6,'#5a9080');N(7,j=>R(x+(j%2)*4-1,al(x)+6+j*12,3,3,'#8ac0a0'));for(let y=al(x)+4;y<h;y++)for(let i=0;i<6;i++)if((i+y)%2)P(x+i,y,AG[4]);if(x<370)L(x+6,al(x)-2,x+28,al(x)+18,'#6a4c4c',2)}
R(272,3,w-272,5,cn);for(let x=272;x<w;x+=9)R(x,3,1,5,MO);R(272,8,w-272,1,MO);R(0,3,240,3,'#c8a890');
tl(cb,2,180,84,180,106);tl(cb,2,170,98,174,106,186,106,190,98);R(175,87,11,2,cb);EB(177,79,7,6,cb);EB(179,81,3,3,AG[4]);tinaja(60,al(60)+86,17,'#b88a68');EB(57,al(60)+72,6,5,OR);
R(0,0,w,1,'#fffaf0');R(0,1,w,1,BL);R(0,2,w,1,'#b08878')},
vivo(w,t){const s2=fl(t*2)%2,e=CK;
vacio(0);vacio(1);noche('creek',e,w);
N(9,i=>{const u=(hs(i,61)*w+t*5*(i%2?1:-1))%w,x=(u+w)%w,y=-30+(i*7)%24;if(x<76||x>84&&x<290)return;R(x,y,4+i%3,1,'#f0fff4')});
pon(TP('bol',2,24,20,i=>{gente(0,8,{top:'#5a88b0',g:'#3a5a88',sk:SKINS[2],br:[[-6,10],[7,i?5:9]]})})[s2],20,-33);R(2,-24,44,3,BC);R(4,-21,40,5,cn);
pon(TP('fila',2,52,26,i=>{gente(-18,0,{paja:1,top:'#f0a0a8',bot:'#5a7ab0',sk:SKINS[0],br:[[-22,13],[-12,6+i]]});R(-13,-16+i,4,3,INK);gente(0,0,{v:'a',fl:TQ,br:[[-4,13],[6,13]]});gente(11,0,{ch:1,top:OC,bot:'#5a6a98',br:[[7,8],[16,i?2:5]]})})[fl(t*3)%2],70,0);
{const y=rd(-86+12*sin(t*.9)),x=209+rd(sin(t*1.3)*2);R(209,-127,1,y+114,'#5a4a58');D(memo('izo',()=>draw(30,30,()=>{tl('#e8c888',1,15,0,5,12);tl('#e8c888',1,15,0,25,12);michi(15,25,{c:GAT[1],sit:1});caja(4,29,22,13,'#dcb078',2)})),x-15,y-16)}
pon(TP('guia',2,24,30,i=>gente(0,0,{l:'#5a88b0',top:BL,sk:SK,d:-1,g:OC,br:[[-7,-2-i],[-4,-3+i]]}))[s2],232,-59);
pon(TP('teta',2,22,22,i=>{gente(0,0,{sit:1,top:cj,l:'#6a9a78',sk:SK,br:[[-3,12],[6,i?6:9]]});R(6,-9-i*3,2,3,BL)})[fl(t*.7)%2],211,-72);
{const q=(t*13)%150,x=q<75?162+q:312-q;if(x<236)pon(TP('carg',2,26,30,i=>{gente(0,0,{top:ck,l:RO,sk:SK,br:[[-6,1],[7,1]]});EB(-9,-26+i,18,8,'#f0d8a8');R(-5,-24+i,8,1,'#c8a070')})[fl(t*5)%2],x,-1)}
pon(TP('cap',2,26,28,i=>{gente(0,0,{top:BL,l:'#8a6aa0',sk:SK,br:[[-8,8+i],[5,13]]})})[s2],362,15);
N(4,i=>D(gav(fl(t*6+i)%2),rd((t*(14+i*3)+i*127)%(w+30)-20),rd(-128+i*17+sin(t*1.2+i)*5)));
N(3,i=>{const x=(300+i*31+t*(i%2?6:-7))%130,q=270+(x+130)%130;R(q,58+i*14,6,2,[ce,'#f08a78','#d8f0e8'][i])})},
luces(){F([[37,-43,14],[129,-72,10],[386,-30,16]],q=>halo(...q));F([98,108,118],x=>R(x,-110,5,7,cf));F([95,107,119],x=>R(x,-85,6,7,'#ffc868'));N(9,i=>{const x=296+i*6;R(x,-24,2,2,OR)});N(12,i=>R(290+(i*37)%100,-28+i*3,4,1,'#ffd88080'))},
cruce:{t:'fija',n:2,alto:5,id:'abra',f:w=>S(w,[17,5],()=>{
pg('#c8602e',0,2,w,2,w-5,14,5,14);pg('#8a3c22',2,9,w-2,9,w-5,14,5,14);R(1,5,w-2,2,'#28a8a0');R(1,4,w-2,1,'#ffb070');pg('#e8843c',0,3,0,-5,5,1,5,3);pg('#e8843c',w,3,w,-5,w-5,1,w-5,3);R(0,-5,1,3,c0);R(w-1,-5,1,3,c0);tabla(0,0,w,'#d89a58');for(let x=7;x<w-3;x+=8)R(x,1,1,2,'#8a5230');const m=rd(w*.62);EB(m-4,4,9,9,c2);EB(m-1,7,3,3,'#c8602e');tl(c7,1,w*.2,4,w*.24,8,w*.32,8,w*.36,4);R(0,14,w,3,'#c8f4e8');for(let x=1;x<w;x+=5)R(x,15,3,2,'#6ac0bc')})},
piezas:[{x:98,f:()=>S(66,54,()=>{
R(0,28,66,26,'#d08a48');F([35,43,51],y=>R(0,y,66,1,'#8a5230'));F([2,31,60],x=>{R(x,28,4,26,'#f0b068');P(x+1,31,MO);P(x+1,50,MO)});R(6,32,29,18,CREAM);txt('قهوة',20.5,38,'#8a3a2a',1,.5);R(37,33,21,16,'#3a2430');N(12,i=>{const x=37+(i%4)*5,y=33+fl(i/4)*5;EB(x,y,5,5,i%2?'#a05c34':cn);L(x+1,y+3,x+3,y+1,'#4a2828')});tabla(0,26,66,c3);
F([[24,'#e8c890'],[43,'#f0d8a8']],([x,c])=>{EB(x,6,20,21,c);EB(x+11,9,8,16,sh(c,.25));R(x+2,9,16,15,c);R(x+14,9,4,15,sh(c,.22));R(x+5,13,8,7,'#28a0a0');R(x+7,15,4,3,c8)});tabla(21,3,45,c3)}),pl:[[0,66,30],[21,66,53]]}],
obst:[{b:'st',x:74,f:()=>S(21,13,()=>{const c='#f0c060',d='#b07830';F([[8,0],[4,1],[0,3]],([y,a])=>{EB(a,y,21-a*2,6,c);for(let i=a+2;i<19-a;i+=3)L(i,y+4,i+1,y+1,d)});EB(7,1,7,3,'#6a3c28');tl(c,2,17,11,20,12)})},
{b:'wk',n:2,v:26,fps:7,x:196,f:i=>memo('jaiba'+i,()=>S(24,15,()=>{const c='#2a78e0',o='#ff7a2a';F([-1,1],q=>{N(3,k=>tl('#ff9a50',1,12+q*5,10,12+q*(8+k),9+k,12+q*(9+k)+((i+k)%2),14));tl(c,2,12+q*6,8,12+q*9,4-i);const y=q>0?i:1-i;EB(12+q*9-3,y,6,6,o);R(12+q*9-(q>0?0:1),y,1,2,'#fff0c0')});EB(3,6,18,8,c);EB(6,6,10,3,'#8ac8ff');pg(c,1,9,5,7,5,11);pg(c,23,9,19,7,19,11);F([8,14],x=>{R(x,3,1,4,c);EB(x-1,1,4,4,c1);P(x,2,INK)});R(9,11,5,1,'#143a80')}))},
{b:'fl',n:2,v:52,fps:7,amp:1,y:[8,9],hb:[17,11],x:330,f:i=>memo('gavi'+i,()=>S(26,20,()=>{EB(6,8,15,8,c1);pg('#a8b8d0',11,9,24,10,25,12,14,14);pg(c2,22,10,26,10,25,13);if(i)pg('#c0cce0',10,10,14,0,21,2,18,11);else pg('#c0cce0',10,11,13,19,20,17,18,11);if(i)pg(c2,14,0,21,2,18,3);else pg(c2,13,19,20,17,17,16);EB(2,5,9,8,c1);P(5,8,INK);R(0,9,3,2,'#ff9a20');EB(-1,11,6,3,'#60b8e0');P(3,11,'#e8f8ff')}))}]};
DUB.esc.creek=CK;

/* 3. ASTILLERO: el dhow en costillas, hecho a ojo; el mural de los buceadores de perlas y la vela en costura */
const X0=132,X1=334,uu=x=>(x-X0)/(X1-X0),borda=x=>-60-30*abs(2*uu(x)-1)**2.2-(uu(x)>.5?12*(2*uu(x)-1)**2:0),quilla=x=>{const u=uu(x);return u<.14?10-86*((.14-u)/.14)**2:u>.66?10-108*((u-.66)/.34)**2.1:10};
const viruta=(x,y,c='#f0c888')=>{R(x,y-2,3,1,c);P(x-1,y-1,c);P(x+3,y-1,sh(c,.2));P(x+1,y-1,lt(c,.4))};
const AS={w:400,perfil:[[96,-20,44]],
fondo(w){const e=AS,py=x=>-rd(pE(e,x)),y=20;
muro(0,-104,98,108,{co:[[84,60,2,4]]});RT(-1,-108,100,4,MC,BC);N(12,i=>R(4+i*8,-104,3,3,MO));
const m=c=>mix(c,BA,.2);R(6,-98,84,86,m('#f0dcb8'));R(8,-96,80,82,m('#3a7c94'));N(20,i=>{P(7+i*4.2,-97,m(RO));P(7+i*4.2,-13,m(RO))});N(20,i=>{P(7,-95+i*4.2,m(RO));P(89,-95+i*4.2,m(RO))});
R(8,-96,80,15,m('#f0c8a0'));EB(66,-94,11,11,m('#fff0c8'));R(8,-81,80,1,m(BL));for(let j=0;j<5;j++)R(8,-80+j*13,80,14,m(['#5cb0b4','#4a9cac','#3c849c','#30708c','#28607c'][j]));F([22,46,70],q=>pg('#c8f0e028',q,-80,q+8,-80,q-6,-20,q-18,-20));
pg(m('#7a4838'),20,-87,24,-82,52,-82,58,-89,54,-78,26,-78);L(38,-82,38,-96,m(MO));pg(m(BL),39,-96,55,-86,39,-84);N(3,i=>{R(27+i*5,-86,3,4,m([RO,BL,TQ][i]));EB(27+i*5,-89,3,3,m(SK))});
F([[30,-44,1],[62,-56,-1]],([x,b,s])=>{L(s>0?30:52,-79,x+s*4,b,m('#f0dcb0'));const q=m(SK);EB(x-3,b-2,7,7,q);R(x-3,b-3,6,2,m(cc));R(x+s*3,b+1,1,2,m(OR));tl(q,3,x,b+5,x-s*3,b+13);R(x-s*4-1,b+12,5,4,m(BL));tl(q,2,x-s*4,b+15,x-s*9,b+20,x-s*13,b+18);tl(q,2,x-s*3,b+15,x-s*5,b+22,x-s*9,b+25);tl(q,2,x+s,b+6,x+s*5,b+11);EB(x+s*5-3,b+10,7,6,m(OC));L(x+s,b+6,x+s*4,b,q)});
N(13,i=>{const x=10+i*6,q=hs(i,71)*5;EB(x,-20-q,7,5,m('#b8a0b0'));EB(x+1,-20-q,4,2,m('#e8d8d8'));if(i%4===1)EB(x+2,-22-q,3,3,m(c1))});EB(66,-34,13,8,m(VE));EB(77,-33,5,4,m(VC));F([66,75],q=>EB(q,-28,4,3,m(VC)));N(4,i=>{EB(12+i*3,-66+(i%2)*4,4,3,m(OR));P(16+i*3,-65+(i%2)*4,m(OC))});
cart('لؤلؤ',70,-34,'#a8483c',OR);
F([[106,92],[122,76]],([x,h])=>{R(x,y-h,2,h,ai(MA,.45));L(x-6,y-h+14,x+14,y-h-6,ai(MA,.4));L(x,y-h,x+18,y-20,ai(LO,.5))});N(3,j=>N(6-j,i=>{EB(98+i*8+j*4,py(118)-9-j*7,8,8,ai('#a87450',.3));EB(100+i*8+j*4,py(118)-7-j*7,4,4,ai('#d8a878',.3))}));
for(let k=0;k<22;k++){const x=X0+7+k*9;for(let a=rd(borda(x))+3;a<quilla(x);a++)R(x+4,a,3,1,'#7a5868')}R(X0+8,-28,X1-X0-26,3,'#6a4a5c');
for(let x=X0;x<X1;x++){const a=rd(borda(x)),b=rd(quilla(x)),n=b-a;if(n<2)continue;const u=uu(x),lim=a+n*(u<.62?.46:.6)+(fl(x/31)%2)*4;R(x,a,1,b-a,'#5a406038');
for(let q=a;q<b;q++){const v=(q-a)/max(n,60),f=(q-10-(b-10)*.35)/7,s=((f%1)+1)%1;if(q>lim||b-q<9){const c=['#c08452','#b47848','#ca9060'][((fl(f)%3)+3)%3];P(x,q,s<.16?'#7a4a38':mix(c,'#6a3c50',clamp(v*.75-.3+abs(u-.45)*.35,0,.5)));if((x+fl(f)*13)%37===0)P(x,q,'#7a4a38');else if((x+4)%9<2&&s>.4&&s<.6)P(x,q,'#5a3438')}}}
for(let k=0;k<22;k++){const x=X0+5+k*9,a=rd(borda(x)),b=rd(quilla(x)),n=b-a,l=a+n*(uu(x)<.62?.46:.6)+3;if(n>8)for(let q=a-6;q<l;q++){R(x,q,4,1,'#d8a064');P(x,q,'#f0c890');P(x+3,q,'#8a5444')}}
F([.12,.32],k=>{for(let x=X0+4;x<X1-6;x++){const a=borda(x),b=quilla(x),q=rd(a+(b-a)*k);if(b-a>16){R(x,q,1,2,'#b8784a');P(x,q,'#e8b478')}};
tl('#9a5c3c',5,X0+26,10,X0+12,-6,X0+1,-94)});tl('#c88854',2,X0+24,9,X0+10,-6,X0-1,-94);tl('#9a5c3c',5,268,11,300,-4,322,-48,344,-122);tl('#c88854',2,266,10,298,-6,320,-50,342,-122);RT(152,9,118,5,'#8a5038','#d89a60');R(340,-126,8,5,OR);R(X0-4,-98,7,5,OR);
N(6,i=>{RT(158+i*20,14,12,6,'#7a5044',MC)});F([[150,-8,136],[284,-6,302],[306,-28,326],[140,-40,126]],([a,b,c])=>{L(a,b,c,20,'#7a5044',3);L(a,b,c,20,MC)})
F([168,214,262,296],x=>{RI(x,-74,2,94,MO,MC)});F([[-22,164,302],[-50,164,266]],([q,a,b])=>{RT(a,q,b-a,3,MC,BC);R(a,q+3,b-a,1,MO)});F([168,214,262,296],x=>{F([-22,-50],q=>{if(q>-40||x<290){tl('#e8d0a0',1,x-1,q+4,x+2,q+6)}N(9,i=>R(222+(i%2),-19+i*4.4,8,1,MC))})});R(221,-20,1,40,MA);R(230,-20,1,40,MA);
R(190,-54,9,4,'#4a88a8');R(192,-56,5,2,MO);R(270,-25,12,3,'#d8a878');R(272,-28,12,3,'#c89060');viruta(180,-22);viruta(206,-50);viruta(242,-22);
R(391,-122,9,142,MA);R(391,-122,3,142,MC);pg('#f4e6c8',347,-88,388,-104,390,14,350,14);pg('#dcc4b8',376,-99,388,-104,390,14,380,14);for(let i=1;i<4;i++)L(347+i*10,-92-i*3.6,350+i*10,14,'#c8a898');for(let j=0;j<6;j++)L(350,-74+j*15,389,-84+j*16,'#d8bca830');R(361,-62,12,13,'#e8a878');tl('#a8483c',1,361,-62,372,-62,372,-50,361,-50,361,-62);L(343,-86,398,-108,MO,3);L(343,-87,398,-109,MC);N(6,i=>R(348+i*7,-92-i*2.6,2,4,BL));pg('#f8ecd4',340,20,346,8,390,8,394,20);pg('#dcc4b8',340,20,352,14,372,17,394,14,394,20);
R(372,-122,28,3,MO);
RI(98,-122,4,130,MA,MC);tl('#4a3a50',1,100,-117,140,-97,394,-97);R(96,-120,8,5,MO);N(3,i=>EB([150,262,330][i],-99,5,5,'#8a8498'));
N(14,i=>viruta(110+hs(i,81)*270,py(110+hs(i,81)*270)));dorm(346,12,GAT[3]);
velo(150,-22,84,42,'12')},
piso(w,h){const e=AS;for(let x=0;x<w;x++)for(let y=0;y<h;y++){const v=y+5*sin(x*.025+1)+2*sin(x*.09),b=fl(v/19),q=hs(x,y);P(x,y,q>.988?'#fff0d0':q<.012?'#8a6474':['#e4c09a','#d4a888','#c0907c','#a87a78','#947080','#80607a','#705470','#604868','#544060',cd,'#443654'][clamp(b+(q>.8?0:hs(x>>2,y>>1)*.3),0,10)|0])}
F([24,66],y0=>{for(let x=4;x<w;x+=9){const y=y0+4*sin(x*.03+y0)+hs(x,y0)*4,c=['#e8d0c8','#c8a8b0','#d8bcb8'][x%3];EB(x,y,8,5,c);EB(x+1,y,4,2,'#fff4ec');if(x%4===0)R(x+2,y+3,4,1,LI)};
N(7,i=>tl('#7a5450',3,226+i*11,58-abs(i-3)*-2,222+i*11,46+abs(i-3)*2))});tl('#8a6058',4,214,54,240,62,290,62,312,50);tl('#b08470',1,214,53,240,61,290,61,312,49);
en(66,52,()=>{EB(-19,-14,38,24,'#6a5070');EB(-13,-2,26,10,'#b898a8');EB(-11,-3,22,7,'#f4dcd8');pg('#c8a8b4',-13,0,-9,-12,2,-15,11,-11,13,0);pg('#f8e4dc',-10,-1,-7,-9,2,-12,9,-9,10,-1);EB(-4,-6,8,8,c1);EB(-1,-3,5,5,'#e0d0e0');P(-2,-4,BL);F([[-15,-9],[14,-11],[0,-19]],([a,b])=>{R(a-1,b,3,1,OR);R(a,b-1,1,3,OR)})});
tl('#5a4460',6,358,5,350,34,360,48,380,54);EB(368,46,22,14,'#5a4460');EB(374,51,9,6,co);P(376,51,INK);P(380,51,INK);tl(co,1,373,55,371,58);tl(co,1,383,55,385,58);L(140,30,176,40,'#8a5c4c',3);EB(134,27,9,7,'#8a5c4c');
R(0,0,w,1,'#fff8e4');R(0,1,w,1,BL);R(0,2,w,1,'#d0a084');for(let x=0;x<98;x+=12){RT(x,3,11,5,x%24?'#c08c60':'#b07c54','#e0b080');P(x+2,5,MO);P(x+9,5,MO)}R(0,8,98,1,MO);for(let x=98;x<w;x+=7)R(x+hs(x,1)*4,4+hs(x,2)*5,3,1,'#f4d8a8')},
vivo(w,t){const y=20,s2=fl(t*2)%2,m4=fl(t*4)%2;noche('astillero',AS,w);
pon(TP('mart',2,32,34,i=>{gente(0,0,{top:cj,l:'#5a8a9a',g:BL,sk:SK,br:[[-6,10],i?[8,9]:[6,-2]]});if(i){L(8,-11,12,-13,MC);R(12,-16,3,6,'#6a6478')}else{L(7,-23,9,-28,MC);R(6,-30,7,3,'#6a6478')}})[m4],246,-50);if(m4)N(3,i=>P(260+i,-64+i*3-3,OR));
pon(TP('cepi',2,44,28,i=>{R(-12,-9,32,2,'#e8b878');F([-8,14],q=>{R(q,-7,2,7,MA)});gente(-6,0,{l:'#8a6aa0',top:BL,sk:SKINS[2],ba:'#c8c0c8',g:TQ,br:[[2+i*7,10],[4+i*7,9]]});R(1+i*7,-12,7,3,'#8a4a38')})[fl(t*2.4)%2],186,-22);
N(3,i=>{const q=(t*.8+i/3)%1;viruta(196+q*16+i*2,-33+q*q*42-sin(q*3)*8)});
pon(TP('cala',2,32,24,i=>{gente(0,0,{sit:1,d:-1,top:OC,bot:'#5a6a98',g:RO,sk:SKINS[5],br:[[-10,2],i?[-13,5]:[-6,-2]]});R(-13,-13,4,1,'#c8c8d8');if(!i){R(-9,-20,3,6,MC)}else R(-15,-13,3,6,MC)})[fl(t*3)%2],272,y);
pon(TP('maes',2,30,30,i=>{gente(0,0,{v:'k',ba:'#e8e0e0',sk:SKINS[2],br:[[-4,14],[11,3-i]]});P(12,-20-i,SKINS[2]);P(12,-21-i,SKINS[2])})[fl(t*.9)%2],140,y);
pon(TP('apre',2,28,32,i=>{michi(0,0,{c:GAT[0],top:TQ,br:[[-6,13],[9,5-i*2]]});pg(BL,-3,-19,4,-19,0,-23);R(-4,-19,9,2,'#e0d4d8');R(-1,-21,3,1,ck)})[s2],116,-rd(pE(AS,116)));
pon(TP('cose',2,28,26,i=>{gente(0,0,{sit:1,v:'a',fl:OC,br:[[3,10],[8+i,i?2:9]]});L(3,-5,9+i,i?-12:-5,RO)})[fl(t*1.6)%2],362,y-4);
pon(TP('cos2',2,28,26,i=>{gente(0,0,{sit:1,d:-1,top:ck,l:BL,sk:SK,ba:'#d8d0d8',g:BL,br:[[-9,i?9:3],[2,10]]})})[fl(t*1.3)%2],386,y-4);
pon(TP('hilo',2,30,20,i=>{const c=GAT[1];EB(-6,-8,15,8,c);tl(sh(c,.3),2,8,-3,12,-6-i*3);pg(c,-11,-7,-11,-14,-7,-11);pg(c,-6,-11,-2,-14,-2,-7);EB(-12,-12,11,9,c);P(-10,-8,OR);P(-5,-8,OR);P(-7,-6,c6);R(-12-i,-4-i*2,4,3,c);tl(RO,1,-12-i,-3,-7,-1,-3,-4,2,-1,6,-6)})[fl(t*3)%2],338,y);
N(3,i=>{const q=(t*.3+i/3)%1,k=fl(q*3);D(memo('hu'+k,()=>draw(10,8,()=>{EB(0,2,5+k,5,'#e8dce4'+['a0','70','40'][k]);EB(4,0,5,6,'#e8dce4'+['a0','70','40'][k])})),rd(294+3*sin(q*6+i)),rd(y-14-q*30))});
R(291,y-9,12,9,'#3a3040');R(290,y-10,14,2,cm);R(293,y-1,8,1,'#ff9a40');P(295+m4,y-2,OR);P(299-m4,y-2,OR);
N(3,i=>D(gav(fl(t*5+i)%2),rd((t*(13+i*3)+i*140)%(w+30)-20),rd(-140+i*9+sin(t+i)*4)))},
luces(){F([[100,-88,16],[215,-60,18],[297,14,14],[380,-70,16]],([x,y,r])=>{halo(x,y,r);R(x-2,y-3,5,6,OR);R(x-2,y-4,5,1,MO)})},
piezas:[{x:166,f:()=>S(72,55,()=>{
N(3,j=>{const y=30+j*8;R(j%2*2,y,70-j%2,7,['#e09a50','#d08840','#e8a860'][j]);R(j%2*2,y,70,1,'#ffd098');R(j%2*2,y+6,70,1,'#8a4c2c');EB(j%2*2-1,y,6,7,'#ffd8a0');P(2+j%2*2,y+3,'#b06a38');N(4,i=>R(14+i*14+j*4,y+3,6,1,'#b06a38'))});F([12,54],x=>{RI(x,29,3,26,'#28a0a0','#7ae0d8')});tabla(0,26,72,c3);
N(3,i=>{const y=20-i*6,a=18-(i%2);RT(a,y,42,6,['#f0dcc0','#fff0d8','#e8cca8'][i],c1);R(a,y+5,42,1,'#a88078');EB(a-3,y,6,6,c1);P(a-1,y+3,'#a88078');R(56,y+1,4,4,'#d0b098')});F([25,47],x=>{R(x,7,3,19,'#28a0a0');R(x,7,1,19,'#7ae0d8');R(x-1,14,5,3,'#187078')});tabla(14,4,48,c3);
}),pl:[[0,72,30],[14,62,52]]}],
obst:[{b:'st',x:60,f:()=>S(18,18,()=>{tl(c3,2,12,4,16,0);R(14,-0,4,3,c7);pg('#e8443a',1,5,17,5,15,18,3,18);R(4,7,2,9,'#ff9a88');pg('#a02838',13,5,17,5,15,18,12,18);R(1,10,16,2,c0);EB(1,2,16,6,cc);EB(4,3,6,2,'#7a6a98');EB(8,8,4,5,cc);R(9,12,2,3,cc);EB(3,1,4,4,'#4a3a60')})},
{b:'rl',n:8,v:34,fps:10,x:252,f:i=>memo('tronco',()=>giro(8,(u,v,r)=>{const d=hypot(u-1.5,v+1);return r>46?'#8a3c24':r>38?'#c8602c':(abs(u-v)<1&&u>0)?'#a84a20':d<1.5?'#a84a20':fl(d/1.9)%2?'#ffc868':'#ffe4a0'}))[i]},
{b:'hg',n:2,fps:2,x:322,y:[7,7],hb:[15,15],f:i=>S([22,1],111,()=>{const d=i?1:0;tl('#ffe8b8',1,11,3,11+d,88);EB(7,0,9,9,c0);EB(10,3,3,3,MO);R(6+d,86,11,15,'#28a8a0');R(6+d,86,3,15,'#8af0e0');EB(7+d,89,9,9,c0);EB(10+d,92,3,3,MO);R(5+d,84,13,3,'#e8743a');R(5+d,100,13,3,'#e8743a');tl('#e8e8f8',2,11+d,103,11+d,106,14+d,109,17+d,107)})}]};
DUB.esc.astillero=AS;

/* la hora: al caer el sol, sombra azul sobre lo pintado y las luces prendidas */
let luz=0;
// el Creek sigue en el vacío del cruce: el agua y la otra orilla van detrás de todo, pegadas a lejos
const vacio=k=>memo('vac'+k,()=>draw(700,300,()=>{tr_(0,100);creek(0,700);N(5,i=>{const x=70+i*137,y=-20+(i%2)*8;pg('#f4dcc4',x,y-17,x+11,y-3,x,y-3);pg('#d8b8b0',x-1,y-13,x-1,y-3,x-7,y-3);pg('#8a6468',x-9,y-2,x+13,y-3,x+9,y+1,x-6,y+1);R(x-8,y+2,20,1,ci)});corte(0,700,()=>25,200,9);if(k){gco('source-atop');R(0,-100,700,300,'#2c2c66')}}));
if(DUB.lejos){const l0=DUB.lejos;DUB.lejos=(a,u,av)=>{luz=clamp((av-.42)/.4,0,1);l0(a,u,av);F(terr,p=>{if(p.rgap&&p.x1>u&&p.x0<u+W){const n=min(700,rd(p.x1-p.x0)),y=a+rd(camE-elev(p.x0))-115;const o=g.globalAlpha;N(2,k=>{g.globalAlpha=k?o*luz*.54:o;D(vacio(k),0,0,n,300,rd(p.x0-u),y,n,300)});g.globalAlpha=o}})}}
function noche(id,e,w){const up=150+max(...e.perfil.map((p,i)=>e.perfil.slice(0,i+1).reduce((q,p)=>q+p[1],0)),0),al=up+170;
const c=memo('som'+id,()=>draw(w,al,()=>{tr_(0,up);e.fondo(w);const y=x=>-rd(pE(e,x+.5));for(let x=0;x<w;x++)R(x,y(x),1,al,BL);gco('source-atop');R(0,-up,w,al,'#2c2c66');gco('destination-out');e.piezas.forEach(p=>{const q=p.f();D(q,p.x,1-q.height-rd(pE(e,p.x+q.width/2)))});gco('source-over')})),l=memo('lam'+id,()=>draw(w,al,()=>{tr_(0,up);e.luces()}));
if(luz>.02){const o=g.globalAlpha;g.globalAlpha=o*luz*.54;D(c,0,-up);g.globalAlpha=o*luz;D(l,0,-up);g.globalAlpha=o}}
}
/* Dubái, tercera parte: el zoco de las especias, el zoco del oro y el palmeral. */
{
const M={},memo=(k,f)=>M['dubc_'+k]||(M['dubc_'+k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+3.3)*43758.5453;return q-fl(q)};
const SO='#5c4070',ZZ='#fff6e6',MA='#8a5a3c',MO='#5c3a38',LA='#e8b84a',LU='#ffe2a0',PI1='#c98a5c',GC=['#e8954a','#5f5870','#f0e2cc','#a89c98','#c88a58'];
const sh=(c,k=.25)=>mix(c,SO,k),D=(cv,x,y)=>g.drawImage(cv,rd(x),rd(y)),pg=(c,...p)=>{const q=[];for(let i=0;i<p.length;i+=2)q.push([p[i],p[i+1]]);PG(q,c)},tl=(c,k,...p)=>{for(let i=0;i+3<p.length;i+=2)L(p[i],p[i+1],p[i+2],p[i+3],c,k)};
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const haz=(x,y,w,x2,y2,w2,c)=>pg(c,x,y,x+w,y,x2+w2,y2,x2,y2);

/* ---------- vecinos ---------- */
// persona de 21 px. k: 'kan' kandura, 'aba' abaya, 'ves' camisa y pantalón. h: 'gut' pañuelo, 'caf' gorrito, 'she' velo, 'sol' sombrero. br: manos
const gente=(x,y,o={})=>{const d=o.d||1,s=o.s||PI1,c=o.c||(o.k==='aba'?'#4a3e5c':ZZ),T=y-21,l=o.k!=='ves';
  if(l){R(x-3,y-2,2,2,dk(s,.2));R(x+1,y-2,2,2,dk(s,.2));for(let j=6;j<20;j++){const m=3+(j>9?(j-9)*.13:0);R(x-m,T+j,m*2+1,1,c);R(d>0?x-m:x+m-1,T+j,2,1,sh(c,.22))}if(o.k==='aba')for(let i=0;i<4;i++)P(x-3+i*2,y-3,o.f||LA);else R(x,T+7,1,4,sh(c,.2))}
  else{const b=o.b||'#5a6a94';R(x-3,T+13,3,7,b);R(x+1,T+13,3,7,b);R(x-3,y-1,3,1,MO);R(x+1,y-1,3,1,MO);R(x-3,T+6,7,8,c);R(d>0?x-3:x+2,T+6,2,8,sh(c,.25));if(o.del)R(x-2,T+9,5,9,o.del)}
  EB(x-3,T,7,7,s);const e=x+d;if(o.h!=='she')R(x-3,T,7,2,'#3a2c34');
  if(o.dor)R(e-1,T+4,3,1,INK);else{P(e-2,T+3,INK);P(e+2,T+3,INK)}if(o.barba)R(e-2,T+5,4,2,'#4a3840');
  if(o.h==='gut'){EB(x-4,T-2,9,5,ZZ);R(d>0?x-5:x+3,T+1,3,8,ZZ);R(d>0?x-5:x+5,T+1,1,8,sh(ZZ,.25));R(x-4,T,9,1,'#3a3040')}
  if(o.h==='caf'){R(x-3,T-2,7,3,ZZ);R(x-2,T-1,5,1,o.f||'#d8c0a8')}
  if(o.h==='she'){EB(x-4,T-1,9,7,c);R(d>0?x-4:x+2,T+2,3,6,c);R(x-3,T+6,7,2,c);EB(e-2,T+1,5,5,s);P(e-1,T+3,INK);P(e+1,T+3,INK)}
  if(o.h==='sol'){const q=o.f||'#f0d890';R(x-5,T+1,11,1,sh(q,.15));EB(x-3,T-2,7,4,q)}if(o.pelo)R(d>0?x-4:x+2,T+1,2,7,o.pelo);
  (o.br||[]).forEach((m,i)=>{L(x+(i?3:-3)*d,T+8,x+m[0]*d,T+m[1],i?lt(c,.08):sh(c,.2),2);R(x+m[0]*d,T+m[1],2,2,s)})};
// michi parado o sentado (16 a 20 px); gor: gorrito bordado, con las orejas afuera
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GC[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?16:20,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11);
  if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x,T+9,1,h-13,lt(top,.4));else EB(x-1,T+10,5,6,cl);
  pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);const e=x+d*2;
  EB(e-3,T+6,7,4,cl);if(o.dor){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
  if(o.gor){R(x-3,T-2,7,4,o.gor);R(x-3,T,7,1,lt(o.gor,.5));for(let i=0;i<3;i++)P(x-2+i*2,T-1,LA)}else{R(x-1,T,1,3,co);R(x+1,T,1,2,co)}
  if(o.cor){R(x-3,T-2,7,3,'#ffd050');for(let i=0;i<4;i++)R(x-3+i*2,T-4,1,2,'#ffd050');P(x,T-1,'#e8455a')}
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const dorm=(x,y,c)=>{const s=sh(c,.3);EB(x-8,y-7,16,8,c);EB(x-2,y-6,9,6,lt(c,.12));R(x-1,y-7,1,3,s);R(x+2,y-7,1,3,s);tl(s,2,x+7,y-2,x+3,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);for(const a of [-8,-3])R(x+a-1,y-4,3,1,INK);P(x-6,y-2,'#d06a6a')};
const raton=(x,y,d=1,c='#a89c98')=>{EB(x-4,y-5,8,5,c);EB(d>0?x+1:x-5,y-7,5,5,c);EB(d>0?x:x-3,y-9,3,3,'#d8a8a0');P(x+d*3+(d<0?-1:0),y-5,INK);L(x-d*4,y-2,x-d*8,y-3,'#c89890')};

/* ---------- cosas del zoco ---------- */
const cart=(s,x,y,f,c=LU)=>{const w=tw(s)+10,a=rd(x-w/2);R(a-1,y-1,w+2,18,dk(f,.4));R(a,y,w,16,f);R(a,y,w,1,lt(f,.35));R(a+1,y+14,w-2,1,c);txt(s,x,y+5,c,1,.5)};
const tabla=(x,y,w,h,c=MA)=>{R(x,y,w,h,c);R(x,y,w,1,lt(c,.3));R(x,y+h-1,w,1,dk(c,.3));for(let i=0;i<w*h/60;i++)R(x+hs(i,x)*(w-8),y+1+hs(i,y+90)*(h-2),min(w,4+hs(i,3)*5),1,dk(c,.14))};
const pilar=(x,y,w,h,c=MA)=>{R(x,y,w,h,c);R(x,y,2,h,lt(c,.22));R(x+w-3,y,3,h,dk(c,.28));R(x-2,y,w+4,3,lt(c,.12));R(x-1,y+3,w+2,2,dk(c,.2));R(x-2,y+h-8,w+4,8,dk(c,.12));R(x-2,y+h-8,w+4,1,lt(c,.25));for(let j=12;j<h-14;j+=11){R(x+w/2-1,y+j,3,3,dk(c,.35));P(x+w/2,y+j+1,LA)}};
// torre de viento: ranuras altas y palos que asoman
const barjeel=(x,y,w,h,c)=>{const o=sh(c,.6);R(x,y-h,w,h,c);R(x+w-rd(w*.28),y-h,rd(w*.28),h,sh(c,.22));R(x-1,y-h-2,w+2,3,lt(c,.25));R(x-1,y-h+rd(h*.62),w+2,2,lt(c,.18));const a=(w-5)/3;for(let i=0;i<3;i++){const X=rd(x+3+i*a);R(X,y-h+5,rd(a)-2,h*.54-6,o);EB(X,y-h+3,rd(a)-2,5,o);R(X,y-h+5+h*.25,rd(a)-2,1,c)}for(const j of [.2,.42])for(const s of [-3,w])R(x+s,y-h+h*j,3,1,sh(c,.45))};
// bolsa arremangada con un cono de especia
const cono=(x,y,w,c,q='#c8a478')=>{const b=w>16?9:7,h=rd(w*.78);for(let j=0;j<=h;j++){const m=(w/2-2)*(j/h)**.86;R(x-m,y-b-h+j,m*2+1,1,c);R(x+m*.25,y-b-h+j,m*.75+1,1,sh(c,.2));R(x-m,y-b-h+j,max(1,m*.4),1,lt(c,.22))}for(let i=0;i<w*.7;i++)P(x-w*.4+hs(i,x)*w*.8,y-b-hs(i,x+7)*h*.3,i%2?dk(c,.16):lt(c,.35));
  EB(x-w/2,y-b-1,w,b+1,q);R(x-w/2,y-b,w,b-1,q);R(x+w*.22,y-b+2,w*.28,b-2,sh(q,.25));R(x-w/2-1,y-b-1,w+2,3,lt(q,.3));R(x-w/2-1,y-b+1,w+2,1,sh(q,.3));for(let i=0;i<w/4;i++)P(x-w/2+2+i*4,y-3-i%2*2,dk(q,.2))};
const frasco=(x,y,c,h=9)=>{R(x,y-h,6,h,mix(c,'#e8f0e8',.12));R(x,y-h,6,2,mix(c,'#fff6e6',.6));R(x+4,y-h+2,2,h-2,sh(c,.3));R(x+1,y-h-2,4,2,LA);P(x+1,y-h+3,ZZ)};
const farol=(x,y,h)=>{L(x,y,x,y+h,dk(LA,.45));for(const [r,a] of [[15,'14'],[9,'24']])EB(x-r,y+h+6-r,r*2,r*2,'#ffdc90'+a);pg(dk(LA,.2),x-4,y+h+3,x,y+h-1,x+5,y+h+3);R(x-4,y+h+3,9,8,LU);for(const a of [-4,-1,2,4])R(x+a,y+h+3,1,8,dk(LA,.35));R(x-4,y+h+7,9,1,dk(LA,.35));R(x-3,y+h+11,7,2,dk(LA,.2))};
const ESP=['#eca428','#a82e5c','#d8502c','#b48848','#8ca454','#7a3040','#e07838','#5478b0','#d88098','#c8b070'];

/* ---------- especias: galería de madera con rayos de sol. Conos, un estornudo naranja y un michi en la balanza ---------- */
const vend=n=>memo('ven'+n,()=>draw(26,26,()=>{gente(12+n*(n>1?1:-1),25,{k:'ves',c:'#e8ddc8',del:'#4a8890',h:'caf',dor:n>0,barba:1,br:n===2?[[6,7],[7,8]]:n?[[4,4],[5,5]]:[[-6,13],[7,12]]})}));
const nube=n=>memo('nub'+n,()=>draw(56,40,()=>{const a=['e0','a8','68','34'][n],r=[4,6,8,9][n];for(let i=0;i<9;i++){const q=i/9*2*PI,m=[2,8,14,19][n],k=r*(.55+hs(i,n)*.4);EB(28+cos(q)*m*1.1-k,22-n*2+sin(q)*m*.6-k,k*2,k*2,(i%3?'#f0a030':'#ffc860')+a)}for(let i=0;i<30;i++)P(28+(hs(i,n+3)-.5)*(20+n*11),22-n*2+(hs(i,n+8)-.5)*(14+n*8),'#ffe8a0')}));
const carro=n=>memo('car'+n,()=>draw(52,34,()=>{for(const [x,y,c] of [[8,21,'#a82e5c'],[20,21,'#eca428'],[13,12,'#8ca454']]){EB(x-6,y-9,14,11,'#d8b484');R(x-3,y-9,8,2,c);R(x-6,y-1,14,1,sh('#d8b484'))}R(0,22,32,3,'#4a8890');R(0,22,32,1,'#8cc8c4');L(31,23,38,17,'#4a8890',2);EB(5,24,9,9,MO);EB(7,26,5,5,LA);R(n?9:7,28,n?1:5,n?5:1,MO);gente(42,33,{k:'ves',d:-1,c:'#d87858',b:n?'#5a6a94':'#4c5a84',s:'#8f5a3c',br:[[5,9],[6,9]]})}));
const balan=n=>memo('bal'+n,()=>draw(64,50,()=>{const c='#dca840',k=[-3,0,3][n];R(30,8,3,40,c);R(32,8,1,40,sh(c,.4));EB(28,3,7,7,c);R(22,46,19,3,c);R(22,46,19,1,lt(c,.4));L(9,12-k,54,12+k,c,2);for(const [x,y] of [[10,12-k],[54,12+k]]){L(x,y,x-8,y+20,sh(c,.2));L(x,y,x+8,y+20,sh(c,.2))}
  michi(10,31-k,{sit:1,c:GC[4]});EB(1,30-k,19,6,c);R(1,30-k,19,2,lt(c,.4));for(const [a,b,q] of [[49,29,'#a82e5c'],[57,29,'#eca428'],[53,23,'#8ca454']]){EB(a-4,b-7+k,9,8,q);R(a-1,b-9+k,3,3,'#e0c090')}EB(45,30+k,19,6,c);R(45,30+k,19,2,lt(c,.4))}));
const humo=n=>memo('hum'+n,()=>draw(14,30,()=>{for(let i=0;i<7;i++)EB(5+sin(i*.9+n*1.57)*3,25-i*4,2+i*.5,3+i*.4,'#fff0e0'+['a0','90','78','60','48','30','18'][i])}));
DUB.esc.especias={w:400,
fondo(w){
  barjeel(38,-110,29,38,'#d8b494');barjeel(322,-110,23,34,'#d8b494');
  R(0,-116,w,116,'#6c4c54');for(let j=0;j<8;j++)R(0,-116+j*5,w,5,mix('#4a3048','#6c4c54',j/8));
  // la callecita del fondo, a pleno sol
  R(214,-92,86,92,'#ffe4b8');for(let i=0;i<5;i++)R(214,-92+i*9,86,9,mix('#c4b0d0','#ffdcb0',i/4));barjeel(246,-18,18,52,'#e0b898');R(214,-52,28,52,'#d8ac8c');R(238,-52,4,52,'#c0909c');R(272,-46,30,46,'#e8c09c');R(272,-46,3,46,'#fad8b0');
  for(const [x,y] of [[219,-42],[229,-42],[280,-37],[290,-37]]){R(x,y,6,9,'#a07880');R(x+2,y,1,9,'#d8b494')}pg('#d8c4a0',236,-26,262,-34,280,-26,280,-23,236,-23);R(238,-23,1,18,'#a07880');R(277,-23,1,18,'#a07880');R(214,-10,88,10,'#f0cc9c');for(let i=0;i<14;i++)R(216+hs(i,2)*78,-9+hs(i,4)*8,5,1,'#d8a888');
  gente(254,-7,{k:'aba',h:'she',d:-1,c:'#7a6080',s:'#d8a080'});gente(264,-7,{k:'kan',h:'gut',c:'#f8ecdc'});
  // puesto de los conos
  const pared=(x,k)=>{R(x,-92,k,92,'#a87c68');for(let i=0;i<k/3;i++)R(x+hs(i,x)*(k-6),-90+hs(i,x+1)*86,5,1,i%2?'#b88c74':'#987060')};
  pared(12,104);R(16,-72,96,72,'#6a4450');for(const y of [-60,-46]){for(let i=0;i<11;i++)frasco(19+i*8+(i>4?4:0),y,ESP[(i*3+(y<-50?1:5))%10],8+(i%3?0:2));R(16,y,96,2,'#b88058');R(16,y+2,96,2,'#4c303c')}
  cart('بهارات',64,-91,'#2f6a74');for(let i=0;i<7;i++){const x=18+i*15;if(i<2||i>4)for(let j=0;j<6;j++)EB(x-2+j%2*2,-72+j*3,4,4,i%2?'#c83c38':'#e8d8b0')}
  // entre puestos: persianas de madera, celosía con michi y mercadería de repuesto
  pared(120,92);R(126,-88,80,24,'#54344a');for(let y=-88;y<-64;y++)for(let x=126;x<206;x++)if((x+y+400)%6===0||(x-y)%6===0)P(x,y,'#b07850');R(150,-88,32,24,'#ffd890');R(150,-88,32,2,'#fff0c0');michi(166,-60,{c:GC[1],gor:'#b8455a',sit:1});tabla(122,-64,88,4);for(const x of [148,182])R(x,-90,2,27,MA);R(124,-90,84,2,MA);
  for(let i=0;i<8;i++){const x=126+i*10;tabla(x,-58,9,58,i%2?'#4a8088':'#558e94');R(x+2,-52,5,18,'#3c6c78');R(x+2,-28,5,20,'#3c6c78')}
  // azafrán: pared de cajoncitos
  pared(300,90);R(304,-72,82,72,'#7a4c44');for(let j=0;j<5;j++)for(let i=0;i<8;i++){const x=306+i*10,y=-70+j*9,c=(i*3+j*5)%7===2?'#b85a48':(i+j*2)%5===1?'#c89048':'#a87050';R(x,y,9,8,c);R(x,y,9,1,lt(c,.3));R(x+8,y,1,8,sh(c,.4));R(x+3,y+2,3,2,ZZ);P(x+4,y+5,LA)}
  {const x=383,y=-61;R(x-7,y,9,8,'#382438');R(x-9,y+6,12,5,'#c89048');raton(x-3,y+7,-1)}cart('زعفران',345,-91,'#a83444');tabla(302,-20,86,20,'#9a6444');for(let i=0;i<5;i++){R(306+i*16,-15,13,12,'#7c4c40');EB(309+i*16,-13,7,8,ESP[(i*3+2)%10])}R(300,-22,90,3,'#e0b080');
  for(let i=0;i<4;i++){const x=373+i%2*8,y=-22-(i>>1)*7;R(x-1,y-6,7,6,'#d8a840');R(x,y-5,5,3,'#a83444')}
  // conos en gradas: atrás, sobre un cajón; adelante, en el piso
  tabla(14,-16,100,16,'#94604a');for(let i=0;i<5;i++)if(i!==2)cono(25+i*20,-14,18,ESP[(i*2+3)%10]);for(let i=0;i<5;i++)cono(24+i*20,0,21,ESP[i],i%2?'#c09a70':'#d0ac80');
  gente(106,0,{k:'aba',h:'she',d:-1,c:'#5a4878',s:'#e2a877',br:[[7,12],[8,9]]});gente(306,0,{k:'kan',h:'gut',d:1,br:[[-5,14],[7,11]]});R(312,-9,6,7,'#e0b478');R(313,-10,4,2,'#d8502c');
  // vigas, celosía del techo y postes
  R(0,-120,w,22,'#ffdca0');for(let x=0;x<w;x++)for(let y=-120;y<-98;y++)if((x+y+480)%8<2||(x-y+480)%8<2)P(x,y,'#8a5a48');for(let x=-2;x<w;x+=50)R(max(0,x),-120,min(6,w-x),22,'#74483e');tabla(0,-99,w,7,'#94603e');tabla(0,-124,w,5,'#a87048');R(0,-131,w,7,'#74503e');for(let i=0;i<w/8;i++){R(i*8,-131,7,7,i%3?'#b88858':'#a87850');R(i*8,-131,7,1,'#e0b480')}R(0,-133,w,2,'#e8c494');
  for(const x of [2,116,208,296,388])pilar(x,-99,x>2&&x<388?8:10,99,'#8a5840');for(const [x,s] of [[124,1],[208,-1],[216,1],[296,-1],[304,1],[390,-1],[10,1],[116,-1]])pg('#74483e',x,-92,x+s*13,-92,x,-79);
  farol(100,-92,12);farol(256,-92,12);farol(374,-92,10);dorm(145,-133,GC[0]);for(const x of [286,296]){EB(x-4,-141,8,6,'#a8a0b0');EB(x-6,-144,5,5,'#8880a0');P(x-5,-142,INK);P(x-7,-141,LA);R(x+3,-138,4,2,'#8880a0');R(x-1,-135,1,2,'#c87868')}
  encima(()=>{R(-24,-70,w+48,70,'#f0b8900c');R(-24,-36,w+48,36,'#f0b8a014')});
},
piso(w,h){ // adoquín, charquitos de sol y especia; abajo, el depósito con tinajas
  R(0,0,w,h,'#8a6468');for(let j=0;j<h/9;j++)for(let i=-1;i<w/17;i++){const x=i*17+(j%2)*8,q=hs(i,j+20),y=34+j*9;R(x,y,16,8,mix('#94706c',q>.6?'#a8847a':'#745468',q*.6));R(x,y,16,1,'#a88478')}
  R(0,3,w,13,'#c49c80');for(let i=0;i<w/13;i++)for(let j=0;j<2;j++){const x=i*13-(j?6:0);R(x,4+j*6,12,5,['#d4b090','#c8a084','#dcb89a'][fl(hs(i,j)*3)]);R(x,4+j*6,12,1,'#e8ccaa')}for(const [x,k] of [[36,30],[116,24],[146,22],[270,30],[332,24]])pg('#fff0b850',x,3,x+k,3,x+k-9,16,x-9,16);
  for(const [x,c] of [[24,0],[62,2],[104,4],[172,1],[320,0],[352,2]])for(let i=0;i<9;i++)R(x+hs(i,x)*18-4,3+hs(i,x+1)*5,1+i%3,1,ESP[c]);
  tabla(0,16,w,5,'#8a5840');for(let x=6;x<w;x+=34){R(x,21,6,9,'#6c4440');R(x,21,2,9,'#8a5840')}
  for(const [x0,k] of [[18,96],[150,104],[284,96]]){EB(x0,30,k,40,'#b08878');R(x0,50,k,60,'#b08878');EB(x0+4,34,k-8,36,'#3e2a40');R(x0+4,52,k-8,54,'#3e2a40');R(x0,104,k,4,'#c8a088');for(const [r,a] of [[22,'18'],[13,'24']])EB(x0+k/2-r,50-r,r*2,r*2,'#ffdc90'+a);farol(x0+k/2,34,7);R(x0+8,72,k-16,3,'#8a5840');for(let i=0;i<4;i++)if(i!==1||x0!==150)cono(x0+17+i*(k-34)/3,72,16,ESP[(i*3+x0)%10],'#a88868');if(x0===284){for(const [i,j,c] of [[0,0,2],[1,0,0],[2,0,7],[0,1,4],[1,1,8]]){const x=x0+12+i*19+j*9,y=104-j*13;R(x,y-13,18,13,'#a87850');R(x,y-13,18,1,'#e0b080');R(x+3,y-9,12,6,ESP[c]);R(x+16,y-12,2,12,'#7c5040')}dorm(x0+75,104,GC[2])}else for(let i=0;i<3;i++){const x=x0+20+i*(k-40)/2;EB(x-8,84,17,20,'#a86c50');EB(x+1,86,7,16,'#8a5050');R(x-4,81,9,4,'#c08860');R(x-6,92,12,1,'#e0b080')}}
  raton(184,72,1);raton(366,72,-1,'#c8b8a8');michi(218,104,{c:GC[3],sit:1,d:-1,gor:'#4aa0a0'});
  R(0,0,w,1,'#fff4d8');R(0,1,w,1,'#f4dcb4');R(0,2,w,1,'#b88c78')},
vivo(w,t){for(let i=0;i<3;i++){vend(i);balan(i);if(i<2)carro(i)}for(let i=0;i<4;i++){nube(i);humo(i)}
  const u=t%4.4,n=u<2?0:u<2.7?1:2;D(vend(u>3.5?0:n),52,-44);if(u>2.7&&u<4.2)D(nube(min(3,fl((u-2.7)/.35))),52+(u-2.7)*9,-64);
  D(balan([1,0,1,2][fl(t*1.4)%4]),312,-72);D(humo(fl(t*3)%4),366,-52);
  {const cv=carro(fl(t*5)%2),x=300-(t*17+20)%150,a=max(216,rd(x)),b=min(296,rd(x)+52);if(b>a)g.drawImage(cv,a-rd(x),0,b-a,34,a,-37,b-a,34)}
  for(let i=0;i<12;i++){const y=-((t*(4+i%3*2)+i*17)%84)-6,x=[60,128,160,290,350][i%5]+hs(i,1)*30+y*.55+sin(t+i)*3;P(x,y,i%2?'#fff0c0a0':'#ffd89090')}},
piezas:[{x:122,f:()=>S(84,54,()=>{ // mostrador con cajones de especias y un arcón
  R(2,28,80,26,'#a8623c');R(2,28,3,26,'#d08a54');R(77,28,5,26,'#7c4230');for(let i=0;i<4;i++){const x=7+i*18,c=ESP[[0,1,4,2][i]];R(x,32,15,17,'#5c2c34');EB(x+1,36,13,14,c);R(x+1,44,13,5,c);EB(x+3,37,5,4,lt(c,.35));R(x,49,15,2,'#e0a060')}R(0,24,84,4,CREAM);R(0,27,84,1,'#c89868');
  R(36,4,44,20,'#2c8c94');R(36,4,3,20,'#64c4c0');R(75,4,5,20,'#1c6474');for(let i=0;i<3;i++){pg('#ffd058',42+i*13,14,47+i*13,8,52+i*13,14,47+i*13,20);R(46+i*13,13,3,3,'#e8455a')}R(34,0,48,4,CREAM);R(34,3,48,1,'#c89868')}),pl:[[0,34,30],[34,82,54]]}],
obst:[
 {b:'st',x:240,hb:[14,14],f:()=>S(20,18,()=>{for(let j=0;j<10;j++){R(10-j*.85,j,j*1.7+1,1,'#ffbc1c');R(10+j*.2,j,j*.65+1,1,'#e8900c')}P(8,4,'#fff0a0');P(7,6,'#fff0a0');EB(0,8,20,10,'#d83c78');R(1,10,18,8,'#d83c78');R(14,10,5,8,'#a82458');R(0,8,20,3,'#ff8cb4');R(4,13,8,2,'#fff0d0')})}, // bolsa de cúrcuma
 {b:'rl',v:32,x:276,n:8,fps:10,f:i=>memo('lima',()=>giro(6,(u,v,rr)=>rr>25?'#4cae2c':rr>18?'#f4ffd0':rr<2?'#f4ffd0':fl((Math.atan2(v,u)+PI)/(2*PI)*12)%2?'#a8e048':u>0&&v>0?'#78c030':'#c8f068'))[i]}, // lima
 {b:'hg',x:92,y:[7,7],hb:[15,12],f:()=>S(18,86,()=>{L(9,0,9,62,'#b08040');for(let i=0;i<13;i++){const x=[3,9,13,6,11,2,14,8,4,12,7,10,8][i],y=60+i*1.7;EB(x-2,y,5,5,i%3?'#e83830':'#ff6a3c');P(x-1,y+1,'#ffc0a0')}R(6,57,7,4,'#4ca04c');R(8,82,3,4,'#e83830')})} // ristra de ajíes, colgada del techo
]};

/* ---------- oro: bóvedas de celosía al anochecer y vidrieras encendidas. Collares del tamaño de una persona, el anillo gigante y un michi que se prueba una corona ---------- */
const OR='#f4bc3c',ORL='#ffe890',ORS='#c07c28',TE='#1f4a60',NO='#3c3462',VE='#4a2450';
const punt=(x,y,c=OR)=>{R(x,y,2,2,c);P(x,y,ORL)};
// maniquí de terciopelo con collar de vueltas; k elige el modelo
const busto=(x,y,k)=>{R(x-9,y-4,19,4,'#a86c50');EB(x-13,y-33,27,28,VE);R(x-13,y-22,27,18,VE);R(x+10,y-24,4,20,sh(VE,.5));R(x-4,y-42,9,14,VE);R(x-4,y-42,2,14,lt(VE,.18));R(x-5,y-43,11,2,lt(VE,.25));EB(x-11,y-31,6,12,lt(VE,.12));
  pg(ORS,x-9,y-34,x-5,y-36,x+6,y-36,x+10,y-34,x+7+k,y-20,x,y-13+k,x-6-k,y-20);R(x-3,y-37,7,3,VE);
  const n=[4,3,5][k];for(let j=0;j<n;j++){const m=5+j*(k===2?1.6:2),p=7+j*[5,4,4][k];for(let i=-6;i<7;i++){const a=i/6,X=rd(x+a*m),Y=rd(y-36+p*(1-a*a*a*a)+j*.6);punt(X,Y,(i+j)%3?OR:ORS);if(j===n-1&&i%2===0&&k!==1)R(X,Y+2,1,3,i%4?'#48b0a8':ORL)}}
  if(k===1){pg(OR,x-6,y-17,x+7,y-17,x,y-5);pg(ORL,x-3,y-16,x+3,y-16,x,y-10);R(x-1,y-15,3,3,'#d83858')}else{EB(x-3,y-13+k,7,6,OR);R(x-1,y-12+k,2,2,k?'#48b0a8':'#d83858')}};
const cajon=(x,y,w,c)=>{R(x,y,w,6,c);R(x,y,w,1,lt(c,.3));for(let i=0;i<w/6-1;i++){EB(x+2+i*6,y-3,5,5,OR);P(x+4+i*6,y-1,VE);P(x+4+i*6,y-3,i%3?ORL:'#48b0a8')}};
const vidriera=(x,y,w,h)=>{R(x-4,y-4,w+8,h+8,TE);R(x-4,y-4,w+8,1,lt(TE,.35));R(x+w+2,y-3,2,h+7,dk(TE,.35));for(let j=0;j<h;j+=4)R(x,y+j,w,4,mix('#fff0b8','#eca45c',j/h));for(let i=0;i<w;i+=12){R(x+i+4,y,4,2,'#fffbe0');haz(x+i+4,y+2,4,x+i-2,y+h*.6,16,'#fffbe028')}};
const joyero=n=>memo('joy'+n,()=>draw(44,34,()=>{gente(28,31,{k:'ves',d:-1,c:'#d8d0c8',del:'#5a3040',s:'#8f5a3c',h:'caf',f:'#c85a5a',barba:1,br:[[6,13],[5+n*2,n?6:12]]});R(22,14,3,3,INK);P(23,15,'#9ce0f0');if(n)L(20,17,24,18,ORS,1);else L(18,22,23,22,ORS,1);R(n?18:16,n?15:21,3,3,'#a8a0b8');R(4,24,38,3,'#c88a5c');R(4,24,38,1,'#f0c090');R(6,27,3,7,'#7c4a40');R(37,27,3,7,'#7c4a40');EB(12,19,6,5,OR);P(14,21,'#8a5a50');L(8,24,8,14,'#5a5070');L(8,14,14,12,'#5a5070');pg('#48b0a8',11,14,14,10,18,14);pg('#fff0a040',11,14,18,14,22,24,8,24)}));
const corona=n=>memo('cor'+n,()=>draw(40,36,()=>{ // el michi se mira en el espejo, que lo repite
  EB(23,2,16,26,ORS);EB(24,3,14,24,'#a8d8e0');R(30,27,2,8,ORS);R(26,34,10,2,ORS);const y=n===1?1:0;pg('#c88850',26,13,26,9,29,12);pg('#c88850',36,13,36,9,33,12);EB(25,11,12,9,'#d8a070');R(27,14,1,2,INK);R(32,14,1,2,INK);P(29,16,'#d06a6a');R(28,9,6,3,ORL);R(27,20,8,5,'#a8506a');L(26,6,29,4,'#e8ffff');michi(11,35-y,{d:1,c:GC[0],top:'#a8405c',cor:1,br:n===2?[[-9,3],[8,4]]:[[-6,14],[7,13]]})}));
const paseo=(k,n)=>memo('pas'+k+n,()=>{const cv=draw(18,24,()=>{gente(9,23,[{k:'kan',h:'gut'},{k:'aba',h:'she'},{k:'ves',c:'#e87860',h:'sol'}][k]);if(n)R(k===2?7:6,20,2,3,'#7060a0')});return tinted(cv,'#c0d0ff',.7)});
const brillo=n=>memo('bri'+n,()=>draw(9,9,()=>{const m=[1,2,4,2][n];R(4,4-m,1,m*2+1,'#fffbe0');R(4-m,4,m*2+1,1,'#fffbe0');if(n===2)R(3,3,3,3,'#ffffff')}));
DUB.esc.oro={w:380,
fondo(w){
  const arco=x=>{const u=(x%190-94.5)/95;return -106-rd(36*sqrt(max(0,1-u*u)))};
  // techo: dos bóvedas de listones, con el cielo que se cuela
  for(let x=0;x<w;x++){const a=arco(x);R(x,a,1,-100-a,mix('#7c70a8','#e8a098',clamp((x%190)/190,0,1)*.4+.3));for(let y=a;y<-100;y++){const q=x%190-95,v=y+100;if((q+v*2+400)%14<2||(q-v*2+400)%14<2)P(x,y,'#7c4c4c')}R(x,a,1,5,'#8a5448');R(x,a-1,1,2,'#d89868');R(x,a+5,1,1,'#4c3048')}
  for(const X of [35,65,95,125,155])for(const o of [0,190]){const a=arco(X+o);R(X+o-1,a,4,-100-a,'#6c4048');R(X+o-1,a,1,-100-a,'#a0685c')}
  for(let j=0;j<8;j++)R(0,-104+j*13,w,13,mix(NO,'#6c4860',j/7));
  tabla(0,-104,w,9,'#8a5448');for(let x=5;x<w;x+=12){pg(OR,x-3,-99,x,-102,x+4,-99,x,-96);P(x,-99,'#a8405c')}
  // primera vidriera: tres collares enormes y pulseras
  R(12,-95,96,95,'#7a5468');vidriera(17,-74,86,64);cart('ذهب',60,-94,'#7c2c48',ORL);for(const s of [-1,1])for(let i=0;i<3;i++)punt(60+s*(24+i*7),-87,i%2?OR:ORL);
  for(let i=0;i<3;i++)busto(32+i*28,-20,i);cajon(19,-16,82,'#a8405c');R(17,-10,86,10,'#5c3850');for(let i=0;i<7;i++)R(20+i*12,-8,9,6,'#7a4c64');
  // en el medio: balcón de celosía con luz y tablero de anillos
  R(112,-95,88,95,'#8a6478');R(120,-93,72,30,'#4c3050');R(122,-91,68,26,'#ffd888');for(let y=-91;y<-65;y++)for(let x=122;x<190;x++)if((x+y+400)%5===0||(x-y+400)%5===0)P(x,y,'#8a5448');
  for(const [x,k] of [[126,12],[176,12]]){R(x,-90,k,25,'#5c3850');R(x+2,-88,k-4,21,'#8a5448')}R(142,-91,30,26,'#ffe8a8');gente(152,-62,{k:'aba',h:'she',c:'#3c6c80',f:ORL});michi(166,-62,{c:GC[3],sit:1,d:-1});tabla(116,-68,80,5,'#a86c50');for(let i=0;i<13;i++)R(118+i*6,-63,2,3,'#6c4048');
  R(118,-58,76,58,VE);for(let j=0;j<5;j++)for(let i=0;i<9;i++){const x=122+i*8,y=-54+j*10;EB(x,y,6,7,(i+j)%4?OR:ORL);R(x+2,y+2,2,3,VE);R(x+2,y-1,2,2,['#d83858','#48b0a8','#fff6e6','#5478d0'][(i*2+j)%4])}
  // el taller: cortina, estante y espejo
  R(200,-95,90,95,'#8a5a5c');R(205,-88,80,80,'#a8706c');for(let i=0;i<20;i++)R(208+hs(i,1)*68,-84+hs(i,2)*70,6,1,i%2?'#b88078':'#986464');for(const [r,a] of [[34,'16'],[22,'20'],[12,'28']])EB(226-r,-26-r,r*2,r*2,'#ffe090'+a);
  R(208,-66,72,2,'#e0a878');R(208,-64,72,2,'#6c4048');for(let i=0;i<9;i++){const x=210+i*8,k=i%4;if(k===0)frasco(x,-66,'#48b0a8',8);else if(k===1){R(x,-73,6,7,'#a8405c');R(x+1,-71,4,2,ORL)}else if(k===2){EB(x,-74,6,8,OR);R(x+2,-72,2,4,'#a8706c')}else{R(x,-70,6,4,'#5478b0');R(x+1,-73,4,3,'#d8b484')}}
  for(let i=0;i<5;i++){L(212+i*5,-58,212+i*5,-49-i%2*3,'#d8b484');R(211+i*5,-50-i%2*3,3,4,'#6a6488')}for(let i=0;i<8;i++){const m=[13,9,6,4,4,6,9,13][i];R(203+i*11,-95,11,m+5,i%2?'#c04860':'#a8344c');R(203+i*11,-91+m,11,1,ORL)}for(const [x,y,k] of [[256,-57,0],[270,-55,1],[256,-42,2]]){R(x,y,11,12,'#f0e0c8');R(x,y,11,1,ZZ);P(x+5,y,'#e8455a');if(k<2){EB(x+2,y+3,7,7,ORS);EB(x+3,y+(k?3:4),5,5,'#f0e0c8')}else{pg('#48a0a8',x+2,y+5,x+5,y+3,x+9,y+5,x+5,y+10)}}R(200,-8,90,8,'#a87068');R(200,-8,90,1,'#d8a088');
  // el anillo gigante en su vitrina
  R(294,-95,76,95,'#7a5468');vidriera(299,-74,66,64);R(309,-95,46,18,'#0e2e38');R(310,-94,44,16,'#1c5c70');R(310,-94,44,1,'#6cb0c0');R(311,-80,42,1,ORL);for(const q of [317,341]){EB(q-1,-90,9,9,OR);EB(q+1,-88,5,5,'#1c5c70');R(q+2,-92,3,3,'#e8455a')}pg('#b8f0f4',328,-87,330,-91,335,-91,337,-87,332.5,-81);pg('#ffffff',328,-87,330,-91,332,-87);R(299,-74,66,64,'#a8344c60');for(let i=0;i<11;i++)R(299+i*6,-72,2,56,i%2?'#a83c5030':'#fff0b828');
  EB(309,-24,46,9,'#7c2c48');EB(309,-26,46,8,'#c04860');EB(315,-59,34,36,ORS);EB(316,-59,31,34,OR);EB(319,-56,25,28,ORL);EB(321,-54,22,25,OR);EB(322,-52,20,21,'#d88858');EB(324,-50,16,17,'#eca46c');for(let i=0;i<10;i++){const a=i/9*PI;punt(332+cos(a)*16-1,-41-sin(a)*17,'#fff6e6')}pg('#b8f0f4',324,-62,328,-68,336,-68,340,-62,332,-55);pg('#ffffff',324,-62,328,-68,331,-62);pg('#68b8d0',332,-62,340,-62,332,-55);
  txt('64 KG',332,-20,ORL,1,.5);R(299,-12,66,2,ORS);R(299,-10,66,10,'#5c3850');for(let i=0;i<5;i++){R(302+i*13,-8,10,6,'#7a4c64');EB(305+i*13,-7,4,4,'#fff0f4')}
  gente(306,0,{k:'ves',h:'sol',c:'#5aa0a8',s:'#f0c8a0',pelo:'#b06040',br:[[6,5],[7,4]]});R(312,-18,3,5,INK);gente(357,0,{k:'kan',h:'gut',d:-1,br:[[-5,13],[8,3]]});
  // postes con lamparitas
  for(const x of [2,190,369]){const k=x===190?8:9;pilar(x,-100,k,100,'#74484c')}for(const x of [112,290])pilar(x,-95,5,95,'#74484c');for(const x of [36,150,246,360])farol(x,-95,x===246?5:1);
  dorm(188,-108,GC[1]);encima(()=>{R(-24,-46,w+48,46,'#e8a08c12');R(-24,-22,w+48,22,'#e8a08c16')});
},
piso(w,h){ // mármol que refleja las vidrieras; abajo, arena con oro de hace tres mil años
  R(0,3,w,15,'#6c5480');for(let i=0;i<w/22+1;i++){R(i*22,3,21,14,i%2?'#7c6090':'#745a88');R(i*22,3,21,1,'#a084b0')}for(const [x,k,c] of [[17,86,'#ffd070'],[208,72,'#f0a088'],[299,66,'#f0a080'],[120,72,'#d89078']])for(let j=0;j<7;j++)R(x+j*2+hs(j,x)*5,4+j*2,k-j*5-hs(j,x+1)*8,1,c+['a0','88','70','58','48','38','28'][j]);
  R(0,18,w,5,'#a87c68');R(0,18,w,1,'#d8a88c');R(0,22,w,1,'#5c3c50');for(let x=0;x<w;x+=20)R(x,19,1,3,'#7c5458');
  const cp=['#c89868','#b8845c','#d0a474','#a87458','#94644f'];for(let x=0;x<w;x++){let y=23;for(let j=0;j<5;j++){const y2=j===4?h:23+(j+1)*20+rd(4*sin(x*(.021+j*.007)+j*2)+2*sin(x*.09+j));R(x,y,1,y2-y,cp[j]);P(x,y,lt(cp[j],.3));if((x*7+j*13)%11<3)P(x,y+4+hs(x,j)*12,dk(cp[j],.15));y=y2}}
  for(let i=0;i<46;i++)R(hs(i,60)*w,28+hs(i,61)*(h-32),2+hs(i,62)*4,1,i%2?'#e0b888':'#8a5a4c');
  // la excavación: hoyo con hilo, un michi arqueólogo y su ayudante
  EB(36,28,126,45,'#5c3c4c');EB(42,32,114,38,'#6c4650');R(46,68,106,6,'#d8ac7c');R(46,68,106,1,'#f4d4a0');for(const [r,a] of [[24,'14'],[15,'1c']])EB(98-r,48-r,r*2,r*2,'#ffe090'+a);farol(98,30,4);for(const [x,y] of [[52,68],[74,68],[122,68],[146,68]])R(x,y-6,1,6,ZZ);R(52,63,23,1,'#e8455a');R(122,63,25,1,'#e8455a');
  michi(84,68,{c:GC[2],sit:1,d:1,br:[[4,12],[9,13]]});R(93,64,5,2,MA);R(98,63,2,4,ZZ);EB(101,62,9,7,ORS);EB(102,62,7,6,OR);R(104,64,3,3,'#d8ac7c');raton(134,68,-1);punt(127,66);R(60,58,9,10,'#c87850');R(61,55,7,4,'#c87850');R(60,61,9,1,ORL);
  for(const [x,y,k] of [[22,54,0],[184,52,1],[214,78,0],[252,48,2],[290,70,1],[336,50,0],[356,84,2],[176,98,2],[24,96,1],[120,104,0],[238,108,1],[310,104,0]]){if(k===0){EB(x,y,9,8,OR);EB(x+2,y+2,5,4,'#a87458');P(x+2,y+1,ORL)}else if(k===1)for(let i=0;i<6;i++)punt(x+i*3,y+rd(3*sin(i*.6)),i%2?'#48b0a8':OR);else{EB(x,y,13,13,'#b8684c');R(x+4,y-3,5,4,'#b8684c');R(x+3,y-4,7,1,'#e09870');for(let i=0;i<4;i++)P(x+2+i*3,y+5+i%2,'#f0c898')}}
  R(0,0,w,1,'#fff0d8');R(0,1,w,1,'#f0cca8');R(0,2,w,1,'#a080a0')},
vivo(w,t){for(let i=0;i<4;i++){brillo(i);if(i<3){corona(i);paseo(i,0);paseo(i,1)}if(i<2)joyero(i)}
  D(joyero(fl(t*2.6)%3?0:1),206,-34);D(corona([0,1,0,1,2,2][fl(t*2.2)%6]),246,-36);
  g.globalAlpha=.3; // reflejos que caminan por el vidrio
  for(const [k,v,o,x0,x1] of [[0,13,0,17,103],[1,-10,50,17,103],[2,12,30,299,365]]){const m=x1-x0+18,q=((t*v+o)%m+m)%m,x=rd(x0-18+q),a=max(x0,x),b=min(x1,x+18),cv=paseo(k,fl(t*4+k)%2);if(b>a)g.drawImage(cv,a-x,0,b-a,24,a,-34,b-a,24)}
  g.globalAlpha=1;for(const [x,y,f] of [[32,-36,0],[61,-28,1.3],[89,-38,2.4],[330,-66,.7],[322,-48,3],[140,-40,1.9],[174,-20,3.6]]){const q=(t*1.1+f)%4;if(q<1)D(brillo(fl(q*4)),x-4,y-4)}},
piezas:[{x:118,f:()=>S(80,54,()=>{ // mostrador azul de joyería y cofre rojo
  R(2,28,76,26,'#2c50b0');R(2,28,3,26,'#6c98f0');R(73,28,5,26,'#1c3478');R(8,33,62,14,'#14245c');for(let i=0;i<5;i++){const x=11+i*12;EB(x,35,9,10,i%2?'#ffffff':'#ff7ca0');EB(x+2,37,5,6,'#14245c');R(x+3,33,3,3,['#e8455a','#48e0d0','#ffd84c'][i%3])}R(8,49,62,2,'#6c98f0');R(0,24,80,4,CREAM);R(0,27,80,1,'#a8a0c8');
  R(6,4,40,20,'#c82848');R(6,4,3,20,'#ff7088');R(41,4,5,20,'#8a1838');R(6,13,40,2,'#ffd84c');R(22,10,8,9,'#ffd84c');R(25,13,2,4,'#6a1838');for(const x of [11,37]){R(x,4,3,20,'#e8b03c')}R(4,0,44,4,CREAM);R(4,3,44,1,'#a8a0c8')}),pl:[[4,48,54],[48,80,30]]}],
obst:[
 {b:'st',x:226,hb:[14,14],f:()=>S(17,18,()=>{R(1,10,15,8,'#e02848');R(1,10,15,2,'#ff8098');R(12,12,4,6,'#a01838');pg('#a01838',1,10,3,1,14,1,16,10);R(4,3,9,6,'#ffe8f0');EB(5,7,7,5,'#ffd040');R(7,8,3,2,'#ffe8f0');pg('#58e8f8',5,5,7,2,10,2,12,5,8.5,9);R(7,3,2,2,'#ffffff');R(4,13,8,2,'#ffd040')})}, // cajita con anillo
 {b:'rl',v:30,x:262,n:8,fps:9,f:i=>memo('alf',()=>giro(7,(u,v,rr)=>{const q=(sqrt(rr)+(Math.atan2(v,u)+PI)/(2*PI)*4)%4;return rr>38?(fl((Math.atan2(v,u)+PI)*2.6)%4===0?'#ffe070':'#1c9890'):q<1.2?'#fff0d0':q<2.2?'#e85070':'#1c9890'}))[i]}, // alfombra enrollada
 {b:'hg',x:92,y:[7,7],hb:[15,12],f:()=>S(17,88,()=>{L(8,0,8,64,'#c8c0e0');pg('#e0e0f8',3,70,8,63,14,70);EB(1,68,15,17,'#2468e0');EB(3,70,7,11,'#58b0ff');for(let i=0;i<4;i++){R(3+i*3,73,2,2,'#ffe070');R(4+i*3,78,2,2,'#ff90b0')}R(5,75,4,4,'#ffffff');R(4,84,9,2,'#e0e0f8');R(7,86,3,2,'#ffe070')})} // lámpara de mosaico azul, colgada de la viga
]};

/* ---------- palmeral: el oasis en dos terrazas. Datileras altas, el falaj que baja en escaloncitos, el cosechador trepado con su cinturón y cabritas ---------- */
const V1='#4c8a5c',V2='#6caa60',V3='#a0c868',V0='#356858',DA=['#f0a030','#d86c28','#ffc850'];
// hoja de palma: nervio que cae con peso y folíolos a los dos lados
const fronda=(x,y,a,l,c,ca=.6)=>{const u=cos(a),v=sin(a),d=u<0?-1:1;for(let s=2;s<l;s++){const q=s/l,X=x+u*s,Y=y+v*s+q*q*l*ca,m=rd(l*.27*sin(PI*min(1,q*.88+.12)));if(s%3<2){L(X,Y,X+d*m*.35,Y+m,s%2?c:sh(c,.2),1);if(s%3===0)L(X,Y,X+d*m*.7,Y-m*.45,lt(c,.14),1)}R(X,Y,1,1,lt(c,.35))}};
const palma=(x,y,h,k=0,l=34,c=V1,da=1)=>{const tr=mix('#8a6250',c,.08),tx=j=>x+k*(j/h)**2;for(let j=0;j<h;j++){const X=rd(tx(j)),m=j<7?4-rd(j/3.5):2;R(X-m,y-j-1,m*2+2,1,tr);R(X-m,y-j-1,2,1,lt(tr,.24));R(X+m,y-j-1,2,1,sh(tr,.4));if(j%4===0)R(X-m+j%3,y-j-1,m+2,1,sh(tr,.45));if(j%8===3)P(X-m-1,y-j-1,tr)}const X=rd(tx(h)),Y=y-h;
  for(const [a,q,z] of [[-2.9,.95,V0],[-.25,.95,V0],[-2.3,.9,V0],[-.8,.9,V0],[-1.55,.75,V0]])fronda(X,Y,a,l*q,mix(z,c,.3));
  if(da)for(const [a,b] of [[-9,7],[7,8],[-2,11]]){L(X,Y,X+a,Y+b-3,'#e8b050',1);for(let i=0;i<17;i++)R(X+a-3+hs(i,a+9)*7,Y+b-2+hs(i,a+20)*9,2,2,DA[i%3])}
  for(const [a,q,z] of [[-3.3,.85,V1],[.15,.85,V1],[-2.65,1,V2],[-.5,1,V2],[-2.05,.85,V2],[-1.1,.85,V3]])fronda(X,Y,a,l*q,mix(z,c,.2));EB(X-3,Y-3,7,6,mix('#a88858',c,.2))};
const pasto=(x,y,n,c=V2)=>{for(let i=0;i<n;i++)L(x+i*2,y,x+i*2-2+hs(i,x)*4,y-3-hs(i,x+1)*5,i%3?c:sh(c,.25),1)};
// cabra del Golfo, chica: 13 px de lomo
const cabra=(x,y,d,c,baja)=>{const o=sh(c,.35);for(const a of [-6,-3,3,6])R(x+a,y-6,2,6,a%2?c:o);R(x-6,y-1,2,1,INK);R(x+6,y-1,2,1,INK);EB(x-8,y-13,17,9,c);R(x-6,y-6,12,1,o);R(d>0?x-9:x+8,y-13,2,3,c);const X=x+d*9,Y=baja?y-6:y-17;pg(c,x+d*3,y-12,x+d*7,y-6,X+d,Y+6,X-d*2,Y+1);EB(X-3,Y-1,7,6,c);R(X+(d>0?2:-4),Y+2,3,3,lt(c,.3));P(X+d,Y+1,INK);L(X-d,Y-1,X-d*4,Y-4,'#e8d8b8',1);R(X-d*4-1,Y+1,3,2,o)};
const bulbul=(x,y,d)=>{EB(x-3,y-5,7,5,'#a08878');EB(d>0?x+1:x-4,y-8,5,5,'#4a4048');R(d>0?x+1:x-2,y-6,2,2,ZZ);P(x+(d>0?6:-5),y-6,INK);L(x-d*3,y-2,x-d*7,y-1,'#6c5450',1);P(x-d*2,y-1,'#f0c030')};
const PP={perfil:[[150,40,88,4]]},yp=x=>-rd(perfilE(PP,x));
const cosecha=n=>memo('cos'+n,()=>draw(30,34,()=>{const y=n?1:0;gente(11,29+y,{k:'ves',c:'#3c8ca0',b:'#7a5880',h:'sol',f:'#c8703c',s:'#8f5a3c',br:[[8,3+n*2],[9,9]]});L(8,20+y,24,17+y,'#a83c50',2);R(6,29,16,1,'#6c4448');L(20,7+y,23,2+y*3,'#d8d8e8',1)}));
const cesta=()=>memo('ces',()=>draw(16,16,()=>{L(8,0,2,6,'#f0d090',1);L(8,0,14,6,'#f0d090',1);for(let i=0;i<14;i++)R(2+hs(i,3)*11,3+hs(i,4)*5,2,2,DA[i%3]);EB(1,5,14,10,'#b8845c');R(1,7,14,2,'#e0b888');R(3,11,10,1,'#8a5c48')}));
const nina=n=>memo('nin'+n,()=>draw(26,24,()=>{gente(10,23,{k:'aba',h:'she',c:'#a84c78',s:'#d89870',f:ORL,br:[[5,12-n*2],[7,14-n*4]]});R(16,14-n*3,3,2,DA[0])}));
DUB.esc.palmeral={w:420,...PP,
fondo(w){
  // el palmeral de lejos, entre el vapor
  for(let i=0;i<34;i++){const x=i*12+10,b=yp(clamp(x,0,w)),h=54+hs(i,2)*26,c=mix('#90b0a0','#e8c4a8',.12+hs(i,3)*.2);R(x,b-h,2,h,sh(c,.14));for(const a of [-2.8,-2.1,-1.5,-.9,-.3])fronda(x+1,b-h,a,15,c)}
  for(let x=0;x<w;x++){const b=yp(clamp(x,0,w)),h=36+5*sin(x*.11)+3*sin(x*.31+1);R(x,b-h,1,h,'#94ac8c');R(x,b-h,1,2,'#b4c498');if((x*7)%5<2)R(x,b-h+4+hs(x,1)*14,1,5,'#7c9c88')}
  // terraza de arriba: tapia de barro y pileta que alimenta el canal
  for(let x=228;x<w;x++){const m=62+(x%26<3?3:0);R(x,-m,1,m-40,'#d0a488');R(x,-m,1,2,'#ecc8a4');if(x%7===0)P(x,-m+6+hs(x,3)*12,'#b88878')}R(228,-46,192,6,'#8cac70');
  // terraza de abajo: hileras de alfalfa y limoneros
  for(let j=0;j<4;j++){R(0,-24+j*6,160,6,mix('#84a878','#a0b86c',j/4));for(let i=0;i<40;i++)R(i*4+j%2*2,-26+j*6+hs(i,j)*2,2,4,mix('#6c9870','#b4cc78',hs(i,j+7)))}
  for(const [x,b] of [[112,-6],[204,-32]]){R(x-1,b-18,3,18,'#806058');EB(x-15,b-38,31,25,'#5c8c60');EB(x-12,b-37,22,16,'#74a468');for(let i=0;i<13;i++)EB(x-12+hs(i,x)*24,b-35+hs(i,x+2)*19,3,4,i%3?'#e8dc68':'#c8d860')}
  // choza de hojas de palma
  {const c='#c8a078';pg(sh(c,.2),20,-34,54,-54,90,-34);for(let i=0;i<18;i++)L(54+(i-9)*.8,-54,20+i*4,-32-i%2,i%2?'#d8b488':'#b08868',1);R(24,-33,62,33,c);for(let x=24;x<86;x+=3){R(x,-33,1,33,sh(c,.2));P(x+1,-33+hs(x,2)*26,lt(c,.3))}for(const y of [-24,-10])R(24,y,62,2,'#94684e');R(44,-28,19,28,'#5a3c4c');R(44,-28,19,2,'#94684e');R(46,-10,15,4,'#a8445c');pg('#4a8c98',44,-28,52,-28,46,-8,44,-8);R(18,-34,74,2,'#e8c498');cart('تمر',54,-50,'#3c7870');}
  // canal: baja pegado a la escalera, con bordes de piedra
  for(let x=0;x<w;x++){const y=yp(x),y2=yp(x+4);R(x,y2-12,1,3,'#e0c0a0');R(x,y2-9,1,7+y-y2,'#58b0ac');R(x,y2-9,1,1,'#a8e0d4');if(y2<yp(x+1)||yp(x+5)!==y2)R(x,y2-9,1,12,'#c8f0e4');R(x,y-3,1,4,'#c09880');R(x,y-3,1,1,'#f0d4b0')}
  // pileta con su chorro
  R(240,-70,42,26,'#c89c84');R(240,-70,42,2,'#f0d0ac');R(244,-66,34,4,'#4c9ca0');for(const x of [250,268])R(x,-60,6,8,'#a87c70');R(258,-60,5,3,'#7a5454');R(259,-58,3,8,'#c8f0e8');
  palma(206,-24,88,-6,28,mix(V1,'#e0bca0',.3));palma(318,-42,84,8,30,mix(V1,'#e0bca0',.3));
  // las grandes
  palma(14,-1,112,4,34);palma(140,-1,104,-4,40);palma(236,-40,98,5,36);palma(366,-40,104,-7,40);
  // puerta tallada en la tapia: cierra la escena
  R(384,-86,36,46,'#dcb494');R(384,-88,36,3,'#f4d4b0');for(let i=0;i<4;i++)pg('#f4d4b0',385+i*9,-88,389+i*9,-94,393+i*9,-88);R(414,-86,6,46,sh('#dcb494',.25));R(390,-76,22,36,'#8a5a4c');R(392,-73,18,33,'#4c8c90');R(400,-73,2,33,'#2f6470');for(const x of [394,404])for(let j=0;j<3;j++){R(x,-70+j*10,4,7,'#68a8a4');P(x+2,-67+j*10,LA)}
  cabra(396,-92,-1,'#8a6468');cabra(388,-40,1,'#a87058',1);pasto(394,-40,8,'#7cae60');
  michi(116,0,{c:GC[0],d:-1,sit:1,br:[[-8,12],[-3,13]]});R(84,-3,24,3,'#a8445c');R(84,-3,24,1,'#f0b860');for(let i=0;i<26;i++)R(86+hs(i,30)*19,-5-hs(i,31)*4*(1-abs(hs(i,30)-.5)*1.6),2,2,DA[i%3]);
  // hamaca entre dos palmas, con dueño
  tl('#f0dcc0',1,240,-72,248,-62);tl('#f0dcc0',1,276,-62,320,-74);
  bulbul(172,-113,1);bulbul(180,-110,-1);
  for(const x of [2,28,160,226,292,408])pasto(x,yp(x+4),5);
  encima(()=>{for(let i=0;i<44;i++){const x=hs(i,40)*w,y=yp(x)-hs(i,41)*34,k=7+hs(i,42)*12;EB(x-k,y-2,k*1.4,4+k*.2,i%3?'#54407018':'#fff0b020')}for(let x=0;x<w;x++)R(x,yp(clamp(x,0,w))-50,1,50,'#f4c8a018')});
},
piso(w,h){ // sendero, el falaj en corte con agua que corre, raíces y una familia de fénecs
  R(0,0,w,h,'#7a5054');for(let j=0;j<h/3;j++)for(let i=0;i<16;i++)R(hs(i,j)*w,28+j*3,3+hs(i,j+50)*9,1,['#8a5c58','#6c4850','#94685c'][i%3]);
  R(0,3,w,8,'#c89c7c');for(let i=0;i<w/11;i++)R(i*11+i%2*2,4+i%2*3,8,3,i%3?'#dcb490':'#b88c74');for(let i=0;i<30;i++)EB(hs(i,9)*w,3+hs(i,10)*4,7+hs(i,11)*7,3,i%2?'#6c4c7838':'#fff0b848');
  R(0,11,w,3,'#a88078');R(0,14,w,12,'#3f9498');R(0,14,w,2,'#a0e0d0');for(let i=0;i<50;i++)R(hs(i,12)*w,17+hs(i,13)*7,5+hs(i,14)*9,1,i%2?'#68b8b0':'#2f7c88');R(0,26,w,4,'#b89080');for(let x=0;x<w;x+=12){R(x,26,11,3,x%24?'#c8a08c':'#a88078');R(x,11,1,3,'#7a5860')}
  for(let x=0;x<w;x++){const y=84+rd(5*sin(x*.03)+2*sin(x*.11));R(x,y,1,11,'#a47860');R(x,y,1,1,'#c89c78');R(x,y+26,1,h,'#5c3e50')}
  for(let k=0;k<9;k++){const x=[14,30,136,150,232,246,356,374,300][k];let X=x,Y=30;const n=k===8?5:14;for(let i=0;i<n;i++){const X2=X+(hs(i,k)-.5)*10,Y2=Y+5;L(X,Y,X2,Y2,i%2?'#b08468':'#a07860',i<4?2:1);if(i%2)L(X,Y,X+(hs(i,k+20)-.5)*34,Y+9,'#94705f',1);X=X2;Y=Y2}}
  for(let i=0;i<16;i++)EB(hs(i,70)*w,40+hs(i,71)*(h-46),5+hs(i,72)*6,4,i%2?'#a07c70':'#5c3e4c');
  for(const [x,y] of [[52,58],[266,56]]){EB(x-8,y-24,88,38,'#5c3a48');EB(x-3,y-21,78,33,'#432c40');for(const [r,a] of [[22,'14'],[13,'1c']])EB(x+36-r,y-6-r,r*2,r*2,'#ffdc90'+a);R(x+6,y+8,60,2,'#a07860')}
  const fen=(x,y,d,s)=>{const c='#e8c090';EB(x-7*d-4,y-7,10,6,'#d0a078');EB(x-6,y-8,13,8,c);EB(x+d*5-4,y-13,9,8,c);for(const a of [-3,2]){pg(c,x+d*5+a-1,y-10,x+d*5+a+(a<0?-2:2),y-20,x+d*5+a+3,y-10);R(x+d*5+a,y-15,1,4,'#e8a098')}if(s){R(x+d*5-3,y-9,2,1,INK);R(x+d*5+2,y-9,2,1,INK)}else{P(x+d*5-2,y-9,INK);P(x+d*5+2,y-9,INK)}P(x+d*5,y-7,INK)};
  fen(76,66,1,1);fen(100,66,-1,0);farol(88,35,1);{const c='#c8b0a0';for(let i=0;i<9;i++)R(284+hs(i,80)*40,60-hs(i,81)*5,3,3,DA[i%3]);raton(290,64,1,c);raton(318,64,-1);michi(304,64,{c:GC[4],sit:1,dor:1})}
  for(let i=0;i<8;i++){const x=20+i*53,y=20+i%2*2;R(x,y,5,2,i%2?'#ffc068':'#f08860');P(x+5,y-1,'#ffc068');P(x+5,y+2,'#ffc068')}
  R(0,0,w,1,'#fff2d4');R(0,1,w,1,'#f4d8b0');R(0,2,w,1,'#a87c74')},
vivo(w,t){for(let i=0;i<2;i++){cosecha(i);nina(i)}const n=fl(t*2.2)%2;D(cosecha(n),117,-102);
  const u=t%6,y=u<3?-64+u*13:-25-(u-3)*13;R(111,-69,1,rd(y)+70,'#f0d090');R(108,-71,29,2,'#b08868');R(110,-72,3,4,'#6c4c50');D(cesta(),103,y);D(nina(fl(t*1.6)%2),62,-23);
  { // el agua corre en el canal de atrás y en el de abajo
    for(let i=0;i<14;i++){const x=w-((t*26+i*31)%w);R(x,yp(x+4)-6+i%3,4,1,'#c8f0e4')}for(let i=0;i<12;i++){const x=rd(w-((t*20+i*37)%w)),y=-rd(perfilE(PP,x+.5));R(x,y+16+i%4*2,min(5,x>148&&x<240?2:5),1,'#a8e4d8')}}
  {const s=rd(sin(t*1.2)*1.4);D(memo('ham',()=>draw(36,20,()=>{EB(2,2,32,14,'#c84c68');R(0,0,36,7,'#00000000');for(let i=0;i<5;i++)R(6+i*6,5,2,9,'#f0b860');EB(9,-1,20,9,GC[2]);pg(GC[2],5,3,5,-1,9,1);EB(3,1,12,9,GC[2]);R(5,5,3,1,INK);R(10,5,3,1,INK);P(8,7,'#d06a6a');pg(GC[2],3,4,3,-1,7,2);pg(GC[2],10,2,14,-1,14,4)})),244+s,-66)}
},
piezas:[{x:293,f:()=>S(80,54,()=>{ // cajones de dátiles y canasto trenzado
  for(const x of [2,40]){R(x,28,37,26,'#b05c34');R(x,28,2,26,'#e89858');for(const y of [35,43]){R(x,y,37,1,'#7a3824')}for(let i=0;i<13;i++)R(x+4+i%7*4.5,29+fl(i/7)*3,4,3,DA[i%3]);R(x+34,28,3,26,'#7a3824');EB(x+13,40,10,10,'#3c9c60');R(x+17,42,2,7,'#ffe070')}R(0,24,80,4,CREAM);R(0,27,80,1,'#c89868');
  R(4,4,40,20,'#2c9c8c');for(let j=0;j<5;j++)for(let i=0;i<10;i++)if((i+j)%2)R(4+i*4,4+j*4,4,4,j===2?'#ff9040':'#58c8a8');R(40,4,4,20,'#1c6c68');R(2,0,44,4,CREAM);R(2,3,44,1,'#c89868')}),pl:[[2,46,54],[46,80,30]]}],
obst:[
 {b:'hp',v:24,bh:15,per:.85,x:60,n:2,f:i=>S(19,17,()=>{ // cabrito a saltos, mira a la izquierda
   const c='#fff4e4',m='#e0702c';for(const [a,l] of i?[[4,4],[7,3],[13,3],[16,4]]:[[5,5],[7,5],[13,5],[15,5]]){R(a,12,2,l,c);R(a,11+l,2,1,INK)}EB(4,6,14,8,c);EB(9,6,8,6,m);R(17,4,2,4,m);EB(0,2,9,8,m);R(0,6,4,3,c);R(2,5,1,2,INK);P(0,7,'#e86a7a');R(7,4,3,2,'#a84418');L(4,2,5,0,'#ffe0a0',1);L(6,2,8,0,'#ffe0a0',1);R(5,9,3,2,'#28a8b8')})},
 {b:'st',x:260,hb:[15,13],f:()=>S(19,16,()=>{for(let i=0;i<22;i++)R(2+hs(i,90)*13,1+hs(i,91)*6,3,3,['#ffd030','#e83848','#ff9428'][i%3]);EB(0,5,19,11,'#8848b8');R(1,6,17,3,'#c890f0');for(let i=0;i<6;i++)R(2+i*3,10+i%2*2,2,2,'#ffe070');R(5,15,9,1,'#5c2c88')})}, // canasto violeta con dátiles
 {b:'fl',v:52,y:[7,9],amp:1,x:180,n:2,fps:8,hb:[17,9],f:i=>S(24,16,()=>{ // abubilla: cresta naranja y alas a rayas
   EB(6,6,13,7,'#ff9048');pg('#2c2438',17,8,24,6,24,11,17,11);R(20,8,2,3,'#ffffff');EB(3,4,8,7,'#ff9048');L(4,8,0,9,'#4c3848',1);R(5,6,1,2,INK);for(let k=0;k<4;k++){L(8,5,6+k*2,1+(k>2?1:0),'#ffb060',1);P(6+k*2,0+(k>2?1:0),INK)}const y=i?0:8,p=i?[9,8,17,8,20,0,14,1]:[9,9,17,9,20,15,14,15];pg('#2c2438',...p);for(const q of [.3,.65]){const a=i?8-q*8:9+q*6;R(10+q*5,a,6,1,'#ffffff')}})}
]};

/* ---------- la hora: de noche, sombra azul sobre lo pintado (menos adentro de los puestos, que tienen lámpara) y luces prendidas ---------- */
let luz=0;if(DUB.lejos){const l0=DUB.lejos;DUB.lejos=(F,u,av)=>{luz=clamp((av-.42)/.4,0,1);l0(F,u,av)}}
const rayos=()=>{for(const [x,k] of [[96,17],[176,12],[204,10],[330,18],[392,12]]){haz(x,-98,k,x-62,0,k+12,'#ffdc9a30');haz(x+4,-98,k-8,x-54,0,k,'#fff0c028')}};
const halo=(x,y,q,c='#ffd880')=>{for(const [k,a] of [[1,'18'],[.62,'28'],[.32,'50']])EB(x-q*k,y-q*k,q*k*2,q*k*2,c+a)};
const NOC={especias:[0,()=>{R(216,-92,80,83,'#1c305090');for(const [x,y] of [[219,-42],[229,-42],[280,-37],[290,-37]])R(x,y,6,9,'#ffd880');for(let i=0;i<9;i++)P(219+hs(i,5)*74,-88+hs(i,6)*30,ZZ);for(const [x,y] of [[100,-74],[256,-74],[374,-76]])halo(x,y,30)}],
 oro:[0,()=>{for(let x=11;x<380;x+=12){R(x,-94,2,2,'#fff0b0');EB(x-3,-97,8,8,'#ffd88030')}for(const x of [36,150,246,360])halo(x,-84,24);halo(60,-42,52);halo(332,-42,42)}],
 palmeral:[1,()=>{R(45,-26,17,16,'#ffc868c0');halo(54,-16,30);tl('#5c3c48',1,17,-62,54,-68,96,-60,138,-66);for(let i=0;i<13;i++){const x=22+i*9,y=-63-rd(3*sin(i*1.1));R(x,y,2,3,'#ffe8a0');EB(x-4,y-3,10,10,'#ffd88030')}for(let i=0;i<11;i++){const x=246+i*11,y=-118+rd(9*sin(i/10*PI));L(x-5,y-1,x+6,y,'#5c3c48',1);R(x,y,2,3,'#ffe8a0');EB(x-4,y-3,10,10,'#ffd88030')}for(const x of [384,412]){R(x,-62,3,5,'#ffe8a0');halo(x+1,-60,15)}halo(261,-58,20)}]};
for(const id in NOC){const e=DUB.esc[id],v0=e.vivo,[ext,luces]=NOC[id],up=190,al=370;e.vivo=(w,t)=>{
  const c=memo('som'+id,()=>draw(w,al,()=>{g.translate(0,up);e.fondo(w);const y=x=>-rd(perfilE(e,x+.5));for(let x=0;x<w;x++)R(x,y(x),1,al,INK);g.globalCompositeOperation='source-atop';R(0,-up,w,al,'#2c2c66');g.globalCompositeOperation='destination-out';if(!ext)R(0,-95,w,111,'#000000d8');e.piezas.forEach(p=>{const q=p.f();g.drawImage(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))});g.globalCompositeOperation='source-over'}));
  const l=memo('lam'+id,()=>draw(w,al,()=>{g.translate(0,up);luces();g.globalCompositeOperation='destination-out';e.piezas.forEach(p=>{const q=p.f();g.drawImage(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))});g.globalCompositeOperation='source-over'}));
  if(id==='especias'){const r=memo('ray',()=>draw(w,100,()=>{g.translate(0,99);rayos();g.globalCompositeOperation='destination-out';e.piezas.forEach(p=>{const q=p.f();g.drawImage(q,p.x,1-q.height)});g.globalCompositeOperation='source-over'})),o=g.globalAlpha;if(luz<.98){g.globalAlpha=o*(1-luz);g.drawImage(r,0,-99);g.globalAlpha=o}}
  if(luz>.02){const o=g.globalAlpha;g.globalAlpha=o*luz*.42;g.drawImage(c,0,-up);g.globalAlpha=o*luz;g.drawImage(l,0,-up);g.globalAlpha=o}v0(w,t)}}
}
camino(46, { st: 'creek', say: ['LOS ZOCOS', 'THE SOUKS', 'OS SOUKS'], cartel: ['سوق', '#e8c890', '#f8e0b0', '#b8323f'], base: '#f0b8a0', bajo: '#5a4048',
  salida: () => RK.salida({ wall: '#e8c088', line: '#c89a68', cap: '#d8b088', capS: '#a88060', frame: '#8a5a3c', door: '#4aa0a0', plain: 1 }),
  inicio: 'dunas', final: 'lago', mazo: ['fahidi', 'creek', 'especias', 'oro', 'astillero', 'palmeral'], foto: ['fahidi', 20], ...DUB });
}
