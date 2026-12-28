'use strict';
/* ============ Lisboa: arriba del tranvía 28 por Alfama ============ */
{
const LIS = { esc: {} };
/* Lisboa: el cielo y el Tajo (lejos) y dos paneles de la calle: la tasca y el mirador das Portas do Sol. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.7)*43758.5453;return q-fl(q)};
const SO='#6a4a78',CR='#fff0d8',PI_='#e6d2b4',TJ='#c8643c',AZ='#4a7ab8',OC='#e0a850',RO='#d88a80',VB='#3a6a5a',GAT=['#e8954a','#5a5468','#f0e2cc','#a89c98','#c88a58'];
const sh=(c,k=.22)=>mix(c,SO,k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q}; // tiñe solo lo ya pintado
const aire=(x,y,w,h,a='24')=>encima(()=>R(x,y,w,h,'#f8d0a8'+a));

/* ---------- lejos: tarde dorada y puesta de sol, dos lienzos por capa que se mezclan con av ---------- */
const DIA={cielo:['#74b8dc','#9accde','#c4dcdc','#f0dcc0','#ffd2a0','#ffcf90'],n:['#fff6e4','#ffe2c0','#f0bca0'],agua:['#ffdca0','#d8c8b0','#8cb4c4'],br:'#fff4cc',m1:'#c8a8a0',m2:'#b08c90',pu:'#d8785c',cri:'#fff0d8',criS:'#c8a09c',sol:['#fff0b030','#ffeab060','#ffeeb8a0','#fffbe4'],ve:'#e8c0a0',pj:'#5a5078'};
const TAR={cielo:['#5c6cb0','#8c7cbc','#cc8cb0','#f49a90','#ffb470','#ffdc88'],n:['#ffd8b0','#f8a898','#c07ca4'],agua:['#ffc87c','#e89c84','#8c7098'],br:'#fff0b0',m1:'#c08094',m2:'#985e80',pu:'#b84c50',cri:'#ffe4b8',criS:'#a8688c',sol:['#ffe08a30','#ffd88a60','#ffe49aa0','#fff8d4'],ve:'#d08c8c',pj:'#46386a'};
const PF=640,UP=100;
const bahia=q=>draw(PF,UP+70,()=>{g.translate(0,UP);const sx=317,sy=-9;
  for(const [r,c] of [[46,q.sol[0]],[31,q.sol[0]],[21,q.sol[1]],[15,q.sol[2]],[11,q.sol[3]]])EB(sx-r,sy-r,2*r,2*r,c);
  for(let x=0;x<PF;x++){const a=x/PF*2*PI,l=x>440||x<60,h=5+2.5*sin(a*4+1)+1.6*sin(a*11)+sin(a*27);R(x,-h,1,h,q.m1);if(x<236){const c=9+11*sin(clamp((x-40)/196,0,1)*PI*.62)+1.5*sin(x*.13);R(x,-c,1,c,q.m2);if(x%3)P(x,-c,q.m1)}
    if(l){const k=4+fl(hs(fl(x/5),3)*7);R(x,-k,1,k,x%5===4?q.m1:mix(q.cri,q.m1,.45));if(x%5<4)P(x,-k,q.pu);if(x%2&&hs(x)>.4)P(x,-k+2,q.m2)}}
  PG([[224,0],[222,-19],[230,-18],[236,-10],[240,0]],q.m2); // el morro de Almada
  // Cristo Rei: pórtico de cuatro patas y los brazos abiertos
  {const x=196,y=-19;R(x-6,y-2,13,3,q.criS);for(const a of [-5,-2,2,4])R(x+a,y-21,2,20,a<1?q.cri:q.criS);R(x-5,y-24,11,4,q.cri);R(x-5,y-21,11,1,q.criS);PG([[x-2,y-35],[x+3,y-35],[x+4,y-24],[x-3,y-24]],q.cri);for(const s of [-1,1]){PG([[x+.5+s*2,y-35],[x+.5+s*10,y-35],[x+.5+s*9,y-32],[x+.5+s*2,y-29]],s<0?q.cri:q.criS);R(x+s*11-(s<0?1:0),y-35,2,2,q.cri)}R(x+2,y-34,1,10,q.criS);EB(x-2,y-40,5,5,q.cri);R(x+2,y-39,1,3,q.criS)}
  // Ponte 25 de Abril: tablero, reticulado, dos torres y los cables
  R(222,-16,214,2,q.pu);R(222,-12,214,1,q.pu);for(let x=222;x<436;x+=4)L(x,-12,x+2,-14,q.pu);R(222,-17,214,1,mix(q.pu,q.br,.6));
  const cab=(x0,x1,f)=>{for(let x=x0;x<=x1;x++){const y=f(x);P(x,y,q.pu);if(x%4===0)R(x,y+1,1,-17-y,q.pu+'90')}};
  cab(268,366,x=>-48+29*(1-((x-317)/49)**2));cab(228,268,x=>-17-31*((x-228)/40)**1.4);cab(366,408,x=>-17-31*((408-x)/42)**1.4);
  for(const x of [268,366]){R(x-3,-49,2,49,q.pu);R(x+2,-49,2,49,mix(q.pu,q.m2,.4));for(const y of [-49,-40,-31,-22])R(x-3,y,7,1,q.pu);for(const y of [-39,-30,-11]){L(x-2,y,x+2,y+7,q.pu);L(x+2,y,x-2,y+7,q.pu)}R(x-5,-2,11,3,q.criS)}
  for(const x of [228,408,434])R(x-1,-12,3,12,q.criS);
  GRAD(0,0,PF,44,q.agua,9);R(0,44,PF,30,q.agua[2]);R(0,0,PF,1,q.br);
  for(let i=0;i<190;i++){const y=fl(hs(i,1)**1.5*46)+2;R(hs(i,2)*PF,y,3+y/5,1,mix(q.agua[1],i%3?q.br:q.m2,.25+hs(i,3)*.3))}
  for(let y=1;y<44;y++){const n=5+y*.28+3*sin(y*2.1);R(sx-n+2*sin(y*1.3),y,n*2,1,y%3?q.br:q.sol[3])}
  for(let i=0;i<9;i++){const x=rd(30+i*70+hs(i,14)*30),y=rd(10+hs(i,15)*10);if(abs(x-sx)<14)continue;PG([[x,y-9],[x+5,y-1],[x,y-1]],q.cri);PG([[x-1,y-7],[x-1,y-1],[x-4,y-1]],q.criS);R(x-4,y,9,1,q.m2)}
});
const nube=(x,y,w,q,n=4)=>{for(let j=0;j<n;j++){const a=rd(w*[.34,.16,.05,0][j+4-n]),b=rd(w*[.4,.2,.02,.1][j+4-n]);R(x+a,y+j*3,w-a-b,3,q.n[j<2?0:1]);R(x+a+3,y+j*3-1,(w-a-b)*.4,1,q.n[0])}R(x+w*.08,y+n*3,w*.7,1,q.n[2]);R(x+w*.2,y+n*3+2,w*.34,1,q.n[2])};
const PN=520,nubes=(q,h)=>draw(PN,h,()=>{const v=h>150,N=v?13:7;
  for(let i=0;i<N;i++){const x=rd((i*197+hs(i,2)*50)%PN),y=rd(8+(i+.5)/N*(h-34)),w=rd(34+hs(i,3)*46);for(const d of [-PN,0,PN])nube(x+d,y,w,q,2+i%3)}
  if(!v)return; // en vertical: tres cúmulos grandes de verano y un avión, que en Lisboa siempre pasa uno
  for(const [x,y,w] of [[46,h*.42,92],[232,h*.27,70],[318,h*.63,104]]){const Y=rd(y),B=[[.17,.03,.12],[.34,-.05,.17],[.55,-.1,.2],[.74,-.02,.15],[.88,.05,.09]];
    for(const [a,b,r] of B)EB(x+w*(a-r),Y+w*(b-r),w*r*2,w*r*2,q.n[0]);R(x+4,Y+w*.05,w-8,w*.09,q.n[0]);for(const [a,b,r] of B)EB(x+w*(a-r*.5),Y+w*(b-r*.2),w*r*1.4,w*r*1.1,mix(q.n[0],q.n[1],.55));for(const [a,b,r] of B)EB(x+w*(a-r*.9),Y+w*(b-r*.45),w*r*1.3,w*r*.9,q.n[0]);
    R(x+2,Y+w*.12,w-6,3,q.n[1]);R(x+10,Y+w*.12+3,w-26,2,q.n[2]);R(x+w*.3,Y+w*.12+7,w*.5,1,q.n[1])}
  for(let i=0;i<90;i++)R(400-i,rd(h*.2),1,i<50?1:2,q.br+(i<30?'c0':i<60?'80':'40'));{const y=rd(h*.2);R(400,y-1,9,2,'#ffffff');L(404,y-1,400,y-5,q.n[1]);L(404,y+1,401,y+4,q.n[1]);R(399,y-3,2,2,q.pu)}});
const GO=[['..#......','..##.....','#..##.##.','.######wo','#..ww....','.........'],['#........','.##...##.','..#####wo','#..###...','..##.....','.#.......']];
const golo=(f,c)=>memo('go'+f+c,()=>draw(9,6,()=>GO[f].forEach((l,y)=>[...l].forEach((q,x)=>{if(q!=='.')P(x,y,q==='w'?CR:q==='o'?'#c85a48':c)}))));
const ferry=q=>draw(36,15,()=>{const n=mix('#e07a3c',q.ve,.25);PG([[0,8],[35,8],[32,14],[3,14]],n);R(1,8,34,1,q.br);R(4,3,26,5,q.cri);for(let i=0;i<8;i++)R(5+i*3,5,2,2,q.pj);R(9,1,16,2,n);R(12,0,5,1,q.cri);R(20,-1,4,3,q.pj);R(3,12,29,1,q.criS)});
const vela=q=>draw(13,17,()=>{PG([[6,0],[12,12],[6,12]],q.cri);PG([[5,3],[5,12],[0,12]],q.n[1]);R(1,13,11,2,q.pu);R(3,15,7,1,q.m2)});

/* casita de tejas vista desde arriba; ve = [color, cuánto] del aire */
const casita=(x,y,w,h,r,s,ve)=>{const v=c=>mix(c,ve[0],ve[1]),p=v(s%7<4?CR:s%7===4?OC:s%7===5?'#e8b0a0':'#c8dce0'),tj=v([TJ,'#d87848','#b85838'][s%3]),o=sh(tj,.22),l=lt(tj,.28),T=y-h,dw=max(1,rd(w/6));
  R(x,T,w,h+14,p);R(x+w-dw,T,dw,h+14,sh(p,.25));
  if(s%5===4&&w>9){const m=rd(x+w/2);PG([[x-1,T],[m,T-r-2],[x+w,T]],p);for(let i=0;i<2;i++){L(x-1,T-i,m,T-r-2-i,l);L(m,T-r-2-i,x+w,T-i,o)}if(w>14)R(m-1,T-r/2,3,3,v('#5a6a88'))}
  else{for(let j=0;j<r;j++){const a=rd((r-j)*.35);for(let i=x-1+a;i<x+w+1-a;i++)P(i,T-j,(i-x+40)%3===0?o:(i-x+40)%3===1&&j%3===1?l:tj)}R(x-1+rd(r*.35),T-r,w+2-rd(r*.7),1,l);R(x-1,T+1,w+1,1,sh(p,.35));
    if(s%4===1){R(x+w*.7,T-r-3,3,5,p);R(x+w*.7,T-r-4,3,1,tj)}if(s%6===2&&r>6){R(x+w*.3,T-r+3,4,3,v('#5a7a98'));R(x+w*.3,T-r+3,4,1,v(CR))}}
  const n=max(1,fl((w-2)/6)),wh=h>8?4:2,b=h>12?3:2;for(let k=0;k<n;k++){const a=x+2+rd(k*(w-3)/n);R(a,T+3,b,wh,v(hs(s*3+k,7)>.66?'#ffd070':'#5a6a88'));if(h>8){R(a-1,T+3+wh,b+2,1,v('#c8b0a0'));if(s%3===1){R(a-1,T+3,1,wh,v(VB));R(a+b,T+3,1,wh,v(VB))}}}
};
const pino=(x,y,h,c)=>{R(x,y-h*.6,1,h*.6,sh(c,.5));EB(x-5,y-h,12,6,c);EB(x-3,y-h-2,7,5,lt(c,.15))};
const techos=(Q,filas,ve0)=>filas.forEach(([by,cw,h,r,k,on],j)=>{const n=rd(Q/cw);for(let i=0;i<n;i++){const s=fl(hs(i,j*5+2)*997),w=rd(cw*(.92+hs(i,j+31)*.3)),x=rd(i*cw+hs(i,j+9)*3),y=rd(by+on*sin(i/n*2*PI+j*1.3)+hs(i,j+4)*3),h2=rd(h*(.8+hs(i,j+12)*.5));for(const d of [-Q,0,Q])if(x+d<Q+26&&x+d+w>-26){if(s%11===3)pino(x+d,y-h,h+3,mix('#6a8a5c',ve0,k));casita(x+d,y,w,h2,r,s,[ve0,k])}}});
const tejasLejos=q=>draw(480,110,()=>techos(480,[[16,8,4,3,.62,3],[26,12,7,5,.5,3],[40,17,10,7,.4,2],[58,24,14,9,.3,2],[78,24,14,9,.3,2],[98,24,14,9,.3,2]],q.ve));

let va=0,uu=-1e9,tt=0;
LIS.lejos=(F,u,av)=>{
  const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
  const k=clamp((va-.1)/.8,0,1),hz=F-86,id=W+'x'+H,hc=GY-86;
  const capa=(n,f)=>[DIA,TAR].map((q,i)=>memo('l'+n+i+id,()=>f(q,i)));
  const pone=([a,c],Q,off,y,cruza)=>{const x0=-((rd(off)%Q+Q)%Q);for(const [cv,al] of [[a,cruza?1-k:1],[c,k]]){if(!al||(cv===a&&k===1))continue;g.globalAlpha=al;for(let x=x0;x<W;x+=Q)g.drawImage(cv,x,rd(y))}g.globalAlpha=1};
  pone(capa('cielo',q=>draw(W,H,()=>{GRAD(0,0,W,hc,q.cielo,q.cielo.length*4);R(0,hc,W,H,q.cielo[5])})),W,0,0);
  pone(capa('nubes',q=>nubes(q,hc)),PN,u*.02+t*1.5,hz-hc,1);
  pone(capa('bahia',bahia),PF,rd(188+va*90-W/2),hz-UP);
  const fe=capa('ferry',ferry),ve=capa('vela',vela),q=k>.5?1:0,pasa=(cv,v,o,y,n)=>{const X=((t*abs(v)+o)%(W+60)+W+60)%(W+60)-40;g.drawImage(cv,rd(v>0?X:W-40-X),rd(hz+y+sin(t*1.4+o)*.8));if(n)for(let i=1;i<4;i++)R(X-i*7,hz+y+13,5,1,'#fff4cc90')};
  pasa(ve[q],-3,30,-6);pasa(fe[q],7,W*.45,6,1);pasa(ve[q],4,W*.8,12);
  pone(capa('tejas',tejasLejos),480,u*.08,F-62,1);
  for(let i=0;i<(H>W?9:5);i++){const X=((t*(17+i*3)+i*i*37+i*61)%(W+60))-30,y=(H>W?hc*(.2+.6*hs(i,8)):18+i*11)+sin(t*1.1+i*2)*9;g.drawImage(golo(sin(t*9+i*2)>0?1:0,TAR.pj),rd(X),rd(y))}
};

/* ---------- piezas de la calle ---------- */
LIS.calle={v:45,inicio:'tasca',final:'mirador',mazo:['ropa','escaleras','se','tasca','fadistas'],foto:'ropa',esc:(LIS.calle||{esc:{}}).esc};
const PT=-8; // la terraza donde se para la gente, apenas por encima del techo del tranvía
const base=w=>{ // muro de contención, vereda de calçada con olas, rieles y adoquines
  R(0,PT,w,42,'#cdb49c');for(let j=0;j<5;j++)for(let i=0;i<w/14+1;i++){const x=i*14-(j%2)*7;R(max(0,x),PT+5+j*8,min(13,x+13),7,mix('#d8c0a4',SO,.05+hs(i,j)*.16))}
  R(0,PT,w,5,'#f4e6cc');for(let x=0;x<w;x++)R(x,PT+2+rd(1.2*sin(x/w*2*PI*rd(w/14))),1,2,'#8a7c84');R(0,PT,w,1,'#fffbe8');R(0,PT+5,w,1,sh('#cdb49c',.4));
  R(0,34,w,8,'#e8d8c0');for(let x=0;x<w;x++)R(x,37+rd(1.4*sin(x/w*2*PI*rd(w/18))),1,2,'#7c7080');R(0,41,w,2,'#a89490');
  R(0,43,w,150,'#8c7c84');for(let j=0;j<30;j++)for(let i=0;i<w/8+1;i++)R(max(0,i*8-(j%2)*4),44+j*5,7,4,mix('#a08c8c',SO,hs(i,j+40)*.35));
  R(0,53,w,4,'#6a5c70');R(0,54,w,2,'#d8d0d0');R(0,54,w,1,'#fff4dc')
};
// la vereda de este lado (solo se ve en vertical): calçada con las olas del Rossio y quien mira pasar el tranvía. Va al final, igual en todos los paneles
LIS.vereda=(w,k)=>{R(0,61,w,2,'#5e5068');R(0,63,w,90,'#d4bca8');for(let x=0;x<w;x++)for(let j=0;j<8;j++)R(x,70+j*11+rd(3*sin(x*PI/20)),1,5,'#9a8492');for(let y=69;y<153;y+=3)for(let x=y%2*2;x<w;x+=4)P(x,y,'#6a4a7830');R(0,63,w,4,'#ecd8c0');R(0,63,w,1,CR);R(0,67,w,1,'#8a7488');for(let x=9;x<w;x+=20)R(x,64,1,3,'#b89c94');
  for(let i=0;i<w/48-1;i++){const x=rd(26+i*48+hs(i,k)*16),q=(i*2+k)%5,y=84;EB(x-9,y-2,18,4,'#5a4a6860');if(q<2){const c=GAT[(i+k)%5],s=sh(c,.25);TL([[x+4,y-1],[x+9,y-2],[x+11,y-7]],c,2);EB(x-6,y-11,13,12,c);R(x-1,y-10,2,8,s);PG([[x-6,y-13],[x-6,y-20],[x-1,y-16]],c);PG([[x+7,y-13],[x+7,y-20],[x+2,y-16]],s);EB(x-6,y-18,13,9,c);for(const a of [-3,0,3])R(x+a,y-18,1,3,s)}else if(q===2){paloma(x-7,y);paloma(x+6,y-3,-1)}else if(q===3)manje(x,y,'#e0506a');else{R(x-2,y-13,5,13,'#4a5a5c');R(x-2,y-13,1,13,'#8a9a98');EB(x-3,y-17,7,6,'#4a5a5c');R(x-3,y-10,7,1,'#8a9a98');R(x-3,y-1,7,1,'#4a5a5c')}}
};
// azulejos: baldosas de 8x8, un dibujo por fachada
const azul=(x,y,w,h,tp)=>{const [f,a,b]=[['#f0eee2','#5a86bc','#a8c4dc'],['#eef0dc','#4e8a78','#d8b860'],['#f4ead0','#c8884a','#6a94bc']][tp];R(x,y,w,h,f);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=i%8,v=j%8,p=min(u,7-u),q=min(v,7-v);let c=0;if(tp===0)c=p+q===3||p+q===6?a:p+q<2?b:0;else if(tp===1)c=p===q?a:p===3||q===3?b:0;else c=p+q<2?a:p===3&&q>1||q===3&&p>1?b:p===1&&q===1?a:0;if(c)P(x+i,y+j,c)}};
const tejado=(x,y,w,r,s=5)=>{const c=TJ;for(let j=0;j<r;j++){const a=rd((r-1-j)*s/r);for(let i=x+a;i<x+w-a;i++){const k=(i-x)%5;P(i,y-r+j,j%5===4?sh(c,.32):k===0?sh(c,.36):k===2?lt(c,.26):c)}}R(x+s,y-r-1,w-s*2,2,lt(c,.3));for(let i=x;i<x+w;i+=5){R(i+1,y,min(3,x+w-i-1),2,lt(c,.12));P(i+2,y+1,sh(c,.5))}};
const pared=(x,w,top,c,tp)=>{const h=PT-top;if(tp!=null)azul(x,top,w,h,tp);else{R(x,top,w,h,c);for(let i=0;i<w*h/110;i++)R(x+4+hs(x+i,1)*(w-13),top+6+hs(x+i,2)*(h-12),3+hs(i,3)*5,1,i%2?lt(c,.2):sh(c,.12))}
  R(x,top,4,h,PI_);R(x+w-4,top,4,h,sh(PI_,.15));for(let y=top+6;y<PT;y+=9){R(x,y,4,1,sh(PI_,.25));R(x+w-4,y,4,1,sh(PI_,.35))}R(x+w-5,top,1,h,SO+'40');R(x,top,w,4,CR);R(x,top+4,w,2,SO+'50')};
const ger=(x,y,w,c='#e05a50')=>{for(let i=0;i<w/5;i++){const a=x+i*5;EB(a-1,y-6-hs(a,2)*2,7,7,'#6a9058');EB(a+1,y-3,4,6,'#7eac64');P(a,y-6,c);R(a+2,y-7,2,2,c);P(a+4,y-4,c);P(a+3,y-8,lt(c,.4))}};
const vent=(x,y,w,h,o={})=>{R(x-2,y-3,w+4,h+4,PI_);R(x-3,y-4,w+6,2,CR);R(x,y,w,h,o.luz?'#ffd884':'#5c7c98');if(!o.luz)PG([[x+1,y+h],[x+w*.6,y],[x+w-1,y],[x+w*.4,y+h]],'#88a8b8');if(!o.ab){R(x+w/2-.5,y,1,h,CR);R(x,y+h*.4,w,1,CR);R(x,y,1,h,CR);R(x+w-1,y,1,h,CR)}if(o.co){R(x,y,3,h-1,o.co);R(x+w-3,y,3,h-1,o.co)}
  if(o.po)for(const a of [x-8,x+w+2]){R(a,y-1,6,h+1,o.po);for(let j=2;j<h-1;j+=2)R(a+1,y+j,4,1,sh(o.po,.35))}R(x-3,y+h,w+6,2,CR);R(x-3,y+h+2,w+6,1,sh(PI_,.4))};
const balcon=(x,y,w,f)=>{R(x,y,w,3,PI_);R(x,y+3,w,1,sh(PI_,.4));for(const a of [x+3,x+w-6]){R(a,y+4,3,3,PI_);R(a,y+7,1,2,PI_)}const c='#4a4860';R(x,y-13,w,1,c);R(x,y-2,w,1,c);for(let i=0;i<w;i+=3){R(x+i,y-12,1,11,c);if(i%6===3)R(x+i-1,y-8,3,1,c)}R(x+w-1,y-13,1,13,c);if(f)ger(x+2,y-11,w-4,f)};
const cartel=(s,x,y,c,f,k=1)=>{const w=tw(s,k)+8,a=rd(x-w/2);R(a-1,y-1,w+2,5*k+8,sh(c,.45));R(a,y,w,5*k+6,c);if(!s.includes('É'))R(a+1,y+1,w-2,1,f+'80');R(a+1,y+5*k+4,w-2,1,f+'80');txt(s,x,y+3,f,k,.5)};
const farol=(x,y,d)=>{TL([[x,y+6],[x+d*4,y+2],[x+d*8,y+1]],'#4a4860',1);const a=x+d*8;PG([[a-3,y+3],[a+3,y+3],[a+2,y+11],[a-2,y+11]],'#ffe49a');R(a-3,y+2,7,1,'#4a4860');R(a-2,y+11,5,1,'#4a4860');R(a,y+3,1,8,'#c89a5a');R(a-1,y,3,2,'#4a4860')};
const pez=(x,y,c='#88b0c8')=>{EB(x,y-1,8,3,c);R(x+1,y-1,5,1,'#4a78a0');P(x+1,y,INK);R(x+7,y-1,2,1,c);R(x+7,y+1,2,1,c)};
// gente sin contorno: x centro, y pies
const gente=(x,y,o={})=>{const d=o.d||1,n=o.ch?1:0,al=n?16:22,s=o.sk||SKINS[1],T=y-al,top=o.top||AZ,bot=o.bot||'#5a5a80',pe=o.pelo||'#4a3438',F=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,T+b,w,h,c),py=al-(n?5:7),hh=n?7:8,z='#5a4a58';
  if(o.sit){F(-2,py-1,8,3,bot);F(4,py+1,2,al-py-1,bot);F(4,al-1,3,1,z)}else if(!o.busto){F(-2,py,2,al-py,n?s:bot);F(1,py,2,al-py,n?s:bot);F(-2,al-1,3,1,z);F(1,al-1,3,1,z)}
  if(o.falda)PG([[x-3,T+py-2],[x+4,T+py-2],[x+5,T+py+4],[x-4,T+py+4]],o.falda);F(-3,hh-1,7,py-hh+1,top);F(-3,hh-1,1,py-hh+1,sh(top,.3));if(o.del){F(-1,hh,5,py-hh+3,o.del);F(-1,hh+3,5,1,sh(o.del,.12))}
  EB(x-4,T,9,hh+1,s);F(-3,0,7,2,pe);F(-4,1,3,o.largo?9:4,pe);if(o.rod)EB(x-d*2-2,T-4,6,5,pe);P(x+d,T+4,INK);P(x+d*3,T+4,INK);F(1,6,2,1,'#b8604c');if(o.big)F(0,5,5,1,pe);
  if(o.boina){F(-4,-1,9,3,o.boina);F(3,1,3,1,sh(o.boina,.3))}if(o.gorro){EB(x-4,T-6,9,6,'#ffffff');F(-3,-1,7,2,CR)}
  (o.br||[[-4,al*.62],[4,al*.62]]).forEach((m,i)=>{L(x+(i?3:-3),T+hh,x+m[0],T+m[1],sh(top,i?.05:.25),2);R(x+m[0],T+m[1],2,2,s)})};
// michi parado, como persona
const michi=(x,y,o={})=>{const d=o.d||1,c=o.c||GAT[0],cl=lt(c,.45),co=sh(c,.35),h=o.sit?18:20,T=y-h,top=o.top;TL([[x-d*4,y-3],[x-d*8,y-5],[x-d*9,y-11],[x-d*7,y-13]],co,2);
  if(o.sit){EB(x-5,y-9,12,9,c);R(x-3,y-2,4,2,cl);R(x+2,y-2,4,2,cl)}else for(const a of [-4,2]){R(x+a,y-5,3,5,c);R(x+a,y-1,4,1,cl)}
  R(x-4,T+9,9,h-13,top||c);R(x-4,T+9,1,h-13,sh(top||c,.35));if(top)R(x-4,T+12,9,1,lt(top,.4));else EB(x-1,T+10,5,6,cl);
  PG([[x-6,T+4],[x-6,T-3],[x-1,T+1]],c);PG([[x+2,T+1],[x+6,T-3],[x+6,T+4]],c);P(x-5,T,'#f0a0a0');P(x+5,T,'#f0a0a0');EB(x-7,T,15,11,c);
  const e=x+d*2;R(x-1,T,1,3,co);R(x+1,T,1,2,co);EB(e-3,T+6,7,4,cl);R(e-3,T+4,1,2,INK);R(e+3,T+4,1,2,INK);P(e,T+6,'#d06a6a');P(e-1,T+8,co);P(e+1,T+8,co);
  if(o.paja){R(x-8,T+1,17,1,'#e8c878');R(x-4,T-3,9,4,'#f0d890');R(x-4,T,9,1,o.paja)}
  (o.br||[]).forEach((m,i)=>{L(x+(i?4:-4),T+11,x+m[0],T+m[1],i?top||c:sh(top||c,.25),2);R(x+m[0]-1,T+m[1]-1,3,3,cl)})};
const paloma=(x,y,d=1,c='#a89cb0')=>{EB(x-4,y-6,9,5,c);EB(x+d*3-1,y-9,4,5,sh(c,.25));P(x+d*5,y-7,'#e8b060');R(x-d*5,y-4,3,2,sh(c,.3));P(x-1,y-1,'#d07860');P(x+1,y-1,'#d07860');R(x-2,y-4,4,1,lt(c,.3))};
const mesa=(x,y,w)=>{R(x+3,y-10,1,10,'#7a5a50');R(x+w-4,y-10,1,10,'#7a5a50');R(x,y-13,w,6,CR);for(let i=0;i<w;i+=2)for(let j=0;j<6;j+=2)R(x+i+(j/2%2),y-13+j,1,2,'#d86a5c');R(x-1,y-13,w+2,1,'#fffbe8')};
const manje=(x,y,c)=>{R(x-2,y-4,5,4,'#c87048');R(x-3,y-5,7,2,'#e09468');EB(x-4,y-11,9,7,'#6a9a58');EB(x-3,y-11,5,4,'#88b868');R(x,y-12,1,3,'#6a8a50');EB(x-1,y-15,3,3,c);P(x,y-15,lt(c,.6));R(x+3,y-12,1,4,'#a88860');R(x+4,y-13,4,3,CR);R(x+5,y-12,2,1,'#b89a90')};
// guirnalda de papel: banderitas y farolitos plegados
const guir=(x0,y0,x1,y1,s,fa)=>{const N=rd((x1-x0)/7),Y=u=>y0+(y1-y0)*u+s*4*u*(1-u),C=['#e8705c','#f4c04c','#5a94c8','#7eb068','#e890b0','#fff0d0'];for(let x=x0;x<=x1;x++)P(x,Y((x-x0)/(x1-x0)),'#7a5a60');for(let i=1;i<N;i++){const u=i/N,x=rd(x0+(x1-x0)*u),y=rd(Y(u)),c=C[(i*5+x0)%6];if(fa&&i%fa===0&&(x<130||x>190)){for(let j=0;j<10;j++){const m=[2,3,4,5,5,5,5,4,3,2][j];R(x-m,y+2+j,m*2+1,1,j%2?c:lt(c,.35))}R(x-1,y+1,3,1,sh(c,.4));R(x,y+12,1,4,sh(c,.2))}else{PG([[x-2,y+1],[x+3,y+1],[x+1+i%2,y+8]],c);R(x-2,y+1,5,1,lt(c,.4))}}};
// la sardina de papel de las Festas de Lisboa: cada tramo con su dibujo
const sardina=(w,h)=>{const m=h/2,cu=w*.86;for(let x=0;x<w;x++){const u=x/cu;let a=u<1?m*(max(0,sin(PI*min(1,u**.72*.985)))**.62):0;if(x>cu-9)a=max(a,3+(x-cu+9)/(w-cu+9)*m*.85);const hu=x>cu+4?(x-cu-4)/(w-cu-4)*m*.6:0;
  for(let y=-fl(a);y<=a;y++){if(abs(y)<hu)continue;const v=y/max(1,a);let c;if(u<.25){c=v<-.1?'#4a7ab8':'#a8cce0';if(u>.225)c='#f4c04c'}else if(u>.93)c=(x+abs(y))%5<2?'#f4c04c':'#4a7ab8';else if(v<-.5)c=(x%6===0&&y%4===0)?CR:'#3f68a8';else if(v<-.4)c='#f4c04c';else if(v<.38){const q=fl(u*9)%3,i=x%8,j=(y+40)%8,p=abs(i-3.5)+abs(j-3.5),r=hypot(i-4,j-1);c=q===0?(p<2?'#f4c04c':p<4?'#e8705c':CR):q===1?((i+j)%8<4?'#7ec0b0':'#4e8a90'):r<4&&r>2.6?'#c85a78':'#f0a8b8'}else if(v<.48)c='#e8705c';else c=x%4===1&&y%3===0?'#e0a050':'#fff0d0';if(v>.72&&u<.93)c=sh(c,.2);P(x,m+y,c)}}
  const e=rd(w*.085),k=h>20?9:5;EB(e,m-k*.75,k,k,CR);EB(e+(k>5?2:1),m-k*.5,k>>1,k>>1,INK);if(k>5){P(e+3,m-4,'#ffffff');TL([[3,m+4],[w*.06,m+6],[w*.1,m+4]],'#3a4a78',1);EB(w*.14,m+1,5,4,'#e890a0')}};

/* ---------- tasca: Santos Populares, sardina de papel, parrilla, canasto con soga y michi ladrón ---------- */
const cocinero=n=>memo('coc'+n,()=>draw(34,34,()=>{gente(12,32,{top:'#f4ecdc',del:'#d86a5c',big:1,boina:VB,br:[[-4,13],[7,n?9:12]]});PG(n?[[19,17],[27,11],[29,17],[22,21]]:[[19,21],[28,20],[28,26],[20,25]],'#d8b070');L(20,n?18:22,27,n?14:22,'#a88050');aire(0,0,34,34)}));
const ladron=n=>memo('lad'+n,()=>draw(34,20,()=>{const c='#5a5468';TL([[6,9],[2,6],[1,2]],c,2);EB(4,7,18,8,c);if(n){L(8,13,3,18,c,3);L(18,13,24,17,c,3)}else{L(9,13,12,18,c,3);L(17,13,13,18,c,3)}PG([[18,5],[18,0],[22,3]],c);PG([[25,3],[29,0],[29,6]],c);EB(18,2,12,10,c);EB(23,6,7,5,'#b0a8b8');R(23,5,1,2,'#ffe07a');R(28,5,1,2,'#ffe07a');EB(23,9,11,4,'#88b0c8');R(24,9,8,1,'#4a78a0');P(32,10,INK);R(21,9,2,1,'#88b0c8');R(21,12,2,1,'#88b0c8')}));
const mira=()=>memo('mira',()=>draw(16,9,()=>{const c='#5a5468';PG([[1,5],[1,0],[6,3]],c);PG([[9,3],[14,0],[14,5]],c);EB(1,2,14,12,c);R(4,5,2,2,'#ffe07a');R(10,5,2,2,'#ffe07a')}));
LIS.calle.esc.tasca={w:360,
fondo(w){base(w);
  // al fondo del beco, el Castelo de São Jorge
  PG([[236,-40],[236,-72],[262,-82],[300,-78],[310,-40]],'#a8a080');for(let i=0;i<16;i++)EB(238+i*4,-80+hs(i,3)*14,9,7,i%2?'#98a07c':'#b0ac88');R(244,-93,54,14,'#e0c0a0');for(const [x,y,n] of [[244,-99,11],[264,-103,12],[286,-98,12]]){R(x,y,n,22,'#ecccaa');R(x+n-3,y,3,22,'#c8a498');for(let i=0;i<n;i+=4)R(x+i,y-3,2,3,'#ecccaa');R(x+4,y+6,1,4,'#a08088')}for(let i=0;i<54;i+=4)R(244+i,-95,2,2,'#e0c0a0');
  // casa de azulejos: la vecina de arriba y el puesto de pastéis
  tejado(0,-112,98,12);pared(0,98,-112,CR,0);R(4,-53,90,3,CR);R(4,-50,90,1,SO+'50');
  R(20,-128,20,9,CR);tejado(17,-127,26,7,3);R(25,-125,10,6,'#ffd884');R(29,-125,1,6,CR);
  vent(14,-96,15,24,{po:VB,luz:1,ab:1});michi(21,-66,{c:GAT[2],sit:1});R(11,-72,21,2,CR);azul(11,-70,21,9,1);
  vent(60,-96,18,24,{ab:1,co:'#f4d0c0'});gente(68,-62,{busto:1,sk:SKINS[0],pelo:'#d0c8cc',rod:1,top:'#a878a0',del:CR,br:[[-5,12],[10,11]]});R(57,-72,24,2,CR);R(57,-70,24,7,PI_);R(57,-70,24,1,sh(PI_,.4));ger(56,-71,8);
  R(8,-42,18,34,PI_);R(10,-39,14,31,VB);R(12,-36,4,12,sh(VB,.35));R(18,-36,4,12,sh(VB,.35));R(12,-21,10,11,sh(VB,.25));P(21,-22,'#f4d080');EB(14,-34,6,6,'#d8b060');R(12,-50,11,7,CR);txt('28',17,-49,AZ,1,.5);
  R(34,-38,48,30,'#7a4a48');R(36,-37,44,19,'#ffdf9c');for(let i=0;i<6;i++){EB(38+i*7,-34,5,4,OC);P(40+i*7,-33,'#8a5038')}R(36,-30,44,1,'#a86a50');gente(59,-13,{top:'#ffffff',del:'#5a94c8',gorro:1,sk:SKINS[2],big:1,br:[[-9,14],[12,8]]});
  azul(34,-18,48,9,0);R(31,-22,54,3,CR);R(31,-19,54,1,SO+'60');for(let i=0;i<6;i++){if(i===2||i===3)continue;const x=34+i*8;EB(x,-26,7,4,'#c88848');EB(x+1,-26,5,2,'#ffe08a');P(x+2,-26,'#a05a38')}
  for(let i=0;i<9;i++){const x=30+i*6,c=i%2?CR:'#d8604c';PG([[x+1,-47],[x+7,-47],[x+6,-40],[x,-40]],c);EB(x,-42,6,4,c)}cartel('PASTÉIS',57,-58,VB,'#ffe8b0');
  // tasca ocre, bajita, con su techo y un gato durmiendo
  tejado(98,-58,148,18,3);R(118,-88,9,16,CR);R(117,-89,11,2,TJ);R(124,-86,3,14,sh(CR,.3));
  pared(98,148,-58,OC);azul(102,-22,140,14,2);R(102,-23,140,1,CR);
  R(106,-42,20,34,PI_);R(108,-39,16,31,'#6a4048');for(let i=0;i<8;i++)for(let j=0;j<29-(i%3)*2;j+=2)P(108+i*2,-39+j,['#e8705c','#f4c04c','#7ec0b0'][(i+(j>>2))%3]);
  cartel('TASCA',158,-55,'#a83c3c','#ffe8b0',2);vent(200,-46,32,20,{luz:1,ab:1});michi(209,-16,{c:GAT[3],top:RO});gente(222,-16,{busto:1,pelo:'#8a4a30',largo:1,top:VB,d:-1});R(198,-26,36,2,CR);R(198,-24,36,2,'#8a5a48');ger(199,-25,10,'#e890b0');ger(224,-25,10,'#e890b0');
  PG([[131,-8],[134,-31],[149,-31],[152,-8]],'#8a5a48');R(135,-30,13,17,'#3c4a4c');R(134,-31,15,1,'#c89060');pez(138,-26,CR);R(137,-22,9,1,'#f4c04c');R(137,-19,7,1,CR);R(137,-16,8,1,'#e890b0');
  // parrilla
  R(175,-18,2,10,'#5a4a58');R(192,-18,2,10,'#5a4a58');PG([[170,-23],[199,-23],[195,-16],[174,-16]],'#5a5068');R(171,-23,28,2,'#f08848');for(let i=0;i<6;i++)P(173+i*4,-23,'#ffe08a');R(169,-24,32,1,'#c8c0c8');for(let i=0;i<3;i++)pez(171+i*9,-26);
  mesa(208,-8,30);R(214,-22,8,1,'#ffffff');pez(213,-24);R(228,-24,5,3,'#c87048');EB(227,-28,7,5,'#7eac64');gente(242,-8,{d:-1,sk:SKINS[0],pelo:'#d8d0d0',boina:'#6a6080',top:'#8a6a90',big:1,sit:1});
  // beco de escaleras
  R(246,-60,54,52,'#d8bca0');for(let i=0;i<10;i++){const y=-8-i*5,a=i*1.9;R(246+a,y-5,54-a*2,5,mix('#e8d4b8',SO,.05+i*.03));R(246+a,y-5,54-a*2,1,'#fff4dc');R(246+a,y-1,54-a*2,1,sh('#c8b098',.3))}PG([[246,-8],[246,-74],[256,-68],[265,-58],[265,-56]],'#c89a80');PG([[300,-8],[300,-80],[291,-70],[281,-58],[281,-56]],'#e8d0b4');R(267,-48,1,40,'#5a5870');R(266,-49,3,1,'#5a5870');
  farol(300,-62,-1);manje(252,-8,'#e8705c');michi(287,-18,{c:GAT[0],sit:1,d:-1});
  // casa rosa: geranios, golondrinas de cerámica y manjericos
  tejado(300,-124,60,12);pared(300,60,-124,'#e8a498');for(const y of [-112,-74])for(const x of [314,336])vent(x,y+4,13,y<-100?20:22,{co:CR,luz:x>330&&y>-100});balcon(308,-84,46,'#e8508a');balcon(308,-46,46,'#e05a50');
  for(const [x,y] of [[331,-118],[307,-108],[353,-102]]){PG([[x-4,y-2],[x,y],[x+4,y-3],[x+1,y+3],[x-1,y+3]],'#3c4a70');P(x,y+1,CR)}
  R(302,-39,54,31,'#5a8a78');R(304,-37,50,8,VB);txt('MANJERICOS',329,-36,'#ffe8b0',1,.5);R(304,-22,50,1,'#c89060');gente(349,-8,{pelo:'#8a4a30',largo:1,top:'#f4c04c',d:-1,br:[[-7,12],[3,14]]});for(let i=0;i<5;i++)manje(309+i*8,-8,['#e8508a','#f4c04c','#e8705c','#5a94c8','#e890b0'][i]);for(let i=0;i<7;i++){const x=306+i*5,c=['#e8508a','#f4c04c','#fff0d0'][i%3];R(x+1,-25,2,3,'#6a9058');EB(x,-28,4,4,c);P(x+1,-28,lt(c,.5))}
  // guirnaldas y la sardina
  guir(98,-109,300,-118,4);guir(98,-68,300,-68,3,5);const s=draw(124,34,()=>sardina(124,32));for(const x of [128,172,212])L(x,-108,x,-96,'#7a5a60');g.drawImage(s,112,-107);
  {const c=GAT[2],x=218;EB(x+4,-79,20,9,c);PG([[x,-77],[x,-83],[x+4,-79]],c);PG([[x+5,-79],[x+9,-83],[x+9,-76]],c);EB(x,-80,10,9,c);R(x+2,-76,2,1,INK);R(x+6,-76,2,1,INK);R(x+12,-79,2,4,'#c88a58');R(x+17,-79,2,4,'#c88a58');TL([[x+23,-72],[x+26,-75],[x+25,-78]],c,2)}
  aire(-24,-210,w+48,400,'28');encima(()=>{for(let i=0;i<5;i++)R(-24,-34+i*8,w+48,200,SO+'0a')});LIS.vereda(w,1);
},
vivo(w,t){
  { // canasto que sube y baja entre la vecina y el pastelero
    const u=clamp(sin(t*.8)*1.4,-1,1),y=rd(-47+u*17),x=80;L(x,-72,x,y-7,'#8a6a58');L(x-3,y-3,x,y-7,'#a87848');L(x+3,y-3,x,y-7,'#a87848');R(x-4,y-3,9,5,'#c89050');R(x-4,y-1,9,1,'#e8b878');EB(x-3,y-5,6,3,'#ffe08a')}
  g.drawImage(cocinero(fl(t*4)%2),146,-40);
  for(let i=0;i<7;i++){const u=(t*.32+i/7)%1,r=3+u*8;EB(186+i%3*4+sin(t+i*2)*2+u*20-r/2,-28-u*42-r/2,r,r*.8,'#f8ece4'+(u<.3?'a0':u<.65?'70':'38'))}
  const q=t%6.5;if(q<3.2){if(sin(t*3)>-.8)g.drawImage(mira(),200,rd(-25-min(3,q*3)))}else{const u=q-3.2,x=204+u*52,y=x>252?-8-(x-252)*2:-8;if(x<277){g.drawImage(ladron(fl(t*9)%2),rd(x-17),rd(y-19-abs(sin(t*14))*2));if(u<1.3)txt('!',159,-41,'#c83c3c',1,.5)}}
}};

/* ---------- mirador: Portas do Sol, toda Lisboa ---------- */
const VE='#f0c4a4';
const panteao=(x,y)=>{const c=mix('#fff4e0',VE,.12),o=mix('#c8a0a8',VE,.25),v=mix('#7a6a90',VE,.25),l='#fffbec';
  R(x-29,y-25,58,29,c);R(x+12,y-25,17,29,mix(c,o,.45));for(const a of [-29,-20,-11,9,18,26])R(x+a,y-25,3,29,a>8?o:l);R(x-31,y-28,62,3,l);R(x-31,y-25,62,1,o);for(let i=-30;i<31;i+=3)R(x+i,y-31,1,3,c);R(x-30,y-32,60,1,l);R(x-9,y-23,18,27,c);PG([[x-11,y-28],[x,y-36],[x+11,y-28]],c);R(x-2,y-32,4,3,v);R(x-4,y-14,8,18,v);EB(x-4,y-18,8,8,v);for(const a of [-25,-16,14,22]){R(x+a,y-19,3,6,v);R(x+a,y-8,3,6,v)}
  R(x-15,y-46,30,14,c);R(x+6,y-46,9,14,mix(c,o,.6));R(x-16,y-47,32,2,l);for(let i=0;i<6;i++)R(x-13+i*5,y-43,2,7,v);
  for(let j=0;j<20;j++){const m=16*Math.sqrt(1-(j/20.5)**2);R(x-m,y-48-j,m*2,1,'#fff6e6');R(x+m*.35,y-48-j,m*.65,1,mix(c,o,.5));for(const k of [-.62,-.1,.42])P(x+m*k,y-48-j,o);R(x-m,y-48-j,max(1,m*.2),1,l)}
  R(x-4,y-69,8,2,l);R(x-3,y-75,6,6,c);R(x-1,y-74,2,5,v);EB(x-3,y-79,6,6,l);R(x,y-84,1,6,o);R(x-1,y-82,3,1,o)};
const vicente=(x,y)=>{const c=mix('#fff2dc',VE,.15),o=mix('#c8a0a0',VE,.25),v=mix('#7a6a90',VE,.3),l='#fffbec';
  R(x+22,y-19,58,22,c);for(let i=0;i<9;i++){R(x+27+i*6,y-15,2,4,v);R(x+27+i*6,y-7,2,4,v)}for(let i=0;i<58;i++)R(x+22+i,y-23,1,4,mix(i%3?TJ:sh(TJ),VE,.3));R(x+22,y-24,58,1,mix(lt(TJ),VE,.3));
  R(x-22,y-34,44,38,c);for(const a of [-22,-12,-4,3,10,19])R(x+a,y-34,2,38,a>8?o:l);R(x-23,y-19,46,2,l);R(x-23,y-17,46,1,o);R(x-23,y-36,46,3,l);for(let i=-10;i<11;i+=3)R(x+i,y-39,1,3,c);R(x-10,y-40,20,1,l);for(const a of [-9,-1,6]){R(x+a,y-9,4,13,v);EB(x+a,y-12,4,6,v);R(x+a,y-29,3,7,v)}
  for(const a of [-23,11]){R(x+a,y-52,12,17,c);R(x+a+9,y-52,3,17,o);R(x+a+3,y-47,5,10,v);EB(x+a+3,y-50,5,6,v);R(x+a+5,y-45,1,3,OC);EB(x+a+2,y-60,8,11,c);R(x+a+7,y-57,2,3,o);R(x+a-1,y-54,14,2,l);for(const b of [0,11])R(x+a+b,y-58,1,4,l);R(x+a+5,y-64,2,5,l);P(x+a+5,y-66,o)}};
const bugan=pts=>{for(const [x,y,r] of pts)EB(x-r,y-r*.7,r*2,r*1.5,'#6a8a50');for(const [x,y,r] of pts)for(let i=0;i<r*3.4;i++){const a=hs(x+i,y)*2*PI,m=r*Math.sqrt(hs(i,x)),X=x+cos(a)*m*1.05,Y=y+sin(a)*m*.8,c=['#d84c98','#e868a8','#c03c88','#f490c0'][i%4];R(X-1,Y-1,3,2,c);P(X,Y-2,i%3?lt(c,.2):'#ffd8e8')}};
// quiosco de refrescos: hierro verde, toldo y cúpula, como los de los miradores de Lisboa
const quiosco=(x,y)=>{const v=VB,l='#6a9a88',o=sh(VB,.35);R(x-17,y-36,34,22,'#ffdf9c');R(x-17,y-36,34,5,'#e0a868');
  R(x-15,y-24,30,1,'#a86a50');for(let i=0;i<5;i++){const c=['#e8705c','#f4c04c','#7eb068','#f0e2cc'][i%4];R(x-14+i*3,y-28,2,4,c);P(x-14+i*3,y-29,sh(c))}
  gente(x+7,y-4,{busto:1,sk:SKINS[2],pelo:'#4a3438',top:CR,del:'#d86a5c',d:-1,br:[[-9,14],[6,14]]});
  R(x-17,y-14,34,14,v);R(x-17,y-1,34,1,o);for(let i=0;i<4;i++){R(x-15+i*8,y-11,6,8,l);R(x-14+i*8,y-10,4,6,v)}R(x-20,y-16,40,3,CR);R(x-20,y-14,40,1,sh(PI_,.3));
  R(x-10,y-20,4,4,'#f4c04c');R(x-10,y-20,4,1,'#fffbe8');L(x-8,y-21,x-6,y-24,'#e8705c');R(x+11,y-21,5,5,'#a8c4dc');P(x+12,y-22,'#f4c04c');P(x+14,y-22,'#f4c04c');
  for(const a of [-17,15]){R(x+a,y-36,2,22,v);R(x+a,y-36,1,22,l)}
  for(let i=0;i<9;i++){const c=i%2?CR:'#d8604c',a=x-22+i*5;PG([[a+1,y-39],[a+5,y-39],[a+5,y-33],[a,y-33]],c);EB(a,y-35,5,4,c)}
  R(x-20,y-47,40,8,v);R(x-20,y-47,40,1,l);txt('REFRESCOS',x+.5,y-45,'#ffe8b0',1,.5);R(x-21,y-39,42,1,o);
  for(let j=0;j<12;j++){const m=rd(19*Math.cos(j/12*1.35));R(x-m,y-48-j,m*2,1,j%4===3?o:v);R(x-m*.5,y-48-j,2,1,l);R(x+m*.55,y-48-j,m*.45,1,o)}for(let i=0;i<10;i++)EB(x-20+i*4,y-49,4,3,l);R(x-3,y-62,6,3,l);R(x-1,y-67,2,6,v);EB(x-2,y-68,4,3,OC)};
const acord=n=>memo('ac'+n,()=>draw(36,30,()=>{const m=[2,4,6][n],b='#f4ece4'; // michi acordeonista, sentado en un cajón
  R(11,22,15,7,'#b07a4c');R(11,22,15,1,'#e0b070');R(11,25,15,1,'#7a5040');michi(18,24,{c:'#5a5468',top:'#5a94c8',sit:1});EB(13,4,11,5,VB);R(21,7,6,1,sh(VB,.4));R(15,5,5,1,lt(VB,.3));
  R(15-m,17,3,8,'#c83c48');R(15-m,17,3,1,'#f08080');R(18+m,17,3,8,'#c83c48');R(18+m,17,3,1,'#f08080');for(let x=18-m;x<18+m;x++){const k=(x+m)%3;R(x,17+(k===1),1,8-(k===1)*2,['#f4c04c','#a02c40','#e8705c'][k])}for(const x of [13-m,20+m])R(x,20,3,3,b)}));
const gaviota=n=>memo('gv'+n,()=>draw(14,12,()=>{EB(1,4+n,11,6,'#fff8ec');R(1,5+n,7,2,'#b0a8b8');EB(8,1+n,5,5,'#ffffff');R(12,3+n,2,1,'#f0a040');P(11,3+n,INK);R(0,6+n,3,1,'#5a5068');R(5,9+n,1,3-n,'#e08a48');R(8,9+n,1,3-n,'#e08a48')}));
LIS.calle.esc.mirador={w:420,
fondo(w){
  // el mar de tejados, de lejos a cerca (se repite cada 420), con São Vicente de Fora y el Panteão
  for(let i=-2;i<32;i++)EB(i*14-3,-60+3*sin(i/30*2*PI),17,12,mix('#94a078',VE,.5));techos(w,[[-54,9,4,3,.45,3]],VE);vicente(122,-49);panteao(268,-48);techos(w,[[-47,12,7,5,.33,3],[-38,17,9,7,.22,3],[-26,23,12,9,.12,2],[-12,30,14,11,.04,1]],VE);
  for(const [x,y] of [[176,-44],[330,-46],[212,-36]])pino(x,y,18,mix('#6a8a5c',VE,.25));
  g.clearRect(-24,-210,24,420);g.clearRect(w,-210,24,420);base(w);
  // baranda de hierro con pilares de piedra
  const h='#4e5470';R(84,-25,w-84,2,h);R(84,-26,w-84,1,'#8890a8');R(84,-11,w-84,1,h);for(let x=88;x<w;x+=4)R(x,-24,1,16,h);for(const x of [84,146,218,292,346]){R(x,-27,8,19,PI_);R(x+6,-27,2,19,sh(PI_,.3));R(x-1,-29,10,2,CR);R(x-1,-10,10,2,CR)}
  // pérgola con buganvilla y banco de azulejos
  R(0,-30,84,22,CR);azul(3,-27,78,12,0);R(28,-29,28,14,'#f0eee2');for(const q of [[28,-29,28,1],[28,-29,1,14],[55,-29,1,14]])R(...q,AZ);PG([[33,-19],[51,-19],[48,-16],[36,-16]],AZ);PG([[43,-28],[49,-20],[43,-20]],'#6a94c8');PG([[41,-27],[41,-20],[35,-20]],AZ);R(0,-31,84,2,'#fffbe8');R(0,-15,84,2,CR);R(0,-13,84,5,sh(CR,.18));
  for(const x of [0,38,77]){R(x,-66,6,36,CR);R(x+4,-66,2,36,sh(CR,.3));R(max(0,x-1),-68,8,3,PI_);R(max(0,x-1),-33,8,3,PI_)}R(0,-72,90,4,'#a87450');R(0,-72,90,1,'#d8a070');for(let i=0;i<10;i++){R(2+i*9,-76,3,5,'#8a5c48');R(2+i*9,-76,3,1,'#c89068')}
  bugan([[8,-76,8],[20,-80,10],[34,-78,10],[48,-81,11],[62,-78,10],[76,-77,10],[84,-71,8],[84,-61,6],[86,-53,4],[5,-66,5],[4,-58,4],[41,-68,7],[40,-59,4],[60,-69,5]]);for(let i=0;i<7;i++)R(6+i*13+hs(i)*5,-7+i%2,2,1,'#e868a8');
  gente(18,-8,{sit:1,sk:SKINS[0],pelo:'#d8d0d0',boina:'#6a6080',top:'#7a9a8c',bot:'#7a6a70',big:1,br:[[-3,14],[8,15]]});paloma(33,-8,-1);paloma(44,-8,-1);{const c='#5a5468';EB(56,-22,19,8,c);PG([[68,-21],[69,-27],[72,-23]],c);PG([[74,-23],[77,-27],[78,-20]],c);EB(68,-24,10,9,c);R(70,-19,2,1,'#ffe07a');R(74,-19,2,1,'#ffe07a');TL([[57,-17],[54,-14],[56,-11]],c,2)}
  // michi fotógrafo y los michis que posan
  michi(101,-8,{c:GAT[4],top:'#5a94c8',paja:'#c85a48',br:[[8,10],[11,9]]});L(116,-20,112,-8,'#5a5068');L(116,-20,121,-8,'#5a5068');R(116,-20,1,12,'#5a5068');R(111,-26,10,7,'#4a4460');R(113,-28,4,2,'#4a4460');EB(119,-25,5,5,'#a8c4dc');P(112,-25,'#e8604c');
  michi(145,-8,{c:GAT[2],top:'#e890b0',d:-1,br:[[-9,2],[5,15]]});michi(161,-8,{c:GAT[0],top:'#7eb068',d:-1,br:[[-5,15],[9,3]]});pez(168,-29);R(143,-30,5,2,'#e8508a');P(145,-31,'#ffd8e8');
  quiosco(187,-8);
  // gorra con monedas, farol, catalejo
  EB(226,-11,13,4,'#7a5a68');R(229,-11,2,1,'#ffe07a');R(233,-10,2,1,'#ffe07a');
  R(246,-66,2,58,h);R(244,-12,6,4,h);R(245,-40,4,2,h);PG([[242,-80],[252,-80],[250,-68],[244,-68]],'#ffe8a8');R(241,-67,12,1,h);R(246,-80,1,12,'#c89a5a');R(241,-82,12,2,h);R(244,-85,6,3,h);R(246,-87,2,2,h);
  R(260,-13,16,5,'#b07a4c');R(260,-13,16,1,'#e0b070');michi(267,-13,{c:GAT[3],top:'#f4c04c',br:[[5,9],[9,8]]});R(281,-28,3,20,'#4a6a64');R(279,-10,7,2,'#4a6a64');PG([[274,-32],[291,-37],[292,-31],[275,-27]],'#6a9a8c');R(291,-38,3,8,'#4a6a64');R(273,-32,2,5,'#4a6a64');
  // nena con su globito de sardina
  gente(306,-8,{ch:1,top:'#e8705c',falda:'#f4c04c',largo:1,sk:SKINS[2],br:[[-4,10],[5,4]]});TL([[312,-20],[310,-34],[309,-46]],'#a88a90',1);{const s=draw(22,10,()=>sardina(21,9));g.drawImage(s,298,-55)}
  // São Vicente, patrono de Lisboa, con su barca y los dos cuervos
  {const x=338,c='#fff6e4',o='#c0a0b0';R(x-8,-40,17,12,PI_);R(x+5,-40,4,12,sh(PI_,.25));R(x-10,-42,21,3,CR);R(x-10,-28,21,20,PI_);R(x-12,-30,25,3,CR);R(x-12,-11,25,3,CR);R(x+7,-27,4,16,sh(PI_,.25));g.save();g.translate(0,-12);PG([[x-4,-52],[x+4,-52],[x+7,-30],[x-7,-30]],c);PG([[x+1,-52],[x+4,-52],[x+7,-30],[x+2,-30]],o);R(x-1,-50,1,19,o);EB(x-4,-61,8,9,c);R(x+1,-59,3,6,o);R(x-4,-61,8,2,o);L(x-4,-49,x-11,-44,c,3);L(x+4,-49,x-3,-43,o,3);PG([[x-18,-46],[x-4,-46],[x-7,-41],[x-15,-41]],c);R(x-15,-42,9,1,o);R(x-11,-55,1,9,o);PG([[x-10,-55],[x-5,-49],[x-10,-49]],c);for(const a of [-19,-4]){R(x+a,-49,3,3,'#4a4460');P(x+a+(a<-9?-1:3),-48,'#4a4460')}g.restore()}
  // selfie con mochila, y la palmera
  michi(362,-8,{c:GAT[1],top:'#f0905c',paja:'#5a94c8',br:[[-5,15],[9,5]]});L(371,-23,381,-36,'#6a6078');R(379,-42,5,7,'#4a4460');R(380,-41,3,5,'#a8d4e4');R(353,-20,5,9,VB);R(353,-17,5,1,OC);
  {const x=394;R(x-11,-16,24,8,PI_);R(x-12,-18,26,2,CR);ger(x-10,-17,22,'#e8508a');for(let j=0;j<92;j++){const a=rd(2.5*sin(j/40));R(x+a-1,-18-j,j>84?5:4,1,j%5<2?'#8a6458':'#b88c68');P(x+a+2,-18-j,'#7a5458')}const X=x+3,Y=-110;for(const [a,b,k] of [[-23,14,0],[22,14,0],[-25,3,1],[23,3,1],[-20,-10,0],[19,-10,0],[-9,-19,1],[9,-19,1],[-13,20,1],[13,20,1]]){const c=k?'#8aa85c':'#5c8458',n=26;for(let i=0;i<=n;i++){const u=i/n,px=X+a*u,py=Y+b*u-9*sin(u*PI)*(b>-15?1:.2)+u*u*5,l=5*sin(min(1,u*1.2+.12)*PI*.86)+1;L(px,py,px-Math.sign(a)*2,py+l,c);R(px-1,py-1,2,2,lt(c,.3));if(b<5)L(px,py,px+Math.sign(a)*2,py-l*.6,c)}}EB(X-5,Y-1,5,6,OC);EB(X+1,Y,5,6,'#d08840')}
  aire(-24,-210,w+48,400,'1c');encima(()=>{for(let i=0;i<5;i++)R(-24,-30+i*8,w+48,200,SO+'0a')});LIS.vereda(w,5);
},
vivo(w,t){
  g.drawImage(acord([0,1,2,1][fl(t*3)%4]),208,-37);
  for(let i=0;i<4;i++){const u=(t*.4+i/4)%1,x=rd(226+i*3+sin(t*2+i*2)*4),y=rd(-38-u*44),c=i%2?'#c83c48':'#4a5a90';if(u<.9){R(x,y,3,2,c);R(x+2,y-6,1,6,c);if(i%2)R(x+3,y-6,2,2,c)}}
  g.drawImage(gaviota(fl(t*1.5)%2),240,-98);
  if(t%2.6<.16){EB(115,-31,14,14,'#ffffffb0');R(108,-24,28,1,'#ffffff');R(121,-38,1,28,'#ffffff')}
  for(let i=0;i<3;i++){const a=t*(.7+i*.13)+i*2.1;g.drawImage(golo(sin(t*10+i)>0?1:0,'#5a5078'),rd(205+cos(a)*(80+i*20)),rd(-112+sin(a*2)*14-i*6))}
  {const a=rd(48+sin(t*.9)*26),y=rd(-90+sin(t*2.3)*5),f=fl(t*8)%2;R(a-1-f,y,1+f,2,'#f4c04c');R(a+1,y,1+f,2,'#f4c04c');R(a,y,1,2,INK)}
  for(let i=0;i<3;i++){const u=(t*.22+i/3)%1;R(86+i*5+sin(t*2+i)*4,-58+u*50,2,1,'#e868a8')}
}};
}
/* Lisboa, parte b: cuatro paneles de la calle que pasa detrás del tranvía 28: la ropa tendida (ropa), la escalinata (escaleras), la catedral (se) y la casa de fado (fadistas). */
LIS.calle=LIS.calle||{v:45,inicio:'tasca',final:'mirador',mazo:['ropa','escaleras','se','tasca','fadistas'],foto:'ropa',esc:{}};
{
const SK=SKINS,M={},memo=(k,f)=>M[k]||(M[k]=f()),
 Z=(n,f,s=1)=>{for(let i=0;i<n;i+=s)f(i)}; // repetir
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+7.7)*43758.5453;return q-fl(q)},
 CR='#f0dcbc',PO='#b89c84',SO='#6a5480',AZ='#4a7ab8',TE='#c8643c',VB='#3a6a5a',HI='#3a3c54',LU='#ffd888',NE='#33283f',RJ='#c8483c',k0='#fff4e0',k1='#fff0dc',k2='#f0c050',k3='#f2ead8',k4='#fffaf0',k5='#d8a058',k6='#ffe08a',k7='#8a2a3a',k8='#4a5274',k9='#d8d0d0',ka='#4a3040',kb='#5a8a58',kc='#e88aa0',kd='#8a5a38',ke='#d87088';
const so=(c,k=.25)=>mix(c,SO,k),GA=['#d8904c','#8c8a9c','#504a62','#e6d8c4','#b8926c'],CL=lt(CR,.3),
 pon=(k,x,y,w,h,f)=>g.drawImage(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h-2);f()})),rd(x)-(w>>1),rd(y)-h+2); // pose horneada
const halo=(x,y,r,c=LU)=>{for(const [k,a] of [[1,'14'],[.7,'18'],[.42,'24']])EB(x-r*k,y-r*k,2*r*k,2*r*k,c+a)};
// atardecer: dorado arriba, violeta abajo
const luz=(w,noche)=>{g.globalCompositeOperation='source-atop';R(-24,-210,w+48,360,'#f6d2b436');if(noche)R(-24,-210,w+48,244,'#4a3a8a40');Z(5,i=>R(-24,-210+i*22,w+48,22,'#ffc86a'+['34','2a','20','16','0c'][i]));Z(5,i=>R(-24,-52+i*18,w+48,i<4?18:80,'#6a5490'+['0c','16','20','2a','38'][i]));g.globalCompositeOperation='source-over';suelo(w)};
// azulejos de 8x8
const TI=[(a,b)=>{R(0,0,8,8,k3);PG([[4,0],[8,4],[4,8],[0,4]],a);R(3,3,2,2,k3);for(const [x,y] of [[0,0],[7,0],[0,7],[7,7]])P(x,y,b)},
 (a,b)=>{R(0,0,8,8,b);for(const x of [-4,4])for(const y of [-4,4])EB(x,y,8,8,a);for(const x of [-2,6])for(const y of [-2,6])EB(x,y,4,4,k3)},
 (a,b)=>{R(0,0,8,8,a);R(0,0,8,1,b);R(0,0,1,8,b);R(3,3,3,3,k3);P(4,2,k3);P(4,6,k3);P(2,4,k3);P(6,4,k3);P(4,4,b)},
 (a,b)=>{R(0,0,8,8,a);R(0,0,8,1,lt(a,.4));R(0,0,1,8,lt(a,.3));R(0,7,8,1,b);R(7,0,1,8,b);R(2,2,4,4,lt(a,.14))},
 (a,b)=>{R(0,0,8,8,k3);L(0,0,7,7,a);L(7,0,0,7,a);R(3,3,2,2,b);R(3,0,2,1,b);R(3,7,2,1,b);R(0,3,1,2,b);R(7,3,1,2,b)}];
const azu=(x,y,w,h,n,a,b)=>{const q=memo('tz'+n+a,()=>draw(8,8,()=>TI[n](a,b)));for(let j=0;j<h;j+=8)Z(w,i=>{const c=min(8,w-i),d=min(8,h-j);g.drawImage(q,0,0,c,d,x+i,y+j,c,d)},8)},
 tej=(x,y,w,h,c=TE)=>{Z(w,i=>{const k=min(4,w-i),q=hs(i,x);R(x+i,y,k,h,q>.7?lt(c,.12):q<.2?so(c,.15):c);R(x+i,y,1,h,lt(c,.35));if(k>3)R(x+i+3,y,1,h,so(c,.45));for(let j=4+fl(q*2);j<h-1;j+=5)R(x+i,y+j,min(k,3),1,so(c,.3))},4);R(x,y,w,1,lt(c,.45));Z(w,i=>R(x+i,y+h,min(3,w-i),1,so(c,.35)),4);R(x,y+h+1,w,3,k1);R(x,y+h+4,w,2,'#6a548050')};
// fachada: a = color o [azulejo, color, color]; f cordones, q puertas
const casa=(x,y,w,a,o={})=>{if(typeof a==='string'){R(x,y,w,34-y,a);Z(w*(34-y)/170,i=>R(x+3+hs(i,x)*(w-12),y+4+hs(i,x+1)*(28-y),3+hs(i,3)*6,1,i%2?lt(a,.2):so(a,.12)))}else{azu(x,y,w,34-y,...a)}
 R(x,y,3,34-y,CR);R(x+w-3,y,3,34-y,so(CR,.22));for(let j=y+5;j<34;j+=9){R(x,j,3,1,PO);R(x+w-3,j,3,1,PO)}R(x+w-6,y,3,34-y,'#6a548026');
 for(const j of o.f||[]){R(x,j,w,3,CR);R(x,j+3,w,1,so(CR,.4))}R(x,22,w,12,so(CR,.3));R(x,22,w,1,CR);for(const [q,c] of o.q||[]){R(x+q-3,1,20,33,CR);R(x+q-3,1,20,1,k0);R(x+q,4,14,30,c);R(x+q,4,14,6,'#8aa0b4');R(x+q+6,10,1,24,so(c,.5));for(const a of [2,9])for(const b of [13,23])R(x+q+a,b,3,7,so(c,.35))}if(o.t!==0)tej(x-(o.v||0),y-(o.t||10),w+2*(o.v||0),o.t||10)};
// ventana: l luz, d abierta, p postigos, c cortina
const ve=(x,y,w=12,h=20,o={})=>{R(x-2,y-2,w+4,h+4,CR);R(x-3,y-3,w+6,2,lt(CR,.4));R(x-2,y+h,w+4,1,PO);const v=o.l?'#ffcf78':o.d?'#4a3c58':'#7c98b4';R(x,y,w,h,v);
 if(!o.d){if(!o.l){PG([[x,y+h*.7],[x+w*.8,y],[x+w,y],[x+w,y+3],[x+2,y+h],[x,y+h]],'#b4c4cc');R(x,y,w,3,'#5a7090')}else{R(x+1,y+h*.4,w-2,h*.6,k6)}
 if(o.c){PG([[x,y],[x+w/2,y],[x,y+h*.8]],o.c);PG([[x+w,y],[x+w/2,y],[x+w,y+h*.8]],lt(o.c,.2))}
 R(x+w/2-.5,y,1,h,k1);for(let j=5;j<h;j+=6)R(x,y+j,w,1,k1);R(x,y+rd(h/2),w,1,k4)}
 if(o.p)for(const q of [x-9,x+w+2]){R(q,y-1,7,h+2,o.p);for(let j=1;j<h;j+=2)R(q+1,y+j,5,1,so(o.p,.35));R(q,y-1,1,h+2,lt(o.p,.3))}
 R(x-3,y+h+1,w+6,2,CL);R(x-3,y+h+3,w+6,1,so(CR,.45))};
const flor=(x,y,w,c=RJ)=>{Z(w,i=>{EB(x+i-1,y-4-hs(i,x)*2,5,5,i%2?kb:'#477650');if(hs(i,x+4)>.4)R(x+i+hs(i,2)*2,y-5-hs(i,x)*2,2,2,c);P(x+i,y-3,'#8ab070')},3);Z(w,i=>R(x+i+1,y,1,2+hs(i,7)*3,kb),6)},
 mac=(x,y,c=RJ)=>{R(x,y-5,6,5,'#b8603c');R(x-1,y-6,8,2,'#d8904c');EB(x-2,y-13,10,9,'#477650');EB(x-1,y-13,6,5,'#6a9a60');R(x,y-12,2,2,c);R(x+4,y-13,2,2,c);R(x+3,y-9,2,2,c)};
// manjerico: albahaca, clavel de papel y versito
const manj=(x,y)=>{R(x,y-4,5,4,'#b8603c');R(x-1,y-5,7,2,'#d8904c');EB(x-2,y-11,9,7,'#4a8a4c');Z(5,i=>P(x-1+hs(i,x)*6,y-10+hs(i,3)*5,'#8ec070'));R(x+2,y-13,1,3,'#6a8a50');EB(x+1,y-15,3,3,'#e0506a');P(x+2,y-15,'#ffc0c8');R(x-2,y-12,1,4,'#8a6a50');R(x-5,y-14,4,3,k0);R(x-4,y-13,2,1,PO)},
 bal=(x,y,w,o={})=>{R(x,y,w,3,CR);R(x,y,w,1,k0);R(x,y+3,w,1,so(CR,.5));for(let i=3;i<w-4;i+=w-10){R(x+i,y+4,4,3,so(CR,.2));R(x+i+1,y+7,2,2,so(CR,.3))}const h=o.h||10;Z(w,i=>R(x+i,y-h,1,h,HI),3);R(x+w-1,y-h,1,h,HI);R(x,y-h,w,1,'#6a6c84');R(x,y-3,w,1,HI);if(o.r)for(let i=1;i<w-4;i+=6){P(x+i+1,y-h+3,HI);P(x+i,y-h+4,HI);P(x+i+2,y-h+4,HI);P(x+i+1,y-h+5,HI)}};
const pv=(x,y,w=13,h=27,o={})=>ve(x,y-h,w,h,o),
 far=(x,y,d=1)=>{halo(x+d*9,y+7,18);TL([[x,y+2],[x+d*4,y-2],[x+d*9,y]],HI);R(x-(d<0?1:0),y-2,2,10,HI);PG([[x+d*9-4,y+3],[x+d*9-2,y],[x+d*9+3,y],[x+d*9+5,y+3]],HI);PG([[x+d*9-4,y+3],[x+d*9+5,y+3],[x+d*9+3,y+12],[x+d*9-2,y+12]],'#ffe6a0');R(x+d*9,y+3,1,9,'#fffbe0');R(x+d*9-2,y+12,5,1,HI)};
const gol=(x,y,d=1,k='#3a4468')=>{const f=(a,b)=>[x+a*d*.5,y+b*.5];PG([f(-2,2),f(6,-4),f(10,-7),f(6,1),f(1,5)],k);PG([f(-1,3),f(-10,-1),f(-13,-3),f(-7,4),f(-2,6)],k);PG([f(-4,2),f(5,2),f(8,5),f(3,7),f(-4,7)],k);R(x+d*2-1,y+2,2,1,'#fff0e0');P(x+d*4,y+2,'#d86a4c');L(x-d*2,y+2,x-d*4,y+4,k)},
 car=(s,x,y,c,f=k0)=>{const w=tw(s)+10;R(x-w/2,y,w,11,so(c,.35));R(x-w/2+1,y+1,w-2,9,c);if(!s.includes('É'))R(x-w/2+1,y+1,w-2,1,lt(c,.3));txt(s,rd(x-w/2)+5,y+3,f)};
const chim=(x,y,h=14)=>{R(x,y-h,9,h,CR);R(x+6,y-h,3,h,so(CR,.3));R(x-1,y-h,11,2,TE);R(x+1,y-h-4,7,4,'#e0b89c');R(x+2,y-h-3,1,3,SO);R(x+5,y-h-3,1,3,SO);R(x,y-h-5,9,1,TE)},
 ant=(x,y)=>{R(x,y-20,1,20,'#7a6a88');R(x-6,y-18,13,1,'#7a6a88');for(let i=-6;i<8;i+=3)R(x+i,y-20,1,5,'#7a6a88')};
// gente: x centro, y pies, d mirada, br manos, m medio cuerpo, z ojos cerrados
const bar=n=>{const a=-(n>>1);Z(n,i=>R(a+i,-10,1,10,HI),3);R(a,-10,n,1,'#6a6c84')},
 gt=(x,y,o={})=>{const d=o.d||1,p=o.p||SK[0],T=y-21,c=o.t||RJ,h=o.h||'#4a3228';if(!o.m){if(o.f)PG([[x-3,T+13],[x+4,T+13],[x+6,T+20],[x-5,T+20]],o.f);else{R(x-3,T+14,3,6,o.b||k8);R(x+1,T+14,3,6,o.b||k8)}R(x-3,T+20,3,1,NE);R(x+1,T+20,3,1,NE)}
 R(x-3,T+7,7,8,c);R(d>0?x-3:x+3,T+7,1,8,so(c,.3));if(o.de)R(x-2,T+9,5,8,o.de);
 EB(x-3,T,7,7,p);R(x-3,T,7,2,h);R(d>0?x-3:x+3,T,1,o.l?8:4,h);if(o.l)R(d>0?x-4:x+4,T+2,1,6,h);if(o.ro)EB(d>0?x-6:x+2,T-1,5,5,h);
 if(o.z){R(x+(d>0?0:-1),T+4,1,1,INK);R(x+d*3,T+4,1,1,INK)}else{P(x+d,T+3,INK);P(x+d*3,T+3,INK)}P(x+d*2,T+5,o.a?k7:so(p,.4));if(o.a)R(x+(d>0?1:-2),T+5,2,2,k7);if(o.bi)R(x+(d>0?0:-3),T+4,4,1,o.bi);
 if(o.bo){EB(x-4,T-3,9,4,o.bo);P(x,T-4,o.bo);R(d>0?x+2:x-5,T,4,1,so(o.bo,.3))}
 (o.br||[[-4,7],[4,7]]).forEach(([a,b],i)=>{const s=x+(i?3:-3);L(s,T+8,x+a,T+8+b,i?c:so(c,.18),2);R(x+a,T+8+b,2,2,p)})};
const cara=(x,T,c,o={})=>{const d=o.d||1,s=so(c,.25);for(const q of [-1,1]){PG([[x+q*5.5+.5,T+5],[x+q*5+.5,T-3],[x+q+.5,T+1]],q*d<0?s:c);P(x+q*4,T,'#e09a98')}EB(x-6,T,13,10,c);EB(x-d*4-2,T+1,4,8,s);EB(x+d-3,T+5,7,5,lt(c,.5));R(x-1,T,1,3,s);R(x+1,T,1,3,s);
 for(const e of [-2,3])if(o.z)R(x+d*e-(d<0?1:0),T+5,2,1,INK);else R(x+d*e,T+4,1,2,INK);P(x+d,T+6,'#e07a84');if(o.a)EB(x+d-1,T+7,3,3,k7);if(o.bo)EB(x-4,T-2,9,4,o.bo);if(o.pa){PG([[x-6,T+5],[x-6,T],[x,T-3],[x+6,T],[x+6,T+2],[x-3,T+2]],o.pa);P(x-2,T,k0);P(x+3,T,k0)}};
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||GA[0],T=y-20,r=o.t||AZ;if(!o.m){TL([[x-d*4,y-5],[x-d*8,y-6],[x-d*9,y-11],[x-d*7,y-14]],c,2);R(x-4,y-3,4,3,c);R(x+1,y-3,4,3,c)}EB(x-5,T+8,11,o.m?14:11,r);R(x-1,T+10,3,o.m?9:7,o.de||r);(o.br||[[-5,16],[5,16]]).forEach(([a,q],i)=>{L(x+(i?4:-4),T+11,x+a,T+q,i?r:so(r,.2),2);R(x+a,T+q,2,2,c)});cara(x,T,c,o)};
// michi de espaldas
const esp=(x,y,c,k=0,o={})=>{EB(x-6,y-12,13,13,c);EB(x-6,y-6,4,7,so(c,.2));cabE(x+k,y-20,c);TL([[x+4,y-2],[x+9,y-2-k],[x+11,y-7-k*2]],c,2);if(o.b)R(x-4,y-11,9,2,o.b)},
 cabE=(x,T,c)=>{PG([[x-5,T+5],[x-5,T-3],[x-1,T+1]],c);PG([[x+6,T+5],[x+6,T-3],[x+2,T+1]],so(c,.15));EB(x-6,T,13,10,c);for(const q of [-2,0,2])R(x+q,T+1,1,4,so(c,.25))};
const palo=(x,y,d=1,p=0)=>{EB(x-5,y-7,10,6,'#8c8ca8');R(d>0?x-8:x+4,y-5,4,2,'#6c6c8c');if(p)EB(x+(d>0?4:-7),y-5,4,4,'#5a6a88');else{EB(x+(d>0?2:-6),y-10,4,5,'#5a6a88');P(x+d*6-(d<0?1:0),y-8,'#d8a060')}R(x-1,y-6,4,2,'#b8b8cc');R(x-1,y-1,1,1,'#d8706a');R(x+2,y-1,1,1,'#d8706a')};
// ropa al viento
const PR={cam:[13,(j,c)=>j<4?[[-3,16,c],[4,9,so(c,.25)]]:j<6?[[-3,0,so(c,.12)],[0,13,c],[13,16,so(c,.2)]]:[[0,13,c],[11,13,so(c,.2)]],14],pan:[11,(j,c)=>j<2?[[0,11,lt(c,.2)]]:j<5?[[0,11,c]]:[[0,5,c],[6,11,so(c,.15)]],17],med:[4,(j,c)=>j<2?[[0,4,k0]]:j<7?[[0,4,j%3?c:lt(c,.5)]]:[[0,7,c]],10],ves:[11,(j,c)=>j<3?[[1,3,c],[8,10,c]]:[[1-rd(j/4),10+rd(j/4),j%5===4?lt(c,.5):c]],18],toa:[14,(j,c)=>[[0,14,j%6>3?k0:c]],20],cal:[12,(j,c)=>j<6?[[0,12,j%3===1?lt(c,.4):c]]:[[0,5,c],[7,12,c]],9],del:[11,(j,c)=>j<6?[[3,8,c]]:[[0,11,j%4===1?k0:c]],16]},
 pr=(k,x,y,c,s)=>{const [w,f,h]=PR[k];for(let j=0;j<h;j++)for(const [a,b,q] of f(j,c))R(x+a+rd(s*j/h),y+j,b-a,1,q);for(const a of [1,w-2])R(x+a,y-1,1,3,'#c89058')};
const soga=(x0,y0,x1,y1,co,it,n)=>{const Y=x=>{const u=(x-x0)/(x1-x0);return rd(y0+(y1-y0)*u+co*4*u*(1-u))};for(let x=x0;x<=x1;x++)P(x,Y(x),k0);for(const [k,x,c] of it)pr(k,x,Y(x+PR[k][0]/2),c,2.6*sin(n*PI/2+x*.06));return Y};
// guirnalda
const guir=(x0,y0,x1,y1,co,n0=0)=>{const C=['#e0606a',k2,'#5aa07a','#5a8ac8','#e89058','#e8a0b8'];for(let x=x0,i=n0;x<=x1;x++){const u=(x-x0)/(x1-x0),y=rd(y0+(y1-y0)*u+co*4*u*(1-u));P(x,y,k0);if((x-x0)%8===4){const c=C[i++%6];if(i%5===0){EB(x-3,y+1,7,8,c);R(x-3,y+4,7,1,lt(c,.5));R(x-1,y+9,3,2,lt(c,.3))}else{R(x-2,y+1,5,5,c);P(x,y+5,'#fff0d800');PG([[x-2,y+6],[x+3,y+6],[x+.5,y+9]],c);P(x,y+3,k0)}}}},
 suelo=w=>{const ola=(n,y,a,c)=>{Z(w,x=>R(x,y+rd(a*sin(x/w*2*PI*rd(w/n))),1,2,c))};R(0,34,w,8,'#e8d8c0');ola(18,37,1.4,'#7c7080');R(0,41,w,2,'#a89490');R(0,43,w,107,'#8c7c84');for(let j=0;j<22;j++)Z(w/8,i=>{const x=max(0,i*8-(j%2)*4);R(x,44+j*5,min(7,w-x),4,mix('#a08c8c','#6a4a78',hs(i,j+40)*.35))});R(0,53,w,4,'#6a5c70');R(0,54,w,2,k9);R(0,54,w,1,k0);R(0,34,w,116,'#f8d0a824');R(0,34,w,116,SO+'2c');if(LIS.vereda)LIS.vereda(w,w/20%5)}; // la misma calle que en la tasca
/* ---------- ropa: la calle con más ropa tendida de Alfama; el pulóver de cuatro mangas es del perro salchicha ---------- */
LIS.calle.esc.ropa={w:380,fondo(w){
 chim(18,-184);ant(70,-184);casa(0,-176,94,[0,'#6a92c4',k5],{f:[-10,-94],q:[[14,VB],[60,RJ]]});
 casa(94,-146,98,'#e2a094',{f:[-8],t:14,q:[[16,'#6a86a8'],[66,VB]]});
 PG([[124,-158],[124,-176],[143,-190],[162,-176],[162,-158]],'#f0dcc4');PG([[119,-174],[143,-193],[167,-174],[164,-171],[143,-187],[122,-171]],TE);ve(137,-178,12,16,{d:1});flor(136,-161,14,kc);
 casa(192,-182,92,[1,'#6aa088','#e8e4cc'],{f:[-10,-96],t:12,q:[[10,'#a85848'],[62,AZ]]});chim(262,-192,12);
 casa(284,-152,96,[2,'#e0b060','#b87840'],{f:[-10,-90],q:[[36,VB]]});ant(300,-160);chim(352,-160,16);
 for(const [x,o] of [[12,{p:VB}],[62,{p:VB,c:'#f4e4d0'}]])ve(x+4,-166,12,22,o);pv(38,-101,15,30,{d:1});bal(28,-101,36,{r:1});flor(30,-109,10);
 ve(14,-84,12,24,{c:'#e8c8c0'});ve(66,-84,12,24);flor(12,-58,16,'#f0a0b0');gol(38,-84);gol(48,-76);gol(40,-67);gol(52,-60);gol(43,-53);
 ve(22,-46,22,26,{d:1});ve(68,-44,12,24,{l:1});
 R(47,-44,14,20,k5);R(48,-43,12,18,'#f4f0e0');EB(51,-41,6,6,'#5a80b8');R(51,-35,6,8,AZ);R(55,-34,3,4,'#e8b890');R(50,-27,8,1,'#5a80b8');
  for(const x of [104,137,170])pv(x,-46,13,27,x===137?{d:1}:{c:k1});ve(106,-139,12,20,{p:VB});ve(137,-139,13,20,{d:1});ve(169,-139,12,20,{p:VB,l:1});flor(136,-116,14,k2);
 R(103,-10,80,3,CR);Z(16,i=>{R(103+i*5,-8,5,6,i%2?k1:VB);EB(103+i*5,-4,5,4,i%2?k1:VB)});car('MERCEARIA',143,-24,VB);
 ve(206,-172,13,24,{p:'#a85848'});ve(256,-172,13,24,{p:'#a85848',l:1});ve(206,-136,13,26,{c:'#f0d8b8'});
 pv(238,-101,15,30,{d:1});bal(228,-101,36,{r:1});flor(252,-109,10,kc);
 ve(204,-84,16,26,{d:1});ve(256,-82,13,24);flor(254,-56,16);
 pv(236,-16,15,28);bal(226,-16,36);mac(228,-16);mac(252,-16,k2);ve(202,-42,12,22,{c:'#e8c8c0'});ve(266,-42,12,22);
 ve(296,-142,12,22,{p:AZ});ve(354,-142,12,22,{p:AZ});ve(325,-142,14,22,{d:1});flor(323,-118,18);
 ve(350,-84,16,26,{d:1});ve(296,-82,12,24,{c:k1});gol(322,-76,-1);gol(332,-68,-1);gol(322,-61,-1);
 pv(316,-16,16,29,{d:1});bal(300,-16,56,{r:1});flor(301,-25,10);manj(347,-16);ve(290,-44,8,18);
 EB(207,-66,12,8,GA[2]);cara(217-6,-72,GA[2],{z:1});R(201,-58,22,2,CL);
 luz(w)
},vivo(w,t){
 const n=fl(t*3.5)%4,q=fl(t*2)%2,p=fl(t*1.2)%2;
 g.drawImage(memo('rop'+n,()=>draw(w,170,()=>{g.translate(0,180);
  soga(194,-140,380,-114,6,[['cam',202,'#d87a80'],['med',222,RJ],['med',229,RJ],['cal',238,'#8ab0d8'],['ves',256,'#e8a850'],['pan',274,'#5a78a8'],['toa',290,'#e08a8a'],['cam',311,'#8ac0a0'],['del',334,'#d86a5a'],['med',350,k2],['med',357,k2],['cal',366,'#a890c0']],n);
  // sábanas de la vecina de enfrente, y el pulóver del salchicha
  const Y=soga(80,-112,208,-110,5,[['med',151,k2],['med',158,k2],['cam',188,'#7aa8c8']],n),sab=(x0,w,h,f)=>{Z(w,i=>{const y=Y(x0+i)+rd(1.3*sin(i*.24+x0+n*PI/2));Z(h,j=>P(x0+i,y+j,j>h-3?so(f(i,j),.2):f(i,j)));if(i%9===8)R(x0+i,y,1,h,'#6a548026')});for(const i of [1,w>>1,w-3])R(x0+i,Y(x0+i)-1,2,3,'#c89058')};
  sab(85,28,24,i=>fl(i/4)%2?k0:RJ);sab(115,13,15,(i,j)=>(i+j)%6<1?'#8ab0d8':k4);sab(165,22,25,(i,j)=>j===19||j===3?AZ:(i%6===3&&j%6===5)?'#8ab0d8':k0);
  Z(18,i=>{const y=Y(130+i)+rd(sin(i*.3+n*PI/2)*.7),c=fl(i/3)%2?k0:RJ;R(130+i,y,1,7,c);if(i%5>1&&(i<5||i>12))R(130+i,y+7,1,5,i%2?RJ:k0)});R(148,Y(148),2,5,'#3a6a8a');for(const x of [131,146])R(x,Y(x)-1,1,3,'#b87840')})),0,-180);
 // la vecina y su perro salchicha, en el balcón largo
 pon('sal'+q,143,-46,100,40,()=>{const b='#a8623c';gt(-9,-2,{t:'#5a9a90',f:'#4a7a78',h:'#6a4030',ro:1,de:k1,br:[[-5,5],[8,q?-4:0]]});R(-31,-7,13,6,'#c89050');EB(-30,-10,11,5,k0);R(-31,-7,13,1,'#e8b878');
  L(30,-10,34,-14-q*2,b);for(const x of [14,17,25,28])R(x,-6,2,5,so(b,.2));R(13,-12,18,6,b);R(14,-7,16,1,'#c88a5c');Z(10,i=>R(18+i,-12,1,6,fl(i/2)%2?k0:RJ));PG([[12,-8],[10,-14],[14,-15],[17,-10]],b);EB(8,-17,7,6,b);R(4,-14,6,3,'#c88a5c');P(4,-14,INK);P(9,-15,INK);EB(12,-17,3,7,'#7a4430');mac(-42,-1);mac(38,-1,kc);bal(-46,0,92,{r:1})});
 pon('va'+p,45,-101,34,30,()=>{gt(0,0,{t:'#8a6ab0',h:k9,ro:1,de:k1,br:p?[[-9,-5],[9,-5]]:[[-8,-2],[9,-6]]});bar(35)});
 pon('ab'+p,33,-19,36,34,()=>{gt(-1,1+p*0,{m:1,t:'#7a8a70',h:'#e8e0dc',p:SK[1],bo:'#4a4a5c',bi:'#e8e0dc',z:p,br:[[-7,5],[7,p?5:-3]]});R(-13,-3,27,4,CL);R(-13,1,27,1,so(CR,.45))});
 // canasto viajero: de la vecina verde a la vecina amarilla, con un michito adentro
 const u=.5-.5*cos(t*.8),bx=230+u*72,X0=214,Y0=-64,X1=356,by=x=>rd(Y0+6*4*((x-X0)/(X1-X0))*(1-(x-X0)/(X1-X0)));
 g.drawImage(memo('scan',()=>draw(150,12,()=>{Z(143,i=>{P(i,by(X0+i)+66,k0)})})),X0,-66);
 pon('can'+q,bx,by(bx)+19,24,30,()=>{L(-8,-10,0,-19,'#a87848');L(8,-10,0,-19,'#a87848');cara(0,-18+q,GA[0],{});R(-9,-9,19,9,'#c89050');for(let i=0;i<18;i+=4)Z(3,j=>R(-9+i+j%2*2,-8+j*3,2,1,kd));R(-10,-10,21,2,'#e8b878')});
 pon('v1'+p,212,-58,24,26,()=>{gt(0,2,{m:1,t:ke,h:ka,p:SK[1],ro:1,br:[[-5,6],[7,-1-p*2]]});R(-11,0,22,2,CL)});
 pon('v2'+p,358,-58,24,26,()=>{gt(0,2,{m:1,d:-1,t:'#4a8a88',h:'#e0d8d8',l:1,br:[[-7,-3+p*2],[5,6]]});R(-10,0,20,2,CL)});
 const k=fl(t*.7)%2;pon('lo'+k+q,325,-16,60,46,()=>{R(0,-15,1,14,'#8a6048');R(-3,-1,7,1,'#8a6048');R(-5,-16,11,1,'#b08058');L(-1,-18,-3,-11,RJ);EB(-2,-23,5,8,'#4aa05c');R(-1,-21,2,4,'#3a78b8');EB(-2+q,-27,6,6,'#5cb86c');P(1+q,-25,INK);R(4+q,-25,1,2,k2);if(k){R(9,-43,23,11,k4);PG([[10,-33],[15,-33],[7,-27]],k4);txt('OLÁ!',11,-40,'#4a3c58')}});mac(338,-16);
 pon('pal'+q,322,-162,20,14,()=>palo(0,0,1,q))
}};
/* ---------- escaleras: la escalinata baja derecho al 28 y arriba del arco asoma la iglesia blanca con su terraza ---------- */
const HW=y=>30+(y+84)*.525; // media anchura de la escalera a esa altura
const nar=(x,y)=>{R(x-1,y-18,3,18,'#8a6450');R(x-1,y-18,1,18,'#b08868');EB(x-14,y-40,28,25,'#477650');EB(x-13,y-41,21,18,kb);EB(x-9,y-39,12,9,'#7aa468');for(const [a,b] of [[-10,-28],[-3,-24],[5,-22],[8,-31],[0,-34],[-6,-37],[4,-39],[-11,-34]]){EB(x+a,y+b,4,4,'#f09038');P(x+a+1,y+b,'#ffd890')}R(x-6,y-4,13,4,'#e0ceb4');R(x-6,y-4,13,1,k0)};
LIS.calle.esc.escaleras={w:360,fondo(w){
 const c=180;
  casa(110,-120,30,'#e8b0a0',{t:7});casa(220,-128,32,[2,'#8ab0c8','#e8e4d0'],{t:7});ve(118,-108,10,14);ve(118,-82,10,16,{l:1});flor(117,-65,12);ve(231,-114,10,14,{c:'#f0c8b0'});ve(231,-86,10,16);
 casa(84,-142,34,'#f0d090',{t:8});casa(242,-136,36,'#f2e4d0',{t:8});R(242,-48,36,3,CR);ve(97,-128,11,18,{p:0});ve(97,-92,11,18,{l:1});ve(252,-122,12,18,{l:1});ve(252,-88,12,18);flor(251,-68,14,kc);ve(252,-50,12,20);
 // la iglesia: dos torres con campana, frontón y ojo de buey; adelante, la balaustrada de la terraza
 for(const s of [-1,1]){const x=c+s*35-8;R(x,-154,16,40,'#f8ecda');R(x+11,-154,5,40,so('#f8ecda',.18));for(const a of [0,14])R(x+a,-154,2,40,so(CR,.12));EB(x+3,-151,10,10,CR);R(x+3,-146,10,8,CR);EB(x+4,-150,8,8,'#6a5470');R(x+4,-146,8,8,'#6a5470');PG([[x+7,-147],[x+9,-147],[x+11,-141],[x+5,-141]],'#d8a040');R(x-1,-137,18,2,k0);R(x-1,-135,18,1,PO);R(x+6,-131,4,7,'#7c98b4');
  EB(x+1,-164,14,16,'#e8d4c0');EB(x+3,-163,6,12,k0);R(x+7,-168,2,5,CR);R(x+6,-166,4,1,CR);R(x-1,-156,18,2,k0);R(x-1,-154,18,1,PO);for(const a of [0,14])PG([[x+a,-156],[x+a+1,-161],[x+a+2,-156]],CR)}
 R(c-27,-144,54,30,'#f8ecda');PG([[c-29,-144],[c,-159],[c+29,-144]],k0);PG([[c-22,-145],[c,-156],[c+22,-145]],'#ecd8c4');EB(c-4,-153,8,8,CR);EB(c-3,-152,6,6,'#8a7ca0');R(c-29,-145,58,2,k0);R(c-27,-143,54,1,PO);R(c-1,-166,2,8,PO);R(c-3,-164,6,1,PO);
 for(const a of [-20,14]){R(c+a-1,-139,8,13,CR);R(c+a,-138,6,11,'#ffd888');R(c+a+3,-138,1,11,CR);R(c+a-2,-126,10,1,PO)}EB(c-8,-140,16,14,CR);R(c-8,-133,16,18,CR);EB(c-6,-138,12,12,'#8a4a40');R(c-6,-132,12,18,'#8a4a40');R(c,-138,1,22,so('#8a4a40',.4));
 R(130,-126,100,2,k0);R(130,-124,100,1,PO);Z(100,i=>{R(131+i,-123,2,6,CR);P(131+i,-121,PO)},4);for(const x of [130,177,225]){R(x,-128,6,11,k0);R(x+4,-128,2,11,so(CR,.25))}mac(131,-128);mac(225,-128,kc);
 R(132,-114,96,34,'#f0e0c8');for(let x=132;x<228;x++)for(let y=-114;y<-84;y++){const a=x-179.5,b=y+92,d=b<0?sqrt(a*a+b*b):abs(a);if(d<18)continue;if(d<22)P(x,y,fl(b<0?(Math.atan2(b,a)+4)*4:y/5)%2?'#d8b894':'#fff0d4')}
 for(let y=-111;y<-80;y++){const b=y+92,h=b<0?sqrt(max(0,324-b*b)):18;const q=b<0&&b*b>324?0:h;if(q>0){const a=179.5-q;R(a,y,2*q,1,y<-96?'#ffdca4':y<-90?'#ffe8c0':'#ecc0a4')}}
 EB(172,-104,15,16,k4);R(178,-107,3,4,k4);R(169,-96,21,14,'#f8e8dc');EB(180,-102,6,12,'#ecd4cc');Z(4,i=>R(171+i*5,-94,2,9,'#c8a8b0'));
 R(130,-117,100,4,CR);R(130,-117,100,1,'#fffbea');R(130,-113,100,1,PO);
 // escalones: contrahuella en sombra, huella con luz, dos descansos de calçada
 let y=-84,i=0;while(y<34){const h=HW(y),d=y===-52||y===-10,al=d?8:y<-50?4:y<-8?5:6;const Y=y;y+=al;if(!d&&Y<-52&&y>-52)y=-52;if(!d&&Y<-10&&y>-10)y=-10;const a=y-Y;R(c-h,Y,2*h,a,d?'#ecdcc4':'#c4a490');R(c-h,Y,2*h,d?1:2,'#fff2da');if(d){for(let x=c-h+2;x<c+h-3;x+=6){PG([[x+3,Y+2],[x+6,Y+4],[x+3,Y+7],[x,Y+4]],'#8a82a0')}R(c-h,Y+a-1,2*h,1,PO)}else{R(c-h,Y+2,2*h,1,'#a88880');Z(6,k=>R(c-h+hs(i,k)*2*h,Y+3,3+hs(k,i)*6,1,'#d4b8a0'))}i++}
 for(const s of [-1,1]){for(let y=-84;y<34;y++){const h=HW(y);R(s<0?c-h-5:c+h,y,5,1,s<0?k0:'#d0b0a4')}for(let y=-80;y<30;y+=11){const h=HW(y),x=c+s*(h-8);R(x,y-9,1,10,HI)}L(c-(HW(-80)-8)*-s,-89,c+(HW(30)-8)*s,20,HI)}
 R(86,-3,26,37,'#dcc4ac');R(86,-3,27,3,'#fff2da');for(let j=6;j<34;j+=7)R(87,j,24,1,'#b89c90');
 nar(136,-9);nar(219,-49);manj(236,-7);manj(246,-3);
 casa(0,-160,86,'#f6ead6',{f:[-12,-98],t:12,v:0,q:[[18,AZ],[54,VB]]});R(3,-8,80,9,'#6a94c4');R(3,-9,80,1,'#4a70a4');chim(56,-170);
 ve(12,-150,13,24,{p:VB});ve(56,-150,13,24,{p:VB,c:'#f0d0c0'});ve(10,-84,14,26,{l:1,p:RJ});ve(50,-88,24,30,{d:1});flor(49,-57,30,kc);flor(8,-57,18);ve(12,-44,14,24,{c:'#e8c8c0'});gol(34,-120);gol(43,-112);gol(35,-105);
 R(41,-46,34,24,k5);azu(43,-44,30,20,0,'#6a92c4',k5);R(46,-42,24,16,'#f4f0e0');PG([[49,-30],[55,-34],[61,-34],[67,-29],[58,-27]],AZ);R(57,-40,1,7,AZ);PG([[59,-40],[65,-35],[59,-35]],'#8ab0d8');palo(51,-34,1);
 far(86,-74,1);
 casa(274,-148,86,[3,k5,'#b87c40'],{f:[-10,-90],t:12,q:[[14,VB],[54,RJ]]});ant(300,-158);chim(332,-158);
 ve(288,-136,13,24,{p:AZ});ve(330,-136,13,24,{p:AZ,l:1});pv(286,-24,14,30,{d:1});ve(332,-78,13,24,{c:k1});ve(288,-78,13,24,{l:1});flor(330,-51,17);bal(278,-24,34,{r:1});mac(303,-24);car('PADARIA',335,-34,RJ);
 far(274,-70,-1);
 guir(86,-132,134,-116,9);guir(226,-116,274,-126,9,3);
 luz(w)
},vivo(w,t){
 const n=fl(t*2)%2,q=fl(t*6)%4,b=fl(t*.8)%2;
 // el michi naranja del barrio, dormido en la balaustrada
 pon('gig'+b,160,-126,34,20,()=>{const c='#e8944c',s='#c46c3c';TL([[8,-3],[12,-1],[13,4]],c,2);EB(-8,-8-b,18,9+b,c);for(const x of [0,4,7])R(x,-7-b,1,4,s);PG([[-12,-6],[-12,-11],[-8,-8]],c);PG([[-6,-8],[-3,-11],[-3,-6]],s);EB(-13,-8,11,8,c);EB(-10,-4,6,3,'#ffe0b4');R(-11,-4,2,1,INK);R(-6,-4,2,1,INK);P(-8,-3,'#d8646c')});
 const zz=fl(t*1.5)%3;pon('zz'+zz,139,-136,24,24,()=>{Z(zz+1,i=>txt('Z',4-i*5,-5-i*6,k0,1))});
 // trineo de cartón: baja por la escalera creciendo, a los saltitos
 const u=t*.34%1,y=-80+u*u*130,k=min(2,fl(u*u*4.2)),ho=q%2;pon('tri'+k+ho,180+rd(sin(t*3)*(4+u*9)),y-ho*2,54,52,()=>{const cv=memo('tr'+ho,()=>draw(40,44,()=>{const x=20;
   mi(x,24,{c:GA[2],m:1,t:k2,a:1,br:[[-9,1],[9,1]]});R(x-8,17,17,18,ke);EB(x-4,13,9,9,SK[1]);R(x-4,13,9,3,ka);EB(x-7,13,4,5,ka);EB(x+4,13,4,5,ka);P(x-2,17,INK);P(x+2,17,INK);R(x-1,19,3,2,k7);L(x-7,22,x-14,12-ho*3,ke,3);L(x+7,22,x+14,14+ho*3,ke,3);R(x-15,10-ho*3,3,3,SK[1]);R(x+13,12+ho*3,3,3,SK[1]);
   R(x-6,28,13,9,'#5a9ad0');EB(x-5,22,11,10,SK[0]);R(x-5,22,11,3,'#c88a4c');P(x-2,27,INK);P(x+2,27,INK);R(x-1,29,3,2,k7);
   PG([[x-13,42],[x-12,33],[x+13,33],[x+14,42]],'#c08a50');R(x-12,33,25,2,'#f0c890');R(x-12,39,26,1,kd);PG([[x-3,38],[x,34],[x+4,38]],kd)}));const z=[.42,.68,1][k],W2=rd(40*z),H2=rd(44*z);g.drawImage(cv,-(W2>>1),-H2,W2,H2)});
 pon('rie'+n,62,-56,60,34,()=>{mi(-2,0,{m:1,c:GA[4],t:'#8a6ab0',br:[[7,13+n],[9,14+n]]});R(6,-15+n,12,9,'#4a9a8c');R(6,-15+n,12,2,'#8ad0c0');L(17,-9+n,25,-15+n,'#4a9a8c',2);R(24,-17+n,3,5,'#8ad0c0');R(-14,-2,28,2,CL)});
 Z(7,i=>{const v=(t*1.6+i/7)%1;R(90+v*8+i%2,-70+v*v*32,1,3,'#d8f0ff')});
 pon('par'+q%2,101,-3,40,48,()=>{gt(0,0,{t:'#5a5a88',b:'#6a5a58',h:'#8a7a78',bi:'#8a7a78',br:[[-3,2],[5,3]]});R(1,-14,9,7,k0);R(2,-12,7,1,PO);R(2,-10,5,1,PO);R(-4,-30,1,20,HI);PG([[-14,-26],[-10,-32],[-4,-35],[3,-32],[7,-26]],RJ);PG([[-7,-26],[-4,-35],[0,-26]],lt(RJ,.25));R(-4,-37,1,2,HI);for(const [a,b] of q%2?[[-12,-34],[-3,-39],[5,-33]]:[[-9,-37],[0,-38],[8,-30]])P(a,b,'#d8f0ff')});
 pon('sub'+n,234,-26,30,34,()=>{gt(0,0,{d:-1,t:'#5aa07a',b:n?k8:'#5a6488',h:ka,p:SK[3],br:[[-6,3-n],[4,2]]});R(4,-16-n,5,16,'#c08a50');R(4,-16-n,1,16,'#f0c890');R(6,-11,2,3,kd)});
 pon('ten'+n,293,-24,34,30,()=>{gt(-1,0,{t:k2,h:k9,ro:1,d:-1,de:k1,br:[[-7,-4-n*2],[5,5]]});bar(30)})
}};
/* ---------- se: la catedral en día de Casamentos de Santo António: se casan dos michis ---------- */
const PZ=-12; // altura de la plaza
LIS.calle.esc.se={w:400,fondo(w){
 const c=200,ST='#e2c49a',SS='#b08c7c';
 for(const [x,y,s] of [[88,PZ,1],[306,PZ,1]]){TL([[x,y],[x+2,y-30],[x-8,y-52]],'#7a5c68',4);TL([[x+2,y-30],[x+12,y-50]],'#7a5c68',3);Z(34,i=>{const a=hs(i,x)*6.28,r=hs(i,x+1);EB(x-7+cos(a)*r*24,y-66+sin(a)*r*22,12,10,['#8a74b8','#a48ccc','#7a64a4'][i%3]);R(x+cos(a)*r*22,y-62+sin(a)*r*20,3,1,'#c8b4e4')})}
 const sil=(x,y,a,b)=>{R(x,y,a,b,ST);for(let j=0;j<b;j+=6)for(let i=-(j/6%2)*5;i<a;i+=10){const p=max(0,i),n=min(a,i+9)-p,q=hs(x+i,y+j);R(x+p,y+j,n,min(5,b-j),q>.75?lt(ST,.25):q<.25?so(ST,.13):ST);if(n>1)R(x+p,y+j+min(5,b-j),n,1,so(ST,.16))}R(x,y,1,b,k1)},alm=(x,y,a)=>{R(x-2,y,a+4,3,k1);R(x-2,y+3,a+4,2,SS);Z(a,i=>{R(x-1+i,y-8,7,8,ST);R(x-1+i,y-8,7,1,k0);R(x+5+i,y-7,1,7,SS);PG([[x-1+i,y-8],[x+2.5+i,y-12],[x+6+i,y-8]],lt(ST,.2))},11)},arc=(x,y,a,b,k)=>{EB(x-a,y,2*a,2*a,k);R(x-a,y+a,2*a,b-a,k)};
 sil(156,-120,88,120+PZ);alm(156,-120,88);
 for(const x of [104,244]){sil(x,-140,52,140+PZ);R(x+44,-140,8,140+PZ,'#6a548038');alm(x,-140,52);for(const y of [-100,-62])R(x-2,y,56,3,k1),R(x-2,y+3,56,1,SS);for(const q of [15,37]){arc(x+q,-131,8,30,k1);arc(x+q,-129,6,28,'#6a5470')}for(const q of [18,34]){R(x+q-1,-90,4,20,k1);R(x+q,-89,2,18,SO)}for(const q of [0,45]){R(x+q,-58,8,58+PZ,lt(ST,.15));R(x+q+6,-58,2,58+PZ,SS)}arc(x+26,-52,9,22,k1);arc(x+26,-50,7,20,'#7a607c');R(x+26,-50,1,20,ST);R(x+20,-40,14,1,ST)}
 // el gran arco, el rosetón y el portal
 arc(c,-112,32,112+PZ,k1);arc(c,-109,29,109+PZ,so(ST,.42));arc(c,-106,26,106+PZ,so(ST,.28));for(let j=-96;j<PZ;j+=7)R(c-26,j,52,1,so(ST,.42));
 E(c,-81,19,19,k1);E(c,-81,17,17,SS);const VT=['#e8785a',k2,'#5a9ac8','#5aa07a','#c878a8','#f0a050'];E(c,-81,15,15,'#4a3c60');Z(12,i=>{const a=i*PI/6;EB(c+cos(a)*11-2.5,-81+sin(a)*11-2.5,6,6,VT[i%6]);P(c+cos(a)*11,-81+sin(a)*11,k0)});Z(6,i=>{const a=i*PI/3+.5;EB(c+cos(a)*5.5-2,-81+sin(a)*5.5-2,4,4,VT[(i+2)%6])});E(c,-81,2,2,k6);
 Z(4,k=>arc(c,-54+k*3,22-k*3,54+PZ-k*3,[k1,SS,'#ecd0a8','#7a4c40'][k]));R(c,-42,1,30,NE);for(let j=-34;j<PZ;j+=7)R(c-12,j,25,1,'#5a3848');for(const q of [-6,6])EB(c+q-1,-28,3,3,GOLD);
 for(const s of [-1,1]){flor(c+s*24-4,-20,8,k0);R(c+s*24-4,-20,9,8,'#e8d8d0')}
 R(80,PZ,244,46,so(CR,.18));R(80,PZ,244,2,k0);for(let j=PZ+8;j<34;j+=8){R(80,j,244,1,so(CR,.42));for(let i=(j/4&1)*9;i<244;i+=18)R(80+i,j-7,1,7,so(CR,.35))}for(let j=PZ;j<34;j+=5){const h=34+(j-PZ)*.5;R(c-h,j,2*h,5,so(CR,.3));R(c-h,j,2*h,2,k0)}R(c-7,PZ,14,46,'#c8544c');for(let j=PZ;j<34;j+=5)R(c-7,j,14,2,'#e8786a');
 casa(0,-138,80,[4,'#d88a90','#6a94b8'],{f:[-10,-94],q:[[12,VB],[52,AZ]]});ve(12,-126,13,22,{p:VB,l:1});ve(52,-126,13,22,{p:VB});ve(12,-84,14,24,{c:k1});ve(46,-84,20,24,{d:1});flor(45,-59,22);car('PASTÉIS',40,-52,AZ);R(12,-38,56,24,CR);R(14,-36,52,20,'#ffd890');for(const y of [-28,-18]){R(14,y,52,2,'#a86c4c');Z(6,i=>{EB(17+i*8,y-5,7,5,'#d8944c');EB(18+i*8,y-5,5,3,k6);P(20+i*8,y-4,'#8a4a34')})}Z(60,i=>R(10+i,-41,6,6,i%12?k0:'#5a88c0'),6);chim(20,-148);
 casa(324,-150,76,[3,'#7aa890','#4c7c70'],{f:[-10,-94],q:[[12,RJ],[48,AZ]]});ve(336,-138,13,24,{l:1});ve(372,-138,13,24);pv(354,-101,14,28,{d:1});bal(338,-101,46,{r:1});flor(340,-110,10);ve(334,-84,13,24);ve(368,-84,14,24,{l:1});ve(352,-44,20,24,{d:1});flor(350,-19,24,k2);gol(340,-54,-1);gol(344,-44,-1);ant(384,-160);
 for(const x of [96,146])R(x,-46,2,34,'#9a6a50');Z(56,i=>{R(94+i,-50,7,8,i%14?k0:RJ);EB(94+i,-45,7,6,i%14?k0:RJ)},7);R(94,-26,56,14,'#b87c50');R(94,-26,56,1,'#f0c890');car('CEREJAS',122,-23,VB);
 Z(13,i=>{EB(95+i*4,-31-(i%3)*2,5,5,i%2?'#c83048':'#e04a58');P(96+i*4,-30-(i%3)*2,'#ffc0c8')});
 guir(80,-118,104,-108,5);guir(296,-108,324,-122,6,2);
 luz(w)
},vivo(w,t){
 const q=fl(t*2)%2,n=fl(t*4)%4,v=fl(t*3)%3;
 for(const [x,f] of [[119,0],[281,1]]){const k=(n+f)%4;pon('cam'+k,x,-103,18,30,()=>{const s=[-2,0,2,0][k];R(-5,-25,10,2,'#5a4050');PG([[-2+s*.3,-23],[2+s*.3,-23],[5+s,-12],[-5+s,-12]],'#d8a040');R(-5+s,-13,10,2,k6);R(-1-s*.7,-11,3,3,'#8a5a3c')})}
 pon('sor'+q,259,-101,24,26,()=>{cara(0,-15+q,GA[1],{z:1});L(-6,-1,-6,-9+q,GA[1],3);L(6,-1,6,-9+q,GA[1],3)});
 pon('nov'+q,200,PZ-1,60,50,()=>{mi(9,-q,{c:GA[2],d:-1,t:'#4a4a70',de:k0,br:[[-5,14],[7,9]]});R(7,-10-q,4,2,RJ);R(4,-20-q,10,1,NE);R(6,-24-q,6,4,NE);R(6,-21-q,6,1,RJ);PG([[-14,-18+q],[-17,1],[-2,1],[-7,-19+q]],k4);mi(-8,q-1,{c:GA[3],t:'#fff4e8',br:[[-3,13],[6,12]]});PG([[-12,-9],[-4,-9],[1,0],[-17,0]],k4);R(-16,-1,16,1,'#d8c0d0');EB(-4,-9+q,8,7,kb);for(const [a,b] of [[-4,-9],[0,-10],[2,-7],[-2,-6]])EB(a,b+q,3,3,'#f08aa0');R(-13,-21+q,11,2,'#f8c0cc')});
 Z(10,i=>{const u=(t*.5+i*.1)%1;R(172+hs(i,1)*56+sin(t*2+i)*2,-58+u*44,2,1+i%2,[k4,'#f8a8b8',k6][i%3])});
 pon('inv'+q,232,PZ-1,40,34,()=>{gt(-6,0,{d:-1,t:'#5a9a90',f:'#4a7a78',h:'#6a4030',ro:1,br:[[-8,-6+q*3],[4,-7]]});mi(9,0,{d:-1,c:GA[4],t:'#e0a040',a:q,br:[[-7,3+q*3],[7,4]]})});
 pon('in2'+q,167,PZ-1,30,34,()=>{gt(0,0,{t:'#b06a98',b:k8,h:k9,p:SK[2],br:[[-6,5],[7,-6+q*3]],z:1})});
 pon('fru'+q,122,PZ-13,30,32,()=>{gt(0,6,{m:1,t:'#6a94b8',h:'#e0d8d0',p:SK[1],bo:'#5a5a6a',bi:'#e0d8d0',br:[[-9,2-q*3],[7,6]]});R(-11,-6-q*3,4,4,'#d83a50')});
 pon('tuk'+q,286,PZ-1,62,48,()=>{const y=-q;R(-24,-34+y,42,4,k1);R(-24,-31+y,42,1,PO);for(const x of [-22,-3,14])R(x,-31+y,2,16,'#4a7a70');PG([[-24,-18+y],[10,-18+y],[18,-15+y],[26,-12+y],[26,-5+y],[-24,-5+y]],'#4aa08c');R(-24,-18+y,34,2,'#a0dcc4');R(-24,-8+y,50,3,'#2c6c64');R(16,-31+y,1,14,'#c8e4ec');cara(-13,-29+y,GA[0]);cara(7,-29+y,GA[1],{bo:k8});R(-24,-18+y,34,8,'#4aa08c');R(-24,-18+y,34,1,'#a0dcc4');txt('NOIVOS',-20,-15+y,k4);EB(22,-13+y,5,5,'#fff0a0');for(const x of [-18,14]){EB(x-1,-9,10,10,NE);EB(x+2,-6,4,4,'#d8ccd8')}L(-24,-5,-29,-1,'#8a7a90');R(-31,-4+q,4,4,'#d8d0d8');Z(5,i=>EB(-24+i*9,-37+y,6,5,i%2?'#fff4e8':'#f08aa0'))});
 for(const [x,f] of [[108,0],[130,1],[172,0],[205,1],[248,1],[281,0]])pon('pa'+(f^q),x,x>150&&x<240?-131:-151,20,14,()=>palo(0,0,f?-1:1,f^q));
 const a=(t*24)%460-30;Z(3,i=>pon('vu'+(v+i)%3,a+i*17,-126-i*7+sin(t+i)*3,20,18,()=>{const k=(v+i)%3;EB(-6,-8,12,5,'#c8c4d8');EB(4,-10,5,5,'#a8a4c0');P(9,-8,'#d8a060');PG([[-3,-6],[3,-6],[-3,k?k>1?-1:-8:-15]],'#e8e4f0')}));
 pon('co'+q,58-2,-58,26,28,()=>{gt(0,3,{m:1,t:'#f4ece0',h:'#4a3228',a:q,br:[[-7,-2-q*3],[7,-2-q*3]]});R(-10,0,20,2,CL)});
 pon('ch'+q,362,-20,28,28,()=>{cara(-1,-17+q,GA[3],{d:-1,a:1});R(-6,-7+q,11,8,RJ);L(-7,-4,-11,-10-q*2,RJ,2);R(-12,-12-q*2,3,3,GA[3])})
}};
/* ---------- fadistas: la esquina del fado se enciende; el mural del michi fadista en azulejos y michis en primera fila ---------- */
LIS.calle.esc.fadistas={w:380,fondo(w){
 const Y=-12,A='#34548c',B='#5a80b8',C='#a8c0dc',D='#e8ecec';
 chim(30,-162);casa(0,-152,190,[3,'#8a5a80','#643e68'],{f:[-96],t:12});ant(150,-160);
 for(const [x,o] of [[16,{l:1,p:'#4a6a78'}],[60,{p:'#4a6a78'}],[118,{l:1,p:'#4a6a78'}],[160,{d:1}]])ve(x,-138,13,24,o);pv(24,-46,15,30,{l:1});bal(14,-46,36,{r:1});flor(16,-54,12);ve(160,-82,14,24,{l:1,c:'#e8a080'});flor(159,-57,16);
 for(const [k,c] of [[25,CR],[22,'#8a4a40'],[20,'#ffc870']]){EB(100-k,-46-k,2*k,2*k,c);R(100-k,-46,2*k,34,c)}EB(86,-62,28,28,'#ffe0a0');for(const [x,h] of [[84,-46],[109,-46]]){R(x,h,8,9,'#8a4a40');R(x+1,h+1,6,7,'#f4e4c4');EB(x+2,h+2,4,4,'#a87c68')}EB(106,-33,6,7,'#c87840');R(108,-41,2,9,'#7a4a38');R(107,-42,4,2,'#7a4a38');Z(4,i=>{R(82+i*2,-58+i*2.5,5-i,20-i*5,'#a83a50');R(113+i,-58+i*2.5,5-i,20-i*5,'#8a2f48')});R(80,-24,40,8,'#a86a48');Z(5,i=>R(80+i*8,-24,1,8,'#8a5238'));for(const x of [86,114]){R(x-4,-26,9,2,'#e0a878');R(x-1,-30,2,4,'#fff4d0');P(x,-31,'#ffb040')}R(78,-17,44,5,'#8a5238');R(78,-17,44,1,'#f0c090');R(99,-66,1,8,NE);PG([[94,-55],[97,-59],[103,-59],[106,-55]],RJ);for(const s of [-1,1])R(100+s*22-3,-46,6,34,'#6a3a48');
 halo(100,-84,40);R(70,-94,60,20,NE);R(71,-93,58,18,'#7a2c44');txt('FADO',101,-89,k6,2,.5);R(76,-97,1,4,HI);R(124,-97,1,4,HI);
 // el mural de azulejos
 casa(190,-150,190,'#d8b0a8',{t:12});chim(330,-160);R(200,-136,168,120,A);R(202,-134,164,116,k2);for(let i=0;i<164;i+=8)for(const y of [-134,-26]){PG([[202+i,y+4],[206+i,y],[min(366,210+i),y+4],[206+i,y+8]],B);P(206+i,y+4,D)}R(210,-126,148,100,D);
 Z(26,i=>{const a=i*.42;EB(222+hs(i,1)*124,-124+hs(i,2)*40,6,3,'#d0dcea')});
 EB(212,-70,84,70,A);R(208,-26,92,30,k2);Z(164,i=>{PG([[202+i,-22],[206+i,-26],[min(366,210+i),-22],[206+i,-18]],B);P(206+i,-22,D)},8);R(200,-18,168,2,A);R(200,-16,168,4,'#d8b0a8');
 Z(9,i=>L(218+i*8,-34,214+i*9,-27,C));TL([[232,-62],[252,-46],[274,-62]],C,2);
 PG([[223,-90],[223,-126],[247,-108]],A);PG([[283,-90],[283,-126],[259,-108]],A);PG([[225,-92],[225,-121],[243,-107]],C);PG([[281,-92],[281,-121],[263,-107]],C);PG([[228,-102],[228,-115],[237,-107]],RJ);PG([[278,-102],[278,-115],[269,-107]],RJ);EB(221,-113,64,52,A);EB(222,-112,62,50,C);EB(226,-110,54,44,'#c4d4e6');for(const x of [244,252,260])R(x,-111,3,9,B);
 for(const x of [231,259]){Z(16,i=>R(x+i,-89+rd(3*sin(i/15*PI)),1,3,A));R(x-1,-91,2,2,A);R(x+15,-91,2,2,A)}PG([[249,-80],[257,-80],[253,-76]],A);EB(247,-75,13,9,A);EB(250,-71,7,4,'#d87a80');for(const s of [-1,1])for(const j of [0,4])L(253+s*14,-78+j,253+s*30,-81+j*2,A);
 EB(272,-122,15,14,RJ);EB(275,-119,9,8,'#e8707a');P(279,-116,'#ffd0c8');PG([[268,-110],[276,-112],[270,-104]],'#5a8a68');
 EB(292,-74,46,44,A);EB(294,-72,42,40,k5);PG([[299,-62],[322,-90],[333,-58]],k5);EB(306,-60,15,15,A);EB(308,-58,11,11,'#6a4a50');TL([[322,-74],[342,-108]],A,7);TL([[318,-66],[343,-109]],'#8a5a48',4);PG([[338,-106],[334,-122],[354,-118],[348,-102]],k5);Z(5,i=>EB(332+i*5,-125+i*1.2,4,4,A));for(const k of [0,2])L(311+k,-46,343+k,-108,D);R(303,-42,16,3,A);EB(288,-60,18,13,C);for(const y of [-56,-52])R(300,y,5,1,B);TL([[282,-44],[294,-52]],A,8);
 for(let x=210;x<358;x+=8)R(x,-126,1,100,'#5a80b838');for(let y=-126;y<-26;y+=8)R(210,y,148,1,'#5a80b838');
 R(0,Y,w,46,so(CR,.3));R(0,Y,w,2,k0);for(let j=Y+8;j<34;j+=8){R(0,j,w,1,so(CR,.5));for(let i=(j/4&1)*9;i<w;i+=18)R(i,j-7,1,7,so(CR,.42))}EB(38,Y,130,7,'#ffd89058');
 luz(w,1);halo(100,-46,52);far(188,-104,1);far(4,-74,1);guir(0,-146,190,-146,28);guir(190,-146,380,-146,3,2);manj(8,Y);manj(176,Y);manj(364,Y)
},vivo(w,t){
 const q=fl(t*1.6)%2,n=fl(t*3)%4,Y=-12;
 // la fadista, con su chal negro, en la tarima
 pon('fad'+q,100,Y-5,44,36,()=>{gt(0,0,{t:NE,f:'#a83a50',h:'#3a2830',ro:1,z:1,a:1,br:q?[[-8,1],[8,-5]]:[[-6,4],[7,1]]});PG([[-4,-14],[5,-14],[8,-7],[4,-5],[1,-3],[-3,-5],[-7,-7]],NE);Z(7,i=>R(-6+i*2,-7+[0,2,3,4,3,2,0][i],1,3,'#54445e'));R(-4,-22,3,3,RJ);R(0,-14,2,1,GOLD)});
 // guitarra portuguesa y viola, sentados
 for(const [x,d] of [[62,1],[144,-1]])pon('gui'+d+n%2,x,Y,44,38,()=>{const k=n%2,F=(a,b,c,e,f)=>R(d>0?a:1-a-c,b,c,e,f);F(-7,-9,12,2,'#8a5a40');F(-6,-7,2,7,'#8a5a40');F(3,-7,2,7,'#8a5a40');if(d>0)gt(-1,-3,{t:'#4a4a6c',b:'#3a3a54',bo:'#4a4a5c',bi:'#5a4a48',z:1});else mi(1,-4,{c:GA[0],d:-1,t:'#4a7a78',z:1});F(3,-8,7,3,d>0?'#3a3a54':GA[0]);F(8,-8,3,8,d>0?'#3a3a54':GA[0]);
  EB(-4,-17,12,11,'#d89048');EB(-3,-16,10,9,'#f0b468');EB(0,-14,4,4,NE);L(d*5,-14,d*14,-22,'#7a4a38',2);if(d>0){EB(12,-27,7,6,'#d89048');Z(3,i=>P(12+i*3,-28,CREAM))}else R(-17,-25,4,4,'#7a4a38');R(d*2-1,-13+k*3,3,3,d>0?SK[0]:GA[0]);R(d*10-1,-20,3,3,d>0?SK[0]:GA[0])});
 Z(4,i=>{const u=(t*.28+i/4)%1;pon('no'+i%2,118+u*66+sin(t*2+i*2)*4,-44-u*52,12,14,()=>{const c=i%2?k6:k0;EB(-4,-4,5,4,c);R(0,-11,1,9,c);R(0,-11,5,2,c);if(i%2){R(4,-11,1,8,c);EB(1,-5,5,4,c)}})});
 [[208,2],[230,0],[252,4],[276,1],[300,3],[326,0]].forEach(([x,c],i)=>{const k=[-1,0,1,0][(n+(i>>1))%4];pon('pu'+i+k,x,Y,36,34,()=>{if(i===3){mi(0,0,{d:-1,c:GA[c],t:'#c87a90',z:1,br:[[-6,7],[5,14]]});R(-9,-15,6,6,'#fff8f0');P(-6,-17,'#a8d8f0')}else esp(0,0,GA[c],k,i===2?{b:RJ}:{})})});
 pon('bal'+q,31,-46,40,30,()=>{gt(0,0,{t:'#7a9a88',f:'#5a7a70',h:k9,ro:1,z:1,br:[[2,2],[4,2]]});bar(35)});
 pon('rat'+q,350,Y,16,14,()=>{EB(-3,-5,6,5,'#a8a0b0');EB(-4,-9,3,3,'#a8a0b0');EB(1,-9,3,3,'#a8a0b0');EB(-3,-8,6,5,'#b8b0c0');P(-2,-6,INK);P(-3,-5,'#e8909a');P(-4+q,-3,'#e8c0c0');P(-1-q,-3,'#e8c0c0');L(3,-1,6,-3,'#c8a0a8')});
 if(fl(t*4)%7)pon('luzf',100,-50,72,72,()=>halo(0,-34,34))
}};
// velo de aire delante de cada panel, a la altura de lo que lleva el tranvía: lo separa del fondo
for(const e of Object.values(LIS.calle.esc)){const v=e.vivo;e.vivo=(w,t)=>{v(w,t);Z(4,i=>R(0,-60+i*9,w,i<3?9:42,'#f4d4b8'+['14','26','36','40'][i]))}}
}
/* Lisboa, los techos de la caravana del 28: cabina (inicio), equipaje, fado, mercado, jardin, vigia (final) y el vagón playo (cola).
   Cada escena es un eléctrico entero: piso = el costado (42 px hasta los rieles); fondo y vivo = lo que lleva en el techo. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),todas=(k,n,f)=>memo(k,()=>Array.from({length:n},(_,i)=>f(i)));
const AM='#f0b830',AS='#cc8a28',CR='#fff0cc',MD='#9a5c38',ML='#c88a50',MO='#5e3a34',VE='#3a6a5a',AZ='#4a7ab8',TE='#c8643c',OC='#e0a850',RO='#d88a80',SO='#6a4458',LA='#d8a848',LL='#fbe49a',MAR='#34507a',BL='#ffffff',BA='#4a3c4a',CAB=-62;
const $=INK,$0=CREAM,$a='#e8384c',$b='#ffd050',$c='#3a3040',$d='#fff8e2',$e='#f0c84c',$f='#4a8ad8',$g='#a8602c',$h='#e8586a',$i='#ffe070',$j='#8a5230',$k='#d89a58',$l='#ffd890',$m='#d8f0fc',$n='#ffe08a',$o='#5a2420',$p='#dca078',$q='#f06a78',$r='#a8949c',$s='#a02c30',$t='#c87838',$u='#fff4cc',$v='#ff4858',$w='#fff4e0',$x='#d8b888',$y='#5e4a58',$z='#8a6a68',$a1='#7c9cb4',$b1='#ffa020',$c1='#e8b868'; // tonos que se repiten
const ve=(c,k=.13)=>mix(c,'#f4d4b4',k),so=(c,k=.25)=>mix(c,SO,k),PE=['#d8904c','#8e8a9c','#f0e4d4','#4e4660','#c09468'].map(c=>ve(c,.08));
const pon=(cv,x,y)=>g.drawImage(cv,rd(x)-(cv.width>>1),rd(y)-cv.height+2); // pose horneada, anclada en los pies
const par=l=>l.flatMap((q,i)=>i%2?[]:[[q,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,n,...l)=>TL(par(l),c,n); // polígono y línea con los puntos en fila
const Q=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l)}; // caja con filo de luz
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)},F=(l,f)=>l.forEach(q=>f(q)); // bucles cortos
const TP=(k,n,w,h,f)=>todas(k,n,i=>draw(w,h,()=>{g.translate(w>>1,h-2);f(i)})); // n poses

/* -- michis */
// cabeza: centro x,y; radio r. o: c pelo, d mirada, z dormido, ab canta, bi bigotazos, ra rayas, ri sonrisa
const cab=(x,y,r,o={})=>{const c=o.c||PE[0],d=o.d||1,h=rd(r*1.65),t=y-(h>>1),s=so(c,.22);
 F([-1,1],q=>{pg(q*d<0?s:c,x+q*r+.5,y,x+q*r*.92+.5,t-r*.5,x+q*r*.18+.5,t+1);P(x+q*(r-2),t,$p)});
 EB(x-r,t,r*2+1,h,c);
 if(o.ra)F([-1,0,1],q=>R(x+q*2+d-1,t+(q?1:0),1,2,s));
 EB(x+d*r*.18-r*.6,y+r*.02,r*1.2+1,r*.75,lt(c,.45));
 F([-1,1],q=>{const ex=rd(x+d*r*.2+q*r*.45),ey=rd(y-r*.14);if(o.z)R(ex-1,ey,2,1,$);else R(ex,ey-1,1,2,$)});
 const nx=rd(x+d*r*.2),ny=rd(y+r*.16);if(o.ab)EB(nx-1,ny+1,3,3,$s);R(nx,ny,1,1,$h);if(o.ri)R(nx-1,ny+2,3,1,$);
 if(o.bi)F([-1,1],q=>{R(nx+(q<0?-3:1),ny+1,3,2,MO);P(nx+q*4,ny,MO)})};
// cuerpo de 20 px más las orejas: x centro, y pies; t ropa, t2 rayas, br manos desde el hombro, s sentado
const mi=(x,y,o={})=>{const d=o.d||1,c=o.c||PE[0],T=y-(o.s?17:20),t=o.t||AZ,cs=so(c,.2);
 tl(cs,2,x-d*3,y-3,x-d*8,y-4,x-d*9,y-9,x-d*7,y-12);if(o.s)R(d>0?x:x-7,y-3,8,3,c);else{R(x-4,y-4,3,4,cs);R(x+1,y-4,3,4,c);R(x+1+(d<0?-1:0),y-1,4,1,c)}
 pg(t,x-3,T+9,x+4,T+9,x+5,T+17,x-4,T+17);R(d>0?x-4:x+3,T+11,2,6,so(t));if(o.t2)for(let j=11;j<17;j+=2)R(x-4,T+j,9,1,o.t2);
 (o.br||[[-6,6],[6,6]]).forEach((m,i)=>{const a=x+(i?3:-3);L(a,T+11,x+m[0],T+11+m[1],i?t:so(t,.15),2);R(x+m[0]-1,T+10+m[1],3,3,c)});
 cab(x,T+5,6,o);if(o.som){EB(x-9,T,19,3,o.som);EB(x-5,T-3,11,6,o.som);R(x-5,T,11,1,TE)}};

/* -- el eléctrico */
const PASO=20,PI1=$x; // paso entre ventanillas
const cara=(x,y,p=PI1,pelo=MO)=>{EB(x-4,y-11,9,9,p);R(x-3,y-11,7,3,pelo);P(x-1,y-7,$);P(x+2,y-7,$)},ro=(x,y,c)=>R(x-5,y-3,11,3,c);
// pasajeros: x = centro de la ventanilla, y = borde de abajo
const PAS={
 tur(x,y){ro(x,y,RO);cab(x,y-6,5);EB(x-7,y-12,15,3,LL);R(x-4,y-14,9,4,LL);R(x-4,y-12,9,1,TE)},
 gris(x,y){ro(x,y,AZ);cab(x,y-7,5,{c:PE[1],ri:1})},
 foto(x,y){ro(x,y,VE);cab(x,y-7,5,{c:PE[2]});R(x-3,y-9,8,5,$c);EB(x-1,y-9,5,5,'#8ac0d8');P(x-2,y-10,BL)},
 abuela(x,y){cara(x-3,y,'#f0c8a8',$m);EB(x-5,y-14,5,4,$m);R(x-7,y-3,8,3,$z);EB(x+1,y-6,7,6,$d);EB(x+3,y-10,4,5,$d);R(x+4,y-11,2,1,'#e05040');P(x+5,y-8,$);R(x+6,y-7,2,1,OC)},
 cura(x,y){ro(x,y,$c);R(x-1,y-3,3,2,BL);cara(x,y,PI1,$c);EB(x-7,y-12,15,3,$c);R(x-3,y-14,7,3,$c)},
 lengua(x,y){ro(x,y,$e);cara(x,y+1,$p,MO);R(x-5,y-10,2,2,$p);R(x,y-4,3,4,$q);P(x+1,y-3,'#c84858')},
 diario(x,y){cara(x,y,$p,$j);R(x-6,y-7,13,7,$w);N(3,i=>R(x-5,y-5+i*2,4,1,$r));R(x+1,y-5,5,4,$r);R(x,y-7,1,7,'#d8ccc0')},
 perro(x,y){EB(x-5,y-11,11,10,ML);EB(x-7,y-10,4,8,$j);EB(x+4,y-10,4,8,$j);EB(x-2,y-6,7,5,$l);P(x-1,y-8,$);P(x+3,y-8,$);R(x+1,y-6,2,2,$);R(x+2,y-3,2,3,$q)},
 zzz(x,y){ro(x,y,RO);cab(x+1,y-5,5,{c:PE[3],z:1});txt('Z',x-6,y-13,CR)},
 nena(x,y){ro(x,y,RO);cara(x,y,ML,$o);F([-7,4],q=>{EB(x+q,y-10,4,4,$o);R(x+q+1,y-11,2,1,$q)})},
 pez(x,y){ro(x,y,AZ);cab(x-2,y-6,5,{c:PE[4]});EB(x+1,y-9,7,9,'#bfe4ec');EB(x+2,y-6,5,5,'#78bcd0');R(x+3,y-5,3,2,'#f08040')},
 nada(){}};
const ventana=(x,y,p)=>{Q(x-9,y-16,19,18,MD,ML);R(x-7,y-14,15,14,BA);R(x-7,y-14,15,3,$z);EB(x-5,y-14,11,4,$k);g.save();g.beginPath();g.rect(x-7,y-14,15,14);g.clip();PAS[p](x,y);g.restore();
 L(x-6,y-6,x-1,y-13,'#ffffff38');R(x-10,y,21,2,ML);R(x-10,y+2,21,1,MO)};
const puerta=x=>{R(x-9,8,19,30,MO);F([-8,1],q=>{Q(x+q,9,8,27,MD,ML);R(x+q+1,11,6,13,'#8ab4b8');L(x+q+2,20,x+q+5,12,$m);R(x+q+1,26,6,8,$j);R(x+q+2,27,4,6,ML)});P(x-1,25,LL);P(x+1,25,LL);R(x-11,37,23,2,MO);R(x-11,36,23,1,ML)};
const VX=(w,n)=>rd(w/2-(n-1)*PASO/2),EJES=w=>[58,84,w-94,w-68];
// v: pasajeros de izquierda a derecha; s: destino del cartel; fr: color del filete
const tranvia=(w,v,s,fr)=>{R(46,35,58,4,BA);R(w-106,35,58,4,BA);R(110,35,w-220,2,$y);for(let x=118;x<w-118;x+=14)R(x,37,2,2,BA);
 for(const x of EJES(w))EB(x-6,30,13,13,BA);
 R(0,0,w,3,$d);Q(0,3,w,8,CR,$x);R(0,10,w,1,$x);for(let x=9;x<w;x+=18)P(x,1,$x);
 Q(1,11,w-2,15,MD,MO);Q(0,26,w,10,AM,LL);R(0,27,w,1,CR);R(0,34,w,2,AS);R(0,36,w,1,$j);
 const n=v.length,x0=VX(w,n);v.forEach((p,i)=>ventana(x0+i*PASO,25,p));
 for(let i=0;i<n;i+=3){const x=x0+i*PASO-8,l=min(3,n-i)*PASO-4;R(x+1,29,l-2,1,fr);R(x+1,33,l-2,1,fr);R(x,30,1,3,fr);R(x+l-1,30,1,3,fr)}
 EB(w/2-10,26,21,10,CR);EB(w/2-9,27,19,8,VE);txt('28',w/2+.5,28,CR,1,.5);
 F([[w*.27,'28 '+s],[w*.73,'MARTIM MONIZ']],([x,k])=>{const a=tw(k);R(x-a/2-4,3,a+8,8,VE);R(x-a/2-3,3,a+6,1,'#5a8a74');txt(k,x,4,CR,1,.5)});
 puerta(26);puerta(w-32);
 // testera de adelante, con el faro; atrás, el farol rojo
 R(w-17,12,13,13,'#8ab4b8');L(w-14,22,w-8,13,$m);R(w-4,11,3,15,MD);R(w-20,11,2,15,ML);EB(w-9,26,9,9,LA);EB(w-8,27,7,7,$d);R(w-6,37,6,3,BA);R(0,37,6,3,BA);R(2,12,10,13,$a1);L(4,22,8,14,'#c8dcdc');EB(1,28,6,6,LA);EB(2,29,4,4,$h);
 N(42,y=>{const i=y<1?4:y<2?2:y<3?1:y<11?0:y<26?2:y<30?1:y<36?1+fl((y-29)/2):0;if(i){g.clearRect(0,y,i,1);g.clearRect(w-i,y,i,1)}})};
// ruedas que giran, chispas y los que saludan (sal: [ventanilla, color de manga])
const RUE=()=>todas('rueda',4,i=>draw(11,11,()=>{EB(0,0,11,11,$c);EB(1,1,9,9,$r);EB(2,2,7,7,$y);F([0,1],k=>{const a=i*PI/8+k*PI/2;L(5-3.4*cos(a),5-3.4*sin(a),5+3.4*cos(a),5+3.4*sin(a),'#d8c4bc')});R(4,4,3,3,LA)}));
const anda=(w,t,n0,sal)=>{const r=RUE()[fl(t*14)%4];for(const x of EJES(w))g.drawImage(r,x-5,32);
 F([[0,53],[1,w-99]],([k,x])=>{if((t*2.6+k*1.7)%3<1.1)N(4,i=>{const u=(t*3+i*.27)%1;P(x-2-u*(10+i*3),41-sin(u*3)*(3+i),i%2?BL:$b)})});
 for(const [i,c] of sal){const s=fl(t*5+i)%2,x=VX(w,n0)+i*PASO+5;L(x,23,x+3+s*2,15,c,2);R(x+2+s*2,13,3,3,c===RO?PE[0]:PI1)}};
// el que viaja colgado del estribo: c piel, tr ropa, p pantalón, f(x,y) cabeza
const cuelga=(t,x,k,c,tr,p,f)=>g.drawImage(todas('col'+k,2,i=>draw(30,36,()=>{g.translate(12,0);R(12,2,1,31,LA);R(-1-i,27,2,5,p);R(3,27,2,5,p);R(-2-i,31,3,1,$);R(3,31,3,1,$);pg(tr,-2-i,20,4-i,20,5,28,-2,28);L(4-i,21,11,19,tr,2);R(11,18,3,3,c);L(-2-i,22,-7-i,18-i*2,tr,2);R(-9-i,16-i*2,3,3,c);f(1-i,16)}))[fl(t*3)%2],x-12,6);
// el cable, el trole con su resorte y las guirnaldas de los Santos Populares
const cable=w=>{R(-24,CAB,w+48,1,$y);R(-24,CAB+1,w+48,1,'#5e4a5840')};
const base=x=>{Q(x-13,-4,27,4,$y,$r);Q(x-4,-10,9,6,MAR,$a1);N(5,i=>L(x+5+i*3,-9,x+7+i*3,-5,i%2?'#e8dcd0':$r));R(x+19,-9,2,6,$y)};
const trole=(x,t,l=46)=>{const q=fl(t*9)%2,a=x-l-1;L(x-1,-11,a,CAB+2+q,$y,2);L(x-1,-11,a,CAB+2+q,$r);R(a-2,CAB+q,6,3,LA);R(a,CAB-1,2,2,MO);if((t*1.7)%1<.35){N(4,i=>P(a-3-i*2-q,CAB+2+(i*3+q)%5,i%2?BL:$i));R(a-1,CAB-3,2,2,BL)}};
const COL=[TE,$e,AZ,RO,'#6aa078',CR].map(c=>ve(c,.06));
const farolito=(x,y,k)=>{EB(x,y,6,8,k);R(x+1,y+2,4,1,lt(k,.4));R(x+1,y+5,4,1,so(k));R(x+2,y+8,2,2,k)},trian=(x,y,k)=>{pg(k,x,y,x+6,y,x+3,y+7);R(x,y,6,1,lt(k,.35))};
const guir=(x0,y0,x1,y1,c=6,f=0)=>{const n=fl((x1-x0)/8),Y=x=>{const u=(x-x0)/(x1-x0);return y0+(y1-y0)*u+4*c*u*(1-u)};for(let x=x0;x<=x1;x++)R(x,Y(x),1,1,$z);N(n,i=>{const x=rd(x0+3+i*8);(i%4===3?farolito:trian)(x,rd(Y(x+3))+1,COL[(i+f)%6])})};
const palo=(x,h)=>{R(x-1,-h,3,h,ML);R(x+1,-h,1,h,so(ML));R(x-3,-2,7,2,MO);EB(x-2,-h-3,5,4,LA)};
const venti=x=>{Q(x,-7,16,7,ve($x),$w);for(let i=2;i<14;i+=3)R(x+i,-5,2,4,$z);R(x-1,-8,18,1,'#b89878')};
// manjerico con su clavel de papel y la banderita del verso
const manj=(x,y,c=TE,k=$h)=>{pg(ve(c),x-3,y-4,x+3,y-4,x+2,y,x-2,y);R(x-4,y-5,7,2,lt(c,.2));EB(x-5,y-11,9,7,'#5a9058');EB(x-4,y-11,5,4,'#7cb068');N(4,i=>P(x-4+i*2,y-6-(i*5)%4,VE));L(x+1,y-10,x+2,y-13,$z);EB(x+1,y-15,3,3,k);P(x+1,y-15,lt(k,.5));R(x-5,y-15,4,3,CR);P(x-4,y-14,RO);R(x-3,y-12,1,2,$z)};
const aire=(x,y,w,h,a='30')=>{g.globalCompositeOperation='source-atop';R(x,y,w,h,'#f4d4b4'+a);g.globalCompositeOperation='source-over'}; // velo sobre lo ya pintado
const tabla=(x,y,n,c)=>{Q(x,y,n,4,c,$0);R(x,y+3,n,1,$j)};

/* -- obstáculos que se repiten: lo que corre por el cable con una roldana, y las aves */
const ropa=(x,k,w,f)=>({b:'fl',n:1,v:45,amp:.01,y:[7,7],hb:[14,28],x,f:()=>memo(k,()=>S(w,58,()=>{const m=w>>1;EB(m-3,0,7,6,$b);R(m-1,2,3,2,MO);R(m,6,1,20,$0);f(m)}))});
const ave=(x,k,w,h,f)=>({b:'fl',n:2,fps:7,v:60,amp:1,y:[7,9],x,f:i=>memo(k+i,()=>S(w,h,()=>f(i)))});
const rueda=(x,k,v,f)=>({b:'rl',n:8,v,fps:9,x,f:i=>memo(k,()=>giro(7,f))[i]});
const X=LIS.esc;

/* == CABINA: la torre de los que arreglan el cable; abajo, el maquinista de bigotes toca la campana */
X.cabina={w:340,hueco:1,
fondo(w){cable(w);venti(12);base(58);
 F([156,238],x=>{R(x,-20,4,20,MO);R(x,-20,1,20,ML)});R(144,-55,110,37,MO);Q(145,-54,108,35,ve(VE),'#7aa890');R(149,-50,100,27,'#2e5448');txt('28 GRAÇA',199,-46,CR,3,.5);R(153,-29,92,1,'#5a8a74');
 // paloma con boina y ratón guarda con boletos
 EB(222,-63,12,8,$r);EB(230,-67,7,7,$a1);P(234,-65,$);R(237,-64,2,1,OC);EB(229,-69,9,3,TE);R(218,-60,5,2,$r);
 EB(173,-5,6,5,$r);EB(174,-9,5,5,'#c0b0bc');R(173,-10,2,2,'#e0a8a8');R(178,-10,2,2,'#e0a8a8');P(177,-7,$);R(174,-10,4,1,MAR);R(180,-6,6,4,CR);R(181,-5,1,2,TE);R(183,-5,2,1,TE);R(179,-5,1,1,'#c0b0bc');
 manj(192,0,OC,$e);manj(204,0);manj(216,0,AZ,RO);manj(228,0,VE,CR);
 // torre de mantenimiento: carro con ruedas, escalera, plataforma con baranda, aisladores y rollo de cable de cobre
 const am=ve(AM),as=ve(AS);F([264,281,303,320],x=>{EB(x-3,-6,7,7,BA);EB(x-1,-4,3,3,$r)});Q(258,-7,68,4,ve(MAR),$a1);
 L(266,-28,278,-8,as);L(319,-28,307,-8,as);F([262,319],x=>{R(x,-30,4,23,am);R(x,-30,1,23,LL);R(x+3,-30,1,23,as)});
 F([304,312],x=>R(x,-50,1,43,ML));N(11,i=>R(304,-48+i*4,9,1,MD));
 Q(258,-37,69,8,am,LL);R(258,-30,69,1,as);for(let x=259;x<326;x+=6)R(x,-30,3,1,BA);txt('LINHA 28',292,-36,MO,1,.5);
 F([259,280,325],x=>R(x,-49,1,12,$y));R(259,-49,22,1,$y);R(313,-49,13,1,$y);R(259,-44,22,1,$z);R(313,-44,13,1,$z);
 F([315,320],x=>{R(x,-43,3,6,$w);R(x-1,-42,5,1,$x);R(x-1,-39,5,1,$x)});R(261,-41,8,4,TE);R(263,-43,4,2,MO);
 EB(327,-13,13,13,MD);EB(328,-12,11,11,TE);N(3,i=>EB(329+i,-11+i,9-i*2,9-i*2,i%2?TE:OC));EB(332,-8,3,3,MO)},
vivo(w,t){trole(58,t);const s=fl(t*4)%2,to=t%3<1.3,z=t%2.7<.14;
 // el maquinista tira de la soga; arriba, el michi del cable ajusta y saltan chispas
 const c=to?[-1,0,1,0][fl(t*10)%4]:0;R(276,-30,1,3,MO);pg(LA,275+c,-28,279+c,-28,281+c*2,-21,273+c*2,-21);R(272+c*2,-21,10,2,LL);R(276+c*2,-19,2,2,MO);
 pon(TP('maq',4,44,34,i=>{const b=i>1&&i<4?1:0;mi(0,0,{d:-1,t:MAR,ra:1,bi:1,z:i===1,br:[[-9,-2+b*3],[5,6]]});R(-3,-10,1,6,LA);R(-1,-10,1,6,LA);EB(-5,-22,10,5,MAR);R(-5,-19,10,1,LA);R(-7,-18,6,1,so(MAR,.4))})[z?1:(to?2+s:0)],292,-7);
 L(277+c*2,-19,284,-20+(to?3:0),CR);
 if(to){L(270,-27,268,-29,CR);L(269,-23,266,-23,CR);txt('DLIM!',328,-25+s,MAR,1,.5)}
 pon(TP('ele',2,40,40,i=>{mi(0,0,{c:PE[1],t:TE,ri:1,br:[[-6,6],[8,-3-i]]});R(-4,-8,9,2,OC);EB(-5,-22,11,5,$e);R(-6,-18,13,1,$e);L(8,-13-i,10,-20-i,$r,2);R(8,-23-i,2,3,$r);R(11,-23-i,2,3,$r)})[s],290,-37);
 if(t%2<.7)N(5,i=>{const u=(t*2.2+i*.2)%1;P(301+(i-2)*u*6,CAB+1+u*u*12,i%2?BL:$b)});
 N(18,i=>{if((i+fl(t*4))%3)R(147+(i%9)*13,i<9?-53:-21,2,2,$n)});
 cuelga(t,62,'nene',$p,RO,MAR,(x,y)=>{EB(x-3,y-4,8,8,$p);R(x-3,y-5,8,3,VE);R(x+4,y-3,3,1,VE);P(x,y-1,$);P(x+3,y-1,$);R(x+1,y+1,2,1,BL)});anda(w,t,12,[[2,RO],[8,AZ]])},
piso(w){tranvia(w,['perro','nada','tur','gris','abuela','lengua','cura','foto','nena','diario','zzz','pez'],'GRAÇA',TE)},
piezas:[{x:78,f:()=>S(62,50,()=>{ // el banco de madera del tranvía, con la caja de los boletos
 F([3,56],x=>R(x,37,3,13,$j));L(6,48,18,38,$j,2);L(54,48,42,38,$j,2);N(7,i=>R(5+i*8,28,5,10,i%2?$t:$k));R(3,34,56,3,$j);tabla(0,24,62,$k);
 R(32,2,28,22,$a);R(32,20,28,4,$s);R(36,8,20,9,$0);txt('28',46.5,10,$s,1,.5);R(43,18,7,3,$);tabla(31,0,30,$b)}),pl:[[0,30,26],[31,61,50]]}],
obst:[{b:'st',x:178,f:()=>S(20,13,()=>{pg($f,1,6,19,6,17,13,3,13);R(1,6,18,1,$0);R(4,9,12,2,$0);F([[1,2],[7,2],[13,2],[4,0],[10,0]],([x,y])=>{EB(x,y,7,5,'#f0a030');EB(x+1,y,5,3,$i);R(x+2,y+1,2,1,$j)})})}, // caja de pastéis
 ropa(236,'cami',22,m=>{L(m,26,3,32,$t);L(m,26,18,32,$t);pg(BL,2,31,8,29,14,29,20,31,21,39,17,40,17,57,5,57,5,40,1,39);for(let y=33;y<57;y+=5)R(y<40?2:5,y,y<40?18:12,2,$a);EB(m-3,28,7,4,'#c8d8e8')}),
 rueda(290,'queso',32,(u,v,r)=>r>38?$a:u>1&&abs(v)<u*.55?MO:(u+3)**2+(v-2)**2<3||(u+1)**2+(v+4)**2<3?AS:$b)]};

/* == EQUIPAJE: la Feira da Ladra a cuestas: puesto de cosas viejas, el michi en la bañera y la montaña de valijas */
const va=(x,y,w,h,c,e,s)=>{c=ve(c);Q(x,y-h,w,h,c,lt(c,.4));R(x,y-2,w,2,so(c));R(x+w-2,y-h,2,h,so(c,.15));F([.2,.72],q=>{R(x+w*q,y-h,3,h,so(c,.4));R(x+w*q,y-h*.55,3,3,LA)});R(x+w/2-4,y-h-2,8,2,so(c,.5));if(e)EB(x+w*.38,y-h*.75,h*.55,h*.55,e);if(s)txt(s,x+w*.48,y-h/2-2,CR,1,.5)};
// jaula de loro, 16 x 20: centro x, y del piso
const jaula=(x,y)=>{for(let i=-7;i<8;i++){const h=rd(17-6*(1-sqrt(1-(i/7.6)**2))*1.6);P(x+i,y-h,LA);if(i%3===1||abs(i)===7)R(x+i,y-h,1,h,LA)}R(x-7,y-7,15,1,LA);R(x-8,y-1,17,2,MD);R(x-8,y-1,17,1,LA);R(x-1,y-20,3,3,LA)};
X.equipaje={w:360,hueco:1,
fondo(w){cable(w);va(8,0,28,13,TE,0,'PORTO');va(37,0,14,11,AZ);va(52,0,11,15,RO);va(10,-13,17,10,VE,$e);va(28,-13,12,8,'#8a6a9a');va(41,-11,18,8,OC);va(13,-23,14,8,RO);va(29,-21,16,9,MD,CR);va(47,-19,12,7,VE);
 Q(16,-38,10,7,ve($e),CR);R(16,-36,10,1,TE);R(16,-33,10,1,TE);EB(30,-33,14,4,CR);EB(33,-37,8,6,CR);R(33,-33,8,1,TE);R(49,-28,8,2,MAR);R(50,-31,6,3,MAR);tl(MO,1,7,-1,14,-33,20,-39,26,-32,46,-28,62,-16,63,-1);R(5,-2,60,2,ML);
 // reloj de pie y un perchero con sombreros
 Q(151,-28,14,28,ve(MD),ML);pg(ve(ML),149,-28,158,-34,167,-28);EB(153,-27,10,10,CR);R(158,-25,1,4,$);R(158,-22,3,1,$);R(154,-15,8,12,MO);R(149,-2,18,2,MO);
 R(181,-30,2,30,MD);R(177,-2,10,2,MD);F([-1,1],q=>{L(182,-26,182+q*7,-29,MD);L(182,-20,182+q*6,-23,MD)});EB(170,-32,11,3,$c);R(172,-35,6,4,$c);EB(184,-32,11,3,CR);EB(187,-35,6,5,CR);R(187,-32,6,1,AZ);pg(ve(TE),175,-23,179,-23,180,-7,173,-7);R(188,-23,1,13,VE);pg(VE,186,-22,191,-22,189,-8,188,-8);
 // el puesto: cartel, toldo, estante, mesa con mantel y tesoros viejos
 R(270,-46,80,46,ve('#6e5660'));F([270,347],x=>{R(x,-50,3,50,MO);R(x,-50,1,50,ML)});
 F([[274,TE],[287,AZ],[300,VE]],([x,c])=>{R(x,-31,11,11,LA);R(x+1,-30,9,9,CR);pg(c,x+5,-29,x+9,-26,x+5,-22,x+1,-26);P(x+5,-26,CR)});R(272,-19,42,2,ML);
 Q(270,-57,81,11,ve(MAR),$a1);txt('FEIRA DA LADRA',311,-54,CR,1,.5);N(16,i=>{const c=i%2?CR:ve(RO);R(271+i*5,-46,5,5,c);EB(271+i*5,-43,5,4,c)});
 R(330,-42,1,4,LA);
 F([[344,6]],([x,l])=>{R(x,-42,1,l,$y);pg(OC,x-4,-42+l+4,x+5,-42+l+4,x+3,-42+l,x-2,-42+l);R(x-1,-38+l,3,1,$n)});
 R(268,-12,84,12,ve(RO));R(268,-12,84,2,CR);N(14,i=>{R(268+i*6,-10,3,10,ve(CR));EB(268+i*6,-3,6,3,ve(TE))});
 // gramófono, radio, tetera de cobre, candelabro y azulejos sueltos
 Q(272,-17,11,5,MD,ML);EB(275,-18,7,2,$c);L(281,-18,283,-22,LA);pg(LA,281,-22,285,-20,291,-28,283,-29);EB(282,-31,10,6,LL);EB(284,-29,6,3,AS);
 Q(294,-20,14,8,ve(TE),ML);EB(296,-18,5,5,CR);R(303,-18,4,1,CR);R(303,-16,4,1,CR);
 EB(333,-19,8,7,$t);R(335,-21,4,2,$t);P(334,-18,$l);L(340,-16,343,-19,$t);R(346,-14,3,2,LA);R(347,-22,1,8,LA);F([344,347,350],x=>{if(x<350)R(x,-23,1,2,CR)});
 Q(262,-9,10,9,$d,CR);pg(AZ,267,-8,271,-5,267,-1,263,-5);Q(254,-7,9,7,ve(MD),ML)},
vivo(w,t){const s=fl(t*2)%2,h=t%4<1.5,p=[-2,0,2,0][fl(t*4)%4];L(158,-14,158+p/2,-9,LA);EB(156+p/2,-10,4,4,LL);
 // el feriante detrás de la mesa, y el loro que saluda desde su jaula
 pon(TP('fer',2,40,34,i=>{mi(0,0,{c:PE[4],t:VE,t2:CR,ri:1,br:[[-6,5],[8,2-i*3]]});R(-5,-20,11,2,MO);g.clearRect(-20,-6,40,8)})[s],318,-6);
 pon(TP('loro',4,22,26,i=>{const a=i%2,b=i>1;R(-5,-3,11,1,MD);L(-1,-5,-3,-1,ve(AZ));EB(-2,-9,6,7,'#4f9a5c');R(-1,-7,2,4,ve(AZ));EB(-2+a,-13,6,6,ve('#d84c44'));P(1+a,-11,$);R(4+a,-11,1,b?1:2,BA);if(b)P(4+a,-9,BA)})[(h?2:0)+s],331,-22);
 g.drawImage(memo('reja',()=>draw(18,22,()=>jaula(8,20))),323,-40);
 if(h){R(296,-41,23,11,$d);pg($d,317,-36,323,-32,317,-32);txt('OLÁ!',307.5,-38,TE,1,.5)}
 N(5,i=>{const u=(t*.35+i*.21)%1,x=234+i*8+rd(sin(t*2+i)*3),y=-36-u*22,q=i%2?4:3;EB(x,y,q,q,'#ffffffa0');P(x+1,y+1,BL)});
 cuelga(t,w-96,'cura',PI1,$c,$c,(x,y)=>{EB(x-3,y-4,8,8,PI1);EB(x-5,y-5,12,3,$c);R(x-2,y-7,6,3,$c);P(x,y-1,$);P(x+3,y-1,$);R(x,y+4,3,1,BL)});
 anda(w,t,13,[[2,RO],[9,AZ]])},
piso(w){tranvia(w,['nada','foto','tur','perro','diario','zzz','nada','lengua','abuela','gris','nena','pez','zzz'],'ESTRELA',VE)},
piezas:[{x:76,f:()=>S(66,54,()=>{ // baúl con etiquetas y valija encima
 R(1,30,64,24,MD);R(1,40,64,2,MO);F([1,30,60],x=>{R(x,30,5,24,OC);R(x,30,1,24,$n);P(x+2,35,MO);P(x+2,48,MO)});R(27,38,11,8,$b);R(31,41,3,3,$);EB(10,42,13,10,'#4aa8d8');R(12,46,9,1,BL);pg($u,44,51,51,42,57,51);R(48,49,5,2,$v);R(1,52,64,2,MO);tabla(0,26,66,$k);
 R(30,4,34,22,'#3a9a8a');R(30,23,34,3,VE);F([35,55],x=>{R(x,4,4,22,$e);R(x,14,4,3,$)});EB(41,8,13,13,$n);txt('28',47.5,12,$s,1,.5);tabla(29,0,36,'#5ab8a0')}),pl:[[0,28,28],[29,65,54]]},
 {x:198,f:()=>S(70,[46,3],()=>{ // la bañera, con tabla para el jabón
 F([8,54],x=>{EB(x,37,8,8,AM);R(x+1,43,8,3,AM)});pg(BL,2,22,68,22,64,36,56,41,14,41,6,36);pg('#c8dce8',2,22,14,22,20,41,14,41,6,36);R(8,36,54,2,'#b8d0e0');N(4,i=>{R(24+i*9,28,5,5,$f);R(26+i*9,29,1,3,BL);R(25+i*9,30,3,1,BL)});
 R(66,6,3,16,LA);R(60,6,9,3,LA);R(60,9,3,3,LA);
 cab(47,14,6,{c:'#f0a050',d:-1,ri:1});N(7,i=>EB(31+i*5,17-(i%2),8,8,i%2?BL:$m));EB(43,7,9,4,BL);EB(45,5,5,4,$m);R(0,21,70,3,BL);tabla(0,17,32,OC)}),pl:[[0,31,29]]}],
obst:[{b:'st',x:166,f:()=>S(20,13,()=>{R(7,0,6,2,$s);R(0,2,20,11,$a);R(0,2,20,2,$q);R(3,2,3,11,$b);R(14,2,3,11,$b);EB(7,5,6,6,$0);R(0,12,20,1,$s)})},
 rueda(286,'globo',34,(u,v,r)=>(u+3)**2+(v+2)**2<10||(u-3)**2+(v-3)**2<7||(u-4)**2+(v+3)**2<4?'#58c050':r>40?BL:$f),
 ropa(60,'medias',22,()=>{R(2,26,18,2,$t);F([[3,$q,BL],[12,'#38b0e0',$i]],([x,c,k])=>{R(x+1,28,6,21,c);R(x-1,48,8,8,c);EB(x-3,49,8,8,c);for(let y=31;y<48;y+=5)R(x+1,y,6,2,k);R(x-2,52,3,3,k)})})]};

/* == FADO: noche de fado en el techo; un biombo de azulejos con el sol del Tajo y la fadista en su tarima */
X.fado={w:360,hueco:1,
fondo(w){cable(w);
 // biombo de azulejos: una carabela, la Sé y el río
 const B=AZ,b='#a8c4dc',f=$w;N(4,k=>{R(146+k*32,-56,31,56,MO);R(147+k*32,-55,29,53,f)});for(let x=148;x<272;x+=6)F([-52,-7],y=>{R(x,y,4,4,b);R(x+1,y+1,2,2,B)});
 N(20,i=>R(147,-45+i*6,(i<5)*126,1,$m));for(let x=147;x<273;x++)R(x,-15+rd(sin(x*.35)*1.5),1,7,(x+fl(x/9))%3?b:'#88acd0');
 pg(B,151,-18,182,-18,177,-11,156,-11);R(166,-43,1,25,B);pg(b,167,-42,180,-34,180,-26,167,-22);pg(b,165,-40,155,-26,165,-23);R(170,-33,6,1,B);R(172,-36,1,7,B);
 F([241,258],x=>{R(x,-38,9,23,B);N(3,i=>R(x+i*4,-40,2,2,B));R(x+3,-33,3,5,f)});R(250,-31,8,16,b);EB(251,-29,6,6,f);R(253,-20,3,5,B);for(let k=1;k<4;k++)R(145+k*32,-56,2,56,MO);
 // el sol que baja al río, en azulejo
 N(13,i=>{const a=PI+i*PI/12;L(210+17*cos(a),-18+17*sin(a),210+(i%2?23:29)*cos(a),-18+(i%2?23:29)*sin(a),i%2?b:B)});F([[15,B],[13,f],[11,b],[8,'#7ca4cc'],[5,b]],([r,c])=>{for(let y=0;y<=r;y++){const m=rd(sqrt(r*r-y*y));R(210-m,-18-y,m*2+1,1,c)}});F([[186,-46],[232,-44],[194,-50]],([x,y])=>{L(x-3,y-1,x,y+1,B);L(x,y+1,x+3,y-1,B)});for(let i=0;i<7;i++)R(204+i%3*2-i,-13+i,8+i,1,f);R(209,-55,2,51,MO);R(177,-55,2,51,MO);R(241,-55,2,51,MO);
 Q(148,-4,124,4,MD,ML);for(let x=156;x<270;x+=14)R(x,-3,1,3,MO);
 palo(68,54);guir(68,-53,146,-57,9);palo(350,54);guir(274,-57,350,-53,8,1);
 F([284,306,328],x=>{Q(x-7,-6,15,6,ve(MD),ML);R(x-3,-5,1,5,MO);R(x+3,-5,1,5,MO)});
 // el afiche de la noche en su caballete, y las fundas de las guitarras
 F([8,45],x=>tl(MD,2,x+(x<20?3:-1),-40,x,-1));Q(7,-50,42,38,MO,ML);R(9,-48,38,34,'#5a2c44');R(9,-48,38,1,RO);txt('NOITE',28.5,-45,$n,1,.5);txt('DE FADO',28.5,-38,CR,1,.5);EB(13,-27,11,10,ML);EB(16,-24,5,5,MO);tl(ML,2,22,-25,34,-30);R(33,-32,4,4,ML);EB(35,-26,7,7,$h);EB(37,-24,3,3,'#ff9a90');L(38,-19,36,-15,'#7aa890');R(9,-15,38,1,LA);R(5,-12,46,2,ML);
 F([[53,VE,'#5a8a74'],[62,MD,ML]],([x,c,l])=>{EB(x-4,-9,9,9,ve(c));EB(x-3,-14,7,7,ve(c));R(x-1,-22,3,9,ve(c));R(x-2,-24,5,3,ve(c));L(x-3,-6,x-2,-3,l);P(x+3,-5,LA)});manj(14,0,AZ);manj(24,0,TE,CR);manj(36,0,OC,$e);
 // tarima con alfombra y dos candelabros
 Q(194,-9,33,5,ve('#a83c48'),RO);for(let x=195;x<226;x+=4)P(x,-5,LL);F([189,231],x=>{R(x,-20,1,16,LA);R(x-2,-5,5,1,LA);R(x-3,-20,7,1,LA);F([-3,0,3],a=>{R(x+a,-24,1,4,$w);P(x+a,-25,$b1)})})},
vivo(w,t){const s=fl(t*2.5)%2,q=fl(t*1.1)%2;
 pon(TP('gui',2,44,44,i=>{R(-9,-9,18,9,MO);mi(0,-6,{s:1,c:PE[2],t:BA,z:1,br:[[-3,5],[10,2]]});EB(-8,-15,14,13,ML);EB(-5,-12,7,7,MO);tl(MO,2,5,-10,17,-15);EB(15,-20,6,7,ML);N(3,k=>P(17+k*2,-21,LL));R(-5+i*2,-8+i,4,3,PE[2])})[s],170,-3);
 pon(TP('vio',2,44,44,i=>{R(-9,-9,18,9,MO);mi(0,-6,{s:1,d:-1,c:PE[0],t:VE,z:1,br:[[-10,2],[3,5]]});EB(-5,-15,12,12,TE);EB(3,-14,10,11,TE);EB(0,-11,6,6,MO);tl(MO,2,-4,-10,-16,-16);R(-19,-19,5,5,MO);R(1,-8+i,4,3,PE[0])})[1-s],250,-3);
 pon(TP('fad',4,40,36,i=>{const a=i%2,b=i>1;mi(0,0,{c:PE[1],t:$c,z:1,ab:b,ri:!b,br:b?[[-9,-1-a],[9,-1-a]]:[[-4,4],[4,4]]});pg(ve('#b83c4c'),-4,-7,5,-7,7,0,-6,0);N(3,k=>R(-5+k*4,-1,2,1,$p));pg($c,-4,-11,5,-11,8,-5,4,-7,0,-3,-3,-7,-7,-5);N(6,k=>R(-6+k*3-(k>2?1:0),-5+[0,-1,2,2,-1,0][k],1,2,$c));L(-2,-21,2,-21,MD);R(-1,-23,3,2,MD);EB(3,-22,4,4,$h);P(4,-21,'#ff9a90')})[(q?2:0)+s],210,-9);
 N(3,i=>{const u=(t*.4+i/3)%1,x=rd(222+u*36+i*5),y=rd(-28-u*28),c=i%2?TE:MAR;R(x,y,1,6,c);R(x+1,y,3,2,c);EB(x-3,y+4,4,3,c)});
 [[284,PE[3],RO],[306,PE[0],AZ],[328,ML,OC]].forEach(([x,c,r],k)=>pon(TP('pub'+k,2,34,36,i=>{mi(0,0,{s:1,d:-1,c,t:r,z:k!==1,br:k===1?[[-5,-1],[6,6]]:[[-7,4+i*2],[6,5]]});if(k===1){Q(-9,-10-i,8,7,$d,$m)}else{R(-5,-10+i*2,1,2,'#8ad0f0');P(2,-9+i*3,'#8ad0f0')}})[(s+k)%2],x,-5));
 anda(w,t,13,[[3,AZ],[9,AZ]])},
piso(w){tranvia(w,['pez','zzz','abuela','gris','cura','foto','lengua','nada','tur','nena','perro','diario','nada'],'PRAZERES',MAR)},
piezas:[{x:78,f:()=>S(62,48,()=>{ // piano vertical
 R(2,20,58,24,MO);R(4,23,54,7,$o);F([8,44],x=>R(x,23,10,6,TE));R(24,22,14,8,$d);N(3,i=>{R(26,24+i*2,4,1,$);R(32,24+i*2,4,1,$)});R(0,31,62,6,$s);R(2,32,58,4,BL);for(let i=0;i<57;i+=4)R(2+i,32,1,4,$r);N(14,i=>{if(i%7!==2&&i%7!==6)R(5+i*4,32,2,2,$)});R(12,38,38,6,$o);R(27,43,3,3,LA);R(33,43,3,3,LA);F([3,54],x=>{R(x+1,37,4,9,$o);EB(x,44,5,4,LA)});tabla(0,16,62,TE);
 F([4,54],x=>{R(x+1,8,4,8,$0);R(x+2,4,2,4,AM);P(x+2,3,$n);R(x-1,15,8,1,LA)})}),pl:[[0,61,32]]}],
obst:[rueda(286,'pand',32,(u,v,r)=>r>30?(abs(u)<2||abs(v)<2?$i:$a):(v<0&&abs(u)<1)||(u-1)**2+(v-2)**2<5?$a:$w),
 ave(140,'pal',20,16,i=>{EB(4,5,13,8,'#8a9ad8');EB(0,3,8,8,AZ);P(2,5,$);R(0,7,1,2,AM);R(15,8,5,3,AZ);R(3,10,4,2,'#58d0a0');PG(i?[[7,7],[14,7],[14,0]]:[[7,8],[15,8],[13,15]],'#c8d4ff');R(3,11,5,2,$v)}),
 {b:'st',x:60,f:()=>S(16,17,()=>{pg($f,4,7,12,7,14,16,2,16);R(1,15,14,2,'#2468b0');R(3,10,10,1,BL);R(4,12,8,1,BL);R(7,4,2,4,'#3f9a52');EB(3,0,6,6,$v);EB(8,0,6,6,$v);P(5,2,'#ffb0a8');P(10,2,'#ffb0a8');R(4,6,8,1,$0)})}]};

/* == MERCADO: el arraial: arco de papel de las marchas, parrilla larga de sardinas, la varina y el toldo que rebota */
X.mercado={w:360,hueco:1,
fondo(w){cable(w);
 palo(10,44);palo(62,44);R(10,-42,52,2,ML);R(10,-27,52,1,ML);F([-40,-26],y=>N(5,i=>{const x=17+i*9;R(x,y,1,2,MO);pg(ve('#e8d8b8',.05),x-2,y+2,x+3,y+2,x+2,y+9,x+3,y+12,x-2,y+12,x-1,y+9);R(x,y+3,1,8,$p);R(x-1,y+5,3,1,$x)}));
 F([[8,$k,'#88a860'],[36,TE,TE]],([x,c,f])=>{N(4,i=>EB(x+i*5,-12,7,7,f));R(x,-8,22,8,ve(c));for(let i=0;i<22;i+=4)R(x+i,-8,1,8,'#7a4a3860')});
 // arco de papel de las marchas populares, con farolitos y banderas
 const Ya=x=>-33-25*sqrt(max(0,1-((x-157)/51)**2));F([107,205],x=>{R(x,-34,3,34,ML);R(x+2,-34,1,34,so(ML));N(8,i=>R(x,-33+i*4,3,2,i%2?ve(TE):CR));R(x-2,-2,7,2,MO)});
 for(let x=106;x<209;x++){const y=rd(Ya(x)),a=fl((x-106)/6)%6,h=max(5,min(9,rd(Ya(x-1)-Ya(x+1))+5));R(x,y,1,h,COL[a]);R(x,y,1,1,CR);R(x,y+h-1,1,1,so(COL[a]))}N(9,i=>{const x=112+i*11;EB(x-1,Ya(x)+1,4,4,CR);P(x,Ya(x)+2,TE)});
 N(7,i=>{const x=118+i*13,l=[3,5,2,0,2,5,3][i],y=rd(Ya(x))+6;if(i===3)return;R(x,y,1,l,$z);farolito(x-3,y+l,COL[(i*2+1)%6])});
 Q(128,-51,58,14,ve(VE),'#7aa890');txt('ARRAIAL',157.5,-49,CR,2,.5);F([134,180],x=>R(x,-54,1,3,$z));
 // la parrilla: una hilera larga de sardinas de verdad, el michi que las da vuelta y la mesa con pan y pimientos
 F([120,158,198],x=>tl($y,2,x+1,-1,x+2,-8));R(116,-14,88,8,BA);R(116,-14,88,1,'#8a7a84');N(20,i=>EB(117+i*4.3,-15+(i%2),4,3,i%3?TE:OC));for(let x=118;x<202;x+=6)R(x,-9,3,1,TE);R(113,-16,94,1,'#c8b8b0');
 N(15,i=>{const x=117+i*6,c=$a1;R(x+1,-24,2,2,'#58789a');P(x,-25,'#58789a');P(x+3,-25,'#58789a');EB(x,-23,4,8,$m);R(x,-21,1,5,'#58789a');R(x+1,-22,1,6,c);R(x+1,-16,2,1,c);P(x+2,-17,$);R(x,-20,4,1,$z)});
 R(270,-56,82,14,MO);Q(271,-55,80,12,ve(AZ),'#a8c4e0');txt('SARDINHAS',311.5,-51,CR,1,.5);F([272,347],x=>{R(x,-42,3,42,MO);R(x,-42,1,42,ML)});N(8,i=>{R(275+i*9,-42,9,6,i%2?CR:ve(TE));EB(275+i*9,-39,9,6,i%2?CR:ve(TE))});
 Q(312,-12,34,12,ve('#b8d0d8'),BL);N(8,i=>EB(313+i*4,-16,5,5,i%2?BL:$m));N(6,i=>{EB(314+i*5,-20,4,9,$a1);P(315+i*5,-18,$)})},
vivo(w,t){const s=fl(t*3)%2;N(6,i=>R(118+(i*17+fl(t*3)*11)%82,-14-(i%2),2,1,$i));
 N(5,i=>{const u=(t*.3+i*.2)%1,r=4+u*8;EB(128+i*16+u*10-r/2,-26-u*44,r,r*.8,i%2?'#fff4e450':'#fff4e438')});
 pon(TP('aba',2,40,34,i=>{mi(0,0,{t:CR,t2:TE,br:[[-6,5],[8,1+i*4]],ri:1});pg(OC,8,-10+i*4,15,-17+i*6,18,-9+i*6)})[s],110,0);
 // el que da vuelta las sardinas, detrás de la parrilla
 pon(TP('asa',2,40,34,i=>{mi(0,0,{c:PE[2],t:BL,ri:1,br:[[-6,4],[10,-1-i*2]]});EB(-4,-22,9,5,BL);R(-4,-19,9,2,$m);L(10,-11-i*2,13,-16-i*2,$r);EB(11,-20-i*2,7,3,$a1);R(18,-20-i*2,1,3,$a1);g.clearRect(-20,-10,40,14)})[fl(t*2)%2],158,-14);
 // la varina con la canasta en la cabeza; un michi se relame
 pon(TP('var',2,40,60,i=>{mi(0,0,{c:PE[2],d:-1,t:AZ,t2:CR,ri:1,br:[[-9,i?-4:-1],[7,2]]});pg(TE,-5,-7,6,-7,9,-2,-8,-2);R(-4,-7,8,5,$d);EB(-7,-23,15,4,TE);pg(OC,-12,-30,13,-30,9,-22,-8,-22);R(-12,-30,25,1,LL);N(5,k=>R(-9+k*4,-28,2,4,$g));N(4,k=>{EB(-10+k*5,-33-(k%2),8,4,$a1);P(-9+k*5,-32-(k%2),$)})})[s],290,0);
 pon(TP('col',2,36,30,i=>{mi(0,0,{c:PE[3],t:OC,br:[[-6,6],[8,3]]});R(1,-10+i,3,2,$q)})[fl(t*1.5)%2],306,0);
 cuelga(t,w-96,'pes',PE[1],RO,PE[1],(x,y)=>cab(x+1,y,6,{c:PE[1],ri:1}));anda(w,t,13,[[3,RO],[7,AZ]])},
piso(w){tranvia(w,['foto','abuela','perro','nena','pez','gris','nada','diario','tur','zzz','lengua','cura','nada'],'GRAÇA',TE)},
piezas:[{x:71,f:()=>S(34,30,()=>{ // cajones de naranjas
 F([16,21,26],y=>{R(0,y,34,4,OC);R(0,y+4,34,1,$j);R(0,y,34,1,$l)});F([0,15,31],x=>R(x,16,3,14,$g));N(10,i=>EB(1+(i%5)*6.4,i<5?6:10,7,7,i%2?'#ff9a28':'#ff8010'));N(5,i=>P(3+i*6.4,7,$l));R(0,4,2,14,$g);R(32,4,2,14,$g);tabla(0,2,34,$k)}),pl:[[0,33,27]]},
 {x:206,f:()=>S(62,34,()=>{ // puesto con toldo elástico
 g.translate(0,-2);R(3,8,3,28,$g);R(56,8,3,28,$g);R(6,14,50,8,BA);R(2,22,58,14,'#3a9a6a');R(2,22,58,2,$l);for(let x=8;x<58;x+=9)R(x,25,1,11,VE);N(7,i=>{EB(6+i*7,16,7,7,[$v,$b,'#8ad050',$b1][i%4]);P(8+i*7,18,BL)});R(19,26,24,9,$0);txt('FRUTA',31.5,28,$s,1,.5);
 g.translate(0,2);N(8,i=>{const c=i%2?BL:$a;R(i*8-1,3,8,8,c);EB(i*8-1,8,8,6,c)});R(0,0,62,3,$0);R(0,2,62,1,$p)}),pl:[[0,61,34,'b']]}],
obst:[rueda(180,'nar',34,(u,v,r)=>v<-4&&u>-2&&u<4?'#48b040':v<-3&&abs(u)<2?$j:(u+2)**2+(v-3)**2<5?$l:(u*3+v*5)%8===0?$e:'#ff8a18'),
 {b:'wk',n:2,v:24,fps:6,x:290,f:i=>memo('gal'+i,()=>S(18,17,()=>{F([[6+i*2,0],[11-i*2,0]],([x,q])=>{R(x,14,1,3,$b1);R(x-1,16,2,1,$b1)});EB(4,6,13,9,BL);pg(BL,13,9,18,3,18,10,15,13);EB(8,8,7,5,$m);EB(2,1,7,9,BL);R(3,0,4,2,$a);P(4,4,$);R(0,5,2,2,$b1);R(2,7,2,3,$a)}))},
 ropa(140,'baca',20,m=>{pg($u,m,24,m+7,30,m+8,40,m+3,49,m+8,57,m-7,57,m-2,49,m-7,40,m-6,30);R(m,28,1,24,$k);for(let y=31;y<46;y+=4){L(m-4,y+2,m,y,$c1);L(m+5,y+2,m+1,y,$c1)}R(m-5,54,11,2,$c1);R(m-6,30,2,8,$f);R(m+6,30,2,8,$f)})]};

/* == JARDÍN: un invernadero de hierro y vidrio y el puesto de manjericos con sus versitos */
X.jardin={w:360,hueco:1,
fondo(w){cable(w);
 pg(ve(MD),18,-14,48,-14,45,0,21,0);R(17,-14,32,2,ML);R(18,-8,30,2,LA);tl(MO,4,33,-14,32,-28,26,-36);tl(MO,3,33,-26,42,-36);F([[6,-46,30,20],[28,-48,32,22],[14,-59,36,22]],([x,y,a,h])=>EB(x,y,a,h,'#4e8450'));F([[9,-46,20,12],[32,-47,20,12],[18,-58,24,11]],([x,y,a,h])=>EB(x,y,a,h,'#74a85c'));N(30,i=>R(12+(i*17)%42,-54+(i*11)%25,2,1,i%2?'#a0c878':VE));F([[12,-38],[24,-46],[36,-52],[46,-40],[32,-36],[20,-54],[52,-34]],([x,y])=>{EB(x,y,6,7,$b);P(x+1,y+2,$u)});
 // invernadero: vidrio con helechos, bananero, orquídeas y macetas colgadas; techo curvo de hierro
 {const X0=146,A=82,Yt=i=>-35-rd(21*sqrt(max(0,1-((i-40.5)/41.5)**2))),v='#a4ccc0';N(A,i=>R(X0+i,Yt(i),1,-Yt(i),i%27<9?'#b8d8cc':v));
 N(26,i=>EB(X0+2+(i*13)%74,-16-(i*7)%9,10,9,i%3?'#5e9460':'#7cb070'));F([[158,-8],[214,-8]],([x,y])=>{R(x,y-16,2,16,ML);F([[-9,-20],[-6,-29],[1,-33],[8,-28],[10,-19]],([a,b])=>{tl('#4e8450',3,x+1,y-15,x+a*.6,y+b,x+a,y+b+6);L(x+1,y-15,x+a*.6,y+b,'#98c47c')})});
 N(16,i=>{const x=X0+5+(i*19)%72,y=-11-(i*5)%12;EB(x,y,3,3,[$q,CR,'#b88ad0'][i%3]);P(x+1,y+1,$e)});F([174,201],x=>{R(x,-48,1,8,$z);EB(x-4,-41,9,6,'#5e9460');R(x-3,-39,7,3,ve(TE));N(3,k=>R(x-4+k*4,-37,1,5+k%2*3,'#7cb070'));P(x-2,-41,$h);P(x+2,-41,$h)});
 R(X0,-56,A,50,'#d8ece030');L(X0+20,-12,X0+34,-32,'#ffffff70');L(X0+24,-12,X0+38,-32,'#ffffff50');L(X0+56,-14,X0+66,-30,'#ffffff60');
 g.clearRect(X0,-60,A,1);N(A,i=>{g.clearRect(X0+i,-60,1,60+Yt(i));R(X0+i,Yt(i),1,2,CR)});for(let i=0;i<A+1;i+=9)if(i<36||i>45){const q=min(i,A-1);R(X0+q,Yt(q),1,-Yt(q),CR)}R(X0,-20,A,1,CR);
 R(X0,-36,A,3,CR);R(X0,-33,A,1,$x);R(X0,-6,A,6,ve(PI1));R(X0,-6,A,1,$w);for(let i=6;i<A;i+=11)R(X0+i,-5,1,5,$z);R(X0+A-1,-36,1,36,$x);
 R(178,-28,18,28,CR);R(180,-26,14,26,'#7ca894');EB(181,-15,6,10,'#5e9460');EB(187,-12,6,9,'#7cb070');P(184,-13,$q);P(190,-10,$q);R(186,-26,2,26,CR);R(180,-14,14,1,CR);R(178,-1,18,1,$x);R(188,-14,1,2,MO);
 Q(161,-45,52,9,ve(VE),'#7aa890');txt('ESTUFA FRIA',187.5,-43,CR,1,.5);R(186,-60,2,4,CR);aire(X0,-60,A,60,'20')}
 // el puesto: tres estantes de macetas, claveles de papel y banderitas con versos
 F([257,347],x=>{R(x,-48,3,48,MO);R(x,-48,1,48,ML)});R(260,-44,87,44,ve('#7a6468'));
 F([-24,-12],y=>Q(258,y,91,3,ve(MD),ML));F([[-24,0],[-12,1],[0,2]],([y,j])=>N(8,i=>{const k=(i*3+j*2)%5;if(k===4){pg(ve(AZ),260+i*11,y-6,267+i*11,y-6,266+i*11,y,261+i*11,y);N(3,m=>{R(261+i*11+m*2,y-9,1,3,'#5a9058');EB(260+i*11+m*2,y-12+m%2*2,3,3,[$h,CR,$e][m])})}else manj(264+i*11,y,[TE,OC,RO,TE][k],[$h,$e,CR,'#8ab0e0'][(i+j)%4])}));
 Q(254,-58,98,11,ve(TE),lt(TE,.35));txt('FLORES E VERSOS',303.5,-55,CR,1,.5);N(16,i=>{const c=i%2?CR:ve(VE);R(255+i*6,-47,6,4,c);EB(255+i*6,-45,6,4,c)});aire(252,-60,100,60,'26')},
vivo(w,t){const s=fl(t*2.4)%2;
 // el jardinero con su regadera de lata
 pon(TP('jar',2,44,36,i=>{mi(0,0,{t:VE,t2:CR,som:LL,br:[[-6,5],[7,4-i]]});R(7,-8-i,6,5,'#7ab0a8');R(7,-8-i,6,1,$m);L(12,-5-i,16,-9-i+i*2,'#7ab0a8');R(9,-10-i,3,1,$r)})[s],238,0);
 if(s)N(5,i=>{const u=(t*2.4+i*.2)%1;P(255+u*3+i%2,-7+u*7,i%2?BL:'#9ad8f0')});
 pon(TP('sie',2,36,26,i=>{EB(-12,-9,22,9,PE[3]);cab(8,-7+i,6,{c:PE[3],z:1});L(-11,-4,-15,-9,PE[3],2);R(1,-4,9,2,lt(PE[3],.3))})[fl(t*.9)%2],62,1);
 N(2,i=>{const x=rd(150+i*110+sin(t*.8+i*2)*10),y=rd(-22-i*2+sin(t*1.9+i)*5),a=fl(t*8+i)%2,c=i?BL:$e;R(x-2+a,y,2-a,2,c);R(x+1,y,2-a,2,c);R(x,y,1,3,MO)});
 N(5,i=>{const a=t*2.3+i*1.3,x=122+cos(a)*(20-i*2),y=-55+sin(a*1.7)*5;P(x,y,MO);P(x+1,y,$b)});
 cuelga(t,62,'flor',PE[2],VE,PE[2],(x,y)=>{cab(x+1,y,6,{c:PE[2]});EB(x-3,y-6,4,4,$h)});anda(w,t,13,[[4,RO],[8,AZ]])},
piso(w){tranvia(w,['nena','lengua','nada','gris','tur','foto','abuela','nena','cura','perro','diario','zzz','gris'],'GRAÇA',VE)},
piezas:[{x:76,f:()=>S(64,50,()=>{ // vivero de plantines con la colmena encima
 R(2,28,60,22,'#8ad0c4');N(4,i=>{const x=6+i*14;EB(x,36,10,10,'#3f9a48');EB(x+2,34,6,6,'#78c858');R(x+3,33,3,3,[$h,$b,BL,'#ff9ad0'][i]);R(x+1,44,8,6,TE)});F([2,17,31,46,59],x=>R(x,28,2,22,BL));L(20,42,27,31,BL);R(2,48,60,2,$g);tabla(0,24,64,$k);
 N(3,i=>{R(34-i%2,4+i*7,26+i%2*2,7,i%2?'#ffc838':'#ffdc68');R(34,10+i*7,26,1,AS)});R(42,19,9,4,$);R(38,8,3,3,$t);R(51,13,3,3,$t);tabla(32,0,30,OC)}),pl:[[0,31,26],[32,62,50]]}],
obst:[{b:'st',x:160,f:()=>S(14,18,()=>{pg('#e85a30',2,11,13,11,11,18,4,18);R(1,10,13,2,'#ff9a60');EB(1,2,13,10,'#38a848');EB(3,2,7,5,'#80e060');EB(8,0,6,6,$v);R(1,0,5,5,$0);R(2,2,3,1,$a);R(4,5,1,2,$g)})},
 {b:'wk',n:2,v:20,fps:4,x:266,f:i=>memo('car'+i,()=>S(20,15,()=>{R(2+i,12,17-i,3,$l);R(1+i,7,4,7,$l);F([1,4],x=>{R(x+i,3,1,4,$l);P(x+i,3,$)});EB(6,1,13,13,$f);EB(8,3,9,9,BL);EB(10,5,6,6,$f);R(12,7,2,2,$b);P(2+i,11,$h)}))},
 ropa(60,'gera',22,m=>{L(m,26,3,43,$0);L(m,26,18,43,$0);pg($t,2,45,20,45,16,57,6,57);R(1,44,20,2,$c1);N(4,i=>R(5+i*3,48+(i%2)*3,2,2,$j));N(5,i=>EB(i*4,38,7,8,'#48a848'));F([[1,37],[7,35],[13,37],[17,40],[4,41]],([x,y])=>{EB(x,y,5,5,$v);P(x+1,y+1,'#ffc0c8')})})]};

/* == VIGÍA: el mirador: el panel de azulejos con la vista de Lisboa y el capitán con su catalejo */
X.vigia={w:340,hueco:1,
fondo(w){cable(w);venti(12);base(56);palo(142,56);palo(266,56);palo(312,52);
 // panel de azulejos con la vista: castillo, Sé, casitas, veleros y el Tajo
 {const B=AZ,b='#a8c4dc',f=$w;Q(147,-46,82,46,ve(PI1),$w);R(149,-44,78,36,B);R(150,-43,76,34,f);for(let x=150;x<226;x+=6)F([-43,-13],y=>{R(x,y,4,4,b);R(x+1,y+1,2,2,B)});R(152,-38,72,24,'#e4eef0');
 N(3,i=>EB(158+i*22,-36+i%2*3,11,3,b));pg(b,152,-20,166,-31,184,-30,196,-23,224,-21,224,-18,152,-18);R(166,-35,16,6,B);F([165,172,180],x=>{R(x,-38,4,8,B);R(x+1,-36,1,2,f)});F([200,208],x=>{R(x,-31,5,11,B);R(x+2,-28,1,3,f);R(x,-32,1,1,B);R(x+2,-32,1,1,B);R(x+4,-32,1,1,B)});R(205,-26,3,6,B);EB(214,-29,8,8,'#7ca4cc');R(214,-25,8,6,'#7ca4cc');
 N(17,i=>{const x=152+i*4.2,h=3+(i*7)%4;R(x,-18-h,4,h,i%2?f:b);R(x,-19-h,4,1,B);P(x+1,-17-h,B)});R(152,-18,72,4,'#7ca4cc');for(let x=152;x<224;x+=5)R(x,-17+(x%2),3,1,f);F([162,190,214],x=>{pg(f,x,-23,x+5,-17,x,-17);R(x-2,-16,8,1,B)});
 for(let x=157;x<226;x+=8)R(x,-43,1,34,'#5a80b840');for(let y=-37;y<-9;y+=8)R(150,y,76,1,'#5a80b840');R(145,-48,86,3,ve(CR));R(145,-45,86,1,$x);txt('VISTA DE LISBOA',188.5,-6,MAR,1,.5);R(145,-1,86,1,$z)}
 // tarima del capitán, catalejo en su trípode, timón y soga enrollada
 Q(232,-3,34,3,MD,ML);F([249,253,257],x=>L(253,-13,x,-4,MO));EB(251,-15,5,4,LA);pg(LA,244,-16,244,-14,254,-15,253,-19);pg(MD,253,-19,254,-15,264,-20,262,-24);R(262,-25,2,6,LA);
 R(295,-11,3,11,MO);N(4,i=>{const a=i*PI/4;L(296-10*cos(a),-18-10*sin(a),296+10*cos(a),-18+10*sin(a),ML)});EB(289,-25,15,15,ve(MD));EB(291,-23,11,11,$l);R(296,-24,1,13,ML);R(290,-18,13,1,ML);EB(294,-20,5,5,LA);
 N(3,i=>EB(319+i,-4-i*3,16-i*2,5,i%2?$x:$p));EB(324,-9,6,3,MO);manj(276,0,AZ,$e);
 pg(CR,14,-24,42,-26,42,-11,14,-10);tl(TE,1,17,-14,24,-20,31,-16,38,-21);R(36,-23,3,3,TE);L(18,-10,16,-1,MO);L(38,-11,40,-1,MO)},
vivo(w,t){trole(56,t);const s=fl(t*1.6)%2,o=fl(t*6)%4;
 // bandera de Portugal y la blanca y negra de la ciudad
 const B=todas('ban',8,i=>{const q=i%4,k=i>3;return draw(k?26:36,24,()=>{const W0=k?24:32,W1=W0>>1;N(W0,x=>{const y=3+rd(sin(x*.32-q*PI/2)*min(2,x/6));if(k)N(15,j=>R(x,y+j,1,1,fl((Math.atan2(j-7,x-W1)+PI)/(PI/4))%2?BA:$w));else R(x,y,1,16,x<13?'#4a8a58':'#cc4c48')});EB(k?7:8,6,10,10,$e);R(k?10:11,8,4,5,k?AZ:'#cc4c48');if(!k)R(12,9,2,3,BL)})});
 g.drawImage(B[o],268,-58);g.drawImage(B[4+(o+1)%4],314,-54);
 pon(TP('cap',2,40,36,i=>{mi(0,0,{c:PE[1],t:MAR,ri:1,br:[[-6,6-i],[7,4]]});F([-10,-7],y=>P(1,y,LA));R(-3,-11,7,1,LA);EB(-8,-19,17,3,$c);pg($c,-5,-18,-4,-22,0,-23,5,-22,6,-18);L(-7,-18,8,-18,LA);EB(-1,-22,3,3,TE)})[s],239,-3);
 // el cuervo de Lisboa saluda desde el palo
 pon(TP('cue',2,22,16,i=>{const n=BA,m='#6a607c';EB(-5,-7,10,6,n);EB(2,-11,6,6,n);P(5,-9,BL);R(7,-8,3,1,OC);R(-1,-1,1,1,MO);R(1,-1,1,1,MO);PG(i?[[-4,-5],[2,-5],[-6,-12]]:[[-5,-5],[2,-5],[-8,-2]],m)})[fl(t*3)%5===0?1:0],142,-58);
 cuelga(t,w-96,'mar',PE[4],BL,MAR,(x,y)=>{cab(x+1,y,6,{c:PE[4],ri:1});R(x-2,y-7,7,3,BL);R(x-2,y-4,7,1,AZ)});anda(w,t,12,[[4,RO],[7,AZ]])},
piso(w){tranvia(w,['cura','gris','foto','zzz','tur','nena','pez','lengua','perro','abuela','nada','diario'],'ESTRELA',AZ)},
piezas:[{x:76,f:()=>S(56,30,()=>{ // cofre de mapas
 R(1,6,54,24,$j);F([1,24,50],x=>{R(x,6,5,24,$b);R(x,6,1,24,LL)});R(1,15,54,2,$o);R(22,13,10,9,$b);R(26,16,2,4,$);EB(8,18,13,9,$u);L(10,24,18,20,$f,2);EB(35,18,13,9,$u);R(41,19,1,7,$a);R(38,22,7,1,$a);R(1,28,54,2,$o);tabla(0,2,56,$k)}),pl:[[0,55,28]]}],
obst:[rueda(176,'salv',30,(u,v,r)=>r<11?null:abs(u)<3&&v<0||abs(v)<3&&u>0?$v:BL),
 ave(62,'gol',22,14,i=>{const c='#2c48b0';EB(3,4,13,7,c);EB(4,7,9,4,$w);EB(0,3,7,7,c);R(1,6,3,3,'#f05838');P(2,5,BL);R(14,4,8,1,c);R(14,8,8,1,c);R(13,5,4,3,c);PG(i?[[6,6],[12,6],[15,-1]]:[[6,7],[13,7],[15,14]],$f)}),
 {b:'st',x:256,f:()=>S(13,18,()=>{R(5,0,3,2,$a);pg($a,3,5,10,5,8,2,5,2);R(1,5,11,2,'#ff7a60');R(2,7,9,8,$i);R(5,8,3,6,BL);R(2,7,1,8,$a);R(10,7,1,8,$a);R(1,15,11,3,$a)})}]};

/* == COLA: vagón playo con barandas, lamparitas y manjericos; se repite sin costura */
const Yl=i=>-43+rd(40*(i/60)*(1-i/60)); // la guirnalda cuelga entre palos, cada 60 px
X.cola={w:240,
fondo(w){cable(w);R(0,-17,w,2,ML);R(0,-15,w,1,MO);R(0,-9,w,1,ML);for(let x=4;x<w;x+=8)R(x,-15,1,15,ve(MD));
 for(let x=0;x<w;x+=60){R(x+28,-44,3,44,ML);R(x+30,-44,1,44,MO);EB(x+27,-47,5,4,LA)}
 N(w,x=>P(x,Yl((x+30)%60),$z));N(20,k=>{if(k%5!==2)(k%2?farolito:trian)(k*12+2,Yl((k*12+35)%60)+1,COL[k%6])});
 manj(10,0,OC,$e);manj(20,0);manj(130,0,AZ);manj(140,0,TE,CR);va(38,0,22,12,TE,0,'28');va(61,0,13,10,VE);va(42,-12,16,8,AZ);N(4,i=>EB(168+i*7,-15,8,8,$k));Q(168,-11,29,11,ve(OC),LL);for(let i=0;i<29;i+=7)R(168+i,-10,1,10,MD)},
vivo(w,t){const r=RUE()[fl(t*14)%4];F([30,54,150,174],x=>g.drawImage(r,x-5,32));
 N(20,k=>{if(k%5!==2&&(k+fl(t*3))%3){const x=k*12+11;R(x,Yl((x+30)%60),2,3,$n)}});
 pon(TP('fin',2,40,30,i=>mi(0,0,{s:1,c:PE[1],t:TE,t2:CR,ri:1,br:[[-6,5],[8,i?-7:-4]]}))[fl(t*2)%2],104,0);
 pon(TP('fi2',1,40,30,()=>mi(0,0,{s:1,d:-1,t:VE,z:1,br:[[-5,5],[6,5]]}))[0],220,0)},
piso(w){R(0,0,w,3,$d);for(let x=11;x<w;x+=12)P(x,1,$x);R(0,3,w,1,$k);R(0,4,w,18,ML);for(let y=4;y<22;y+=6){R(0,y,w,1,$p);R(0,y+5,w,1,MD);for(let x=(y*7)%40;x<w;x+=40)R(x,y,1,6,MD)}
 for(let x=26;x<w;x+=60){R(x,3,7,20,AM);R(x,3,1,20,LL);R(x+6,3,1,20,AS);P(x+3,7,MO);P(x+3,18,MO)}
 Q(0,22,w,9,AM,LL);R(0,24,w,1,CR);R(0,29,w,2,AS);for(let x=0;x<w;x+=60){R(x+38,26,17,1,TE);R(x+4,26,17,1,TE);EB(x+25,22,9,9,CR);EB(x+26,23,7,7,TE)}
 F([42,162],x=>{Q(x-24,32,48,5,BA,$z)});F([30,54,150,174],x=>EB(x-6,30,13,13,BA));F([102,222],x=>{Q(x-14,32,28,6,MO,ML);R(x-10,34,8,3,LA);R(x+2,34,8,3,LA)});R(0,31,w,2,BA)}};
}
camino(7, { st: 'electrico', say: ['ALFAMA', 'ALFAMA', 'ALFAMA'], cartel: ['28', '#f0b830', '#fff0cc', '#3a6a5a'], base: '#f0c0a0', bajo: '#5a4a5a',
  salida: () => RK.salida({ wall: '#fff0cc', line: '#e0c898', cap: '#c8643c', capS: '#a04c30', frame: '#4a7ab8', door: '#3a6a5a', plain: 1 }),
  inicio: 'cabina', final: 'vigia', mazo: ['equipaje', 'fado', 'mercado', 'jardin'], foto: ['equipaje', 20], ...LIS });
}
