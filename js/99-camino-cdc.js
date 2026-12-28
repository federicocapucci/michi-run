'use strict';
/* ============ Ciudad del Cabo: Boulders Beach, la playa de los pingüinos ============ */
{
const CDC = { esc: {} };
/* Ciudad del Cabo a: lejos, casillas, tafel y cola. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),N=(n,f)=>{for(let i=0;i<n;i++)f(i)},
par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k),
D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),rz=Math.sqrt,hs=(i,j=0)=>{let q=sin(i*127.1+j*311.7+9.1)*43758.5453;return q-fl(q)},
BL='#fffaf0',RO='#e8504a',AM='#ffc83c',AZ='#3a86d0',VE='#3aa878',TQ='#3ab8c0',NG='#2e2a44',VI='#7a4a80',ZZ='#ffffff',
mz=(p,c,k)=>p.map(q=>mix(q,c,k));

/* lejos: mediodía, bruma y tarde rosada. Tres lienzos por capa que se funden con av */
const LUZ=[
 {ci:['#3f9fe4','#64b8f0','#8cd0f4','#bce6f6','#e2f6f4'],n:['#ffffff','#e6f2fa','#c0daee'],ag:['#5cb8d8','#3aaccc','#3ab8c0','#7cdcd4'],br:'#e4fbf6',ce:'#2a86b4',ve:'#a4d4ec',so:['#fffbe028','#fffbe060','#fffdf0'],br2:['#ffffff','#eaf4f8','#cfe2ec']},
 {ci:['#7cb4dc','#a4cce4','#cce0e8','#ece8e0','#f8ecdc'],n:['#fffdf8','#f0ece8','#d4d8e0'],ag:['#a8d0d8','#78bcc8','#5cb4bc','#90d4cc'],br:'#fff8e8',ce:'#5a9cb0',ve:'#d8e0e4',so:['#fff4d028','#fff4d060','#fffaf0'],br2:['#f4efec','#e2e0e6','#c4c8d8']},
 {ci:['#6458ac','#9a6cbc','#dc84b4','#fca4a4','#ffc8a0','#ffe4b0'],n:['#ffe4d4','#fcb0b0','#c078ac'],ag:['#ffc4a8','#e890a8','#a878b8','#8a6cb0'],br:'#fff0c8',ce:'#7a5ca0',ve:'#f0a0b0',so:['#ffe8a030','#ffe8a060','#fff8d8'],br2:['#fff0e6','#fcccc4','#dc9cb4']}];
const PN=520,PB=720,PO=320,
nube=(x,y,w,q,n)=>{N(n,j=>{let u=j/max(1,n-1),a=rd(w*(.36*(1-u)**1.6)+(j%2)*3),b=rd(w*(.3*(1-u))+(j%3)*2);R(x+a,y+j*3,w-a-b,3,q.n[u<.55?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.45,1,q.n[0])});R(x+w*.1,y+n*3,w*.7,1,q.n[2]);R(x+w*.24,y+n*3+2,w*.34,1,q.n[2])},
nubes=(q,h,i2)=>draw(PN,h,()=>{let v=h>170,K=v?11:5;
 if(i2===2)N(v?36:10,i=>P(hs(i,61)*PN,hs(i,62)*h*.3,i%3?'#e8c8f0':'#fff4dc'));
 N(K,i=>{let x=rd((i*197+hs(i,2)*50)%PN),y=rd(8+(i+.3)/K*(h-34)),w=rd(30+hs(i,3)*42);for(let d of [-PN,0,PN])nube(x+d,y,w,q,2+i%3)});
 if(!v)return; // en vertical, la nube lenticular que arma el viento sudeste
 const [c,s,o]=q.n,x=60,y=rd(h*.36);[[14,20,3],[-6,36,4],[-20,48,5],[-12,41,4],[4,28,3]].forEach(([a,w,k],i)=>{const Y=y+[0,4,9,15,20][i];R(x+a+5,Y-1,w*2-10,1,c);R(x+a,Y,w*2,k,i>2?s:c);R(x+a+4,Y+k,w*2-14,1,i>1?o:s);R(x+a+w,Y+1,w*.8,1,s)});
 });
// la costa de enfrente: Hottentots Holland y Cape Hangklip, azules
const bahia=q=>draw(PB,60,()=>{let Y=44,al=(x,s)=>{let f=2*PI/PB;return 12+7*sin(x*f*3+s)+5*sin(x*f*7+s*2)+3*sin(x*f*17+s*3)+1.6*sin(x*f*41+s)};
 for(let [s,k,c,m] of [[1,.62,'#5a94c8',.62],[3.4,.36,'#4a80b4',.42]])for(let x=0;x<PB;x++){let h=al(x,s)*(s>3?.72:1.12);if(s>3&&x>452&&x<560){let u=x-452;h=max(h*.6,u<62?u*.5:31-(u-62)*.65)} // la punta inclinada de Hangklip
 h=max(3,rd(h));const lu=al(x+3,s)>al(x,s)+.25;R(x,Y-h,1,h,mix(c,q.ve,m));R(x,Y-h,1,2,mix(lu?'#d0e4f0':c,q.ve,m));if(hs(fl(x/4),s)>.45)R(x,Y-h+3,1,h*.5,mix(lu?'#7ab0d8':'#34689c',q.ve,m+.12));R(x,Y-2,1,2,mix('#c8dce0',q.ve,.5))}
 N(26,i=>R(150+i*4,Y-2-hs(i,5)*3,3,4,mix(BL,q.ve,.2))); // Kalk Bay
 R(0,Y,PB,1,q.br);
 { // el faro de Roman Rock
 const x=590,y=Y+10;EB(x-9,y-4,20,7,mix('#8a7f88',q.ve,.2));R(x-9,y,20,3,q.ag[0]);R(x-2,y-20,5,17,BL);R(x-2,y-14,5,3,RO);R(x-3,y-23,7,3,RO)}});
// el mar, de hondo a orilla
const mar=q=>draw(PO,170,()=>{let c=q.ag;for(let y=0;y<170;y++){let f=clamp(y/52*3,0,3),i=min(2,fl(f));for(let x=0;x<PO;x+=2){let w=f-i+(((x>>1)+y)%2-.5)*.22+sin(x*PI/40+y*.3)*.07;R(x,y,2,1,mix(c[i],c[i+1],clamp(rd(w*4)/4,0,1)))}}
 N(330,i=>{let y=2+hs(i,41)**1.5*165,w=3+y*.13+hs(i,42)*7,x=fl(hs(i,43)*PO),k=i%5;for(let d of [-PO,0])R(x+d,y,w,1,k<3?mix(c[min(3,fl(y/18))],q.br,k?.35:.7):mix(q.ce,c[2],.4))});
 N(2,j=>{for(let x=0;x<PO;x++){let y=50+j*13+rd(2*sin(x*PI/40+j)+1.4*sin(x*PI/16));if((x+j*19)%80<58)R(x,y,1,(x%7)<5?2:1,q.br)}})});

/* la Table Mountain vista desde el norte: Devil's Peak, la mesa, Lion's Head y Signal Hill. n = ancho, h = alto */
const montana=(n,h,q)=>draw(n,h+40,()=>{let Y=h+10,a=h>90?1:0;
 const T=[[-.05,.12],[.05,.36],[.1,.58],[.155,.85],[.18,.78],[.215,.58],[.255,.6],[.275,.95],[.29,1],[.69,.985],[.705,.9],[.735,.54],[.775,.34],[.8,.38],[.835,.65],[.85,.7],[.868,.63],[.9,.36],[.95,.28],[1.02,.24],[1.1,.1]],
  al=x=>{let u=x/n;let i=1;while(i<T.length-1&&T[i][0]<u)i++;const [p,r]=T[i-1],[s,v]=T[i],m=(u-p)/(s-p);return (r+(v-r)*m)*h+(v===.985?sin(x*.4)*.8:hs(fl(x/3),3)*3-1.5)},
  P4=['#f4b0a0','#d88c98','#b06c92','#8a5688','#6a4678'];
 for(let x=0;x<n;x++){let A=rd(al(x)),top=Y-A,mesa=x/n>.275&&x/n<.715,pl=hs(fl(x/5),8)*6,pend=al(x+4)-al(x-4);
 for(let y=top;y<Y;y++){let f=(Y-y)/h,d=y-top;let k;
 const esp=sin(x*(a?.19:.15)+sin(x*.05)*2)*.5+.5,z=mesa?.5+esp*.12:.42+esp*.1; // z: donde termina el acantilado
 if(f>z&&(A/h>.6)){k=esp>.62?1:esp<.24?3:2;const ca=(d+fl(sin(x*.11)*2))%9;if(ca===8)k++;if(ca===0&&k>0)k--;if(hs(x>>1,y>>2)>.86)k++;if(!mesa)k+=pend<-3?1:pend>3?-1:0}
 else{let gu=sin(x*.17+(f*9)*(x/n<.5?1:-1))+hs(fl(x/2),fl(y/3))*.9;k=gu>.9?1.5:gu<-.35?3:2.3;if(!mesa)k+=pend<-3?.6:pend>3?-.5:0}
 let c=P4[clamp(fl(k),0,4)];if(f<=z)c=mix(c,'#7a8a78',.34);if(d<2)c=mix(P4[0],'#fff0d0',.35);P(x,y,mix(c,q.ve,.06+.34*(1-f)**1.4))}}
 for(let [m,k] of [[.68,al(n*.68)-1],[.74,h*.5]]){let x=rd(n*m),y=Y-k;R(x-5,y-2,11,5,'#fff0e0');R(x-6,y-3,13,1,'#8a5688');R(x-3,y,2,2,VI);R(x+2,y,2,2,VI)}
 // la ciudad al pie
 for(let j=0;j<3;j++)N(n/5,i=>{let x=i*5+hs(i,j+11)*4,y=Y+j*3-3-(j?0:hs(i,30)*8),e=hs(fl(i/6),j+20),b=3+fl(hs(i,j+12)*4+(e>.7?7*hs(i,j+13):0));if(hs(i,j+17)<.18)return;const w=3+fl(hs(i,j+14)*3),c=mix(['#fff0e0','#f8c8b8','#d8a0b0','#a878a0'][fl(hs(i,j+15)*4)],'#8a5a90',j===0?.35:.08);R(x,y-b,w,b+3,c);R(x+w-1,y-b,1,b+3,mix(c,VI,.4));if(hs(i,j+16)>.4)P(x+1,y-b+1,'#fff4a8');if(b>6)P(x+1,y-b+4,'#fff4a8')});
 N(n/3,i=>EB(i*3+hs(i,6)*3-2,Y+3+hs(i,7)*3,6,4,'#6a5080'));
 const sx=rd(n*.79);EB(sx-15,Y-7,30,9,'#fff4ec');R(sx-15,Y-3,30,7,'#e8c0c8');N(15,i=>R(sx-15+i*2,Y-3,1,7,'#fff0e8'));EB(sx-10,Y-6,20,5,'#a86890');EB(sx-8,Y-5,16,3,'#8ab088');
 R(0,Y+7,n,2,'#5e4a80');R(0,Y+9,n,1,q.br)});
// el mantel
const copo=(r,i)=>memo('cop'+r+i,()=>draw(r*3+2,r*2+2,()=>{let [a,b,c]=['#fff6ee','#ffdcd4','#f0b4bc'];EB(0,r*.5,r*1.8,r*1.3,i?b:c);EB(r*.9,r*.3,r*2,r*1.5,b);EB(r*.4,0,r*1.6,r*1.3,a);EB(r*1.5,r*.3,r*1.1,r*.8,a)})),
mantel=(n,a)=>draw(n,a?64:46,()=>{let x0=n*.275,x1=n*.7,c=['#fffaf2','#ffe4da','#fcc4c0'];N(8,i=>{let x=x0+6+(x1-x0-12)*(i+.5+hs(i,71)*.4)/8,l=(a?20:14)*(.5+hs(i,72)*.7),y=a?26:19;N(l,j=>R(x-(1-j/l)*5+sin(j*.4+i)*1.4,y+j,(1-j/l)*10+2,1,j>l*.6?c[2]:c[1]));R(x-2,y,3,l*.7,c[0])});for(let k of [2,1,0])N(30,i=>{let u=i/29,x=x0-1+(x1-x0+2)*u,r=(a?9:6)*(.6+.55*hs(i,k))*(1-.35*abs(u*2-1));EB(x-r*1.3,(a?26:19)-r+k*2.5-(1-(u*2-1)**2)*(a?8:5),r*2.6,r*1.5+2,c[k])});
 R(x0-4,a?26:19,x1-x0+8,a?4:3,c[0]);N(22,i=>{let x=x0+(x1-x0)*i/21,l=(a?6:4)+hs(i,9)*(a?12:8);EB(x-4,a?25:18,9,l,c[1]);EB(x-3,a?24:17,6,l*.7,c[0])})});
// la bruma: dos telones
const bruma=(w,h,q,iz)=>draw(w,h,()=>{let [a,b,c]=q.br2,m=x=>iz?x:w-x,J=8;for(let j=0;j<J;j++){let u=j/(J-1),y=h*(.17+u*.7),L0=w-46+10*sin(1.1+j*1.7)-14*(1-u),K=9;N(K+1,i=>{let o=(i*3)%(K+1),x=o/K*L0-(j%2)*9,r=(15+hs(o,j)*11)*(o===K?.75:1),X=m(x),Y=y+hs(o,j+9)*9;EB(X-r*1.25,Y-r+3,r*2.5,r*2,c);EB(X-r*1.2,Y-r+1,r*2.4,r*1.6,b);EB(X-r*1.02-(iz?1:-1),Y-r,r*2,r*1.15,a);if(o%3===0)R(X-r*.4,Y+r*.1,r*1.1,1,a)})}}),
vela=(q,c)=>draw(15,20,()=>{pg(c,7,0,14,14,7,14);pg(q.n[1],6,3,6,14,0,14);R(1,15,13,2,mix(AZ,q.ve,.2));R(3,17,9,1,mix(NG,q.ve,.3))});
// ballena franca austral
const balle=(q,i)=>draw(80,58,()=>{let v=c=>mix(c,q.ve,.12),n=v('#38405e'),l=v('#5a668c'),b=v('#f6f4ee'),bs=v('#c4ccd8');if(i===2){g.translate(14,0);pg(n,20,30,24,14,14,8,2,10,8,2,18,2,26,8,34,2,44,2,50,10,38,8,28,14,32,30);pg(l,8,3,17,3,24,9,20,7);return}
 const o=i?.75:.42,co=cos(o),se=sin(o),p=(a,c)=>[(i?54:46)-se*c+co*a,58-co*c-se*a],G=(c,...l)=>PG(par(l).map(z=>p(z[0],z[1])),c),B=(a,c,r,k)=>{let [x,y]=p(a,c);EB(x-r,y-r,r*2,r*2,k)};
 G(n,12,-20,13,14,12,30,8,42,2,50,-5,53,-10,48,-13,36,-13,14,-10,-20);G(l,12,-20,13,14,12,30,8,42,3,49,3,42,8,28,8,-20);
 G(b,-10,-20,-13,14,-13,34,-10,40,-3,34,-4,14,-3,-20);for(let k of [-9,-6])L(...p(k,-14),...p(k,30),bs);{let [x,y]=p(-3,34),[x2,y2]=p(-9,45),[x3,y3]=p(1,30);L(x,y,x2,y2,l,2);L(x,y,x3,y3,l,2)}
 for(let [a,c,r] of [[-5,52,2.4],[0,50,2],[4,46,1.6],[-9,48,1.6],[3,36,1.6]])B(a,c,r,b);{let [x,y]=p(3,29);R(x-1,y-1,4,4,b);R(x,y,2,2,NG)}
 G(n,2,18,10,20,26,8,28,0,18,2,6,10);G(l,8,19,25,8,27,2,20,8)});
const splash=(q,i)=>draw(64,22,()=>{let s=i?1:.6;N(26,k=>{let a=PI*(k+.5)/26,r=(8+hs(k,i)*14)*s;EB(32-cos(a)*r*1.5-2,20-sin(a)*r,4,3,k%3?q.br:q.n[1])});R(6,20,52,2,q.br);R(14,18,36,2,q.br)}),
GO=['#.......#|.##...##.|..##.##..|...###...|....#....','.........|...###...|.#######.|##..#..##|.........'],
gav=(f,c)=>memo('g'+f+c,()=>draw(9,5,()=>GO[f].split('|').forEach((l,y)=>[...l].forEach((q,x)=>{if(q==='#')P(x,y,c)})))),
pasa=(v,a,b)=>clamp((v-a)/(b-a),0,1),su=u=>u*u*(3-2*u);
let va=0,uu=-1e9,tt=0;
CDC.lejos=(F,u,av)=>{
 const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
 const alto=H>W?1:0,k=va<.55?pasa(va,.24,.46):1+pasa(va,.62,.86),a=min(1,fl(k)),e=k-a,hz=rd(F-52-alto*24),hc=GY-52-alto*24,id=W+'x'+H,q=LUZ[rd(k)],ab=va>.57,
  capa=(n,f)=>LUZ.map((q,i)=>memo('l'+n+i+id,()=>f(q,i))),
  pone=(c,Q,off,y,cruza)=>{let x0=-((rd(off)%Q+Q)%Q);for(let [cv,al] of [[c[a],cruza?1-e:1],[c[a+1],e]]){if(!cv||al<=0||(cv===c[a]&&e===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)D(cv,x,y)}g.globalAlpha=1};
 pone(capa('cielo',q=>draw(W,H,()=>{GRAD(0,0,W,hc+4,q.ci,q.ci.length*4);R(0,hc+4,W,H,q.ci[q.ci.length-1])})),W,0,0);
 const sx=rd(W*(.8+.13*va)),sy=rd(hz-20-(1-su(pasa(va,.2,.95)))*(hc-20)*.62),r=alto?13:11;
 pone(capa('sol',q=>draw(120,120,()=>{for(let [m,c] of [[46,0],[31,0],[21,1]])EB(60-m,60-m,m*2,m*2,q.so[c]);EB(60-r,60-r,r*2,r*2,q.so[2])})),1e4,60-sx,sy-60,1);
 pone(capa('nubes',(q,i)=>nubes(q,hc-26,i)),PN,u*.02+t*1.4,hz-hc,1);
 const mn=alto?rd(max(W*1.22,240)):rd(max(W,340)+26),mh=alto?112:80,mo=memo('mon'+id,()=>montana(mn,mh,LUZ[2])),ma=memo('man'+id,()=>mantel(mn,alto)),mx=rd((W-mn)/2-(1-va)*24),my=hz-mh-16,
  cs=[0,1,2,3].map(i=>copo([2,3,4,alto?6:5][i],i%2)),
  ba=capa('bahia',bahia),ma2=capa('mar',mar);
 if(!ab)pone(ba,PB,u*.05,hz-44);
 pone(ma2,PO,u*.14+sin(t*.5)*3,hz);
 if(ab){D(mo,mx,my);
 // la cascada de nubes
 const x0=mn*.28,x1=mn*.69,ty=my+10,L0=mh*.44,K=alto?6:8,Q=6;N(K*Q,i=>{let j=i%K,m=(t*(.07+hs(j,51)*.04)+hs(j,52)+fl(i/K)/Q)%1,x=mx+x0+(x1-x0)*((j+.5+hs(j,54)*.5-.25)/K)+sin(m*5+j)*2.5,c=cs[m<.25?3:m<.5?2:m<.78?1:0];D(c,x-c.width/2,ty+m*L0*(.65+hs(j,53)*.6)-3)});
 D(ma,mx,ty-(alto?26:19));
 const cx=mx+mn*.68,cy=ty-1,bx=mx+mn*.74,by=hz-mh*.5;L(cx,cy,bx,by,VI);for(let o of [0,.5]){let m=abs(((t*.06+o)%1)*2-1),X=rd(cx+(bx-cx)*m),Y=rd(cy+(by-cy)*m);P(X,Y+1,'#5a3a70');EB(X-3,Y+2,7,5,o?RO:BL);R(X-3,Y+4,7,1,o?'#8a2f50':'#6a78b0')}
 for(let y=11;y<F-hz+4;y+=2){let n=(4+y*.22+3*sin(y*2.1+t*1.3));R(sx-n+2*sin(y*1.3+t),hz+y,n*2,1,y%3?LUZ[2].br:'#fffbe8')}}
 // la ballena salta cada 11 segundos; de tarde, saluda con la cola
 {let m=(t+8)%11/3,X=rd(W*(alto?.3:.36)),Y=hz+17,ti=rd(k),b=[0,1,2].map(i=>capa('ba'+i,q=>balle(q,i))[ti]),s=[0,1].map(i=>capa('sp'+i,q=>splash(q,i))[ti]);
 if(m<1){let o=sin(m*PI),h=rd(o*(ab?30:50));if(h>1)g.drawImage(b[ab?2:m<.5?0:1],0,0,80,h,X-42+rd(m*14),Y-h,80,h);D(s[m<.14||m>.8?1:0],X-32+rd(m*14),Y-19)}}
 const ve=[BL,'#ffd860','#ff9a7a'].map((c,j)=>capa('ve'+j,q=>vela(q,c))[rd(k)]);[[1.6,.04,6],[-2,.42,9],[1.2,.62,2]].forEach(([v,o,y],j)=>{let m=((t*abs(v)+W*o)%(W+40)+W+40)%(W+40)-20;D(ve[j],v>0?m:W-m,hz+y-14+sin(t*1.3+o*9)*.8)});
  const wb=rd(W*.62+50),hb=mh+(alto?96:66),ci=va<.57?su(pasa(va,.3,.5)):1-su(pasa(va,.62,.84)),B=['i','d'].map((s,j)=>capa('br'+s,q=>bruma(wb,hb,q,!j)));
 if(ci>0)for(let [j,x] of [[0,-wb+(wb-8)*ci],[1,W-(wb-8)*ci]])for(let [i,al] of [[a,1],[a+1,e]])if(al>0&&i<3){g.globalAlpha=al;D(B[j][i],x+sin(t*.4+j)*2,hz-mh-(alto?34:22))}g.globalAlpha=1;
 for(let i=0;i<(alto?7:4);i++){let m=((t*(13+i*3)+i*i*37+i*61)%(W+60))-30,y=(alto?hc*(.42+.36*hs(i,8)):18+i*10)+sin(t*1.1+i*2)*7;D(gav(sin(t*6+i*2)>0?1:0,ab?'#6a4a88':'#5a7aa0'),m,y)}
};
/* vecinos: pingüinos africanos y michis */
const PIN={q:'...kkkkk...,..kkkkkkk..,..ppkwwkk..,.bkekkkwwk.,bbbkkkkwwk.,..kkkkkwwk.,..wwwwwwkk.,..kkkkkkkk.,.kkwwwwkkkk,.kwkwwwwkkk,.wwkwwwkkkk,.wwkwwwkkkk,.wwwwwwkkhk,.wwwwwwkkkk,..wwwwwkkk.,..ww.wwkkkk',
 f:'...kkkkk...,..kkkkkkk..,.kwppkppwk.,.wkekkkekw.,.wkkbbbkkw.,.wwkkbkkww.,..wwwwwww..,.kkkkkkkkk.,kkkwwwwwkkk,kkwkwwwkwkk,kkwkwwwkwkk,kwwkwwwkwwk,.wwwwwwwww.,.wwwwwwwww.,..wwwwwww..,..bbb.bbb..',
 b:'...kkkkk...,..kkkkkkh..,.wwkkkkkww.,.wwkkkkkww.,.kwwkkkwwh.,..kwkkkwh..,.kkkkkkkhh.,kkhkkkkhkhh,kkhkkkkhkhh,kkhkkkkhkhh,kkhkkkkhkhh,kwhkkkkhkwh,.wkkkkkkww.,.wwkkkkkww.,..kkkkkhh..,...kkkkk...'};
const PC={k:'#34304c',h:'#54507a',w:BL,s:'#c8cce0',p:'#ff9ab0',b:'#5a5070',e:ZZ},PR={...PC,k:'#3c2c54',h:'#c07898',w:'#ffe8dc',s:'#d8a8c0',b:'#6a4a6c'};
// x = centro, y = pies. o: d mira a la derecha, g gorro, b bufanda, m mochila, p moño, u paso, s sin pies
const pin=(x,y,k='q',o={})=>{let p=o.c||PC,m=PIN[k].split(','),X=i=>rd(x)-5+(o.d&&k==='q'?10-i:i),Y=rd(y)-16-(o.u?1:0);
 m.forEach((l,j)=>[...l].forEach((c,i)=>{if(c!=='.')P(X(i),Y+j,p[c])}));const B=(i,j,w,h,c)=>R(o.d&&k==='q'?X(i+w-1):X(i),Y+j,w,h,c);
 if(k==='q'&&!o.s){B(o.u?1:2,15,3,1+(o.u?1:0),p.b);B(o.u?6:5,15,3,o.u?2:1,p.b)}
 if(o.b){B(1,6,8,2,o.b);if(k==='b')B(6,8,2,4,o.b);else B(k==='f'?6:7,8,2,4,dk(o.b,.15))}
 if(o.m){B(7,8,4,6,o.m);B(7,8,4,1,lt(o.m,.4))}
 if(o.g){B(2,0,7,2,o.g);B(3,-2,5,2,o.g);B(3,-2,5,1,lt(o.g,.35));if(k!=='b')B(k==='q'?0:1,1,k==='q'?4:9,1,dk(o.g,.25))}
 if(o.p)B(4,-3,3,2,o.p)};
// michi. br: manos
const michi=(x,y,o={})=>{let d=o.d||1,c=o.c||'#e8964a',cl=lt(c,.5),co=mix(c,'#5a4878',.35),h=o.sit?18:22,T=y-h,top=o.top;tl(co,2,x-d*4,y-3,x-d*8,y-5,x-d*9,y-11,x-d*7,y-13);
 if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(let a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
 R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,mix(top||c,'#5a4878',.3));if(top)R(x-4,T+12,9,1,lt(top,.5));else EB(x-1,T+10,5,6,cl);if(o.pant)R(x-4,y-8,9,4,o.pant);
 pg(c,x-6,T+4,x-6,T-3,x-1,T+1);pg(c,x+2,T+1,x+6,T-3,x+6,T+4);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);
 if(o.z){R(e-4,T+5,3,1,INK);R(e+2,T+5,3,1,INK)}else{R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK)}P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
 if(o.gorra){EB(x-5,T-2,11,6,o.gorra);R(d>0?x+2:x-9,T+2,8,1,dk(o.gorra,.2))}
 (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:mix(top||c,'#5a4878',.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const GA=['#e8964a','#7c7690','#f2e2c8','#aaa0ac','#c08a58','#5c5470'];

/* piedras de granito, plantas y madera */
const GR=['#dcd0c0','#c4b8aa','#b0a498','#9c9190','#8a7f88','#746a7a'],GT=mz(GR,'#d8708c',.26);
// redonda, con la luz arriba a la izquierda, apoyada en y
const roca=(x,y,w,h,p=GR,s=1)=>{x=rd(x);y=rd(y);const cx=w/2,cy=h*.56;for(let j=0;j<h;j++){let v=(j-cy)/(j<cy?cy:h-cy+h*.35),m=cx*Math.pow(max(0,1-abs(v)**2.3),.46);let i0=rd(cx-m),c0=null;const b=rd(cx+m);for(let i=i0;i<=b;i++){let c=null;if(i<b){let u=(i-cx)/cx,l=-(u*.62+v*.86)+(hs((i+s*9)>>2,(j+s)>>1)-.5)*.2+sin(i*.21+j*.12+s)*.07;let k=l>.72?0:l>.36?1:l>-.05?2:l>-.4?3:l>-.75?4:5;const q=hs(i+s*31,j);if(q>.965)k=min(5,k+1);else if(q<.02)k=max(0,k-1);c=p[k];if(k<3&&hs((i>>2)+s,(j>>1)+7)>.94)c=mix(c,'#e0b040',.35)}
 if(c!==c0){if(c0)R(x+i0,y-h+j,i-i0,1,c0);c0=c;i0=i}}}
 if(w>26){let X=x+w*(.3+hs(s,1)*.4),Y=y-h*.93;N(rd(h*.5),i=>{P(X,Y,p[4]);P(X+1,Y,p[0]);Y++;X+=hs(i,s)>.62?1:hs(i,s)<.2?-1:0})}R(x+w*.14,y-1,w*.74,1,p[5])};
const mata=(x,y,h=9,p=['#6a8a5a','#88a868','#4c7058'])=>N(9,i=>{let a=(i-4)*.9;L(x+(i-4)*.5,y,x+a*h*.24+(i%2),y-h*(1-abs(i-4)*.08),p[i%3])});
// protea rey: flor grande rosada con corazón blanco. Fynbos: ericas y restios
const prot=(x,y,h,p)=>{L(x,y,x,y-h+4,'#5a7a50',2);for(let [a,b] of [[-5,-5],[6,-7]])pg('#7a9a68',x,y+b+3,x+a,y+b-1,x+a*.6,y+b+3);const Y=y-h;N(9,i=>{let a=(i-4)/4;pg(i%2?p:dk(p,.14),x+a*3-1.5,Y+3,x+a*8,Y-7+abs(a)*5,x+a*3+2,Y+3)});EB(x-3,Y-4,7,7,'#fff0e4');EB(x-1,Y-3,3,4,'#f8c8c0');pg(dk(p,.3),x-4,Y+1,x+5,Y+1,x+1,Y+6)},
fyn=(x,y,n,w,H=12)=>N(n,i=>{let X=x+hs(i,x)*w,h=5+hs(i,x+2)*H,c=['#7a9a68','#5e8060','#a0b070'];L(X,y,X+(hs(i,x+3)-.5)*6,y-h,c[i%3]);const q=i%4;if(q===0){P(X,y-h-1,'#f07898');P(X+1,y-h+1,'#f07898');P(X-1,y-h+2,'#ffb0c0')}else if(q===1)R(X-1,y-h-1,2,2,'#f8d868')}),
TA=['#d8b080','#c89c6c','#b88a5c','#a07650','#7c5a48'],TT=mz(TA,'#d06a88',.24),
somb=(x,y,r,h,a,b)=>{R(x-1,y-h,2,h,'#f4ead8');for(let j=0;j<r*.62;j++){let m=r*rz(1-(1-j/(r*.62))**2);for(let i=-rd(m);i<m;i++){let k=fl((i/m+1)*3.5);P(x+i,y-h-r*.62+j+4,k%2?a:mix(b,'#5a5a8a',i>m*.4?.12:0))}}R(x-r,y-h+4,r*2,1,dk(a,.2));P(x,y-h-r*.62+3,a)},
surf=(x,y,h,c,d,r=0)=>{for(let j=0;j<h;j++){let u=j/h,m=5*Math.pow(sin(PI*clamp(u*.88+.06,0,1)),.55),X=x+(h-j)*r;R(X-m,y-h+j,m*2,1,c);R(X+m-1,y-h+j,1,1,dk(c,.22));R(X-.5,y-h+j,1,1,d);if(abs(u-.35)<.06||abs(u-.72)<.03)R(X-m,y-h+j,m*2,1,d)}},
toalla=(x,y,w,h,a,b)=>{N(rd(h/3),j=>R(x,y+j*3,w,3,j%2?a:b));R(x+w-1,y,1,h,dk(a,.2))};

/* el piso de la playa: arena seca, arena mojada y el agua clarita con vida */
const AR=['#fff6d8','#fbe9c0','#f4e2b8','#e8cf9c','#d4b484','#bc9a78'],
playa=(w,h,p)=>{let og=x=>rd(25+3*sin(x*.031)+1.6*sin(x*.083+1)),ag=['#aeeadc','#7cdcd4','#4cc4cc','#38a8bc','#2c8cb0'];
 for(let x=0;x<w;x++){let m=og(x);R(x,0,1,m-9,p[2]);R(x,m-9,1,9,p[3]);if(x%2)P(x,m-10,p[3]);R(x,m-2,1,4,mix(p[4],p[3],.4));for(let y=m+2;y<h;y++){let f=(y-m)/26+sin(x*PI/50+y*.3)*.1+((x+y)&1)*.09,k=clamp(fl(f),0,4);P(x,y,ag[k])}}
 N(w*.7,i=>{let x=hs(i,1)*w,y=5+hs(i,2)*(og(x)-10);P(x,y,p[i%3?3:0]);if(i%9===0)R(x,y,2,1,p[4])});
 N(w*h/190,i=>{let x=hs(i,3)*w,y=30+hs(i,4)*(h-32),l=4+hs(i,5)*12;if(y>og(x)+6)R(x,y,l,1,mix(i%3?ZZ:ag[4],ag[clamp(fl((y-26)/26),0,4)],i%3?.62:.5))});
 R(0,0,w,1,p[0]);R(0,1,w,2,p[1]);R(0,3,w,1,p[4]);R(0,4,w,1,p[3])};
const estr=(x,y,c)=>{N(5,i=>{let a=-PI/2+i*2*PI/5;L(x,y,x+cos(a)*4.4,y+sin(a)*4.4,c,2)});P(x,y,lt(c,.5));P(x+1,y+1,INK);P(x-1,y+1,INK)},
pez=(x,y,c,d=1)=>{EB(x-4,y-2,9,5,c);pg(c,x-d*3,y,x-d*8,y-3,x-d*8,y+3);P(x+d*2,y-1,INK);R(x-1,y-2,1,4,lt(c,.5))},
kelp=(x,y,h,s=1)=>{let p=['#7a7a3c','#98944a','#5c6438'];N(4,k=>{let X=x+k*4;N(h-k*6,j=>{let q=X+sin(j*.16+k*1.4+s)*2.4;R(q,y-j,2,1,p[k%3]);if(j%8===3+k%3)pg(p[(k+1)%3],q,y-j,q+(k%2?8:-7),y-j-5,q+(k%2?3:-2),y-j+2)})})},
huella=(x,y,c)=>{R(x-1,y-1,3,1,c);P(x,y,c);P(x,y-2,c)};
// nado de un pingüino bajo el agua
const nada=(x,y)=>{let n='#34506c';EB(x-7,y-3,15,7,n);EB(x-6,y,11,4,'#e4f8f4');EB(x-12,y-4,8,6,n);R(x-14,y-2,3,1,n);P(x-10,y-3,ZZ);pg('#2c4460',x,y-1,x+7,y-7,x+4,y);R(x+7,y-1,4,2,n);for(let [a,b] of [[-15,-8],[-12,-11],[-17,-13]])EB(x+a,y+b,3,3,'#e8fffa')};
// la espuma que va y viene
const espuma=(w,b)=>memo('esp',()=>draw(w,20,()=>{for(let x=0;x<w;x++){let y=rd(5+3*sin(x*.031+1)+2*sin(x*.11));R(x,y,1,20-y,b+'70');R(x,y,1,2,ZZ);if(hs(fl(x/3),2)>.4)P(x,y+2,ZZ);if(hs(fl(x/2),3)>.6)P(x,y+4+hs(x,4)*4,'#ffffffc0')}for(let i=0;i<w/16;i++)EB(i*16+hs(i,6)*8,10+hs(i,7)*4,5,3,'#ffffff90')}));

/* CASILLAS (inicio): las casitas de colores y el puesto de guardavidas */
// casilla de playa
const casa=(x,y,c,r,o={})=>{let w=34,h=34,Y=y-7,s=(c,k=.2)=>mix(c,'#5a6a9a',k);c=mix(c,'#cfe8f4',.12);for(let a of [2,15,29]){R(x+a,Y,3,7,'#e8dcc8');R(x+a+2,Y,1,7,'#b8a898')}R(x,Y-h,w,h,c);N(rd(h/4),j=>{R(x,Y-j*4-1,w,1,s(c,.2));R(x,Y-j*4-4,w,1,lt(c,.2))});R(x+w-4,Y-h,4,h,s(c,.24));
 const T=Y-h;for(let j=0;j<17;j++){let m=(j+1)*1.03;R(x+w/2-m,T-17+j,m*2,1,j%4===3?s(c,.2):c)}pg(BL,x-4,T+2,x+w/2,T-18,x+w/2,T-14,x-1,T+4);pg('#dce4ee',x+w+4,T+2,x+w/2,T-18,x+w/2,T-14,x+w+1,T+4);pg(r,x-5,T+1,x+w/2,T-21,x+w/2,T-18,x-3,T+3);pg(s(r,.28),x+w+5,T+1,x+w/2,T-21,x+w/2,T-18,x+w+3,T+3);
 R(x-2,Y-1,w+4,2,BL);R(x-2,Y+1,w+4,1,'#b8b0b8');const px=x+9;R(px-2,Y-28,19,28,BL);if(o.ab){R(px,Y-26,15,26,'#5a5478');o.ab(px+7,Y);R(px-9,Y-26,8,25,s(c,.12));R(px-9,Y-26,8,1,BL);R(px-8,Y-24,6,9,s(c,.3));R(px-8,Y-12,6,9,s(c,.3))}else{let q=o.p||r;R(px,Y-26,15,26,q);R(px+7,Y-26,1,26,dk(q,.25));for(let a of [1,9])for(let b of [-24,-12]){R(px+a,Y+b,5,9,s(q,.16));R(px+a,Y+b,5,1,s(q,.4))}P(px+5,Y-13,AM);P(px+9,Y-13,AM)}
 EB(x+w/2-4,T-10,9,9,BL);txt(''+o.n,x+w/2+1,T-8,NG,1,.5);R(px,y-5,15,2,'#f4e8d4');R(px-2,y-2,19,2,'#e0d0bc')};
let y0b=0;
// el puesto de guardavidas: garita de tablones sobre pilotes, con el parte del agua (siempre helada)
const puesto=(x,y)=>{const m='#f4ead8',s='#cbb6a4',T=y-48,X=x-12,ro=mix(RO,'#cfe8f4',.12),rs=mix(ro,'#5a6a9a',.24);
 R(x-26,T+5,52,43,'#4a6a9428');L(x-24,y-5,x+24,T+9,s,2);L(x+24,y-5,x-24,T+9,s,2);R(x-28,y-17,56,3,m);R(x-28,y-14,56,1,s);for(let a of [-28,-2,24]){R(x+a,T,4,48,m);R(x+a+3,T,1,48,s)}
 // cuelgan: el torpedo, la pizarra y la soga
 R(x-16,T+5,1,5,'#8a7f98');EB(x-20,T+9,9,19,RO);R(x-20,T+15,9,3,BL);R(x-18,T+11,2,3,'#ffb0a0');for(let a of [1,19])R(x+a,T+5,1,5,'#8a7f98');R(x-3,T+9,27,20,TA[2]);R(x-2,T+10,25,18,'#3c6c7c');txt('SEA',x+11,T+12,BL,1,.5);txt('12 C',x+11,T+20,AM,1,.5);
 // escalerita, tarima y baranda
 L(x-46,y,x-35,T,m,2);L(x-38,y,x-28,T,s,2);N(8,i=>R(x-44+i*1.3,y-5-i*5.4,8,2,m));R(x-37,T,73,4,BL);R(x-37,T+4,73,2,s);
 // la garita
 R(X,T-32,42,32,ro);N(8,j=>{R(X,T-j*4-1,42,1,rs);R(X,T-j*4-4,42,1,lt(ro,.2))});R(X+38,T-32,4,32,rs);
 R(X+4,T-23,19,16,BL);R(X+6,T-21,15,12,'#4a5a80');g.save();pin(X+13,T-5,'f',{s:1,b:AM});g.restore();R(X+4,T-9,19,2,BL);R(X+4,T-7,19,1,s);N(4,j=>R(X+4,T-7+j,19,1,j%2?rs:ro));pg(AZ,X+4,T-23,X+23,T-23,X+26,T-17,X+1,T-17);R(X+1,T-17,25,1,BL);
 R(X+27,T-24,11,24,BL);R(X+28,T-23,9,23,AM);R(X+32,T-23,1,23,dk(AM,.2));P(X+30,T-11,NG);
 // techo a dos aguas y cartel
 for(let j=0;j<16;j++)R(X+21-j*1.5,T-48+j,j*3,1,j%4===3?rs:ro);pg(BL,X-6,T-31,X+21,T-51,X+21,T-46,X-3,T-29);pg('#dce4ee',X+48,T-31,X+21,T-51,X+21,T-46,X+45,T-29);pg(AZ,X-7,T-32,X+21,T-54,X+21,T-50,X-5,T-30);pg(mix(AZ,'#5a6a9a',.35),X+49,T-32,X+21,T-54,X+21,T-50,X+47,T-30);
 EB(X+16,T-46,11,11,BL);EB(X+18,T-44,7,7,RO);EB(X+20,T-42,3,3,BL);R(X,T-33,42,9,BL);R(X,T-25,42,1,s);txt('LIFEGUARD',X+21,T-31,'#c83c44',1,.5);
 R(X+21,T-66,1,14,'#8a7f98');pez(X+20,T-65,AM,-1); // la veleta
 for(let a of [-37,-27,-17])R(x+a,T-12,2,12,m);R(x-38,T-13,26,2,BL);R(x-37,T-7,24,1,s)};
CDC.esc.casillas={w:400,
fondo(w){
 const dun=x=>7+3*sin(x*.03)+2*sin(x*.09);for(let x=0;x<w;x++){let h=rd(dun(x)*min(1,(x+4)/14,(w+4-x)/14));R(x,-h,1,h,AR[2]);P(x,-h,AR[0]);if(hs(x,2)>.7)P(x,-h+3+hs(x,3)*4,AR[3])}
 roca(-2,1,44,30,GR,3);roca(34,1,22,15,GR,5);fyn(44,-4,12,46);
 // el cartel de madera con el pingüino pintado
 for(let a of [13,84]){R(a,-86,5,86,TA[2]);R(a+3,-86,2,86,TA[4]);R(a-1,-88,7,3,TA[0])}
 R(4,-82,96,39,TA[4]);R(5,-81,94,37,TA[1]);N(4,j=>{R(5,-81+j*9,94,1,TA[0]);R(5,-73+j*9,94,1,TA[3]);N(6,i=>R(10+hs(i,j)*74,-78+j*9+hs(i,j+4)*3,8,1,TA[2]))});for(let [a,b] of [[9,-79],[96,-79],[9,-47],[96,-47]])P(a,b,TA[4]);
 txt('BOULDERS',33,-76,BL,2);
 txt('BEACH',33,-62,AM,2);EB(8,-74,21,28,mix(TQ,TA[1],.2));g.save();g.translate(19,-47);g.scale(1.5,1.5);pin(0,0,'f',{});g.restore();
 michi(51,-82,{sit:1,c:GA[1],z:1,d:1});
 const C=[[RO,AM],[AM,AZ],[VE,RO],[AZ,'#ffb03c'],['#f07ab0',VE]];
 C.forEach(([c,r],i)=>casa(100+i*41,-3-(i%2),c,r,{n:i+1,ab:i===0?(x,y)=>{for(let [a,b] of [[-3,0],[3,-9]])pin(x+a,y+b-1,'f',{s:1})}:i===1?(x,y)=>{michi(x,y,{c:GA[0],pant:AZ,br:[[-7,8],[7,8]]});toalla(x-7,y-13,14,10,RO,BL)}:i===4?(x,y)=>{pin(x,y-1,'f',{p:RO,b:AM})}:0}));
 // banderines y cormorán secándose las alas
 for(let i=0;i<4;i++){let x0=117+i*41,x1=x0+41;let px=x0;N(9,k=>{let u=k/8,x=x0+41*u,y=-66-(i%2?1-u:u)+rd(9*sin(PI*u));if(k){L(px,y0b,x,y,'#8a7f98');if(k<8)pg([RO,BL,AM,TQ][k%4],x-2,y+1,x+3,y+1,x,y+6)}px=x;y0b=y})}
 {let x=199,y=-64,c='#46466a';pg(c,x-3,y,x+3,y,x+2,y-10,x-1,y-10);pg(c,x-1,y-8,x-12,y-12,x-10,y-3,x-2,y-4);pg(c,x+1,y-8,x+12,y-12,x+10,y-3,x+2,y-4);R(x-1,y-14,2,5,c);R(x-3,y-15,4,2,c);R(x-6,y-14,3,1,AM)}
 roca(262,1,30,14,GR,8);puesto(322,1);
 // tablas de surf
 R(352,-20,42,3,TA[1]);R(352,-20,42,1,TA[0]);for(let a of [354,390])R(a,-24,3,24,TA[3]);[[360,42,TQ,BL],[371,48,'#ff8a5a',AM],[382,40,'#f07ab0',BL]].forEach(([x,h,c,d],i)=>surf(x,0,h,mix(c,'#dff0f4',.1),d,(i-1)*.04+.05));
 roca(386,1,20,18,GR,9);mata(396,0,9)
},
piso(w,h){playa(w,h,AR);
 N(5,i=>{let x=70+i*62;N(5,k=>huella(x+k*6,8+k%2*3,AR[4]))});
 estr(64,19,'#ff8a5a');estr(338,20,'#f07898');
 kelp(28,h,h-58);kelp(205,h,h-64,3);kelp(352,h,h-54,5);pez(92,52,AM);pez(98,64,AM);pez(262,50,'#ff8a5a',-1);pez(322,74,'#f07ab0',-1);nada(164,62);
 {let y=h>120?108:h-8;for(let x=0;x<w;x++){let t=y+rd(3*sin(x*.05)+2*sin(x*.13));R(x,t,1,h-t,mix('#e8cf9c','#38a8bc',.35));P(x,t,'#c8ecd8')}} // el fondo
 // las piedras que cierran a los costados
 for(let [x,s] of [[-3,1],[w-21,2]]){let y=4;N(5,i=>{let H=26+hs(i,s)*12;roca(x+hs(i,s+4)*3-1,y+H,25-hs(i,s+2)*4,H,mz(GR,'#3a9ab0',clamp((y-22)/160,0,.5)),i+s*7);y+=H-5})}R(0,0,w,1,AR[0]);R(0,1,w,2,AR[1]);R(0,3,w,1,AR[4])
},
vivo(w,t){
 D(espuma(w-6,'#8ae0d8'),0,17+rd(4*sin(t*.9)));
 // el guardavidas toca el silbato
 {const f=fl(t*5)%4,s=(t%4)<1.2?1:0;D(memo('gua'+s,()=>draw(26,22,()=>{pin(13,21,'q',{g:RO,b:AM});if(s){R(5,11,4,3,RO);P(6,11,BL)}else{R(9,14,1,3,NG);R(8,16,3,3,RO)}})),291,-68);if(s)N(3,i=>{const r=2+i*4+f;R(291-r,-60-i*3,2,1,NG);R(291-r,-56+i*2,2,1,NG)})}
 R(290,-98,2,98,'#f4ead8');D(memo('ban'+fl(t*5)%3,()=>{let k=fl(t*5)%3;return draw(22,16,()=>{for(let x=0;x<20;x++){let y=1+rd(1.6*sin(x*.5-k*2.1)*x/12);R(x,y,1,6,RO);R(x,y+6,1,6,AM)}})}),269+0,-98);
 const j=fl(t*3)%2;D(memo('ab',()=>draw(34,34,()=>{somb(17,33,15,24,TQ,BL)})),46,-33);
 D(memo('sol'+j,()=>draw(30,20,()=>{g.translate(0,7);R(0,10,30,2,AM);R(0,10,30,1,BL);michi(15,12,{sit:1,c:GA[4],z:1,pant:AZ});R(10,1,11,3,NG)})),42,-18);
 const s=abs(sin(t*3.2));D(memo('pato',()=>draw(30,32,()=>{michi(15,30,{c:GA[2],pant:RO,br:[[-10,4],[10,4]]});EB(3,17,24,9,AZ);N(4,i=>R(5+i*6,18,3,7,BL));EB(9,18,12,3,'#2a5a90')})),268,-32-rd(s*7))
},
// el carrito de helados de pescado
piezas:[{x:168,pl:[[0,76,30],[36,76,54]],f:()=>S(76,54,()=>{
 R(40,3,3,24,'#c8d4e4');R(71,3,3,24,'#c8d4e4');R(43,8,28,17,'#4a5a80');R(43,8,28,2,'#38446a');pin(57,28,'f',{s:1,g:BL,b:RO});
 R(0,24,76,28,TQ);for(let i=0;i<38;i++)if(i%4<2)R(i*2,29,2,16,'#6ad4d4');R(0,24,76,2,CREAM);R(0,26,76,2,'#2a90a0');R(0,45,76,3,'#2a90a0');
 R(36,0,40,2,CREAM);N(5,i=>{R(36+i*8,2,8,5,i%2?BL:RO);EB(36+i*8,4,8,5,i%2?BL:RO)});
 R(5,31,36,11,BL);txt('FISH ICE',23,34,'#d83a4a',1,.5);for(let a of [50,60,70]){pg('#e0a050',a-3,37,a+3,37,a,44);EB(a-4,30,8,8,['#ff9ab0','#a8e0f0','#fff0b0'][(a-50)/10]);pg('#6a8ab0',a-1,31,a+3,26,a-4,26)}
 EB(8,43,12,11,NG);EB(11,46,6,5,'#c8d4e4');EB(56,43,12,11,NG);EB(59,46,6,5,'#c8d4e4');R(24,48,28,6,'#2a90a0')})}],
obst:[
 // heladera de playa con colas de sardina
 {b:'st',x:142,f:()=>S(20,14,()=>{pg('#8ab8e0',4,5,2,0,8,0,7,5);pg('#8ab8e0',11,5,10,0,16,1,14,5);R(0,5,20,9,'#ff5a4a');R(0,4,20,3,BL);R(1,8,18,1,'#ff9a80');R(6,8,8,4,BL);pez(10,10,AZ);R(0,12,20,2,'#c03a3a')})},
 // pingüino con patito inflable
 {b:'wk',n:2,fps:6,v:26,x:276,f:i=>memo('wk'+i,()=>S(20,20,()=>{pin(10,19,'q',{u:i,g:RO});EB(1,10,18,7,AM);EB(3,11,13,2,'#ffe890');EB(-1,5,7,7,AM);R(-1,8,2,2,'#ff7a2c');P(2,7,INK)}))},
 // salvavidas
 {b:'rl',n:8,v:34,x:372,f:i=>memo('salv',()=>giro(8,(u,v,rr)=>rr<12?null:(Math.atan2(v,u)+PI)/(PI/4)%2<1?(u>0&&v>0?AM:RO):BL))[i]}]};
/* TAFEL (final): el cine de la montaña */
const T5=['#ffe8d0',...TT];
// pasarela de madera sobre granito; con cuevitas de vecinos
const pasar=(w,h,cu)=>{R(0,0,w,h,'#54406c');for(let j=0;j<fl(h/24)+1;j++)N(rd(w/40),i=>{let H=34+hs(i,j+3)*8,W0=40+hs(i,j+5)*16,x=i*40+(j%2)*20,y=34+j*24;for(let d of [-w,0,w])if(x+d<w&&x+d+W0>0)roca(x+d,y,W0,H,mz(GT,'#54406c',min(.62,.16+j*.1)),i+j*5+1)});
 N(w/3,i=>{let x=hs(i,8)*w,y=20+hs(i,9)*(h-20);if(i%7===0){mata(x,y,7,['#5c7a64','#7a946c','#4a5c5c'])}});
 R(0,0,w,14,T5[4]);R(0,10,w,4,T5[5]);for(let x=0;x<w;x+=8){let c=T5[2+fl(hs(x,1)*2)];R(x,3,7,7,c);R(x,3,7,1,lt(c,.3));P(x+3,6,T5[5])}R(0,0,w,1,'#fff6e0');R(0,1,w,1,T5[0]);R(0,2,w,1,T5[1]);R(0,14,w,2,'#3c2c5480');
 for(let x=20;x<w;x+=48){R(x,10,6,h-10,T5[3]);R(x+4,10,2,h-10,T5[5]);R(x,10,2,h-10,T5[2]);R(x-3,10,12,4,T5[4]);N(h/18,j=>R(x+1,26+j*18,2,5,T5[4]))}
 for(let [x,y,f] of cu){EB(x-28,y-22,56,34,T5[5]);EB(x-26,y-20,52,31,'#3a2a50');EB(x-20,y-18,40,24,'#6a4460');EB(x-9,y-17,18,14,'#a86a68');R(x-1,y-20,1,5,'#3a2a50');EB(x-3,y-16,6,5,'#ffe8a0');R(x-22,y+7,44,3,T5[3]);f(x,y+7)}};
const atras=(x,y,o)=>pin(x,y,'b',{c:PR,...o});
// el árbol de plata, que solo crece en la Table Mountain
const plata=(x,y)=>{const p=['#eef6ea','#b4ccc0','#84a09e','#5e6e84'];tl('#6a4a68',7,x,y,x+1,y-26,x-2,y-52);tl('#a87888',4,x-1,y,x,y-26,x-3,y-52);tl('#6a4a68',4,x+1,y-24,x+13,y-40);tl('#6a4a68',4,x,y-28,x-15,y-42);N(7,i=>R(x-2+i%2*2,y-4-i*6,3,1,'#7c5470'));pg('#6a4a68',x-4,y,x+5,y,x+1,y-8);
 [[0,-52,20,3],[-17,-44,13,2],[17,-43,13,3],[-13,-60,14,1],[13,-62,14,2],[0,-74,14,1],[-3,-87,8,0],[2,-60,12,0],[-19,-50,8,0],[14,-52,7,1]].forEach(([a,b,r,k],n)=>N(r*7,i=>{const f=hs(i,n)*2*PI,m=rz(hs(i,n+20))*r,X=x+a+cos(f)*m,Y=y+b+sin(f)*m*.75,q=clamp(k+rd(cos(f-.7)*m/r*1.4),0,3);L(X,Y,X+(X-x)*.12,Y-5,p[q],2);if(i%9===0)P(X,Y-5,p[0])}));N(3,i=>EB(x-13+i*12,y-60-hs(i,33)*20,3,4,'#d8a4a0'))};
// el caracal, el gato salvaje de la montaña, con su pochoclo
const caracal=(x,y)=>{const c='#dc8c5c',s='#a85e58',l='#ffe0c0',n='#4a3450';tl(s,2,x+5,y-2,x+10,y-3,x+11,y-7);EB(x-6,y-11,13,11,c);EB(x-3,y-9,7,8,l);R(x-5,y-2,4,2,c);R(x+2,y-2,4,2,c);
 for(const d of [-1,1]){pg(c,x+d*5,y-13,x+d*6,y-20,x+d,y-16);L(x+d*5,y-19,x+d*7,y-22,n)}EB(x-6,y-18,13,10,c);EB(x-3,y-13,7,5,l);for(const a of [-4,2]){R(x+a,y-15,3,3,AM);R(x+a+1,y-15,1,3,n)}R(x,y-12,1,1,'#c8506a');P(x-1,y-10,n);P(x+1,y-10,n);R(x-1,y-18,1,2,s);R(x+1,y-18,1,2,s);
 pg(BL,x-3,y-7,x+4,y-7,x+3,y,x-2,y);R(x-1,y-6,1,6,RO);R(x+2,y-6,1,6,RO);N(4,i=>R(x-3+i*2,y-9+i%2,2,2,i%2?'#fff4d0':'#ffd884'));R(x-5,y-6,2,2,s);R(x+4,y-6,2,2,s)};
const pocho=(x,y,r)=>N(r,i=>{let u=(i+.5)/r*2-1;EB(x+u*r-3,y-3-(1-u*u)*4+(i%2)*2,6,6,i%3?'#fff4d0':'#ffd884')}),
tres=(x,y,d)=>{R(x-5+d,y-13,11,1,BL);R(x-5+d,y-13,5,4,BL);R(x+1+d,y-13,5,4,BL);R(x-4+d,y-12,3,2,RO);R(x+2+d,y-12,3,2,'#4ac0d8')},
pich=(x,y,f)=>{EB(x-4,y-8,9,9,'#a894ac');EB(x-3,y-12,7,6,'#bca8bc');if(f){P(x-1,y-10,INK);P(x+2,y-10,INK);R(x,y-9,2,1,VI)}},
Y4=-44,
E4=CDC.esc.tafel={w:420,perfil:[[64,44,96,4]],
fondo(w){let y=x=>-rd(perfilE(E4,x));
 roca(-3,1,34,22,GT,2);roca(50,1,40,34,GT,4);roca(74,-14,54,38,GT,7);roca(112,-34,50,30,GT,3);roca(4,1,64,22,GT,13);plata(26,-15);roca(-6,1,34,17,GT,8);prot(8,-12,14,'#f0809c');fyn(28,-16,10,30,9);caracal(50,-17);
 // lamparitas del árbol a la cartelera
 for(let i=0;i<46;i++){const u=i/45,X=rd(38+u*46),Y=rd(-76-u*26+10*sin(PI*u));P(X,Y,T5[5]);if(i%8===4){R(X,Y+1,2,3,['#ffd884','#ff9ab0','#fff0b0'][(i>>3)%3]);P(X,Y+1,BL)}}
 for(let x of [84,97,140,155])prot(x,y(x)+1,17+x%5,x%2?'#f0809c':'#ff9a8a');fyn(70,-12,16,26,14);fyn(112,-32,14,26,14);
 // la cartelera
 for(let a of [92,151]){R(a,-112,4,112+y(a),T5[3]);R(a+3,-112,1,112+y(a),T5[5])}R(83,-113,82,35,T5[5]);R(84,-112,80,33,'#5a3a6c');N(14,i=>{for(let Y of [-111,-81])R(87+i*5.6,Y,2,2,i%2?'#fff0b0':AM)});txt('NOW SHOWING',124,-106,'#ffd884',1,.5);txt('TABLE MOUNTAIN',124,-97,BL,1,.5);txt('FREE FOR ALL',124,-88,'#ff9ab0',1,.5);atras(124,-113,{g:RO});
 // baranda de soga del mirador
 for(let x=170;x<w-20;x+=31){R(x,Y4-17,3,17,T5[3]);R(x-1,Y4-18,5,2,T5[1])}for(let x=170;x<w-26;x++){let u=((x-170)%31)/31;P(x,Y4-14+4*sin(PI*u),T5[1]);P(x,Y4-7+3*sin(PI*u),T5[2])}
 // las tribunas de granito, tres filas
 roca(168,Y4+1,128,43,GT,6);roca(280,Y4+1,40,22,GT,2);
 const F=[{b:AM},{g:RO},{},{p:'#ff7a9a'},{b:'#4ac0d8'},{},{g:AM}];F.slice(0,6).forEach((o,i)=>{if(i!==3)atras(188+i*17,Y4-39-(i===2||i===3?2:i===0||i===5?-3:0),o)});
 pin(239,Y4-41,'f',{c:PR,s:1});tres(239,Y4-41,0); // el de los lentes, que se dio vuelta
 roca(162,Y4+1,74,25,GT,11);roca(226,Y4+1,74,25,GT,12);[{g:VE},{},{b:RO},{b:'#c88aff'},{},{p:AM},{g:'#4ac0d8'},{}].forEach((o,i)=>atras(176+i*16,Y4-21-(i%3===1?1:0),o));
 N(2,k=>{let x=170+k*62;R(x,Y4-7,56,3,T5[1]);R(x,Y4-5,56,1,T5[3]);for(let a of [4,48])R(x+a,Y4-4,4,4,T5[4])});[{b:VE},{g:'#ff8ab0'},{},{b:AM},{},{g:RO},{}].forEach((o,i)=>{if(i!==2)atras(178+i*17+(i>2?3:0),Y4-6,o)});
 atras(214,Y4-6,{b:'#ff8a5a'});pich(214,Y4-19);
 roca(392,Y4+1,30,20,GT,9);atras(402,Y4-17,{b:RO});atras(411,Y4-17,{p:'#ff7a9a'});R(403,Y4-26,7,2,PR.k);
 fyn(388,Y4,6,14,7)},
piso(w,h){pasar(w,h,[[52,84,(x,y)=>{pin(x-8,y,'q',{c:PR,d:1,b:RO});pin(x+9,y,'q',{c:PR,g:AM})}],[250,78,(x,y)=>{N(3,i=>pich(x-11+i*10,y,1))}]])},
vivo(w,t){
 // pochoclos que saltan a la boca del caracal
 N(3,i=>{const m=(t*.7+i/3)%1;R(50+(i-1)*5*(1-m),-26-sin(m*PI*.7)*9,2,2,i?'#fff4d0':'#ffd884')});
 const q=fl(t*4)%14;R(86.5+q*5.6,-112,3,4,'#fffbe0');R(86.5+(13-q)*5.6,-82,3,4,'#fffbe0');
 // el michi fotógrafo
 const f=(t%3.2)<.12;D(memo('fot',()=>draw(38,32,()=>{michi(10,31,{c:GA[0],top:'#4a80b8',gorra:'#ffd884',br:[[8,10],[12,13]]});for(let a of [-7,0,7])L(28,16,28+a,30,T5[5]);R(22,9,12,8,NG);R(33,11,4,5,'#6a6088');R(24,7,5,2,NG);R(23,10,3,2,RO)})),298,Y4-31);if(f){EB(329,Y4-26,12,12,'#fffbe8a0');R(327,Y4-21,16,1,BL);R(334,Y4-28,1,16,BL)}
 N(2,i=>{let m=(t*.35+i/2)%1;D(memo('cor',()=>draw(7,6,()=>{R(1,0,2,1,RO);R(4,0,2,1,RO);R(0,1,7,2,RO);R(1,3,5,1,RO);R(2,4,3,1,RO);P(3,5,RO);P(1,1,'#ffc0c0')})),403+3*sin(m*7+i),Y4-40-m*22)});
 {let m=(t*.5)%1;txt('Z',255+m*6,Y4-24-m*12,BL)}
 if(t%6<1.8)D(memo('shh',()=>draw(19,13,()=>{EB(0,0,19,10,BL);pg(BL,5,8,9,8,4,13);txt('SHH',10,3,'#5a3a6c',1,.5)})),244,Y4-72)},
// el carrito de pochoclo
piezas:[{x:334,pl:[[0,60,28],[26,60,52]],f:()=>S(60,52,()=>{
 R(26,0,34,3,RO);R(26,0,34,2,CREAM);N(5,i=>EB(26+i*7,2,7,5,i%2?BL:RO));R(28,6,30,18,'#ffe8a8');R(28,6,30,2,'#e0a868');EB(29,13,28,14,'#fff4d0');N(16,i=>R(30+hs(i,1)*24,14+hs(i,2)*8,2,2,i%2?'#ffc85a':BL));R(28,6,2,18,'#d83a4a');R(56,6,2,18,'#d83a4a');EB(40,8,8,5,'#8a7f98');
 R(0,24,60,22,RO);N(7,i=>R(4+i*8,28,4,16,BL));R(0,24,60,2,CREAM);R(0,26,60,2,'#a82a4a');R(0,44,60,3,'#a82a4a');R(9,30,42,10,AM);txt('POPCORN',30,33,'#8a2040',1,.5);for(let a of [6,42]){EB(a,40,12,12,INK);EB(a+2,42,8,8,AM);R(a+5,42,2,8,INK);R(a+2,45,8,2,INK)}})}],
obst:[
 {b:'st',x:270,f:()=>S(14,16,()=>{pocho(7,4,7);pg(BL,0,5,14,5,12,16,2,16);N(3,i=>pg('#ff3a4a',i*5,5,i*5+2.5,5,i*3.4+4.4,16,i*3.4+2.6,16));R(0,5,14,1,AM)})},
 // el que llega tarde: bufanda, mochila y lentes 3D
 {b:'wk',n:2,fps:6,v:26,x:206,f:i=>memo('tar'+i,()=>S(18,17,()=>{pin(7,16,'q',{u:i,b:AM,m:'#2f8ae0'});R(1,3,7,3,BL);R(2,4,2,1,RO);R(5,4,2,1,'#2ac0f0')}))},
 // gaviota que se lleva el pochoclo
 {b:'fl',n:2,fps:6,v:52,y:[8,9],amp:1,x:120,f:i=>memo('gao'+i,()=>S(24,17,()=>{EB(6,6,14,7,BL);pg('#8a9ac8',10,8,i?22:20,i?14:0,16,8);pg('#5a6aa0',i?20:18,i?13:1,i?23:20,i?15:-1,i?18:16,i?12:4);pg(BL,18,8,24,6,24,11);EB(3,3,8,8,BL);R(5,5,2,2,INK);R(0,7,4,2,'#ff7a2c');R(8,9,3,3,'#ff3a5a');pg('#ff3a4a',-1,10,4,10,3,15,0,15);EB(-1,8,5,4,'#ffd884')}))}]};

/* COLA: la pasarela sigue entre proteas */
CDC.esc.cola={w:240,
fondo(w){
 roca(16,1,48,20,GT,3);roca(150,1,56,24,GT,5);roca(196,1,30,14,GT,8);
 for(let x=0;x<w;x+=30){R(x+12,-17,3,17,T5[3]);R(x+11,-18,5,2,T5[1])}for(let x=0;x<w;x++){let u=((x+17)%30)/30;P(x,-14+4*sin(PI*u),T5[1]);P(x,-7+3*sin(PI*u),T5[2])}
 R(88,-46,3,46,T5[3]);R(112,-46,3,46,T5[3]);R(70,-58,64,26,BL);R(71,-57,62,24,AM);R(72,-56,60,22,'#5a3a6c');txt('PENGUIN',102,-52,BL,1,.5);txt('CROSSING',102,-44,AM,1,.5);
 atras(32,-18,{b:AM});atras(42,-19,{});atras(172,-22,{g:RO});atras(182,-22,{});pich(192,-20);
 for(let [x,h] of [[8,20],[72,17],[128,19],[142,24],[218,21],[230,16]])prot(x,1,h,x%4?'#f0809c':'#ff9a8a');fyn(46,0,12,22);fyn(108,0,12,16);fyn(202,0,12,22)},
piso(w,h){pasar(w,h,[[118,82,(x,y)=>{pin(x-7,y,'q',{c:PR,d:1});pin(x+8,y,'q',{c:PR,b:'#4ac0d8'})}]]);N(9,i=>huella(8+i*26,8-(i%2)*2,T5[5]))},
vivo(w,t){N(3,i=>{let f=fl(t*7+i)%2;D(memo('mar'+f+i,()=>draw(7,6,()=>{let c=[AM,'#ff8a5a','#fff0f0'][i];pg(c,3,3,f?1:0,0,3,2);R(f?2:0,1,f?1:3,4,c);R(4,1,f?1:3,4,c);R(3,1,1,4,NG)})),24+i*68+9*sin(t*.8+i*2),-22-i*3+5*sin(t*1.4+i))})}};
}
/* Ciudad del Cabo b: la colonia de nidos (colonia), las piedras redondas (rocas) y el club del barco encallado (naufragio) */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),pose=(k,w,h,f)=>memo(k,()=>draw(w,h,f));
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+7.3)*43758.5453;return q-fl(q)},N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach(f);
const ZZ='#fffaf0',NE='#2e2a3e',BP='#f6f7fb',BS='#c6cede',RO='#f08a9a',PI2='#4c4658',TQ='#3ab8c0',T2='#8ae0d8',T3='#2a8a9c',AR='#f4e2b8',AS='#e0c48c',RJ='#e8564c',AM='#ffc83c',AZ='#3a7ad0',VE='#4caa6a',GR=['#e2d8c8','#cfc4b4','#b8ac9e','#a2968e','#8a7f88','#726878'],MA='#a07850',MS='#6e5048',MC='#c89c68',LI='#d8a048',FY=['#7a9468','#98ac7c','#5c7c64'];
const sh=(c,k=.24)=>mix(c,'#5a5080',k),ai=(c,k=.2)=>mix(c,'#b8e4ec',k);
const esp=(d,x,f)=>{if(d<0){g.save();g.translate(x*2+1,0);g.scale(-1,1);f();g.restore()}else f()}; // espejado alrededor de x
const cart=(s,x,y,c=ZZ,f=NE,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.6));R(a,y,w,5*k+6,c);R(a,y,w,1,lt(c,.5));txt(s,x,y+3,f,k,.5)};
const velo=(x,w,y,h)=>N(4,i=>R(x-i*4,y-h-i*4,w+i*8,h+i*4,'#dff4f00e'));
/* ---------- granito: redondo, pulido por el mar, con grietas y liquen ---------- */
const roca=(x,y,w,h,s=1,o={})=>{const e=o.e||2.5;x=rd(x);y=rd(y);const H2=h*(o.b||1.28),k=o.k||0;for(let j=0;j<h;j++){const v=(j+.5)/H2*2-1;for(let i=0;i<w;i++){const u=(i+.5)/w*2-1,a=Math.atan2(v,u),q=(abs(u)**e+abs(v)**e)**(1/e)*(1+.03*sin(a*3+s*2)+.02*sin(a*5+s));if(q>1)continue;
 let l=(u*.62+v*.95)*q**1.2+.12*sin(u*4+v*3+s)+(hs(i>>1,j+s)-.5)*.12;let n=l*2.3+2.1;n=fl(n)+((n%1+1)%1>.5+((i+j)&1)*.3?1:0);let c=GR[clamp(n,0,5)];
 const g1=abs(u-(-.25+.12*sin(v*5+s)+hs(s)*.5)),g2=abs(v-(.1*sin(u*5+s)+hs(s,2)*.6-.4));if(g1<.9/w&&v>-.75&&v<.35)c=GR[5];else if(g1<2.6/w&&v>-.7&&v<.35)c=GR[clamp(n-1,0,5)];if(g2<.9/h&&u>.05&&u<.8)c=GR[5];
 const z=sin(i*.21+s)*sin(j*.27+s*2)+.5*sin(i*.5+j*.4);if(z>1.08&&v<.1)c=mix(c,LI,.55);else if(hs(i,j*3+s)>.975)c=GR[clamp(n+1,0,5)];if(o.m&&j>h-o.m)c=mix(c,'#4a5868',.4);P(x+i,y-h+j,k?ai(c,k):c)}}};
const mata=(x,y,r,s=1,fl2)=>{N(rd(r*4),i=>{const a=PI*hs(i,s),l=r*(.55+.45*hs(i,s+1));L(x+(hs(i,s+2)-.5)*r,y-1,x+cos(a)*l*1.2,y-sin(a)*l,FY[i%3])});if(fl2)N(rd(r/2),i=>{const a=PI*(.15+.7*hs(i,s+5));R(x+cos(a)*r,y-sin(a)*r*.95-1,2,2,fl2)})};
const protea=(x,y,h)=>{L(x,y,x,y-h,FY[2]);L(x,y-h*.4,x-4,y-h*.7,FY[1],2);L(x,y-h*.3,x+4,y-h*.6,FY[0],2);EB(x-4,y-h-6,10,10,'#e07890');pg('#f0a0b0',x-5,y-h-6,x-2,y-h,x+3,y-h,x+6,y-h-6,x+3,y-h-3,x+1,y-h-8,x-1,y-h-3);EB(x-2,y-h-6,5,5,'#ffe4d0')};
/* ---------- pingüino africano: antifaz, mancha rosa y banda en el pecho. x = centro, y = piso ---------- */
const PM=['.....KKKKK.....','....KKKKKKK....','...KRRWWWWKK...','...KRKKKWWWK...','..BBKoKKKWWK...','.BBBKKKKKWWK...','....KKKKWWWK...','....KKKWWWKK...','....sWWWWKKKK..','...sWWKKKKKKK..','...sWKWWWWKKK..','...sWKWWWWWKK..','...sKWWkWWWKK..','...sKWWWWkWKK..','...sWWWWWWWKK..','....sWWWWWKK...'],PC={K:NE,W:BP,R:RO,B:PI2,s:BS,k:'#8a8a9c'};
const ping=(x,y,o={})=>esp(o.d||1,x,()=>{const X=x-7,h=o.hoy?-1:0,T=y-17-h,p=o.p||0,br=o.br||[[-6,-4],[7,-4]];if(o.mo){R(x+4,y-10,6,8,o.mo);R(x+4,y-10,6,2,lt(o.mo,.3));R(x+6,y-6,3,3,AM)}
 L(x+4,y-9,x+br[1][0],y+br[1][1],NE,2);F(PM,(l,j)=>{for(let i=0;i<15;i++){const c=l[i];if(c==='o')P(X+i,T+j,o.zz?'#6a6478':ZZ);else if(c!=='.')P(X+i,T+j,PC[c])}});
 if(!o.sf){R(x-4+(p===1?-1:0),y-1-(p===2?1:0),4,1,PI2);R(x+(p===2?1:0),y-1-(p===1?1:0),4,1,PI2)}L(x-4,y-9,x+br[0][0],y+br[0][1],NE,o.fw||1);
 if(o.go){EB(x-4,T-3,8,7,o.go);R(x-4,T+1,9,2,lt(o.go,.45));R(x-1,T-3,3,2,ZZ)}if(o.bu){R(x-4,y-10,9,2,o.bu);R(x+2,y-9,2,6,sh(o.bu,.2))}if(o.pa){R(x-7,T+1,14,1,'#f0d080');EB(x-4,T-3,8,5,'#f0d080');R(x-4,T,8,1,o.pa)}if(o.ca){R(x-5,T-3,10,4,ZZ);R(x-4,T+1,9,1,AZ);R(x-7,T+1,4,1,NE);P(x-1,T-1,AM)}if(o.pu){EB(x-4,T-2,9,5,o.pu);N(3,i=>P(x-2+i*2,T-(i%2),ZZ));R(x+4,T+2,2,3,o.pu)}if(o.mn){R(x-2,T-3,3,2,o.mn);R(x-4,T-4,2,4,o.mn);R(x+1,T-4,2,4,o.mn)}if(o.de){R(x-3,y-8,7,7,o.de);R(x-2,y-6,5,1,lt(o.de,.5))}if(o.an){R(x-5,T+3,4,3,o.an);R(x-1,T+4,5,1,o.an);P(x-4,T+3,ZZ)}
 if(o.fo){R(x-9,y-7,18,4,o.fo);for(let i=0;i<3;i++)R(x-8+i*6,y-7,3,4,ZZ);R(x-9,y-4,18,1,sh(o.fo,.3))}});
const pich=(x,y,d=1,c='#a094a0')=>esp(d,x,()=>{EB(x-4,y-8,9,8,c);EB(x-3,y-6,6,5,'#dcd0cc');EB(x-4,y-12,8,7,c);EB(x-4,y-10,5,4,'#dcd0cc');R(x-6,y-9,3,1,PI2);R(x-2,y-10,2,2,NE);P(x-2,y-10,ZZ);R(x+3,y-6,2,3,sh(c,.3));P(x+1,y-11,lt(c,.4));R(x-3,y-1,2,1,PI2);R(x+1,y-1,2,1,PI2)});
const huevo=(x,y,r=3)=>{EB(x-r,y-r*2.4,r*2,r*2.4,'#f8ecd8');EB(x-r*.1,y-r*1.7,r,r*1.5,'#e4d0bc');R(x-r*.5,y-r*1.9,2,2,ZZ)};
const sard=(x,y,d=1,c='#7ab0d0')=>{EB(x-5,y-2,10,4,c);R(x-4,y,8,1,'#e4f0f4');pg(c,x+4*d,y,x+8*d,y-3,x+8*d,y+3);P(x-3*d,y-1,NE)};
const gav=(x,y,d=1)=>esp(d,x,()=>{EB(x-6,y-9,13,7,ZZ);pg('#4a4a5c',x-2,y-9,x+11,y-5,x+8,y-3,x-1,y-4);EB(x-9,y-13,8,7,ZZ);R(x-12,y-9,4,2,AM);P(x-10,y-8,RJ);P(x-7,y-11,NE);L(x-1,y-3,x-1,y-1,LI);L(x+2,y-3,x+2,y-1,LI)});
const dass=(x,y,d=1,o={})=>esp(d,x,()=>{const c=o.c||'#9c7858',cl=lt(c,.35);EB(x-5,y-7,13,7,c);EB(x-3,y-3,10,3,cl);EB(x-9,y-8,8,7,c);EB(x-9,y-5,4,4,cl);EB(x-5,y-9,3,3,sh(c));P(x-9,y-5,NE);if(o.an){R(x-9,y-7,5,2,NE);P(x-8,y-7,TQ)}else R(x-7,y-7,2,o.zz?1:2,NE);R(x-5,y-1,2,1,sh(c,.4));R(x+3,y-1,2,1,sh(c,.4))});
/* ---------- el suelo: arena seca, arena mojada y piedra; con cuevitas ---------- */
const caracol=(x,y,i)=>{const c=['#f8d0c0','#fff4e0','#e8a8a0','#d8c0d0'][i%4];if(i%3===0){pg(c,x-4,y,x,y-6,x+4,y);N(3,k=>L(x,y,x-3+k*3,y-4+(k%2?-1:0),sh(c,.25)))}else if(i%3===1){EB(x-3,y-4,7,5,c);EB(x-1,y-3,3,3,sh(c,.3))}else{L(x-4,y,x+4,y-1,c,2);P(x+1,y-1,sh(c,.4))}};
const estrella=(x,y,r,c)=>{N(5,i=>{const a=-PI/2+i*PI*.4,X=x+cos(a)*r,Y=y+sin(a)*r;tl(c,max(2,rd(r*.42)),x,y,X,Y);P(X,Y,lt(c,.4));P((x+X)/2,(y+Y)/2,lt(c,.5))});EB(x-r*.4,y-r*.4,r*.8,r*.8,c)};
const arena=(w,h,s)=>{const co=[AR,'#ecd4a2',AS,'#c8a87c','#a88c74'],on=[0,17,40,66,96];for(let x=0;x<w;x++)for(let y=0;y<h;y++){const e=sin(x/w*PI),v=y+e*(3*sin(x*.05+s)+1.5*sin(x*.17));let k=0;while(k<4&&v>on[k+1])k++;let c=co[k];const q=hs(x,y+s*9);if(k<4&&on[k+1]-v<3&&(x+y)&1)c=co[k+1];if(q>.965)c=dk(c,.13);else if(q<.03)c=lt(c,.4);else if(sin(v*.75+sin(x*.045+k)*2.4)>.93&&hs(x>>4,k*7+(v>>3))>.35)c=dk(c,.07);P(x,y,c)}
 N(rd(w*h/3600),i=>{const x=8+hs(i,s)*(w-16),y=104+hs(i,s+2)*(h-110);if(y>100&&h>110)roca(x-12,y+12,18+hs(i,s+4)*22,11+hs(i,s+5)*9,i+s,{b:1})});N(rd(w/19),i=>caracol(rd(9+i*19+hs(i,s)*8),rd(15+hs(i,s+7)*80),i));R(0,0,w,1,ZZ);R(0,1,w,1,'#fff0cc');R(0,2,w,1,'#f8e4b4');R(0,3,w,1,'#cfae7c');for(let i=0;i<w;i+=7)if(hs(i,s)>.4)R(i,4,4,1,'#dcc08c')};
const cueva=(x,y,w,h,f)=>{EB(x-3,y-3,w+6,h+6,'#fbecc4');EB(x-1,y-2,w+2,h+4,'#b8906c');EB(x,y,w,h,'#7c5c58');EB(x+2,y+3,w-4,h-4,'#a07c68');EB(x+w*.2,y+4,w*.6,h*.6,'#b08c74');const b=y+rd(h*.84);R(x+w*.14,b,w*.72,1,MC);g.save();f(x+w/2,b);g.restore()};
const espuma=(w,k)=>pose('esp'+w+k,w,16,()=>{for(let x=0;x<w;x++){const e=min(1,x/16,(w-1-x)/16),y=rd(2+(9*e)*(.62+.2*sin(x*.09+k)+.18*sin(x*.23+k*2)));R(x,0,1,y,'#8ae0d8a0');R(x,y-1,1,2,ZZ);if(hs(x>>1,k)>.6)P(x,y-3,'#fffaf0c0');if(hs(x,k+4)>.85)R(x,max(0,y-6),2,1,'#d8f6f0c0')}R(8,0,w-16,1,ZZ)});
const olita=(x,w,t)=>{const u=.5+.5*sin(t*1.1),c=espuma(w,fl(t*1.4)%2),h=rd(3+12*u);g.drawImage(c,0,16-h,w,h,x,1,w,h)}; // la lámina de espuma que va y viene
const lapida=(x,y,n,c)=>{const w=tw(''+n)+6;R(x-w/2,y-4,w,9,ZZ);R(x-w/2+1,y-3,w-2,7,c);txt(''+n,x-w/2+3,y-2,ZZ)};

/* ============ la colonia: edificio de nidos en la duna y la guardería a la sombra del milkwood ============ */

const casita=(x,y,c,n,f)=>{const w=38,h=30,o=sh(c,.25);for(let j=0;j<h;j++){const m=w/2*sqrt(max(0,1-((h-j-.5)/h>.35?(((h-j)/h-.35)/.65):0)**2.4));R(x-m,y-h+j,m*2,1,c);R(x+m*.5,y-h+j,m*.5,1,o);R(x-m*.8,y-h+j,m*.2,1,lt(c,.35))}for(const j of [9,21])R(x-(j<12?17:19),y-h+j,j<12?34:38,2,sh(c,.5));EB(x-10,y-20,20,26,'#74524c');EB(x-9,y-18,18,24,'#ac846c');f&&f(x,y);lapida(x,y-h+4,n,NE);R(x-12,y-1,24,1,MC)};
const nido=(x,y,w,h,f,to)=>{EB(x-w/2-2,y-h-2,w+4,h*1.2,'#fbeccc');for(let j=0;j<h;j++){const m=w/2*sqrt(1-min(1,abs((h*.75-j)/(h*.75)))**2);R(x-m,y-h+j,m*2,1,j<4?'#8a6454':'#b48c70')}return ()=>{f&&f(x,y);R(x-w/2-4,y,w+8,4,'#f6e2b6');R(x-w/2-4,y,w+8,1,ZZ);if(to){N(rd(w/4)+1,i=>{const a=x-w/2-2+i*4;R(a,y-h-3,4,5,i%2?ZZ:to);R(a+1,y-h+2,2,1,i%2?ZZ:to)});R(x-w/2-2,y-h-4,rd(w/4)*4+4,1,sh(to,.4))}}};
const fluff=(cx,cy,rx,ry,c,s)=>{N(rd((rx+ry)*1.5),i=>{const a=i/rd((rx+ry)*1.5)*2*PI,l=2+hs(i,s)*4,X=cx+cos(a)*(rx-2),Y=cy+sin(a)*(ry-2);L(X,Y,X+cos(a)*l+1,Y+sin(a)*l-1,sin(a)<-.1?lt(c,.18):c,2)});EB(cx-rx,cy-ry,rx*2,ry*2,(i,j)=>{const u=i/rx-1,v=j/ry-1,l=u*.5+v*.8+(hs(i>>1,(j>>2)+s)-.5)*.42;return l<-.62?lt(c,.3):l<-.2?lt(c,.12):l>.72?sh(c,.42):l>.38?sh(c,.2):c})};
// el milkwood blanco: el árbol viejo de Boulders, peinado por el viento, donde anidan de verdad
const milkwood=(x,y)=>{const m='#8f7a70',o='#5e4c54',l='#b8a494',v='#64865e';
 const T=[[8,[4,0,-1,-20,-16,-40,-34,-58]],[7,[8,0,13,-22,28,-40,38,-58]],[5,[0,-22,6,-44,0,-66]],[4,[-12,-36,-30,-42,-44,-56]],[4,[16,-26,4,-46]]];T.forEach(([k,p])=>tl(o,k+2,...p.map((q,i)=>i%2?y+q:x+q)));T.forEach(([k,p])=>{tl(m,k-1,...p.map((q,i)=>i%2?y+q:x+q-1));tl(l,1,...p.map((q,i)=>i%2?y+q:x+q-(k>>1)))});
 for(const a of [-14,-6,12,22])tl(o,3,x+6,y-6,x+a*.7+3,y-2,x+a+4,y+1);
 F([[-36,-62,22,12,.3],[36,-60,24,13,.3],[0,-68,34,15,.34],[-44,-74,20,12,.1],[44,-73,20,12,.12],[-16,-82,30,16,.04],[18,-84,30,17,0],[-34,-88,18,10,0],[4,-98,28,13,0],[32,-96,18,10,0]],([a,b,rx,ry,k],i)=>fluff(x+a,y+b,rx,ry,k?sh(v,k):lt(v,.08+(i%2)*.06),i+3));
 N(46,i=>{const X=x-54+hs(i,71)*110,Y=y-104+hs(i,72)*46;if(((X-x)/54)**2+((Y-y+80)/24)**2<1)R(X,Y,2,1,i%4?'#a4c088':'#f0e8c0')})};
// nido de paja en el suelo
const paja=(x,y,w)=>N(w,i=>{const a=x-w/2+hs(i,x)*w;L(a,y-hs(i,4)*3,a+5-hs(i,5)*10,y-2-hs(i,6)*3,i%3?'#d0ac70':'#94785a')});
const dunaY=x=>-104+8*sin(x*.05+1)+(x>108?((x-108)/42)**2*88:0)+(x<10?(10-x)*4:0);
const E1=CDC.esc.colonia={w:400,perfil:[[126,14,36]],
fondo(w){const y1=x=>-perfilE(E1,x);
 for(let x=196;x<400;x++){const a=-46-8*sin(x*.035)-4*sin(x*.11),q=clamp((400-x)/26,0,1);R(x,a*q+(1-q)*-20,1,60,ai('#f0dcae',.15));if(x%3===0)R(x,a*q+(1-q)*-20,2,1,ai(ZZ,.2))}N(16,i=>{const x=214+i*11;mata(x,-48-8*sin(x*.035)-4*sin(x*.11)+2,8+hs(i,2)*5,i,i%3?0:'#e89ab0')});roca(352,-14,62,56,8,{k:.18});roca(226,-10,46,44,4,{k:.24,b:1.1});
 for(let x=0;x<158;x++){const a=dunaY(x);for(let y=rd(a);y<2;y++){const q=hs(x,y),v=y-a;P(x,y,v<2?ZZ:q>.96?dk(AS,.1):sin(v*.42+sin(x*.05)*2)>.9&&hs(x>>3,y>>2)>.4?'#e4cc98':v<8?'#f8e8c2':(x>120&&(x+y)&1)?'#e8d2a0':'#f0dcae')}}
 roca(-8,0,34,38,2);roca(84,-88,40,34,6);mata(18,-96,13,1,'#e87a98');mata(66,-98,15,2,'#f0b8c4');mata(132,-66,12,3);protea(38,-99,14);protea(50,-99,20);protea(126,-76,12);
 // edificio de nidos
 const ni=[nido(38,-68,28,20,(x,y)=>{ping(x-3,y,{zz:1,mn:RO});huevo(x+8,y)},RJ),nido(78,-60,28,20,(x,y)=>{pich(x-6,y);pich(x+6,y,-1)},AZ),nido(116,-46,24,20,(x,y)=>{ping(x,y,{an:NE,br:[[-7,-7],[6,-4]]});R(x-12,y-10,6,8,ZZ);N(3,i=>R(x-11,y-9+i*2,4,1,'#8a8a9c'))},VE)];ni.forEach(f=>f());
 lapida(20,-76,12,AZ);lapida(97,-70,14,AZ);cart('PENGUIN FLATS',62,-52+13,ZZ,AZ);
 casita(40,0,RJ,'7',(x,y)=>{ping(x,y,{pu:AM,br:[[-7,-7],[6,-4]]})});casita(97,0,'#3f9ec8','8',(x,y)=>{paja(x,y,16);huevo(x-4,y-1);huevo(x+4,y-1)});
 {const x=65;R(x,-13,3,13,MS);EB(x-6,-27,15,14,RJ);R(x-6,-20,15,8,RJ);EB(x-4,-25,9,9,'#5a3040');R(x+9,-26,1,8,AM);R(x+9,-27,4,3,AM);R(x-9,-21,10,6,ZZ);P(x-5,-19,RJ);P(x-6,-20,'#c0b4c0');P(x-4,-20,'#c0b4c0');R(x-4,-2,9,2,ZZ);R(x-1,-4,8,2,'#d8e8f4')}
 const q=y1(214);milkwood(208,q);
 // la guardería: nidos de paja, la maestra que lee y el que todavía usa el cascarón
 R(172,q-52,1,8,NE);R(200,q-52,1,8,NE);cart('NURSERY',186,q-45,ZZ,RJ);paja(182,q,26);paja(220,q,22);
 pich(176,q-2);pich(187,q-2,-1);{const x=187,y=q-14;pg('#ffecc8',x-4,y+4,x-4,y,x-1,y-2,x+3,y-1,x+5,y+4,x+2,y+2,x,y+4,x-2,y+2)}R(173,q-7,5,4,RJ);P(175,q-6,ZZ);
 ping(204,q,{an:NE,bu:AM,br:[[-7,-7],[-6,-5]]});R(194,q-10,5,7,AZ);R(195,q-9,3,1,ZZ);huevo(218,q-2);huevo(226,q-2);
 // la escalera de mano: desde arriba, mamá baja el almuerzo con la caña
 L(262,q,268,q-86,MA,2);L(276,q,274,q-86,MA,2);N(10,i=>R(263+i*.6,q-7-i*8,12-i*.7,1,MC));R(264,q-88,15,2,MC);
 // la soga: medias a rayas tendidas entre dos postes
 for(const a of [296,384]){R(a,q-92,3,92,MA);R(a,q-92,1,92,MC);R(a-3,q-90,9,2,MA)}for(let x=299;x<384;x++)P(x,q-88+rd(7*sin((x-299)/85*PI)),'#6a5a68');
 velo(300,72,q,54);casita(366,q,'#58ac74','9');mata(394,q,10,5,RO)},
piso(w,h){arena(w,h,1);cueva(14,20,84,32,(x,b)=>{R(x+10,b-13,1,13,NE);pg(AM,x+5,b-13,x+8,b-19,x+13,b-19,x+16,b-13);EB(x-2,b-20,26,22,'#ffe49a28');EB(x-28,b-17,18,16,'#c8506a');R(x-30,b-9,22,8,'#c8506a');ping(x-17,b-2,{d:-1,sf:1,an:NE,br:[[-7,-6],[6,-4]]});R(x-12,b-10,7,5,ZZ);P(x-9,b-9,AZ);R(x+22,b-9,8,9,MA);sard(x+26,b-11);R(x-3,b-22,9,7,MC);R(x-2,b-21,7,5,T2);sard(x+1,b-19)});
 cueva(172,24,100,36,(x,b)=>{for(const a of [-34,-8,18]){R(x+a,b-6,22,4,['#4a9ac8','#58ac74','#e0707c'][(a+34)/26]);R(x+a,b-4,22,3,MA);R(x+a,b-11,2,11,MA);huevo(x+a+9,b-5,4);pg(['#4a9ac8','#58ac74','#e0707c'][(a+34)/26],x+a+4,b-11,x+a+14,b-11,x+a+16,b-19);P(x+a+16,b-20,ZZ)}txt('Z Z',x-20,b-26,ZZ);}); // huevos con gorro de dormir
 cueva(308,22,74,30,(x,b)=>{N(4,i=>{L(x-20+i*11,b-20,x-20+i*11,b-16,MC);sard(x-20+i*11,b-13,i%2?1:-1)});R(x-23,b-21,42,1,MA);pich(x-12,b);pich(x+14,b,-1);R(x-3,b-6,9,6,AM);txt('S',x+2,b-6,NE,1,.5)});
 cueva(46,66,70,28,(x,b)=>{ping(x-10,b,{go:AM,d:-1});R(x+5,b-8,16,8,'#cfc4b4');N(7,i=>EB(x+4+(i*5)%16,b-11-fl(i/4)*4,6,5,GR[i%4]))});cueva(262,70,64,26,(x,b)=>{dass(x+2,b,1,{zz:1});txt('Z',x-15,b-19,ZZ)})},
vivo(w,t){const q=-14,k=fl(t*2)%2,s=sin(t*2.2);
 // mamá baja una sardina con la caña y los pichones saltan
 D(pose('ma'+k,30,34,()=>{ping(20,32-k,{br:[[-9,-13],[6,-5]],pu:'#5ab0d8'});L(12,17-k,2,4+k,MC)}),252,q-120);{const X=254,Y=q-116+k,a=rd(2*s),z=q-25+rd(2*sin(t*1.3));L(X,Y,X+a,z,'#ffffff');D(pose('sa',18,8,()=>sard(8,4)),X+a-8,z)}
 F([[240,1],[253,0]],([x,i])=>D(pose('hij'+i,16,18,()=>pich(8,17,i?-1:1)),x-8,q-17-rd(5*abs(sin(t*4+i*1.4)))));
 // la hamaca del milkwood
 {const m=[0,1,2,1][fl(t*2.6)%4];D(pose('ham'+m,36,44,()=>{const a=(m-1)*9;L(14,0,14+a,34,MS);L(21,0,21+a,34,MS);pich(18+a,35-abs(m-1)*2);R(12+a,34-abs(m-1)*2,12,2,MC)}),217,q-55)}
 F([RJ,AZ,AM,VE,'#c86ab0'],(c,i)=>{const m=fl(t*3+i)%2,x=306+i*15;D(pose('me'+i+m,14,20,()=>{for(let j=0;j<11;j++)R(3+(m&&j>5?1:0),j,5,1,fl(j/2)%2?ZZ:c);pg(c,3+m,11,8+m,11,12+m,15,11+m,18,5+m,17);R(3,-1,2,3,MC)}),x,q-88+rd(7*sin((x-296)/85*PI)))});
 // el que barre su puerta
 D(pose('ba'+k,40,24,()=>{ping(24,23,{bu:'#f08ab0',pu:RJ,br:[[-9,-7],[-6,-5]]});L(20-k*3,3,11-k*5,19,MA);pg(AM,7-k*5,18,14-k*5,18,16-k*5,23,4-k*5,23);if(k){R(2,20,2,1,AS);R(6,16,2,2,AS);P(1,17,AS)}}),344,q-23);
 // empuja su huevo: va y vuelve
 {const u=(t*.12)%1,v=u<.5,x=121+(v?u*2:2-u*2)*30,m=fl(t*5)%2;D(pose('em'+v+m,30,20,()=>esp(v?-1:1,15,()=>{ping(20,19,{p:1+m,bu:TQ,br:[[-9,-7],[-8,-4]]});huevo(11,19,3);P(10+m*2,14+m,'#c8b09c')})),x-15,-19-perfilE(E1,x))}
 // el ladrón de piedritas, ida y vuelta por arriba de la duna
 {const u=(t*9)%112,x=22+(u<56?u:112-u),m=fl(t*6)%2,a=[-1,1].map(d=>pose('la'+m+d,24,22,()=>esp(d,11,()=>{ping(11,21,{p:1+m,an:NE});EB(1,8,5,5,GR[2]);P(2,9,ZZ)})));D(a[u<56?0:1],x-11,dunaY(x)-20)}
 D(pose('pi'+(fl(t*1.7)%3===0?1:0),16,18,()=>pich(8,17+(fl(t*1.7)%3===0?-1:0),-1)),112,-18)},
piezas:[{x:290,f:()=>S(66,52,()=>{ // dos casitas de barril, una arriba de otra
 R(28,3,34,21,TQ);R(53,3,9,21,T3);R(28,7,34,2,T3);R(28,18,34,2,T3);EB(35,7,18,30,'#ffe4b0');pich(44,24,1);R(1,27,64,25,'#f08a3c');R(3,27,5,25,lt('#f08a3c',.25));R(52,27,13,25,sh('#f08a3c',.25));for(const a of [31,45])R(1,a,64,2,'#a85a34');for(let j=0;j<20;j++){const m=j<8?11*sqrt(1-((8-j)/8)**2):11;R(19-m,32+j,m*2,1,j<3?'#6e4438':'#ffd8a0')}ping(19,52,{br:[[-8,-8],[6,-4]],go:TQ});R(36,36,18,8,ZZ);txt('N 10',45,38,NE,1,.5);R(0,24,66,4,MC);R(0,24,66,1,CREAM);
 R(25,0,40,4,MC);R(25,0,40,1,CREAM)}),pl:[[0,66,28],[25,65,52]]}],
obst:[{b:'wk',n:2,fps:6,v:24,x:136,f:i=>memo('om'+i,()=>S(20,20,()=>ping(9,20,{p:1+i,mo:RJ,go:AM})))},
 {b:'rl',n:8,fps:10,v:34,x:176,f:i=>memo('pelota',()=>giro(7,(u,v,rr)=>rr<4?ZZ:[RJ,ZZ,AM,ZZ,AZ,ZZ][fl((Math.atan2(v,u)+PI)/(2*PI)*6)%6]))[i]},
 {b:'st',x:270,f:()=>balde()}]};
const balde=()=>S(17,16,()=>{L(11,9,15,0,AM,2);R(12,0,5,2,RJ);EB(1,2,11,7,AR);pg(RJ,0,6,13,6,11,16,2,16);R(0,5,13,2,lt(RJ,.35));R(9,7,3,8,sh(RJ,.3));estrella(5,11,2,AM)});

/* ============ las boulders: los damanes al sol sobre las piedras apiladas, el pulpo ajedrecista y el tobogán de piedra ============ */
// sombrilla, bronceador y toalla de damán
const sombri=(x,y)=>{R(x,y-20,1,20,'#8a6048');for(let j=0;j<7;j++){const m=11*sqrt(1-((7-j)/7)**2);for(let i=-rd(m);i<=m;i++)P(x+i,y-24+j,fl((i/(m+.1)+1)*2.5)%2?ZZ:RJ)}P(x,y-25,RJ)};
const toa=(x,y,w,c)=>{R(x,y-1,w,2,c);for(let i=2;i<w;i+=5)R(x+i,y-1,2,2,ZZ)};
// el aloe del Cabo, con sus velas encendidas
const aloe=(x,y,h)=>{tl('#7a6458',4,x,y,x+1,y-h*.5);N(5,i=>R(x-3,y-3-i*h*.09,6,1,'#5c4c50'));const Y=y-h*.5;N(11,i=>{const a=PI*(i-.6)/9.8,l=h*.36;tl(i%2?'#7a9a80':'#587a6c',2,x,Y,x+cos(a)*l*.7,Y-sin(a)*l*.6,x+cos(a)*l*1.1,Y-sin(a)*l*.5+(i%2)-3)});F([[-7,.86],[1,1],[8,.8]],([a,k])=>{L(x,Y-4,x+a,y-h*k+8,'#7a6458');N(5,j=>R(x+a-1-(j>1?1:0),y-h*k+j*2,j>1?4:2,2,j%2?'#f08048':'#e85a48'))})};
const anem=(x,y,c)=>{EB(x-5,y-5,10,6,sh(c,.2));N(6,i=>L(x-4+i*1.6,y-4,x-7+i*2.8,y-10+(i%2),i%2?lt(c,.4):c));};
const pulpo=(x,y)=>{const c='#e8804c',o='#c0604c',l='#ffc088';for(const [a,b] of [[-9,-1],[-6,0],[7,0]])tl(o,2,x,y-3,x+a*.7,y-2,x+a,y+b-1);tl(c,2,x-3,y-3,x-7,y-1,x-9,y-4);tl(c,2,x+2,y-3,x+5,y-1);EB(x-6,y-15,12,12,c);EB(x-4,y-14,5,4,lt(c,.25));EB(x+3,y-13,3,8,o);P(x-3,y-15,o);P(x+1,y-14,o);EB(x-5,y-6,10,5,c);
 for(const a of [-3,2]){R(x+a,y-10,3,4,ZZ);R(x+a+1,y-9,2,2,NE)}P(x-4,y-5,RO);P(x+5,y-5,RO);R(x+1,y-5,2,1,'#8a3c48');R(x-1,y-11,2,1,o)}; // rayita: está pensando
const charco=(x,y,w,h)=>{R(x,y-h,w,h,T3);R(x,y-h,w,2,'#e4fbf4');R(x,y-h+2,w,3,TQ);N(rd(w/7),i=>R(x+2+(i*17)%(w-6),y-h+4+(i*5)%(h-5),4,1,T2))};
const E2=CDC.esc.rocas={w:400,perfil:[[82,40,66],[276,-40,66]],
fondo(w){
 roca(-6,-10,48,82,3,{k:.24});roca(30,-10,66,64,5,{k:.2});roca(344,-8,66,70,9,{k:.2});roca(286,-20,78,74,12,{k:.14});roca(290,2,60,42,15);
 // la montaña de granito
 roca(226,-34,84,86,7);roca(50,0,176,84,14,{e:4});
 N(5,i=>mata(228+i*8,-38,8,i));
 // piedras apiladas por el mar, y los damanes de vacaciones
 roca(54,-77,58,35,23,{b:1.08});mata(116,-82,11,4,'#f0b8c4');roca(112,-77,82,36,26,{e:2.9,b:1.06});roca(66,-107,52,34,28,{b:1.06});mata(64,-106,9,6);mata(190,-82,10,8,'#e87a98');
 toa(134,-111,18,TQ);dass(144,-112,1,{an:1});sombri(158,-111);R(129,-118,4,7,AM);R(130,-120,2,2,ZZ);R(129,-116,4,2,ZZ);toa(162,-109,16,AM);dass(171,-110,-1,{zz:1});dass(92,-140,-1);
 // tobogán de piedra: canal pulido con agua
 const T=[[254,-118],[272,-110],[292,-88],[314,-60],[336,-36],[356,-19]];tl(GR[4],20,...T.flatMap(([a,b])=>[a-1,b+8]));tl(GR[0],16,...T.flatMap(([a,b])=>[a,b+5]));tl(TQ,10,...T.flatMap(([a,b])=>[a+1,b+3]));tl(T2,4,...T.flatMap(([a,b])=>[a+2,b+2]));N(16,i=>{const u=i/16*5,k=fl(u),f=u-k,[a,b]=T[k],[c,d]=T[k+1];R(a+(c-a)*f+hs(i)*6-3,b+(d-b)*f+hs(i,2)*4,4,1,ZZ)});
 // charco de la derecha con anémonas y estrella
 charco(334,0,66,15);roca(322,1,30,16,21);roca(378,1,34,20,23);anem(362,1,'#d868a0');anem(371,1,'#8a6ac8');roca(352,2,24,7,2,{b:1});estrella(392,-14,4,RJ);
 // el charco de la izquierda, el aloe y la hinchada del ajedrez
 roca(-4,-10,32,40,18);aloe(12,-47,46);mata(24,-44,8,3);charco(-4,0,40,13);roca(-10,1,26,22,31);anem(20,1,'#d868a0');ping(4,-20,{bu:AM});pich(14,-13);roca(24,1,24,13,33,{b:1});pulpo(35,-10);estrella(28,-4,4,'#f09a4c');
 // mesa de ajedrez y rival
 roca(48,1,22,20,35);pg(MS,45,-19,71,-19,69,-16,47,-16);N(6,i=>N(2,j=>R(46+i*4+j,-21+j,4,1,(i+j)%2?NE:ZZ)));R(45,-19,26,1,MC);
 F([[47,ZZ],[51,NE],[59,ZZ]],([a,c])=>{R(a,-25,2,4,c);P(a,-26,c);P(a+1,-26,c)});R(65,-27,3,6,NE);R(64,-28,5,1,NE);
 velo(188,66,-40,38)},
piso(w,h){R(0,0,w,h,'#7c7280');for(let r=0;r<fl(h/26)+2;r++)N(9,i=>{const ww=52+hs(i,r)*22,x=i*50-22+(r%2)*25+hs(i,r+9)*8;roca(x-4,34+r*26,ww+10,38,i+r*11,{b:1.02})});
 R(0,0,w,1,ZZ);R(0,1,w,1,'#efe6d8');R(0,2,w,1,'#d8ccbc');R(0,3,w,1,'#8a7f88');for(let x=0;x<w;x+=1)if(hs(x>>2,3)>.6)P(x,2,'#c4b8a8');
 const po=(x,y,ww,hh,f)=>{EB(x-2,y-2,ww+4,hh+4,GR[5]);EB(x,y,ww,hh,T3);EB(x+2,y+2,ww-4,hh*.55,TQ);R(x+ww*.2,y+3,ww*.6,1,'#d8f8f0');f(x+ww/2,y+hh/2)};
 po(16,14,58,26,(x,y)=>{sard(x-10,y,-1,AM);sard(x+10,y+4,1,RJ);R(x-20,y-2,1,1,ZZ);R(x+18,y-3,2,2,T2)});
 po(168,16,92,30,(x,y)=>{ping(x-14,y+10,{an:RJ,sf:1,br:[[-9,-9],[8,-9]]});N(3,i=>R(x-24-(i%2)*2,y-1-i*4,2,2,ZZ));N(4,i=>{const a=x+10+i*8;L(a,y+10,a-2,y+2,'#6a8a4c',2);L(a-2,y+2,a+1,y-5,'#8aa45c',2)});sard(x+20,y-6,1,'#f08ab0')});
 po(334,14,56,26,(x,y)=>{estrella(x+10,y+4,5,RJ);anem(x-10,y+10,'#8a6ac8');sard(x-6,y-4,-1,AM)});
 po(8,60,64,26,(x,y)=>{pg('#e8804c',x-14,y+9,x-10,y-3,x-2,y-3,x+2,y+9);EB(x-13,y-9,14,12,'#e8804c');P(x-9,y-3,NE);P(x-4,y-3,NE);EB(x+8,y,14,10,'#8a6ac8')});po(186,66,70,26,(x,y)=>{sard(x-12,y,1);sard(x,y+5,1);sard(x+10,y-2,1)})},
vivo(w,t){const k=fl(t*2)%2;
 D(pose('aj'+(t%4<1?1:0),28,26,()=>ping(14,25,{go:AZ,br:t%4<1?[[-10,-13],[7,-4]]:[[-6,-12],[7,-4]],an:0})),64,-24); // el rival mueve
 {const m=fl(t*.8)%3;D(pose('pu'+m,34,34,()=>{tl('#e8804c',2,2,28,8,28,13-m,21+m*2);P(13-m,20+m*2,'#ffc088');R(12-m,15+m*2,2,5,NE);R(11-m,18+m*2,4,2,NE)}),38,-42);if(m===2)txt('?',34,-35,NE)}
 // damanes chicos: uno unta la espalda, otro abanica
 D(pose('un'+k,30,20,()=>{dass(18-k*2,17,1);R(4,14,5-k*2,2,ZZ)}),146,-128);
 D(pose('ab'+k,34,24,()=>{dass(22,23,1,{an:1});L(14,20,k?9:12,13,MA);EB(k?5:9,6,8,8,VE);L(k?9:13,7,k?9:13,13,lt(VE,.4))}),360,-97);
 // tobogán: se tiran de panza, de a uno
 const T=[[254,-118],[272,-110],[292,-88],[314,-60],[336,-36],[356,-19]];for(let i=0;i<2;i++){const u=((t*.42+i*.5)%1);if(u<.86){const v=(u/.86)**1.5*5,j=min(4,fl(v)),f=v-j,x=T[j][0]+(T[j+1][0]-T[j][0])*f,y=T[j][1]+(T[j+1][1]-T[j][1])*f;D(pose('to'+i+(j>0?1:0),26,26,()=>{const c=i?AM:RJ;if(j>0){tl(NE,9,6,7,16,19);tl(BP,4,9,6,18,16);EB(13,14,9,9,NE);R(19,19,4,2,PI2);P(18,17,ZZ);P(17,16,RO);L(8,10,3,15,NE,2);tl(c,2,10,17,16,12)}else ping(13,20,{d:-1,sf:1,bu:c,br:[[-8,-13],[8,-13]]})}),x-13,y-15)}else D(pose('spl'+(u>.93?1:0),40,22,()=>{const s=u>.93?1:0;N(9,q=>{const a=PI*(q+.5)/9,r=9+s*6;R(20+cos(a)*r,20-sin(a)*r*(1.1-s*.3),s?2:3,s?2:4,q%2?ZZ:T2)})}),344,-34)}
 // la cola, arriba
 D(pose('co'+k,34,22,()=>{ping(9,21-k,{d:-1,fo:TQ});ping(24,21,{d:-1,an:RJ})}),224,-139);
 for(const [x,y,s] of [[350,-12,0],[18,-10,2]]){const m=fl(t*1.5+s)%3;R(x-m*2,y,6+m*4,1,'#e4fbf4')}},
piezas:[{x:184,f:()=>S(70,52,()=>{ // heladerita de pescado y cajón
 R(0,24,70,28,AZ);R(0,24,70,28,'#3a86d8');R(58,28,12,24,sh('#3a86d8',.3));R(3,30,3,18,lt(AZ,.4));R(0,46,70,2,ZZ);EB(24,29,22,17,ZZ);sard(35,37,1,RJ);R(0,24,70,5,'#eef4f8');R(0,24,70,1,CREAM);
 R(26,2,38,22,MC);for(const a of [8,15])R(26,a,38,1,MS);R(26,2,3,22,MA);R(61,2,3,22,MA);R(32,7,26,9,ZZ);txt('LUNCH',45,9,RJ,1,.5);R(24,0,42,4,MC);R(24,0,42,1,CREAM)}),pl:[[0,70,28],[24,66,52]]}],
obst:[{b:'wk',n:2,fps:7,v:28,x:110,f:i=>memo('ca'+i,()=>S(22,13,()=>{EB(4,3,14,9,RJ);EB(6,4,7,3,lt(RJ,.35));for(const a of [0,1,2]){L(5+a*2,10,3+a*2-(i^a&1),12,RJ);L(16-a*2,10,18-a*2+(i^a&1),12,RJ)}EB(0,i?0:2,6,5,RJ);EB(16,i?2:0,6,5,RJ);P(1,i?1:3,ZZ);P(20,i?3:1,ZZ);R(7,1,2,3,ZZ);R(12,1,2,3,ZZ);P(7,2,NE);P(12,2,NE);R(9,8,4,1,'#8a2c3c')}))},
 {b:'st',x:166,f:()=>S(17,14,()=>{N(11,i=>{const a=PI*i/10;tl(i%2?'#c86ae0':'#8a48c0',2,8,9,8+cos(a)*7.5,9-sin(a)*8)});EB(2,4,13,10,'#8a48c0');EB(4,5,6,4,'#b87ae4');R(4,8,3,3,ZZ);R(9,8,3,3,ZZ);P(4,9,NE);P(9,9,NE);R(6,12,3,1,NE)})},
 {b:'fl',n:2,fps:6,v:52,y:[7,9],amp:1,x:300,f:i=>memo('ga'+i,()=>S(26,17,()=>{EB(6,7,15,7,ZZ);pg('#4a5478',19,9,25,7,25,12);EB(3,4,9,8,ZZ);R(0,8,4,2,AM);P(6,6,NE);if(i)pg('#4a5478',9,8,17,8,20,0,15,1);else pg('#4a5478',9,9,18,9,19,16,14,15);pg(MC,0,11,5,11,2,17);EB(-1,8,6,4,RO)}))}]};

/* ============ el naufragio: el SARDINE QUEEN, hoy club de pingüinos, con su mascarón de proa y el faro de Slangkop ============ */
const cub=x=>x<104?-96:x<112?-96+(x-104)*3:-72-((x-112)/180)**2*24; // cubierta
const cas=x=>x<8?-96:x>292?-((x-292)*4.5):0; // quilla: la proa se levanta
const hueco=(x,y)=>{const u=(x-176)/46,v=(y+8)/46;return u*u+(v<0?v*v:0)+.07*sin(x*.9)+.06*sin(y*1.1+x*.3)<1&&y<-3};
const casco=()=>{for(let x=4;x<312;x++){const a=rd(cub(x)),b=rd(cas(x)-(x<16?(16-x)*3:0));for(let y=a;y<b;y++){if(hueco(x,y))continue;const v=y-(x>112?-24*((x-112)/180)**2:0),r=fl((v+200)/7),m=((v+200)%7),k=fl((x+r*37)/44),q=hs(k,r);let c=mix(MA,q>.6?'#b89472':q<.3?'#846258':'#96745c',.7);if(m<1)c='#5c4450';else if(m<2)c=lt(c,.2);else if((x+r*37)%44<1)c='#5c4450';else if((x+r*37)%44<4&&fl(m)===4)c='#5c4450';else if(hs(x>>3,y)>.86)c=dk(c,.12);if(y>-15+3*sin(x*.2))c=mix(c,'#5a8a7c',.42);if(y>-14&&hs(x>>1,y>>1)>.86)c='#e8e0d0';if(hueco(x-2,y)||hueco(x+2,y)||hueco(x,y+2))c='#d0a878';P(x,y,c)}}};
const portillo=(x,y,f)=>{EB(x-9,y-9,18,18,'#5c4450');EB(x-8,y-8,16,16,AM);EB(x-6,y-6,12,12,'#4a5a7c');g.save();const c=draw(12,12,()=>{EB(0,0,12,12,'#4a6a8c');g.globalCompositeOperation='source-atop';f&&f()});D(c,x-6,y-6);g.restore()};
// bauprés y mascarón: una sirena de madera, tallada y pintada hace cien años
const proa=()=>{const c='#d8a470',o='#a87450',pe='#c8543c',co='#3aa08c',cl='#7ad0b0';
 L(158,-131,354,-129,'#7a6470');L(158,-126,336,-121,'#7a6470');tl(MS,6,286,-99,322,-113,354,-126);tl(MA,4,286,-101,322,-115,354,-128);tl(MC,1,286,-103,322,-117,354,-130);for(const a of [304,328,344])R(a,-109-(a-304)*.41,3,8,MS);
 pg('#e8dcc4',300,-110,344,-128,345,-131,338,-133,320,-126,302,-117);tl('#b8a48c',1,302,-114,320,-121,343,-130);for(const a of [308,320,332])R(a,-120-(a-308)*.42,2,8,MS); // la vela de proa, enrollada
 L(352,-126,308,-52,'#5c4a58');
 // tajamar tallado
 tl(MS,6,310,-96,308,-72,300,-42);tl(MC,2,312,-96,310,-72,302,-42);tl(AM,2,311,-66,316,-62,314,-57,310,-59);
 // la sirena: cola en voluta, torso, melena al viento
 tl(co,7,319,-84,316,-74,311,-66);tl(co,4,311,-66,308,-58,313,-53);pg(co,310,-55,318,-55,319,-49,314,-52,309,-48);N(5,i=>R(315-i,-83+i*4,3,1,cl));
 EB(314,-99,11,16,c);EB(320,-97,5,12,lt(c,.2));R(314,-86,10,2,AM);R(315,-95,9,5,cl);tl(o,2,315,-95,311,-90,314,-86);tl(c,2,322,-95,327,-99,328,-104);EB(326,-108,5,5,'#f8c8c0');
 tl(pe,5,317,-107,310,-102,306,-92);tl(pe,3,315,-103,309,-96,309,-86);EB(314,-111,12,12,pe);EB(318,-109,8,10,c);R(322,-106,1,2,NE);P(324,-105,NE);P(320,-103,'#e08a80');R(323,-102,2,1,'#a8483c');R(315,-111,8,2,lt(pe,.25));R(317,-113,3,3,AM)};
// el faro de Slangkop, blanco y de hierro, sobre las piedras
const faro=(x,y)=>{for(let j=0;j<66;j++){const m=5+j*.075,Y=y-66+j,s=j%16===15?.3:0;R(x-m,Y,m*2,1,ai(sh('#f8f4ec',s),.12));R(x+m*.35,Y,m*.65,1,sh('#e4e0e4',s+.12));R(x-m,Y,2,1,ZZ)}for(const j of [14,32,50])R(x-1,y-66+j,3,5,'#4a6a8c');R(x-4,y-9,7,9,'#c05048');R(x-9,y-68,19,3,'#c05048');R(x-9,y-73,19,1,'#8a7f88');for(let a=-9;a<10;a+=3)R(x+a,y-73,1,5,'#8a7f88');R(x-5,y-80,11,12,'#5a7a94');R(x-3,y-79,7,10,'#ffe89a');for(const a of [-5,0,5])R(x+a,y-80,1,12,'#8a7f88');for(let j=0;j<6;j++)R(x-1-j*1.1,y-86+j,3+j*2.2,1,j<2?'#e87a6c':'#c05048');R(x,y-91,1,6,'#8a7f88')};
const cofre=()=>S(72,54,()=>{const c='#b86a34',o='#7a4430';EB(4,24,64,30,'#4a3440');R(4,36,64,18,c);R(4,46,64,1,o);N(7,i=>sard(12+i*8,33-(i%2)*2,i%2?1:-1,i%3?'#8ac4e0':'#c8dce8'));R(4,36,64,3,AM);for(const a of [4,30,62])R(a,36,6,18,AM);for(const a of [4,30,62])R(a+4,38,2,16,'#d0902c');EB(29,39,9,10,'#ffe490');R(33,42,2,4,NE);R(0,24,72,4,MC);R(0,24,72,1,CREAM);
 R(30,3,34,21,RJ);R(30,3,34,3,sh(RJ,.2));EB(36,7,22,14,'#ffe4b0');sard(47,14,1,AZ);R(57,6,7,18,sh(RJ,.25));R(28,0,38,4,'#dfe6ee');R(28,0,38,1,CREAM)});
const E3=CDC.esc.naufragio={w:380,
fondo(w){
 roca(334,-2,60,50,41,{k:.2});roca(-14,-2,40,60,43,{k:.2});for(let x=-4;x<384;x++)R(x,-4-3*sin(x*.03)**2,1,8,x%5?'#ecd6a4':AS);
 // adentro: el club
 R(128,-60,98,60,'#84607c');N(9,i=>{R(130+i*12,-60,3,60,'#947088');R(130+i*12,-60,1,60,'#a88498')});R(128,-14,98,14,'#8a5a50');N(5,i=>R(128,-13+i*3,98,1,'#6e4650'));EB(136,-54,38,40,'#ffd88a18');EB(176,-54,38,40,'#ffd88a18');
 for(let x=132;x<222;x++)P(x,-50+rd(4*sin((x-132)/90*PI*3)**2),'#3c2c44');N(9,i=>{const x=137+i*10;R(x,-48+rd(4*sin((x-132)/90*PI*3)**2),3,4,[AM,RO,T2][i%3])});
 // piano
 R(186,-27,27,25,'#3e3450');R(186,-27,27,2,'#5c5070');R(183,-16,10,3,ZZ);N(4,i=>P(184+i*2,-16,NE));R(184,-13,2,11,'#3e3450');R(195,-24,12,8,ZZ);N(3,i=>R(197,-22+i*2,8,1,'#8a8a9c'));R(170,-6,9,2,RJ);R(172,-4,2,4,MS);R(176,-4,2,4,MS);
 // sillón con dos socios
 R(136,-12,25,11,VE);R(134,-15,4,14,sh(VE,.2));R(159,-15,4,14,sh(VE,.2));R(136,-20,25,9,lt(VE,.15));
 casco();
 // costillas a la vista en el borde y mástil
 R(150,-134,6,64,MA);R(144,-126,18,2,MS);pg(MC,142,-134,164,-134,161,-125,145,-125);R(141,-135,24,2,MS);
 L(112,-124,206,-112,MS,2);pg('#f4ead4',114,-121,204,-110,200,-84,190,-80,184,-88,172,-78,162,-84,146,-79,134,-86,124,-80,117,-90);pg('#dccdb8',160,-116,204,-110,200,-84,190,-80,184,-88,172,-78,162,-84);pg('#e87a6c',124,-114,138,-112,137,-100,124,-101);tl('#a8685c',1,124,-114,138,-112,137,-100,124,-101,124,-114);EB(166,-107,18,13,'#5ab0c8');sard(175,-100,1,ZZ);R(150,-126,2,54,'#d8b080');
 L(158,-132,290,-98,'#7a6470');L(148,-132,104,-97,'#7a6470');L(148,-126,84,-97,'#7a6470');N(7,i=>{const u=(i+1)/8;L(148-44*u,-132+35*u,148-64*u,-126+29*u,'#7a6470')});
 // castillo de popa: baranda, faroles y timón
 for(let x=6;x<106;x+=8){R(x,-106,3,10,MC);P(x+2,-104,MS)}R(2,-108,106,3,'#c8a078');R(2,-108,106,1,lt(MC,.4));R(2,-97,106,3,AM);R(2,-94,106,1,MS);for(let x=118;x<286;x+=11){R(x,cub(x)-8,2,8,MA);R(x-1,cub(x)-9,12,2,MC)}
 cart('SARDINE QUEEN',56,-90,'#3a5a88',AM);portillo(26,-62,()=>{ping(6,20)});portillo(54,-62,()=>pich(7,15));portillo(82,-62,()=>{EB(1,2,10,12,'#e8804c');R(3,5,2,3,NE);R(7,5,2,3,NE)});
 // letrero del club
 L(150,-72,150,-66,NE);L(202,-72,202,-66,NE);cart('PENGUIN CLUB',176,-68,RJ,ZZ);
 portillo(246,-50,()=>{ping(6,19,{go:RJ})});R(236,-26,26,12,'#d0a878');N(2,i=>{R(237,-25+i*6,24,5,'#a88464');P(238,-23+i*6,NE);P(259,-23+i*6,NE)}); // remiendo
 faro(364,-44);roca(344,-8,46,42,44,{k:.1});proa();
 // puntales que sostienen la proa, y el taller al pie: bote dado vuelta, barril, red y remos
 for(const [a,b,c] of [[300,-34,322],[307,-62,334]]){L(a,b,c,0,MS,4);L(a-1,b,c-1,0,MC,2)}
 roca(278,1,30,16,45);roca(352,1,34,17,47);R(366,-24,14,9,MC);
 for(let j=0;j<13;j++){const m=21*sqrt(1-((13-j)/13)**2.4);R(338-m,-15+j,m*2,1,j%4===3?'#a8483c':j>9?ZZ:RJ);R(338+m*.5,-15+j,m*.5,1,sh(j>9?ZZ:RJ,.2))}R(316,-2,44,3,MS);R(336,-17,4,2,MS);tl(MC,2,318,-1,352,-22);pg(MC,350,-23,358,-29,360,-26,353,-20);
 R(361,-14,13,15,MA);R(361,-14,3,15,MC);R(371,-14,3,15,MS);R(360,-11,15,2,'#5c4a58');R(360,-4,15,2,'#5c4a58');R(362,-15,11,2,'#6ab0d0');roca(-10,1,26,24,49);mata(12,0,9,2);mata(376,0,10,4,RO);gav(222,cub(222)-8,-1);gav(368,-15,1);
 velo(24,72,0,54)},
piso(w,h){arena(w,h,3);tl('#5c4a58',4,40,22,52,46);tl('#5c4a58',3,38,30,54,24);EB(38,14,8,9,'#5c4a58');EB(40,16,4,5,AS);tl('#5c4a58',4,38,40,46,50,62,48,68,38);pg('#5c4a58',64,34,74,34,71,44); // ancla
 N(9,i=>{EB(76+i*7,40+3*sin(i),6,4,'#5c4a58');EB(78+i*7,41+3*sin(i),2,2,AS)});
 cueva(168,18,96,34,(x,b)=>{EB(x-40,b-12,30,18,AM);N(12,i=>EB(x-38+(i*7)%24,b-5-(i%3)*3,5,4,i%2?'#ffe490':LI));g.clearRect(0,0,0,0);R(x-42,b,36,4,'#8a6a5c');ping(x+6,b,{ca:1,br:[[-8,-6],[7,-4]]});R(x+18,b-14,20,13,'#f4e4c0');tl(RJ,1,x+21,b-4,x+26,b-9,x+30,b-6);txt('X',x+32,b-12,RJ)});
 {const x=312,y=38;pg('#8ac8b0',x-8,y,x+3,y-3,x+4,y+1,x-7,y+4);R(x+4,y-3,4,3,'#8ac8b0');R(x+8,y-4,2,4,MC);R(x-5,y,7,2,ZZ)} // mensaje en la botella
 // la campana del barco y la vajilla que quedó enterrada
 {const x=290,y=62;pg('#c8963c',x-3,y-11,x+3,y-11,x+5,y-3,x+7,y,x-7,y,x-5,y-3);R(x-3,y-10,2,7,AM);R(x-1,y-14,3,3,'#8a6a3c');R(x-1,y,3,2,'#8a6a3c');F([[24,-2],[34,3]],([a,b])=>{EB(x+a-5,y+b-9,10,10,ZZ);EB(x+a-4,y+b-8,8,8,'#7a9cc8');EB(x+a-2,y+b-6,4,4,ZZ)})}
 cueva(90,64,72,28,(x,b)=>{EB(x-22,b-12,16,12,RJ);R(x-19,b-15,2,4,ZZ);R(x-13,b-15,2,4,ZZ);P(x-19,b-14,NE);P(x-13,b-14,NE);EB(x+4,b-12,14,12,'#f0a05c');R(x+6,b-15,2,4,ZZ);R(x+12,b-15,2,4,ZZ);P(x+6,b-14,NE);P(x+12,b-14,NE);R(x-5,b-5,8,1,MC);R(x-2,b-5,2,5,MC);R(x-3,b-9,3,4,ZZ)});
 {const x=262,y=92;N(6,i=>R(x-8+i*3,y-3+(i>>1),1,7-(i>>1)*2,ZZ));R(x-9,y,20,1,ZZ);EB(x-14,y-3,7,6,ZZ);P(x-12,y-1,NE);pg(ZZ,x+10,y,x+14,y-3,x+14,y+4)}},
vivo(w,t){const k=fl(t*2)%2,a=t%6<3;olita(196,150,t);
 // capitán con catalejo
 D(pose('cap'+a,40,30,()=>{const d=a?1:-1;esp(d,20,()=>{ping(20,29,{ca:1,bu:RJ,br:[[-9,-13],[6,-4]]});tl(AM,3,14,15,4,12);tl('#c88a2c',3,8,13,3,11);R(1,9,2,5,ZZ)})}),18,-125);
 // timón que gira, con su timonel
 D(pose('ti'+fl(t*3)%3,40,30,()=>{const q=fl(t*3)%3;ping(30,29,{go:AZ,br:[[-9,-10],[-8,-6]]});R(11,18,3,11,MS);N(8,i=>{const f=i*PI/4+q*PI/12;L(12,12,12+cos(f)*11,12+sin(f)*11,MC)});N(20,i=>{const f=i*PI/10;R(12+cos(f)*8,12+sin(f)*8,2,2,MA)});EB(10,10,5,5,AM)}),62,-125);
 // el pianista y los socios que cabecean con la música
 D(pose('pi_'+k,24,22,()=>ping(11,20,{d:-1,sf:1,ca:0,pa:RJ,br:k?[[-10,-9],[-8,-6]]:[[-10,-6],[-8,-9]]})),166,-26);D(pose('so'+k,32,24,()=>{ping(9,21-k,{d:-1,sf:1,an:NE,br:[[-6,-4],[8,-12+k]]});ping(23,20+k,{sf:1,mn:RO})}),133,-28);
 {const u=(t*.5)%1;const x=196+u*10,y=-30-u*13;R(x,y,1,5,AM);R(x-2,y+4,3,2,AM);R(x,y,3,1,AM)}
 // el que repinta el mascarón, en su guindola; y la luz del faro
 D(pose('pinta'+k,40,78,()=>{L(8,10,8,72,MC);L(32,1,32,72,MC);g.translate(0,14);R(4,58,32,3,MC);R(4,61,32,1,MS);ping(22,58,{pa:RJ,br:[[-9,-7-k*4],[7,-4]]});L(13,51-k*4,8,48-k*5,MA);R(6,46-k*5,3,3,'#3aa08c');R(27,52,6,6,'#3aa08c');R(27,52,6,1,ZZ)}),319,-126);
 if(t%3<.7){R(361,-122,7,8,ZZ);R(350,-119,11,2,'#fff4c0a0');R(368,-119,10,2,'#fff4c0a0')}
 // vigía gaviota, bandera y nadador de cubierta
 D(pose('vi'+(fl(t*1.3)%4===0?1:0),28,20,()=>gav(14,19,fl(t*1.3)%4===0?-1:1)),140,-153);
 D(pose('la_'+fl(t*3)%2,60,26,()=>{const m=fl(t*3)%2;N(5,i=>{const x=i*11,y=1+x*.26;pg([RJ,T2,AM,VE,RO][i],x,y,x+6,y+1.6,x+2+m,y+8)})}),170,-130);
 D(pose('ba_'+k,44,24,()=>{ping(11,23-k,{pa:AZ,br:[[-8,-13],[8,-13]]});ping(31,22+k,{d:-1,mn:AM,br:[[-7,-13],[8,-13]]})}),236,-111)},
piezas:[{x:24,f:cofre,pl:[[0,72,30],[28,66,54]]}],
obst:[{b:'pp',per:2.6,duty:.4,hbA:[24,11],hbI:[0,0],x:262,f:i=>memo('ola'+i,()=>S(32,15,()=>{if(!i){R(2,13,28,2,TQ);N(5,k=>R(3+k*6,12+(k%2),4,1,ZZ));return}if(i===1){pg(TQ,1,15,8,9,17,6,26,9,31,15);tl(ZZ,2,5,12,11,8,18,7,25,10);R(8,12,15,1,T2);return}
  pg('#2a9cb8',1,15,4,8,9,3,17,1,24,4,29,10,31,15);pg(T2,12,15,11,10,14,6,20,6,17,10,18,15);R(20,8,1,6,T2);R(24,10,1,4,T2);for(const [x,y,r] of [[0,6,6],[2,3,6],[6,0,7],[12,0,6],[17,1,5]])EB(x,y,r,r,ZZ);EB(0,11,7,4,ZZ);EB(4,8,4,4,'#d8f4f4');EB(25,12,7,3,ZZ)}))},
 {b:'wk',n:2,fps:6,v:26,x:108,f:i=>memo('of'+i,()=>S(22,18,()=>ping(11,18,{p:1+i,fo:RJ,an:AM})))},
 {b:'st',x:290,f:()=>S(20,13,()=>{EB(0,4,20,9,'#c8382c');R(0,5,20,4,RJ);R(0,8,20,1,AM);EB(0,1,20,8,'#dfe6ee');EB(2,2,16,6,'#a86a34');N(3,i=>sard(6+i*4,4+(i%2),1,'#9ad0e8'));EB(13,0,7,3,'#f4f8fc')})}]};
}
/* Ciudad del Cabo, parte C: la escuela de natación, el bosque de algas y la pasarela de los turistas. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach(f);
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y));
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.7)*43758.5453;return q-fl(q)};
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const sh=(c,k=.25)=>mix(c,'#4a5a8a',k);
const BL='#f8f6ee',NE='#3a3a54',RS='#f49aa8',PI2='#5c5870',TU='#3ab8c0',TC='#8ae0d8',TO='#2890a8',AR='#f4e2b8',AO='#dcc08c',GR='#b0a498',GO='#8a7f88',MA='#b8875c',MO='#80593f',RO='#e8685a',AM='#ffd050',AZ='#3a78c0',VE='#5a9a6a',NA='#f09048',CL='#a8a050',CO='#74803c';
const va=(v,a,b)=>{const n=b-a,u=t*v%(2*n);return u<n?a+u:b+n-u},vuelta=(v,a,b)=>t*v%(2*(b-a))>=b-a; // ida y vuelta entre a y b
const velo=(x,y,w,h)=>N(4,i=>R(x-8+i*3,y-h-8+i*3,w+16-i*6,h+8-i*3,'#e4f4f41c'));

/* ---------- los vecinos ---------- */
// pingüino africano: antifaz negro, manchita rosa sobre el ojo, banda en el pecho
const FR='...KKKKK...|..KKKKKKK..|.KWpKKKpWK.|.KWKEKEKWK.|.KWKKBKKWK.|.KWWKBKWWK.|.KKWWWWWKK.|KKWWKKKWWKK|KKWKWWWKWKK|KKWKWWWKWKK|K.WKWWWKW.K|..WKWWWKW..|..KWWWWWK..|..KKWWWKK..|..FFF.FFF..'.split('|');
const LA='....KKKK.....|...KKKKKK....|..KKWWppKK...|..KWWKKEKK...|..KWKKKKKBBB.|..KWKKKKKBB..|..KWWKKKK....|..KKWWWWW....|..KKWKKKWW...|.KKKKWWWKW...|.KKKKWWWKWW..|KKKKWWWWKWW..|KK.KWWWWKWW..|K..KWWWWKW...|...KWWWWWW...|..KKKWWWW....'.split('|');
const PIES=['....FF.FF....','...FF...FF...','.....FFF.....'];
const PA={K:NE,W:BL,p:RS,E:'#ffffff',B:'#8c88a0',F:PI2};
const PV={K:'#2a2440',W:'#ffffff',p:'#ff8ca0',E:'#ffffff',B:'#a8a4bc',F:'#544c68'};
const spr=(l,x,y,q,f)=>F(l,(s,j)=>F([...s],(c,i)=>{if(q[c])P(x+(f?s.length-1-i:i),y+j,q[c])}));
const adorno=(x,T,o,l,d)=>{const X=x+(l?d*1:0); // T = coronilla
  if(o.flot){const c=o.flot;EB(x-8,T+9,16,6,c);R(x-6,T+10,11,1,lt(c,.5));R(x-7,T+13,14,1,dk(c,.2));const h=x+d*7;EB(h-3,T+4,6,6,c);P(h+d,T+6,INK);R(h+(d>0?3:-5),T+7,2,1,NA)}
  if(o.buf){R(x-5+(l?d:0),T+6,9,2,o.buf);R(x-d*4,T+7,2,5,o.buf)}
  if(o.ant){if(l){R(x-4,T+3,8,1,dk(o.ant,.3));R(x+d*2-(d>0?1:2),T+2,4,3,o.ant);P(x+d*2,T+2,'#ffffff')}else{R(x-5,T+3,10,1,dk(o.ant,.3));R(x-3,T+2,3,3,o.ant);R(x+1,T+2,3,3,o.ant);P(x-3,T+2,'#ffffff');P(x+1,T+2,'#ffffff')}}
  if(o.gorra){R(X-3,T-1,7,3,o.gorra);R(X-2,T-2,5,1,o.gorra);R(l?(d>0?X+3:X-6):X-3,T+1,l?4:7,1,dk(o.gorra,.25))}
  if(o.lana){R(X-3,T-1,7,2,o.lana);R(X-4,T+1,8,1,lt(o.lana,.5));R(X-1,T-3,3,2,lt(o.lana,.5))}
  if(o.paja){EB(X-4,T-3,8,6,'#f0d088');R(X-6,T+1,12,1,'#d8a860');R(X-4,T,8,1,o.paja)}};
const ping=(x,y,o={})=>{const d=o.d||1,q=o.v?PV:PA,l=o.l,T=y-(l?17:15);if(l)spr([...LA,PIES[o.p||0]],x-6,T,q,d<0);else spr(FR,x-5,T,q);if(o.up){F([-1,1],s=>{if(!l||s===d)tl(q.K,2,x+s*5,T+8,x+s*9,T+3+(o.up>1?3:0))})}adorno(x,T,o,l,d)};
const pin=(k,o,w=30,h=26)=>memo('p'+k,()=>draw(w,h,()=>ping(w>>1,h,o))); // horneado, con los pies en la base
// pingüino que nada o se desliza de panza, mirando a la izquierda
const panza=(x,y,n=0,q=PA,c)=>{EB(x-7,y-9,19,9,q.K);EB(x-8,y-5,17,5,q.W);R(x-3,y-4,1,3,q.K);pg(q.K,x+10,y-7,x+16,y-9+n,x+15,y-4+n);tl(q.F,1,x+11,y-3,x+15,y-1+n);tl(q.K,2,x+1,y-6,x+6,y-(n?11:1));EB(x-14,y-11,10,9,q.K);R(x-6,y-9,1,6,q.W);R(x-10,y-4,5,1,q.W);R(x-12,y-9,3,1,q.p);R(x-11,y-7,2,2,q.E);P(x-11,y-6,q.K);pg(q.B,x-13,y-7,x-13,y-4,x-18,y-5);if(c){R(x-8,y-9,2,8,c);R(x-6,y-10,5,2,c)}};
// michi parado: x centro, y pies
const michi=(x,y,o={})=>{const c=o.c||'#e8954a',d=o.d||1,s=sh(c,.32),cl=lt(c,.5),t=o.top||c,T=y-22;tl(s,2,x-d*4,y-3,x-d*8,y-5,x-d*8,y-11);R(x-4,y-5,3,5,o.pan||c);R(x+2,y-5,3,5,o.pan||c);R(x-4,y-1,3,1,cl);R(x+2,y-1,3,1,cl);R(x-4,T+9,9,9,t);R(x-4,T+9,1,9,sh(t));if(o.ray)N(3,i=>R(x-4,T+11+i*3,9,1,o.ray));
  F([-1,1],k=>pg(c,x+k*7,T+4,x+k*6,T-4,x+k,T+1));P(x-5,T,RS);P(x+5,T,RS);EB(x-7,T,15,11,c);R(x-1,T,1,2,s);R(x+1,T,1,2,s);const e=x+d;EB(e-3,T+6,7,4,cl);R(e-4,T+4,2,2,INK);R(e+3,T+4,2,2,INK);P(e,T+6,'#d06a6a');P(e-1,T+7,s);P(e+1,T+7,s);
  if(o.gafas){R(e-5,T+3,4,3,INK);R(e+2,T+3,4,3,INK);R(e-1,T+4,3,1,INK)}if(o.paja){EB(x-4,T-5,9,7,'#f0d088');R(x-8,T,17,1,'#d8a860');R(x-4,T-1,9,1,o.paja);F([-1,1],k=>pg(c,x+k*8,T+1,x+k*7,T-5,x+k*4,T))}
  F(o.br||[],(m,i)=>{tl(i?t:sh(t),2,x+(i?4:-4),T+11,x+m[0],T+m[1]);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
// damán sobre las rocas
const dassie=(x,y,d=1,gaf)=>{const c='#a07c60';EB(x-7,y-7,14,7,c);EB(x-5,y-3,10,3,lt(c,.25));EB(x+d*5-4,y-9,8,7,c);EB(x+d*3-1,y-10,3,3,sh(c));R(x+d*6,y-7,2,2,INK);P(x+d*8,y-5,INK);R(x-4,y-1,3,1,sh(c));R(x+2,y-1,3,1,sh(c));if(gaf){R(x+d*6-1,y-8,3,2,INK);R(x+d*3-1,y-8,4,1,INK)}};
// granito redondo de las boulders: luz de arriba a la izquierda, líquenes y grietas. y = apoyo
const roca=(x,y,w,h,s=1,p=2.5)=>{const T=['#d8ccb8','#c6b9a8',GR,'#9c9092',GO,'#746c80'],hh=h*1.16;for(let j=0;j<h;j++){const v=j/hh*2-1,m=w/2*(1-abs(v)**p)**(1/p);for(let i=rd(w/2-m);i<rd(w/2+m);i++){const u=i/w*2-1,n=hs(i*3+s,j*7),k=clamp(rd(1.9+u*1.5+v*1.7+sin(i*.11+s)*.5+sin(j*.16+i*.05+s*2)*.45+(n-.5)*.8),0,5);P(x+i,y-h+j,n>.985?'#6c6478':n<.012?'#ece2cc':T[k])}}
  tl('#746c80',1,x+w*.55,y-h*.82,x+w*.6,y-h*.6,x+w*.52,y-h*.42,x+w*.56,y-h*.2);tl('#d8ccb8',1,x+w*.55+1,y-h*.8,x+w*.6+1,y-h*.6);N(5,i=>{const a=x+w*(.2+hs(i,s)*.5),b=y-h*(.25+hs(i,s+3)*.5);EB(a,b,3+i%3*2,2+i%2,i%2?'#c8a868':'#d0b888')})};
const mata=(x,y,h=10,c=VE,s=1)=>N(9,i=>L(x+(i-4)*.6,y,x+(i-4)*1.7,y-h*(.55+hs(i,s+x)*.5),i%3?c:i%2?lt(c,.25):sh(c,.35)));
const protea=(x,y,r=6,c='#f08098')=>{L(x,y,x,y-r*2,'#5a8058',2);N(4,i=>L(x,y-3-i*2,x+(i%2?5:-5),y-6-i*2,VE,2));const Y=y-r*2-2;N(7,i=>{const a=(i-3)*.42;tl(i%2?c:lt(c,.3),3,x,Y,x+sin(a)*r,Y-cos(a)*r)});EB(x-r*.5,Y-r*.75,r+1,r,'#fff0dc');EB(x-r*.3,Y-r*.6,r*.6+1,r*.5,'#f8c8b8')};
const caja=(x,y,w,h,c,b=lt(c,.35))=>{R(x-1,y-1,w+2,h+2,dk(c,.3));R(x,y,w,h,c);R(x,y,w,1,b)};
const kelp=(x,y,h,s=0,k=1)=>{let X=x;for(let j=0;j<h;j++){X=x+sin(j*.09+s)*3*min(1,j/20);R(X,y+j,2,1,CO);if(j%8===4){const q=(j>>3)%2?1:-1,n=(9+hs(j,s)*5)*k;pg(j%3?CL:'#8c8c44',X+1,y+j,X+q*n*.6,y+j-1,X+q*n,y+j+7,X+q*n*.45,y+j+4);EB(X+(q>0?1:-2),y+j-1,3,4,'#c8b860')}}};
const cormo=(x,y,d=1,ab)=>{const c='#44445c';EB(x-3,y-10,6,9,c);tl(c,2,x+d,y-9,x+d*2,y-13,x+d,y-14);EB(x+d*2-2,y-16,4,4,c);R(x+d*3-(d<0?2:0),y-15,3,1,AM);P(x+d*2,y-15,'#7ae0d0');R(x-2,y-1,4,1,PI2);if(ab)F([-1,1],k=>{pg(c,x+k*2,y-10,x+k*10,y-13,x+k*11,y-5,x+k*8,y-7,x+k*5,y-4,x+k*2,y-5);tl('#6a6a84',1,x+k*3,y-10,x+k*9,y-12)});else R(x-d*3,y-6,2,6,c)};
const agua=(x0,x1,y0,y1,s=0)=>{for(let y=y0;y<y1;y++){const u=(y-y0)/(y1-y0);R(x0,y,x1-x0,1,mix(TU,TC,fl(u*6)/6))}N((x1-x0)*(y1-y0)/60,i=>{const y=y0+2+hs(i,s)*(y1-y0-3),x=x0+hs(i,s+1)*(x1-x0-14);R(x,y,4+hs(i,s+2)*9,1,i%3?'#b8f0e8':TO)})};
// canto de arena por donde se corre
const canto=(w,a='#fff8e0',b=AR,c=AO)=>{R(0,0,w,1,a);R(0,1,w,1,b);R(0,2,w,1,c)};

/* ---------- ESCUELA: la pileta de marea y la torre de saltos. El último de la fila llegó arriba y no se anima ---------- */
const profe=n=>memo('profe'+n,()=>draw(34,34,()=>{R(10,24,16,10,MA);R(10,24,16,1,'#e8c090');R(10,29,16,1,MO);ping(18,24,{l:1,d:-1,gorra:RO,buf:AM});tl(NE,2,13,17,8,n?13:17);tl(MO,1,8,n?13:17,0,n?5:14);EB(16,17,3,3,AM)}));
// lobo marino que aplaude
const foca=n=>memo('foca'+n,()=>draw(28,24,()=>{const c='#7c7084',b='#b8acb8',s=sh(c,.35);pg(s,15,19,21,20,26,17,25,21,27,23,18,23);EB(7,9,14,14,c);EB(8,12,8,10,b);EB(5,5,13,10,c);EB(5,9,9,6,b);R(8,9,3,2,INK);R(6,7,2,1,INK);R(12,7,2,1,INK);EB(8,12,3,2,'#d86a70');R(5,5,13,2,RO);EB(7,3,9,4,RO);R(8,3,3,1,'#f8a090');
  if(n){tl(s,3,10,15,6,18);tl(c,3,18,15,9,18)}else{tl(s,3,9,15,2,13);tl(c,3,18,15,24,12)}}));
// nadador: el largo de un pingüino de pie
const nada=n=>memo('nada'+n,()=>draw(25,15,()=>{const K=NE;EB(6,4,14,7,K);EB(5,7,13,4,BL);pg(K,17,6,23,5+n*2,22,8+n*2);tl(PI2,1,19,8,23,9+n*2);tl(K,2,11,7,15,n?2:12);EB(2,2,8,7,K);R(8,4,1,5,BL);R(4,7,4,1,BL);R(4,3,2,1,RS);P(4,5,'#ffffff');pg('#8c88a0',3,5,3,8,0,7)}));
const cabeza=(k,c)=>memo('cab'+k,()=>draw(20,13,()=>{g.save();g.translate(10,1);spr(FR.slice(0,7),-5,0,PA);adorno(0,0,{ant:c},0,1);g.restore();R(1,8,18,2,BL);R(3,10,14,1,TC)}));
const chapo=n=>memo('chapo'+n,()=>draw(26,22,()=>{N(9,i=>{const a=(i-4)*.33,r=n?17:9;tl(i%2?BL:TC,2,13,20,13+sin(a)*r*.7,20-cos(a)*r)});EB(5,17,16,5,BL)}));
const E1={w:400,
fondo(w){
  // la pileta: muro encalado de un lado, el mar del otro
  R(24,-44,352,9,'#e4e8e4');R(24,-46,352,2,BL);N(18,i=>R(26+i*20,-43,1,7,'#c0ccd0'));R(24,-36,352,1,'#a8c0c8');agua(24,376,-35,-5,3);
  F([[-27,0],[-15,1]],([y,q])=>N(39,i=>{R(28+i*9,y,8,2,(i+q)%3?BL:RO);R(28+i*9,y+2,8,1,'#58c4c8')}));R(24,-5,352,5,'#ece8dc');R(24,-5,352,1,BL);R(24,-1,352,1,'#c0bcb8');
  F([[128,'1 M'],[211,'2 M']],([x,s])=>txt(s,x,-42,'#4a88b0'));
  roca(0,0,46,66,3);dassie(24,-65,1);tl(RO,1,31,-66,33,-61);EB(30,-62,7,7,AM);EB(31,-61,5,5,BL);P(33,-59,INK); // el del cronómetro
  EB(9,-46,22,22,BL);for(const [a,b] of [[9,-39],[25,-39]])R(a,b,6,7,RO);R(17,-46,6,6,RO);R(17,-30,6,6,RO);EB(15,-40,10,10,GO);
  // el pizarrón
  tl(MO,3,58,-44,50,0);tl(MO,3,114,-44,122,0);caja(50,-104,74,60,'#a87850');R(53,-101,68,54,'#3c6c62');N(12,i=>R(56+hs(i,1)*50,-98+hs(i,2)*46,9,1,'#487a70'));R(53,-47,68,3,'#d0a070');R(60,-48,6,1,BL);R(70,-48,5,1,AM);
  txt('HOW TO DIVE',87,-97,BL,1,.5);R(65,-90,44,1,AM);R(56,-66,17,2,AM);R(57,-64,2,14,AM);const dib=(x,y,c)=>{EB(x-3,y-9,6,9,c);EB(x-1,y-6,3,5,'#3c6c62');EB(x-2,y-13,5,5,c)};dib(66,-67,BL);R(58,-81,3,5,BL);R(57,-81,1,1,BL);R(57,-77,5,1,BL);
  N(7,i=>P(72+i*3,-74-6*sin(i*.55),TC));g.save();g.translate(95,-72);g.rotate(PI);dib(0,0,BL);g.restore();tl(BL,1,86,-83,88,-85,90,-83,86,-79,90,-79);
  N(6,i=>L(102+i*3,-56,99+i*4,-62-(i%3)*4,TC));tl(TC,1,96,-54,100,-55,104,-53,108,-55,112,-53,117,-54);tl(BL,1,109,-82,112,-82,111,-79,113,-77,109,-76);tl(RS,1,111,-70,113,-72,115,-70,113,-67,111,-70);
  // los alumnos, a flote
  F([[50,{l:1,d:-1,ant:AZ,flot:'#f8a0b0'}],[69,{ant:'#58c0d8',flot:AM}],[88,{l:1,ant:VE,flot:NA}],[107,{ant:RO,flot:'#90d870',up:1}]],([x,o])=>{ping(x,-7,o);R(x-10,-8,20,3,TC);R(x-8,-8,16,1,BL)});
  // el cartel, plantado en el muro
  R(144,-86,3,42,MO);R(229,-86,3,42,MO);caja(138,-114,100,31,'#3a88a8');R(140,-112,96,27,'#4a9cb8');txt('PENGUIN',188,-109,AM,1,.5);txt('SWIM SCHOOL',188,-100,BL,2,.5);F([141,234],a=>{P(a,-111,BL);P(a,-87,BL)});panza(190,-115,1);
  // la torre de saltos de hormigón, de los años 30, sobre el muro del mar
  {const X=294,h='#f0ece4',s='#c4ccd4',o='#98a4b4';pg('#e0e4e4',X-22,-44,X+26,-44,X+20,-52,X-16,-52);R(X-16,-52,36,2,BL);
   R(X-7,-134,17,84,h);R(X+5,-134,5,84,s);R(X-7,-134,2,84,'#ffffff');F([-1,2],a=>R(X+a,-128,1,76,AZ));EB(X-5,-129,13,13,AZ);EB(X-4,-128,11,11,BL);tl(INK,1,X+1,-126,X+1,-123,X+4,-122);R(X-9,-137,21,4,BL);R(X-9,-133,21,1,o);R(X-4,-140,11,3,h);
   // dos plataformas con baranda
   F([[-76,-36,24,'3 M'],[-108,-30,24,'5 M']],([y,a,b,q])=>{pg(s,X-7,y+4,X-7,y+16,X+a+6,y+4);R(X+a,y,b-a,4,h);R(X+a,y,b-a,1,'#ffffff');R(X+a,y+4,b-a,1,o);R(X+a,y+1,3,2,RO);R(X-8,y+6,19,9,AZ);txt(q,X+1.5,y+8,BL,1,.5);R(X+13,y-11,11,1,TU);F([13,18,23],p=>R(X+p,y-11,1,11,TU))});
   // la escalera, con la fila
   F([24,33],a=>R(X+a,-122,2,78,TU));N(18,i=>R(X+26,-120+i*4.2,7,1,'#c8f0ec'));
   ping(X-20,-76,{l:1,d:-1,ant:VE,buf:RO});ping(X-28,-76,{ant:NA});ping(X+18,-76,{l:1,d:-1,gorra:AM});ping(X+30,-46,{l:1,d:-1,lana:AZ});ping(X+29,-80,{l:1,d:-1,ant:RO});ping(X+18,-108,{l:1,d:-1,up:1,buf:AM})}
  // banderines: del cartel a la torre y de la torre a la roca
  F([[238,-100,286,-134,4],[306,-134,382,-90,8]],([a,b,c,d,n])=>{const by=u=>b+(d-b)*u+22*u*(1-u);for(let u=0;u<1;u+=.008)P(a+(c-a)*u,by(u),MO);N(n,i=>{const u=(i+.5)/n,x=a+(c-a)*u,y=by(u)+1;pg([RO,AM,TU,BL][i%4],x-4,y,x+4,y,x,y+8)})});
  // al borde: banco con toallas, tablitas y ojotas
  R(270,-11,44,3,MA);R(270,-11,44,1,'#e8c090');F([273,308],a=>R(a,-8,3,8,MO));EB(275,-19,10,8,AZ);R(277,-21,6,2,NE);R(288,-13,10,2,BL);R(288,-15,10,2,RS);R(288,-17,10,2,TU);R(303,-22,2,11,RO);R(305,-24,3,13,AM);R(308,-21,2,10,'#90d870');R(282,-2,4,2,RO);R(288,-2,4,2,RO);
  ping(333,0,{l:1,d:-1,up:1,lana:RO}); 
  F([158,216],a=>R(a,-83,1,14,MO));pg(AM,152,-70,222,-70,220,-57,204,-55,186,-57,168,-55,153,-58);txt('YOU CAN DO IT!',187,-66,'#a83c48',1,.5);ping(236,-6,{up:1,ant:AM});ping(222,-20,{ant:VE});
  roca(344,0,56,54,7);roca(366,0,34,84,11,3.6);cormo(384,-85,-1,1);mata(394,-1,8);mata(8,-60,8);
  encima(()=>R(-24,-210,w+48,300,'#dcf4f420'));velo(150,0,62,30)},
piso(w,h){const T='#2a94ac';R(0,0,w,h,T); // corte de la pileta: azulejos y abajo, la clase bajo el agua
  for(let y=16;y<h;y++)R(0,y,w,1,mix('#54c8cc','#1f6488',min(1,fl((y-16)/9)/13)));N(9,i=>{const x=i*48+8;pg('#c8fff41c',x,16,x+16,16,x-24,h,x-52,h)});
  canto(w,'#ffffff','#f0ece0','#c4ccd0');R(0,3,w,13,'#e8ece8');for(let x=0;x<w;x+=8){R(x,3,1,13,'#c4d4d8');R(x+1,8,7,4,x%16?AZ:TC)}R(0,7,w,1,'#c4d4d8');R(0,12,w,1,'#c4d4d8');R(0,16,w,1,'#e8fff8');R(0,17,w,2,'#7adcd8');
  N(50,i=>R(hs(i,3)*w,22+hs(i,4)*(h-30),5+hs(i,5)*10,1,i%2?'#78d8d824':'#1c5c8030'));
  // el fondo de arena, con cosas perdidas
  for(let x=0;x<w;x++){const y=rd(94+4*sin(x*PI/50)+2*sin(x*PI/20));R(x,y,1,h-y,'#c8bc94');R(x,y,1,2,'#ece0b0');R(x,y+14+(x*7%5),1,h,'#a89c88')}N(60,i=>R(hs(i,6)*w,104+hs(i,7)*(h-104),3,1,i%2?'#e0d4a4':'#8c8478'));
  F([[14,0],[190,2],[352,4]],([x,s])=>N(3,i=>{const n=34+hs(i,s)*22;for(let j=0;j<n;j++)R(x+i*8+sin(j*.16+i+s)*2.4,97-j,2,1,j%6<3?CO:CL)}));
  EB(236,82,16,13,'#a87850');R(236,88,16,8,'#80593f');R(243,88,3,4,AM);N(4,i=>R(238+i*3,85+i%2,2,2,AM));R(301,93,7,1,RO);EB(298,91,5,4,'#a8f0f4');EB(306,91,5,4,'#a8f0f4');
  // cardumen en clase, con su maestra
  N(9,i=>{const x=72+(i%3)*15,y=52+fl(i/3)*10;EB(x,y,9,5,i===4?NA:'#d8ecf0');pg(i===4?NA:'#a8c8d8',x+8,y+2,x+12,y-1,x+12,y+5);P(x+2,y+1,INK)});EB(128,54,17,11,'#f08098');pg('#d86080',127,59,121,54,121,65);R(138,57,2,3,INK);R(136,55,6,1,INK);R(131,49,9,5,NE);R(129,53,13,1,NE);
  EB(332,81,15,11,'#e87858');N(5,i=>tl('#d86048',2,334+i*3,90,331+i*4,96));EB(334,85,4,4,BL);EB(341,85,4,4,BL);R(335,87,2,1,INK);R(342,87,2,1,INK);R(329,94,21,2,BL);txt('ZZ',352,70,BL)},
vivo(w,t){for(const n of [0,1]){profe(n);foca(n);flipX(nada(n));chapo(n)}D(profe(fl(t*1.3)%2),121,-34);D(foca(fl(t*5)%2),349,-77-rd(abs(sin(t*8))*2));
  D(cabeza(1,NA),va(13,46,122),-34+rd(sin(t*3)));D(cabeza(2,'#90d870'),va(9,254,318),-28+rd(sin(t*3+1)));
  {const u=(t%4)/1.1,x=214+22*u,y=-34-44*u*(1-u);if(u<1){D(memo('salta',()=>draw(30,26,()=>ping(15,25,{l:1,up:1,ant:AM}))),x-15,y-24)}else if(u<1.7)D(chapo(u<1.3?1:0),226,-31)}
  N(3,i=>{const u=(t*.8+i*.33)%1,k=i%2?1:-1;R(269+k*(6+u*4),-126+u*8,1,2,'#d8fcff')}); // transpira
  D(memo('cag'+(fl(t*7)%2),()=>draw(26,24,()=>ping(13+fl(t*7)%2,22,{ant:AZ,flot:AM}))),256,-130); // y le tiemblan las rodillas
  F([[44,4,w-88,22],[31,30,w-60,38]],([v,a,b,y],k)=>{const X=va(v,a,b),f=vuelta(v,a,b),q=nada(fl(t*5+k)%2);D(f?q:flipX(q),X,y+3*sin(t*2+k));N(3,i=>R(f?X+27+i*8:X-3-i*8,y+6+sin(t*3+i)*2,2,2,'#d8fcf8'))})},
piezas:[{x:150,f:()=>S(62,30,()=>{ // el trampolín
  R(8,4,4,26,'#e8a03c');R(24,4,4,26,'#e8a03c');N(4,i=>R(12,8+i*6,12,2,CREAM));R(27,4,1,26,'#a86828');R(40,6,3,24,'#e8a03c');tl('#a86828',2,42,28,27,12);R(3,28,44,2,'#a86828');EB(36,5,9,6,RO);R(0,0,62,5,'#2f9ae0');R(0,0,62,2,CREAM);N(6,i=>R(34+i*5,2,3,3,RO));R(0,4,62,1,'#1c5c98')}),pl:[[0,62,29,'b']]}],
obst:[
 {b:'wk',n:2,fps:6,v:24,x:62,hb:[12,14],f:i=>memo('tarde'+i,()=>S([18,2],[19,2],()=>ping(9,19,{l:1,d:-1,p:i+1,v:1,ant:'#ffc81e',flot:'#ff4a5c',lana:'#2f9ae0'})))}, // llega tarde a clase
 {b:'st',x:246,f:()=>memo('mojado',()=>S(15,17,()=>{pg('#d8601c',8,1,13,1,16,17,11,17);pg('#ff8a24',3,0,11,0,14,17,0,17);R(3,0,8,2,CREAM);EB(4,3,5,4,INK);tl(INK,2,6,6,9,9,12,7);tl(INK,1,3,8,6,7);P(4,5,CREAM);R(1,11,12,1,CREAM);txt('WET',7,12,CREAM,1,.5)}))}, // piso mojado: el que corre, resbala
 {b:'hp',n:2,v:24,bh:15,per:.85,x:372,f:i=>memo('bebe'+i,()=>S(22,15,()=>{const c='#8a6a78';EB(5,5+i,15,9-i,c);pg(c,17,9,21,4+i*3,22,12);EB(0,2,12,11,c);EB(0,7,7,5,'#d8b8b0');R(0,7,2,2,INK);R(4,5,2,3,INK);P(4,5,BL);EB(2,0,10,5,'#ff4a8a');R(2,4,10,1,'#ffb0d0');EB(6,11-i,6,4,'#6a4c60');P(6,9,'#ff9aa8')}))}]
};
CDC.esc.escuela=E1;

/* ---------- ALGAS: bosque de kelp, la ola grande con sus surfistas y la ballena franca que asoma a respirar ---------- */
const surf=k=>memo('surf'+k,()=>draw(44,42,()=>{const m=k==='m',c=m?RO:AM;if(m)michi(22,36,{c:'#e8954a',top:AZ,ray:BL,gafas:1,br:[[-12,9],[12,12]]});else ping(22,36,{l:1,d:-1,up:1,buf:RO});pg(c,4,34,12,37,34,37,42,33,36,39,10,39);R(10,37,25,1,BL);R(6,40,34,1,BL);R(2,39,6,2,BL)}));
const nutria=n=>memo('nut'+n,()=>draw(32,17,()=>{const c='#8c6450',b='#c8a088';EB(6,6,20,8,c);EB(8,6,14,5,b);pg(c,23,10,31,6,31,9,26,12);EB(24,3,4,5,c);EB(0,3,10,9,c);EB(1,7,7,4,b);R(1,2,2,2,c);R(7,2,2,2,c);R(3,7,2,1,INK);R(2,5,1,1,INK);R(6,5,1,1,INK);R(12,5,5,3,'#7a88a0');const y=n?1:4;R(12,y,4,2,'#b8b0a8');tl(c,2,10,8,12,y+2);tl(c,2,19,8,17,y+2);tl(CL,1,8,11,13,10,19,12,25,10);if(n){P(18,1,BL);P(10,0,BL)}EB(1,13,28,2,BL);R(7,15,18,1,TC)}));
const soplo=n=>memo('sop'+n,()=>draw(56,34,()=>{F([-1,1],k=>N(3+n*3,i=>{const a=i/8;EB(28+k*(3+a*18)-2-i*.4,30-a*27-i*.4,4+i*.8,4+i*.7,i%2?BL:'#cceef0')}))}));
const E2={w:400,perfil:[[150,-14,32]],
fondo(w){const py=x=>-rd(perfilE(E2,x));
  agua(16,392,-40,-6,5);N(24,i=>EB(16+i*16,-42+(i%3),17,5,i%2?'#cdf4ee':TC));agua(16,392,-38,-6,6);R(150,-6,240,18,TC);N(20,i=>R(156+i*11,-5+i%4*3,9,1,i%2?BL:TU));
  // la ola: un tubo, con pingüinos que nadan adentro
  for(let x=150;x<286;x++){const u=clamp((286-x)/120,0,1),y=rd(-36-74*u*u*(3-2*u));for(let j=y;j<-24;j++){const k=(j-y)/(-24-y);P(x,j,mix('#74d8d0','#2a98b0',clamp(fl(k*7+sin(x*.12+j*.08)*.8)/7,0,1)))}R(x,y,1,3,BL);if(x%5<2)R(x,y+3,1,3+hs(x)*6,'#cdf4ee')}
  EB(80,-112,118,98,'#5ccac8');EB(83,-107,111,92,'#40b0bc');N(7,i=>EB(90+i*4,-101+i*5.4,98-i*10,83-i*9,mix('#8ce4d8','#1c6c90',i/6)));N(26,i=>{const a=i*.24+2.4,r=1-hs(i,2)*.5,X=139+cos(a)*46*r,Y=-60+sin(a)*39*r;tl('#a8ece4',1,X,Y,X+sin(a)*7,Y-cos(a)*6)});
  F([[206,-70],[232,-52]],([x,y])=>{EB(x,y,17,7,'#2c7890');pg('#2c7890',x+14,y+3,x+22,y-1,x+21,y+6);EB(x-5,y-2,8,7,'#2c7890');EB(x+1,y+3,11,3,'#90d8d4')});
  N(30,i=>{const a=PI*(.86+i/29*.92),X=139+cos(a)*57,Y=-64+sin(a)*47,r=5+hs(i,9)*6;EB(X-r,Y-r*.8,r*2,r*1.6,i%4?BL:'#cdeeee')});N(16,i=>{const y=-76+i*3.6;EB(79+hs(i,4)*6-i*.2,y,11+hs(i,5)*7,8,i%3?BL:'#c0ecec')});N(20,i=>R(70+hs(i,11)*150,-120+hs(i,12)*14,2,2,BL));N(18,i=>EB(74+i*7.4,-24+sin(i*2)*2,14,8,i%2?BL:'#cdf4ee'));
  // la ballena franca: labio en arco, callos claros y el ojo chiquito junto a la boca
  {const top=x=>rd(x<336?-46-52*sin(clamp((x-262)/76,0,1)*PI/2):-98+(x-336)*.12),B='#5c6a84';for(let x=262;x<396;x++){const y=top(x);for(let j=y;j<-6;j++){const k=clamp((j-y)/80+(x-262)/420+(hs(x,j)-.5)*.08,0,1);P(x,j,k<.1?'#8494a8':k<.2?'#6c7c94':k<.62?B:'#4a5672')}}
   const lab=x=>rd(-32-17*sin(clamp((x-262)/74,0,1)*PI*.8)+(x-262)*.03);for(let x=263;x<348;x++){const y=lab(min(x,338))+(x>338?(338-x)*.8:0);if(x<339){R(x,y+2,1,-8-y,mix('#94a4b8',B,clamp((x-263)/84,0,1)));if(x%3&&x>268&&x<330)R(x,y+2,1,4,'#e8e0c8')}R(x,y,1,2,'#39425e')} // boca en arco, con las barbas
   F([[266,-59,16,9],[282,-73,11,7],[296,-84,13,7],[312,-94,10,6],[334,-83,30,8],[352,-86,14,6],[270,-32,8,6]],([x,y,a,b],k)=>{EB(x,y,a,b,'#d8ccb4');N(a/2,i=>P(x+2+hs(i,k)*(a-4),y+1+hs(i,k+4)*(b-2),i%2?'#a89888':'#f4ecd4'))});
   EB(342,-49,9,7,'#4a5672');EB(343,-48,6,5,'#241c38');P(344,-47,'#ffffff');tl('#39425e',1,341,-50,345,-52,351,-49);tl('#39425e',1,343,-41,348,-41,352,-44);
   F([[318,-74,13],[338,-68,18],[350,-58,12],[300,-62,9]],([x,y,n],k)=>{R(x,y,n,1,'#8494a8');R(x+4,y+2,n*.5,1,'#74849c');if(k%2)R(x+n-3,y-2,5,1,'#74849c')});N(26,i=>P(300+hs(i,21)*62,-78+hs(i,22)*30,i%3?'#4a5672':'#98a6b6'));tl('#8494a8',1,322,-58,330,-62,337,-61)} // brillos del agua y un rasguño viejo
  // picnic de altura
  R(336,-122,1,25,MO);pg(RO,322,-113,336,-127,350,-113);pg(BL,331,-113,336,-127,341,-113);ping(326,-96,{l:1,ant:AM});ping(346,-97,{l:1,d:-1,paja:RO});R(333,-99,6,3,BL);EB(334,-101,5,3,NA);
  N(22,i=>EB(254+i*6.4,-13+sin(i*1.7)*2,13,7,i%3?BL:'#c0ecec'));
  // la orilla: arena mojada que baja
  for(let x=14;x<390;x++){const y=py(x)-7+rd(sin(x*.09)*1.4);R(x,y,1,20,x%37<30?'#e4cfa0':'#d8c090');R(x,y,1,2,BL);R(x,y+2,1,1,'#b0dcd0')}
  F([[106,2],[222,17],[366,17]],([x,y])=>{EB(x,y-7,9,4,CO);tl(CL,2,x,y-4,x-7,y-3,x-10,y-5);tl(CL,2,x+7,y-5,x+14,y-3)});
  // la roca en equilibrio, con algas como lianas
  roca(0,0,40,92,5);roca(0,-86,92,38,9,2.2);F([[34,50,0,.8],[46,64,1,1],[58,44,2,.9],[68,58,3,1],[79,30,4,.8]],([x,n,s,k])=>kelp(x,-91,n,s,k));cormo(24,-122,1);dassie(58,-122,-1,1);mata(78,-117,9);
  michi(22,0,{c:'#a8a0b0',top:RO,ray:BL,d:1,br:[[-6,14],[9,12]]});tl(CO,2,31,-10,38,-20,46,-30); // el que se cuelga
  roca(366,14,34,120,8,3.6);F([[372,56,2,.8],[384,40,5,.8]],([x,n,s,k])=>kelp(x,-98,n,s,k));mata(386,-104,10);
  R(168,-16,2,24,MO);caja(154,-28,30,13,AM);txt('SURF',169,-24,INK,1,.5);
  encima(()=>R(-24,-210,w+48,300,'#dcf4f41e'));velo(196,14,80,54)},
piso(w,h){ // bajo la arena, el bosque de kelp por dentro
  for(let y=0;y<h;y++)R(0,y,w,1,mix('#3aa0a0','#1c4660',min(1,fl((y-14)/8)/12)));N(8,i=>pg('#e8f8b01c',i*54+20,14,i*54+38,14,i*54-6,h,i*54-34,h));
  N(20,i=>{const x=8+i*20+hs(i,3)*8;for(let j=14;j<h;j++){const X=x+sin(j*.06+i)*4;R(X,j,2,1,i%3?'#5c7444':'#446450');if((j+i*3)%11===0){const q=(j+i)%2?1:-1;pg(i%3?'#8c9048':'#5c7c50',X+1,j,X+q*8,j+1,X+q*13,j+8,X+q*6,j+5)}}});
  for(let x=0;x<w;x++){const y=11+rd(sin(x*PI/50)*2+sin(x*PI/16));R(x,3,1,y-3,'#e4cc98');R(x,y,1,2,'#b89c74');if(hs(x,1)>.8)P(x,5+hs(x,2)*5,'#c8ac78')}canto(w,'#fffaf0','#f0dcae','#ccb080');N(8,i=>{const x=20+i*49;EB(x,5,5,4,i%2?RS:BL);R(x+2,5,1,3,AO)});
  // tiburón pijama (los hay de verdad), listo para dormir
  F([[52,44,AZ],[84,60,RO]],([x,y,c],i)=>{const a='#c8c4b8',k='#4c4860';EB(x,y,28,8,a);pg(a,x+24,y+3,x+35,y-2,x+32,y+4,x+35,y+8,x+24,y+5);pg('#a8a49c',x+13,y+1,x+18,y-3,x+19,y+1);N(3,j=>R(x+4,y+1+j*2,21-j*2,1,k));EB(x-2,y+1,9,7,'#d8d4c8');R(x,y+4,3,1,INK);R(x-1,y+6,3,1,k);pg(c,x-1,y+2,x+7,y+1,x+10,y-5);R(x-1,y+1,8,1,BL);R(x+9,y-7,3,3,BL);txt('Z',x-5,y-7,BL);if(!i)txt('Z',x-9,y-14,BL)});
  // peces romanos y erizos
  F([[236,36,1],[262,46,1],[300,34,-1],[180,70,1],[346,62,-1]],([x,y,d])=>{EB(x-7,y-4,14,9,'#f07048');pg('#f07048',x-d*6,y,x-d*12,y-4,x-d*12,y+5);R(x-1,y-4,3,9,BL);R(x+d*4,y-2,2,2,INK)});
  for(let x=0;x<w;x++){const y=rd(100+5*sin(x*PI/40)+3*sin(x*PI/25));R(x,y,1,h,'#4a5068');R(x,y,1,2,'#7c8090');if(hs(x,8)>.7)R(x,y+6+hs(x,9)*30,2,1,'#646a80')}F([40,150,216,330],(x,i)=>{N(9,k=>L(x,96,x+cos(PI+k*PI/8)*9,96+sin(PI+k*PI/8)*9,'#b868a8'));EB(x-5,91,11,8,'#7c4888');P(x-2,94,BL);P(x+2,94,BL)});
  EB(262,78,30,22,'#6c5078');EB(266,82,22,18,'#38284c');R(270,88,3,3,AM);R(280,88,3,3,AM)},
vivo(w,t){for(const n of [0,1]){nutria(n);soplo(n)}surf('m');surf('p');
  D(surf('m'),133+3*sin(t*1.1),-88+3*sin(t*2.2));D(surf('p'),97+3*sin(t*1.3+1),-72+2*sin(t*2.6+1));
  D(nutria(fl(t*3)%4===1?1:0),52,-23+sin(t*1.7)*1.4);
  {const u=t%4.4;if(u<1.1)D(soplo(u<.25||u>.8?0:1),340,-134)}
  const e=memo('esp',()=>draw(w,40,()=>{for(let x=6;x<w-6;x++){const y=4-rd(perfilE(E2,x+.5)),n=rd(5+2*sin(x*PI/20)+1.5*sin(x*PI/8));R(x,y,1,n,'#c8f4ec90');R(x,y+n,1,2,BL);if(x%7<3)P(x,y+n-3,BL)}})); // la espuma va y viene
  D(e,0,-1+3*sin(t*1.2))},
piezas:[{x:196,abajo:1,f:()=>S(80,55,()=>{ // las tablas de surf
  R(6,24,4,31,'#b87848');R(70,4,4,51,'#b87848');R(9,24,1,31,'#80482c');R(73,4,1,51,'#80482c');R(40,4,4,20,'#b87848');R(43,4,1,20,'#80482c');
  const ta=(x,y,n,c,d)=>{pg(c,x,y+1,x+4,y,x+n-4,y,x+n,y+1,x+n-5,y+6,x+5,y+6);R(x+2,y,n-4,2,CREAM);R(x+5,y+5,n-10,1,dk(c,.3));N(3,i=>R(x+n*.3+i*5,y+2,3,3,d));pg(dk(c,.3),x+n-13,y+6,x+n-7,y+6,x+n-6,y+10)};ta(0,23,80,'#ff6a4a',AM);ta(32,1,48,'#22b0c8','#ff8ab0');tl('#a8b050',2,8,30,12,36,9,42)}),pl:[[2,78,32],[34,78,54]]}],
obst:[
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[24,11],hbI:[0,0],x:84,f:i=>memo('olita'+i,()=>S(30,14,()=>{const a='#12a8c8',c='#58dce0',z='#ffffff';if(!i){EB(0,11,30,4,z);R(4,12,20,1,c)}else if(i<2){pg(a,1,14,8,9,15,6,22,8,29,14);tl(z,2,6,10,14,6,22,8);R(8,11,14,1,c);R(0,13,30,1,z)}else{pg(a,3,14,12,14,9,9,5,8,8,3,15,0,22,3,29,14);tl(c,2,14,4,17,8,16,13);tl(c,2,20,5,23,9,24,13);EB(3,3,9,6,z);EB(8,0,11,6,z);EB(0,6,6,5,z);R(16,1,6,2,z);R(0,12,30,2,z);R(1,3,2,2,z)}}))},
 {b:'hg',n:2,fps:6,y:[7,7],hb:[16,12],x:316,f:i=>memo('guirn'+i,()=>S([22,3],42,()=>{const c='#4a3f78';EB(5,5,13,9,c);EB(0,2,9,8,c);pg('#ffb020',1,5,-4,7,1,8);R(2,4,2,2,'#7affe0');pg('#7a6cb8',9,8,17,7,i?22:24,i?17:0,13,i?15:1);pg(c,17,8,23,8,18,12);tl('#5c7c1c',2,6,13,4,24,9,38);tl('#5c7c1c',2,14,13,18,24,13,38);F([[2,20,-1],[17,19,1],[2,29,-1],[17,30,1],[6,35,-1],[13,35,1]],([x,y,d])=>pg('#b8c828',x+1,y,x+d*6+1,y+2,x+d*3+1,y+7,x+1,y+5));const s='#ff5a3c';pg(s,11,20,14,26,20,27,15,31,17,37,11,34,5,37,7,31,2,27,8,26);R(9,28,1,2,INK);R(12,28,1,2,INK);P(11,31,INK);P(8,31,'#ffb0a0');P(14,31,'#ffb0a0')}))}, // un cormorán lleva algas con una estrella
 {b:'rl',n:8,fps:11,v:32,x:242,f:i=>memo('boya',()=>giro(7,(u,v,rr)=>rr>38?'#d83a78':abs(u)<2?'#ffffff':v<-2?'#ff5a9a':v>3?'#ffc83c':'#ff5a9a'))[i]}]
};
CDC.esc.algas=E2;

/* ---------- PASARELA: turistas que fotografían pingüinos que fotografían turistas. Un mirador de paja sobre pilotes y una tortuga leopardo que controla la velocidad ---------- */
const turis=n=>memo('tur'+n,()=>draw(34,34,()=>{michi(15,33,{c:'#d8b088',top:RO,ray:BL,pan:'#6a88b0',paja:AZ,br:[[6,13],[12,12]]});R(22,19,9,6,'#4a4a62');R(24,17,4,2,'#4a4a62');EB(28,20,4,4,TC);if(n){R(31,13,1,7,BL);R(28,16,7,1,BL)}}));
const papa=(n,o={})=>memo('papa'+n+(o.lana||''),()=>draw(30,30,()=>{ping(18,29,{l:1,d:-1,...o});R(4,16,8,6,'#4a4a62');R(7,14,3,2,'#4a4a62');EB(2,17,4,4,AM);tl(NE,2,16,21,11,20);if(n){R(3,9,1,7,BL);R(0,12,7,1,BL)}}));
const cola=k=>memo('cola'+k,()=>draw(22,24,()=>ping(11,23,[{l:1,p:1,lana:AZ},{l:1,p:2,buf:RO},{l:1,p:1,paja:VE}][k])));
const E3={w:400,perfil:[[124,45,112]],
fondo(w){const py=x=>-rd(perfilE(E3,x));
  // el médano con fynbos y las boulders
  const du=x=>rd(-22-34*clamp((x-60)/260,0,1)-5*sin(x*.045)-26*clamp((x-150)/120,0,1));roca(300,-46,74,62,4);roca(254,-46,58,42,6);for(let x=0;x<w;x++){const y=min(du(x),py(x)-8);R(x,y,1,py(x)-y+1,x%11<7?'#dcd0a0':'#d0c494');R(x,y,1,3,'#a8b478')}
  N(64,i=>{const x=5+i*6.2,y=min(du(x),py(x)-8)+3+hs(i,2)*12;mata(x,y,8+hs(i,3)*8,[VE,'#88a868','#a8a860','#6c9478'][i%4],i)});F([[100,0],[136,1],[246,0],[330,1],[352,0]],([x,k])=>protea(x,min(du(x),py(x)-8)+6,k?7:8,k?'#f0a078':'#f08098'));N(16,i=>{const x=108+hs(i,8)*270;R(x,du(x)-6-hs(i,9)*5,2,2,i%2?AM:'#e8a0d0')});
  dassie(280,-86,-1);dassie(336,-107,1,1);
  // estacionamiento: el cartel verdadero y el auto con inquilinos
  R(0,-3,98,4,'#a8a4a8');R(0,-3,98,1,'#c8c4c4');roca(0,0,20,46,2);mata(14,-40,8);F([26,82],x=>R(x,-62,3,60,MO));caja(18,-108,76,47,'#3a7a68');R(20,-106,72,43,'#4a8c78');txt('PLEASE LOOK',56,-102,BL,1,.5);txt('UNDER YOUR CAR',56,-94,BL,1,.5);txt('FOR PENGUINS',56,-86,AM,1,.5);panza(58,-67,1);R(18,-61,76,1,'#2a5a50');
  {const c='#e8a848';pg(c,34,-22,42,-36,68,-36,78,-22);pg('#a8dce0',38,-23,44,-33,55,-33,55,-23);pg('#a8dce0',58,-23,58,-33,66,-33,73,-23);R(28,-24,60,14,c);EB(25,-24,12,15,c);EB(80,-24,13,15,c);R(29,-24,58,1,'#f8d088');R(27,-13,64,3,sh(c,.35));R(56,-23,1,11,sh(c,.3));R(59,-19,5,1,BL);EB(87,-21,5,5,BL);R(26,-20,3,4,RO);R(34,-10,48,9,'#4a4660');F([32,74],x=>{EB(x-1,-13,13,13,'#4a4660');EB(x+3,-9,5,5,'#c8c4c4')});F([46,57,68],(x,i)=>{EB(x-1,-9,8,8,BL);R(x+1,-9,4,3,NE);R(x+1,-6,2,2,NE);R(x+4,-6,2,2,NE);P(x+1,-6,BL);P(x+5,-6,BL);P(x+3,-4,NE)});R(44,-39,2,3,MO);R(62,-39,2,3,MO);pg(TU,30,-42,38,-43,76,-43,82,-41,74,-39,38,-39);R(38,-42,36,1,BL);spr(FR.slice(0,7),50,-31,PA);}
  // velocidad máxima para pingüinos
  R(111,-66,3,66,'#8c8c9c');EB(96,-94,33,33,BL);EB(97,-93,31,31,'#d85048');EB(101,-89,23,23,BL);txt('5',113,-86,INK,2,.5);txt('KM/H',113,-75,INK,1,.5);caja(98,-60,30,18,BL);R(108,-58,9,14,'#dcecec');panza(113,-46,0);
  // el mirador: techo de paja del Cabo sobre pilotes, abierto al mar
  {const Y=-64,m='#a87c58',l='#d0a478',s='#76543e',q=['#e8c888','#d4ae70','#b89060','#96724e'];
   for(const x of [146,168,192,214]){const b=py(x);R(x,Y,4,b-Y,m);R(x,Y,1,b-Y,l);R(x+3,Y,1,b-Y,s)}L(149,-18,168,Y+5,s,2);L(171,Y+5,192,-34,s,2);L(195,-36,214,Y+5,s,2);
   // mapa del sendero, entre los pilotes
   caja(172,-56,19,20,BL);R(173,-55,17,18,TC);pg('#dcd0a0',173,-37,173,-48,178,-51,182,-45,190,-43,190,-37);tl(RO,1,175,-40,179,-45,184,-41,188,-41);R(187,-43,2,2,RO);
   for(const x of [150,212]){R(x,Y-34,3,34,m);R(x+2,Y-34,1,34,s)}
   michi(166,Y,{c:'#8c86a0',top:'#6c8c5c',paja:'#5c7c50',d:-1,br:[[-8,13],[7,14]]});R(152,Y-13,8,3,'#4a4a62');R(151,Y-14,2,5,TC);R(156,Y-10,2,10,'#7c7c90'); // el largavista
   ping(181,Y,{l:1,d:-1,buf:RO});ping(192,Y,{ant:TU});michi(204,Y,{c:'#f0dcc0',top:AM,d:1,br:[[-7,14],[9,6]]});
   for(let x=147;x<218;x+=7)R(x,Y-10,1,10,l);R(145,Y-11,74,2,l);R(145,Y-9,74,1,s);R(142,Y,80,4,m);R(142,Y,80,1,'#ecc898');R(142,Y+4,80,1,s);
   // la paja
   for(let j=0;j<32;j++){const w=17+j*.86,y=Y-62+j;for(let i=-rd(w);i<w;i++){const n=hs(i,j>>2),k=(j%11>8?1:0)+(i>w*.35?1:0)+(n>.72?1:0);P(182+i,y,q[min(3,k+(n<.12?0:0))])}}
   for(let i=-44;i<44;i++)R(182+i,Y-30,1,2+hs(i,5)*4,q[1+(i&1)+(i>16?1:0)]);R(164,Y-66,37,5,'#e8e0d4');R(164,Y-62,37,2,'#b8aca8');N(6,i=>R(168+i*6,Y-66,1,5,'#c8bcb4'));
   R(181,Y-82,1,16,s);pg('#4a9a68',182,Y-82,194,Y-80,190,Y-77,194,Y-74,182,Y-73);R(182,Y-78,9,2,AM)}
  // tablero de velocidad
  R(243,-74,3,30,'#7c7c90');caja(226,-108,37,33,'#4a4a62');txt('YOUR',245,-105,BL,1,.5);txt('SPEED',245,-98,BL,1,.5);R(230,-91,29,13,'#2a2a40');
  // baranda
  for(let x=100;x<w;x++){const y=py(x);R(x,y-17,1,3,x%23<21?'#c89c70':MA);R(x,y-17,1,1,'#ecc898');R(x,y-9,1,2,MA)}for(let x=102;x<w;x+=23){const y=py(x);R(x,y-20,4,21,MA);R(x+3,y-20,1,21,MO);R(x,y-20,4,1,'#ecc898')}
  // la guardaparque: una tortuga leopardo con sombrero y paleta de 5
  {const x=233,y=py(233),Y=y-9;R(x-10,Y,20,9,MO);R(x-10,Y,20,1,'#ecc898');R(x-10,Y+5,20,1,'#5c4038');EB(x-5,Y-10,14,10,'#4c3a34');N(6,i=>{const a=x-3+(i%3)*4,b=Y-8+(i>2?4:0)-(i%3===1?1:0);R(a,b,3,3,'#f0c468');P(a+1,b+1,'#7a5030')});R(x-3,Y-1,3,1,'#a8a450');R(x+4,Y-1,3,1,'#a8a450');EB(x-10,Y-9,7,6,'#c8c868');P(x-8,Y-7,INK);R(x-12,Y-9,10,1,'#8a5c38');R(x-10,Y-11,6,2,'#b07c48');R(x-10,Y-10,6,1,AM);tl('#a8a450',2,x-4,Y-4,x-11,Y-3);R(x-13,Y-7,1,7,BL);EB(x-17,Y-14,9,9,RO);txt('5',x-14,Y-12,BL)}
  // cierre: cartel de sendero y roca
  roca(374,-45,26,76,13,3.6);mata(388,-118,9);cormo(382,-119,-1,1);
  encima(()=>R(-24,-210,w+48,300,'#e4f4f01c'));velo(248,-45,76,56)},
piso(w,h){ // el entablado de costado; abajo, los que espían
  R(0,0,w,h,'#6c5a60');for(let y=12;y<h;y++)R(0,y,w,1,mix('#5a4c5c','#8c7468',min(1,(y-12)/40)));
  N(26,i=>pg('#ffe8b018',i*16,12,i*16+3,12,i*16-9,h,i*16-14,h));
  for(let x=0;x<w;x++){const y=rd(46+4*sin(x*PI/50)+2*sin(x*PI/16));R(x,y,1,h,'#d8bc88');R(x,y,1,2,'#f4e0ac');R(x,y+20+rd(3*sin(x*PI/40)),1,h,'#c0a078');R(x,y+46+rd(4*sin(x*PI/25)),1,h,'#a08478');if(hs(x,3)>.6)R(x,y+5+hs(x,4)*(h-50),3,1,hs(x,5)>.5?'#ecd09c':'#947868')}
  for(let x=10;x<w;x+=46){R(x,8,7,46,'#94684a');R(x,8,2,46,'#bc8c60');R(x+6,8,1,46,'#5c4038');tl('#80593f',2,x+7,24,x+22,12);tl('#80593f',2,x,24,x-14,12)}
  R(0,0,w,1,'#fff0d0');R(0,1,w,2,'#e8bc84');R(0,3,w,5,'#b8855a');R(0,8,w,1,'#5c4038');for(let x=0;x<w;x+=12){R(x,1,1,7,'#80593f');P(x+5,4,'#e8bc84')}R(0,9,w,3,'#80593f');R(0,12,w,1,'#4c3840');
  const ojos=(x,y,k=1)=>F([0,7],a=>{EB(x+a,y,5,5,BL);R(x+a+1+k,y+1,2,3,INK)});ojos(24,20,0);ojos(83,19);ojos(286,20,0);ojos(334,19);
  ping(40,47,{up:1});ping(74,46,{l:1,buf:RO});R(80,31,9,3,'#4a4660');R(88,30,3,5,TC); // largavista
  ping(256,47,{l:1,d:-1,lana:AM});ping(274,48,{lana:TU});ping(316,46,{l:1});tl('#8c98a8',2,325,42,325,15,331,15);R(330,14,3,4,TC); // periscopio
  ping(366,46,{});R(359,31,6,4,'#4a4660');R(367,31,6,4,'#4a4660');EB(359,31,5,5,TC);EB(368,31,5,5,TC);
  // nidos bajo la arena
  F([[60,84],[204,78],[304,86]],([x,y],i)=>{EB(x-28,y-15,56,30,'#5c4654');EB(x-25,y-11,50,25,'#443448');tl('#c8a068',2,x-16,y+11,x-5,y+13,x+6,y+12,x+17,y+13);if(i===1){EB(x-4,y,10,12,BL);EB(x-9,y+3,8,9,'#e8e0d0');ping(x+14,y+12,{l:1,d:-1})}else{ping(x-7,y+12,{l:1});ping(x+9,y+12,{l:1,d:-1,lana:i?VE:RO});if(!i)EB(x-1,y+6,4,4,GR)}})},
vivo(w,t){for(const n of [0,1]){turis(n);papa(n);papa(n,{lana:VE});}N(3,k=>flipX(cola(k)));const s=fl(t*1.1);
  D(turis(t%2.6<.18?1:0),324,-78);D(papa((t+1.1)%2.6<.18?1:0),350,-74);D(papa((t+1.7)%2.6<.18?1:0,{lana:VE}),373,-74);
  const v=[3,4,2,5][s%4];txt(''+v,234,-89,v>4?RO:'#90e070',2);EB(247,-89,9,9,v>4?RO:'#90e070');P(249,-86,INK);P(253,-86,INK);R(249,-83,5,1,INK);
  N(3,k=>{const x=va(11,110,184)+k*16,q=cola(k);D(vuelta(11,110,184)?flipX(q):q,x-11,-rd(perfilE(E3,x))-24-(fl(t*6+k)%2))})}, // van en fila, sin pasarse de 5
piezas:[{x:250,f:()=>S(74,54,()=>{ // la boletería
  R(2,27,40,27,'#2f9ab0');N(5,i=>R(2+i*8,30,1,24,'#1c6c84'));R(7,35,30,13,CREAM);txt('TICKETS',22,39,'#c83c3c',1,.5);R(0,24,46,4,'#e89a4a');R(0,24,46,2,CREAM);R(0,28,46,1,'#a05a2c');EB(6,18,8,6,'#ffc83c');R(16,20,8,4,'#ff6a5a');R(17,21,6,1,CREAM);
  R(42,5,28,49,'#ffb84a');R(65,5,5,49,'#d8842c');R(46,13,18,18,'#3c4a78');ping(55,31,{v:1,gorra:'#e8483c'});R(44,31,22,3,CREAM);R(44,34,22,1,'#a05a2c');N(4,i=>R(44+i*6,10,3,4,i%2?CREAM:'#e8483c'));R(48,40,14,8,CREAM);txt('R5',55,42,'#2f7a58',1,.5);R(38,0,36,5,'#e8483c');R(38,0,36,2,CREAM);R(38,4,36,1,'#a02c30')}),pl:[[0,42,30],[38,74,54]]}],
obst:[
 {b:'wk',n:2,fps:8,v:34,x:176,hb:[20,9],f:i=>memo('desliza'+i,()=>S([34,1],14,()=>{panza(18,13,i,PV,'#ff4a3c');R(4,1,8,2,'#ffc81e');R(5,0,6,1,'#ffc81e')}))},
 {b:'st',x:62,f:()=>memo('camara',()=>S(18,17,()=>{tl('#e8a03c',2,8,10,3,16);tl('#e8a03c',2,10,10,15,16);R(8,10,2,6,'#a86828');R(1,2,16,10,'#ff5a6a');R(1,2,16,2,'#ffb0b0');R(4,0,6,2,'#c83448');R(12,0,3,2,AM);EB(4,3,9,9,CREAM);EB(5,4,7,7,'#2c3c70');EB(6,5,3,3,'#8ae8ff');P(15,6,CREAM)}))},
 {b:'rl',n:8,fps:11,v:30,x:356,f:i=>memo('naartjie',()=>giro(7,(u,v,rr)=>v<-4&&abs(u)<4?'#3aa04a':(v===-1||v===0)&&(u===-3||u===2||u===3||u===-2)?INK:v===3&&abs(u)<3?'#a03818':rr>40?'#e87818':'#ff9a28'))[i]}] // naartjie: la mandarina de allá
};
CDC.esc.pasarela=E3;

/* LA LUZ: la tarde tiñe cada escena con su silueta horneada. Un pilote tapa la unión entre dos suelos */
let luz=0;const lejos0=CDC.lejos;if(lejos0)CDC.lejos=(a,u,av)=>{luz=clamp((av-.3)/.5,0,1);lejos0(a,u,av)};
F(Object.keys(CDC.esc),id=>{if(id==='cola')return;const e=CDC.esc[id],v0=e.vivo,p0=e.piso,fin=id==='tafel',up=150+max(0,(e.perfil||[]).reduce((q,p)=>max(q,p[1]),0)),al=up+190;
 e.piso=(w,h)=>{p0(w,h);F(fin?[0]:id==='casillas'?[w-6]:[0,w-6],x=>{const r=(a,b,q,z,k)=>R(a,b,q,z,fin?mix(k,'#d0607c',.26):k);r(x,4,6,h,'#9c7458');r(x||5,4,1,h,x?'#c89c74':'#6c4c44');N(h/13,i=>r(x+1+i%3,16+i*13,2,5,MO));F([9,12],y=>r(x,y,6,2,'#e8d0a0'))})};
 if(!fin)e.vivo=(w,t)=>{const c=memo('luz'+id,()=>draw(w,al,()=>{g.translate(0,up);e.fondo(w);F(e.piezas,p=>{const q=p.f();g.drawImage(q,p.x,1-q.height-rd(perfilE(e,p.x+q.width/2)))});const y=x=>-rd(perfilE(e,x+.5));for(let x=0;x<w;x++)R(x,y(x),1,al,BL);encima(()=>{R(0,-up,w,al,'#ff7a78');N(6,i=>{for(let x=0;x<w;x++)R(x,y(x)+14+i*8+(x+i&1)*2,1,al,mix('#ff7a78','#84488c',(i+1)/6))})})}));
  if(luz>.02){const o=g.globalAlpha;g.globalAlpha=o*luz*.26;g.drawImage(c,0,-up);g.globalAlpha=o}v0(w,t)}});
}
camino(10, { st: 'boulders', say: ['BOULDERS BEACH', 'BOULDERS BEACH', 'BOULDERS BEACH'], cartel: ['BEACH', '#3ab8c0', '#f4e2b8', '#e8685a'], base: '#7ac8f0', bajo: '#8a7f88',
  salida: () => RK.salida({ wall: '#e8685a', line: '#c8503f', cap: '#f4e2b8', capS: '#d0b888', frame: '#f4e2b8', door: '#3ab8c0', plain: 1 }),
  inicio: 'casillas', final: 'tafel', mazo: ['colonia', 'rocas', 'naufragio', 'escuela', 'algas', 'pasarela'], foto: ['colonia', 20], ...CDC });
}
