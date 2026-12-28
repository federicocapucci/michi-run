'use strict';
/* ============ Picos de Hielo: la ciudad del glaciar. Dibujos en HIE.esc.<id>, la calle y el alta al final (motor: 99-caminos y 99-mecanicas) ============ */
const HIE = { esc: {} };

/* ============ Picos de Hielo, camino «La ciudad del glaciar»: boca (inicio), cantera, tobogan y talleres ============
   Una ciudad tallada dentro del glaciar: el hielo se corta en la cantera, viaja en trineo, y en los talleres se vuelve faroles, barcos y violines. */
{
const CR=CREAM,SK=SKINS,M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k);
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+5.3)*43758.5453;return q-fl(q)},N=(n,f)=>{for(let i=0;i<n;i++)f(i)};
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),NT=(e,n,p)=>words280(e,n,p);
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const rz=Math.sqrt,NV='#f2faff',HA='#a8e0f0',HB='#5aa8d0',HC='#2a6a9c',HD='#143a64',HE='#0c2648',FA='#ffb45a',FB='#ff8a3c',FC='#ffe2a0',MA='#7a5444',ML='#a87a5c',MO='#4e3444',LR='#d8484a',AZ='#3a78b8',VE='#3aa08c',MZ='#e8a83c',VI='#7a5a9c',GR='#8a94ac',GO='#3a4460';
const no=(c,k=.3)=>mix(c,HE,k),az=(c,k=.3)=>mix(c,HB,k);
const halo=(x,y,r,c=FA,n=4,a='16')=>N(n,i=>{const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)});
const velo=(x,y,w,h,c='#3a7ab0')=>N(4,i=>R(x-6+i*3,y-6+i*3,w+12-i*6,h+6-i*3,c+'24')); // aire detrás de las piezas
const recorta=(x,y,w,h,forma,f)=>D(draw(w,h,()=>{forma();g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation='source-over'}),x,y);
/* == hielo: facetas, grietas y brillos == */
const hielo=(x,y,w,h,c,s=1,k=1)=>{R(x,y,w,h,c);g.save();g.beginPath();g.rect(rd(x),rd(y),rd(w),rd(h));g.clip();
 N(w*h/900*k,i=>{const a=x+hs(i,s)*w,b=y+hs(i,s+1)*h,q=14+hs(i,s+2)*26,r=hs(i,s+3);pg((r>.55?lt(mix(c,HA,.4),.02):no(c,.4))+(r>.3&&r<.75?'30':'48'),a,b,a+q*.5,b-q*.8,a+q*.9,b+q*.3,a+q*.2,b+q*1.2)});
 N(w*h/2600*k,i=>{const a=x+hs(i,s+5)*w,b=y+hs(i,s+6)*h,q=12+hs(i,s+7)*30;tl(mix(c,HA,.38),1,a,b,a+q*.25,b+q*.4,a+q*.1,b+q*.7,a+q*.4,b+q*1.2);tl(no(c,.3),1,a+1,b,a+q*.25+1,b+q*.4,a+q*.1+1,b+q*.7)});
 N(w*h/700*k,i=>P(x+hs(i,s+8)*w,y+hs(i,s+9)*h,mix(c,NV,.5)));g.restore()};
const caram=(x,y,w,s=1,m=12,c=HA)=>{for(let a=0,i=0;a<w-2;i++){const n=2+fl(hs(i,s)*4),l=3+hs(i,s+1)**2*m;pg(c,x+a,y,x+a+n,y,x+a+n/2,y+l);R(x+a,y,1,l*.55,mix(c,NV,.7));a+=n+fl(hs(i,s+2)*3)}}; // carámbanos
const nieve=(x,y,w,s=1,m=4)=>{for(let i=0;i<w;i+=2){const q=1.5+m*(.5+.5*sin(i*.17+s*2))*(.6+.4*sin(i*.41+s));R(x+i,y-q,min(2,w-i),q+1,NV);P(x+i,y,'#c4e0f0')}};
const pilar=(x,top,bot,w,c=HC,s=1)=>{R(x,top,w,bot-top,c);R(x,top,max(2,w*.2),bot-top,mix(c,HA,.45));R(x+w*.72,top,w*.28,bot-top,no(c,.34));for(let y=top+9,i=0;y<bot-4;y+=11+hs(i++,s)*9){R(x,y,w,1,no(c,.4));R(x,y+1,w*.7,1,mix(c,HA,.3))}};
/* == luces: farol de hielo con vela, la lámpara de toda la ciudad == */
const farol=(x,y,r=26)=>{halo(x,y-4,r);R(x-4,y-9,9,2,MO);R(x-3,y-7,7,7,FA);R(x-2,y-7,5,7,FC);R(x-1,y-5,3,4,'#fffbe8');R(x-3,y-7,1,7,FB);R(x+3,y-7,1,7,FB);R(x-4,y,9,2,MO);R(x-1,y-11,3,2,MO)};
const colg=(x,y0,y,r)=>{R(x,y0,1,y-y0-10,MO);farol(x,y,r)};
const guirn=(x0,y0,x1,y1,n,b=10)=>{let q=[];N(n+1,i=>{const u=i/n;q.push([x0+(x1-x0)*u,y0+(y1-y0)*u+sin(u*PI)*b])});TL(q,MO,1);N(n-1,i=>{const [x,y]=q[i+1];halo(x,y+3,9,FA,2);R(x-1,y+1,3,4,i%2?FA:FC)})};
const cartel=(s,x,y,c=MA,f=FC,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+8;R(a-1,y-1,w+2,h+2,MO);R(a,y,w,h,c);R(a,y,w,1,lt(c,.35));P(a+1,y+h/2,MO);P(a+w-2,y+h/2,MO);txt(s,x,y+4,f,k,.5);nieve(a-1,y-1,w+2,x,2)};
const tablas=(x,y,w,h,c=MA)=>{R(x,y,w,h,c);for(let i=0;i<w;i+=6)R(x+i,y,1,h,no(c,.35));R(x,y,w,1,lt(c,.3))};
/* == vecinos == */
// persona de parka, 21 px. o: d, p piel, t parka, k pantalón, g gorro (si no, capucha de piel), br brazos desde los hombros, z ojos cerrados, b boca, sit
const per=(x,y,o={})=>{const d=o.d||1,p=o.p||SK[0],t=o.t||LR,h=o.sit?17:21,T=y-h,s=no(t,.3),B=o.br||[[-2,6],[2,6]];
 if(o.sit){R(d>0?x-2:x-5,y-5,8,4,o.k||GO);R(d>0?x+4:x-5,y-4,2,4,MO)}else{R(x-3,y-7,3,6,o.k||GO);R(x+1,y-7,3,6,no(o.k||GO,.25));R(x-3-(d<0?1:0),y-2,4,2,MO);R(x+1-(d<0?1:0),y-2,4,2,MO)}
 const b=y-(o.sit?3:6);R(x-4,T+8,9,b-T-10,t);R(x-5,b-4,11,3,t);R(x-5,b-1,11,1,'#f0e6dc');R(d>0?x-4:x+3,T+8,2,b-T-9,s);R(x+(d>0?1:-1),T+9,1,b-T-10,FC);
 if(o.g){EB(x-4,T,9,9,p);R(x-4,T+1,9,3,o.g);R(x-3,T,7,1,o.g);R(x-4,T+3,9,1,lt(o.g,.5));R(x-1,T-2,3,2,NV);R(x-4,T+8,9,2,o.bu||lt(o.g,.2))}else{EB(x-5,T-1,11,11,t);EB(x-4,T,9,9,'#f0e6dc');EB(x-3,T+1,7,7,p)}
 const e=x+d;if(o.z){R(e-3,T+5,2,1,INK);R(e+1,T+5,2,1,INK)}else{R(e-2,T+4,1,2,INK);R(e+2,T+4,1,2,INK)}P(e-3,T+6,'#f0888a');P(e+3,T+6,'#f0888a');if(o.b)R(e,T+6,1,2,'#7a3040');
 B.forEach((m,i)=>{const a=x+(i?4:-4);L(a,T+10,a+m[0],T+10+m[1],i?lt(t,.12):s,2);R(a+m[0]-(m[0]<0?1:0),T+10+m[1],3,3,o.mi||MZ)})};
// perro de trineo, 17 px. k pelaje; pose: 0 parado, 1 cola en alto, 2 sentado, 3 dormido, 4 y 5 corre
const PE=[['#5a6480','#e8f0f8'],['#34344e','#e4e8f4'],['#b87048','#f8e4d0'],['#e4e0e4','#ffffff'],['#8a6a5c','#f0dcc8']];
const can=(k,q,ar)=>memo('can'+k+q+(ar||''),()=>draw(32,20,()=>{const [c,w]=PE[k],s=no(c,.3);
 if(q===3){EB(4,11,20,9,c);EB(8,14,13,6,s);tl(c,3,6,16,10,18,18,18);R(16,18,3,2,w);EB(16,11,10,8,c);EB(20,14,8,5,w);R(27,15,2,2,INK);R(21,14,3,1,INK);pg(s,17,13,16,9,20,11);return}
 const z=q>3,leg=(x,c,a)=>{if(z)tl(c,2,x+1,13,x+1+a,16,x+1+a*1.6,19);else{R(x,13,3,6,c);R(x,18,4,2,w)}};
 if(q===2){tl(c,3,8,17,4,17,2,14);EB(6,9,12,11,c);R(15,12,3,7,w);R(15,18,4,2,w);EB(7,13,8,7,s);R(9,18,6,2,w);EB(12,7,8,10,w)}
 else{leg(9,s,q===4?-3:3);leg(18,s,q===4?3:-3);EB(5,8,17,7,c);R(9,13,10,1,w);leg(6,c,q===4?3:-4);leg(16,mix(c,w,.4),q===4?-3:4);EB(15,7,8,8,w);if(q===1)tl(c,3,7,10,3,8,2,4,5,2);else tl(c,3,7,10,4,8,4,4,7,4);P(q===1?5:7,q===1?1:4,w)}
 if(ar){R(q===2?11:14,q===2?9:8,2,7,ar);R(q===2?11:9,q===2?9:9,q===2?7:6,2,ar)}
 EB(17,2,10,9,c);EB(20,5,7,6,w);R(24,6,5,3,w);R(27,6,2,2,INK);pg(c,18,5,18,-1,22,3);pg(s,22,3,24,-1,26,4);P(23,4,w);R(23,5,1,2,'#1c2848');R(25,9,3,1,q===1?'#f07080':s);if(q===1)R(26,10,2,2,'#f07080')}));
const perro=(x,y,k,q=0,d=1,ar)=>{const c=can(k,q,ar);D(d<0?flipX(c):c,x-16,y-20)};
/* == suelo: canto de hielo pulido y, abajo, el glaciar en corte con lo que quedó adentro == */
const VET=['#4a94c0','#3a80b0','#2e6c9e','#245a8a','#1c4a78','#163e68'];
const piso=(w,h,fn,sig=9)=>{for(let x=0;x<w;x++){let y=5;N(6,i=>{const n=i<5?5+i*21+rd(5*sin(x*.021*(1+i*.3)+i*sig)+2.4*sin(x*.07+i)):h;const m=5+(i+1)*21+rd(5*sin(x*.021*(1.3+i*.3)+(i+1)*sig)+2.4*sin(x*.07+i+1)),b=i===5?h:m;R(x,y,1,b-y,VET[i]);if(i)P(x,y,mix(VET[i],HA,.45));y=b})}
 N(w/9,i=>{const x=hs(i,sig)*w,y=14+hs(i,sig+1)*(h-20),q=8+hs(i,sig+2)*16;pg((i%3?HA:HE)+'26',x,y,x+q*.5,y-q*.3,x+q*2.2,y+q*.5,x+q*.8,y+q*.4)});
 N(w/5,i=>{const x=hs(i,sig+3)*w,y=10+hs(i,sig+4)*(h-14);P(x,y,HA);if(i%4===0){R(x,y,2,2,'#7ac0dc');P(x,y,NV);P(x+1,y-4,'#7ac0dc')}});
 fn&&fn(h);R(0,0,w,1,'#ffffff');R(0,1,w,2,'#d8f2fc');R(0,3,w,1,'#8ccce4');R(0,4,w,2,'#64aed4');for(let i=0,x=3;x<w-8;i++){const n=5+hs(i,sig)*14;R(x,1,n,1,NV);x+=n+6+hs(i,3)*14}for(let x=1,i=0;x<w-3;i++){pg('#8ccce4',x,6,x+4,6,x+2,8+hs(i,sig)*7);x+=6+fl(hs(i,sig+5)*13)}
 for(const x of [0,w-5]){R(x,4,5,h,'#5aa4cc');R(x+(x?3:0),4,2,h,x?'#1c4a78':'#a8dcf0');for(let y=12;y<h;y+=14)R(x,y,5,1,'#2e6c9e')}};
// cosas de hace miles de años, en un bolsón de hielo claro
const bolson=(x,y,w,h,f)=>{EB(x-w/2-2,y-h/2-2,w+4,h+4,'#8acce440');EB(x-w/2,y-h/2,w,h,'#5aa4cc');EB(x-w*.4,y-h*.42,w*.5,h*.4,'#74b8dc');g.save();g.translate(rd(x),rd(y));f();g.restore()};
const pez=(x,y,d=1,c='#a4dcec',l=14)=>{EB(x-l/2,y-3,l,6,c);pg(c,x-d*(l/2-2),y,x-d*(l/2+4),y-4,x-d*(l/2+4),y+4);R(x+d*(l/2-4),y-1,2,1,HE);N(3,i=>R(x-d*(1-i*2),y-2,1,4,no(c,.3)));pg(c,x-1,y-2,x+3,y-2,x-1*d,y-5)};
const helecho=(x,y,h,c='#7cc4c0',a=.25)=>{N(h/3,i=>{const q=i*3,X=x+a*q,m=(h-q)*.3+1;L(X,y-q,X-m,y-q-m*.7,c);L(X,y-q,X+m,y-q-m*.5,c)});L(x,y,x+a*h,y-h,no(c,.2))};
const flecha=()=>memo('fle',()=>draw(9,7,()=>{pg('#e8fcff',0,0,3,0,7,3.5,3,7,0,7,4,3.5)}));
const corren=(e,x0,n,t,v=60)=>{const k=ce(n/26);N(k,i=>{const u=(i*26+t*v)%(k*26);if(u<n-8){const x=x0+u;D(flecha(),x,-rd(perfilE(e,x+4))+5)}})}; // flechas en el hielo: hacia dónde empuja
const mini=(x,y,c)=>{R(x-2,y-6,4,5,c);R(x-2,y-9,4,3,CR);R(x-1,y-8,2,2,SK[1]);P(x-2,y-1,MO);P(x+1,y-1,MO)}; // vecino lejano
// borde de arriba: el hielo termina en una cresta nevada y detrás sigue el glaciar
const cresta=(x0,x1,s=1,y0=-150,m=11)=>{for(let x=x0;x<x1;x++){const h=rd(m*(.45+.3*sin(x*.05+s)+.25*sin(x*.13+s*3))+hs(fl(x/5),s)*2);const q=g.globalCompositeOperation;g.globalCompositeOperation='destination-out';R(x,y0-60,1,h+60,'#000000');g.globalCompositeOperation=q;R(x,y0+h,1,3,NV);R(x,y0+h+3,1,2,'#a4d8ee')}};
/* == boca: la entrada. Afuera anochece sobre la nieve y llegan los trineos; los perros viven en un edificio tallado en el pilar. Detrás del portón se ve la ciudad == */
const casita=(x,y,w,h,c,s)=>{R(x,y-h,w,h,c);R(x,y-h,2,h,mix(c,HA,.35));R(x+w-2,y-h,2,h,no(c,.3));pg(NV,x-2,y-h,x+w/2,y-h-w*.36,x+w+2,y-h);R(x-2,y-h,w+4,2,'#cfe8f4');const n=max(1,fl(w/9));N(n,i=>{const X=x+rd((i+.5)*w/n)-2,Y=y-h+5;R(X,Y,4,5,hs(i,s)>.2?FA:HE);if(hs(i,s)>.2)R(X,Y,4,2,FC);if(h>22){R(X,Y+9,4,5,hs(i,s+2)>.4?FB:HE)}})};
HIE.esc.boca={w:420,perfil:[[238,-30,54]],cintas:[[238,130,1.3]],
fondo(w){const Y=30;
 // el valle, visto desde adentro de la boca
 GRAD(-24,-150,264,122,['#23508e','#3f7fbc','#7ab8dc','#c4dfea','#f6dcc8'],20);N(26,i=>P(hs(i,1)*230,-140+hs(i,2)*46,i%3?'#a8cce8':'#fff'));
 halo(118,-102,16,'#fdf6dc',3,'18');EB(111,-109,14,14,'#fdf6dc');EB(107,-111,13,13,'#3e7cb8');
 pg('#7a9cc8',-24,-30,-24,-66,-4,-84,14,-62,36,-92,58,-64,80,-80,108,-52,132,-74,160,-50,186,-70,216,-48,240,-60,240,-30);
 pg('#eef4fa',-12,-76,-4,-84,8,-69,2,-71,-4,-66);pg('#eef4fa',24,-76,36,-92,52,-71,44,-73,38,-64,32,-73);pg('#eef4fa',70,-73,80,-80,92,-68,84,-69,79,-64);pg('#eef4fa',122,-65,132,-74,146,-62,138,-63,132,-58);pg('#eef4fa',176,-62,186,-70,198,-60,190,-61,185,-56);
 pg('#a8c8e4',-24,-24,-24,-46,20,-54,70,-42,120,-48,180,-40,240,-46,240,-24);pg('#d4e8f4',-24,0,-24,-32,40,-38,110,-30,170,-36,240,-28,240,0);
 N(24,i=>{const x=hs(i,5)*236-12,y=-32-hs(i,6)*8,h=4+hs(i,7)*4;pg('#3f6c98',x-2,y,x+3,y,x+.5,y-h)});
 for(const [a,b] of [[0,0],[5,2]])tl('#a4c8e0',1,150+b*.4,-35,128+a*.4,-30,150+a*.7,-24,110+a,-16,62+a*1.4,-10,20+a*2,-1);
 pg(NV,-24,2,-24,-13,30,-17,90,-9,150,-14,240,-6,240,2);N(10,i=>R(hs(i,8)*220,-10+hs(i,9)*8,8+hs(i,3)*10,1,'#c4e0f0'));
 // el techo de hielo, enorme, con carámbanos
 {const y=x=>-104-26*sin(clamp((x+60)/290,0,1)*PI)**.7+(x>196?(x-196)*1.5:0)+3*sin(x*.13);for(const [k,c] of [[9,'#8fd0ea'],[4,HB],[0,HC]])for(let x=-24;x<238;x++)R(x,-160,1,y(x)+160+k-2*sin(x*.4+k),c);
  g.save();g.beginPath();g.rect(-24,-160,262,60);for(let x=-24;x<238;x+=11){const q=y(x);pg(hs(x,2)>.5?'#1e5688':'#3a80b4',x,-160,x+14,-160,x+9,q-2,x+3,q-8);tl(mix(HC,HA,.5),1,x+4,q-16,x+8,q-8,x+6,q-3)}g.restore();
  for(let x=-22;x<196;x+=26)caram(x,y(x+8)+6,16,x,15)}
 // mástil con flechas: a dónde se va desde acá
 {const x=30;R(x,-62,3,62,MA);R(x+2,-62,1,62,MO);nieve(x-2,-62,7,1,3);const f=(y,s,d,c)=>{const w=tw(s)+9,a=d>0?x-4:x+6-w;pg(c,...(d>0?[a,y,a+w-4,y,a+w+1,y+5,a+w-4,y+9,a,y+9]:[a+w,y,a+4,y,a-1,y+5,a+4,y+9,a+w,y+9]));R(a+4,y,w-8,1,lt(c,.4));txt(s,a+(d>0?4:6),y+2,CR)};f(-58,NT('SOPA','SOUP','SOPA'),1,LR);f(-46,NT('POLO','POLE','POLO'),-1,AZ);f(-34,NT('PATINES','SKATES','PATINS'),1,VE);nieve(x-7,-2,17,3,4)}
 // la nena y su perro de nieve
 D(can(3,2),-1,-20);R(24-9,-15,3,2,FB);R(1,-11,2,2,'#c4e0f2');R(9,-11,7,2,LR);R(9,-9,2,5,LR);tl(MO,1,0,-6,-6,-10,-8,-9);per(48,0,{t:VI,g:MZ,d:-1,p:SK[1],b:1,br:[[-7,2],[-6,5]]});EB(36,-9,6,6,NV);
 // edificio de los perros: tres pisos tallados en el pilar
 {const x=192;pilar(x,-122,8,46,'#3474a8',4);R(x,-122,5,130,'#7cc0e0');hielo(x+5,-112,41,120,'#3474a8',12,1);cartel(NT('PERROS','DOGS','CÃES'),x+25,-107,LR,CR);
  N(3,j=>{const y=-8-j*28;EB(x+9,y-19,34,24,'#9ad4ec');R(x+9,y-8,34,8,'#9ad4ec');EB(x+11,y-17,30,22,'#12305a');R(x+11,y-7,30,7,'#12305a');halo(x+26,y-6,14,FA,3,'22');perro(x+(j===1?22:27),y,[2,0,3][j],[2,3,2][j],j===2?1:-1);R(x+7,y,38,3,MA);R(x+7,y,38,1,ML);R(x+7,y+2,38,6,MA);txt(['TOR','LUA','NIK'][j],x+26,y+2,FC,1,.5);if(j)for(let k=0;k<4;k++)R(x+37,y+9+k*5,8,2,ML)});for(const a of [38,45])R(x+a,-56,1,48,MA)}
 // la pared de adentro y el portón: la ciudad entera, encendida
 hielo(238,-160,w-238,192,'#205688',20,1.2);R(238,-160,5,190,'#4a94c0');
 {const f=(q,h)=>{const p=[[329-q,Y],[329-q,Y-h+q]];N(13,i=>{const a=PI+i*PI/12;p.push([329+cos(a)*q,Y-h+q+sin(a)*q*.92])});p.push([329+q,Y]);return p};PG(f(70,152),'#5aa8d0');PG(f(67,149),'#a8e0f0');PG(f(64,146),'#1a4676');
  recorta(268,Y-142,122,142,()=>PG(f(61,142).map(p=>[p[0]-268,p[1]-Y+142]),HE),()=>{GRAD(0,0,122,142,['#0a2044','#123a6c','#1f5c90','#2f7aa8'],14);
   for(const [x,q,c] of [[6,16,'#1a4c80'],[34,10,'#174474'],[88,12,'#174474'],[108,18,'#1a4c80']])pg(c,x-q,0,x+q,0,x+q*.4,60,x-q*.3,64);N(5,i=>caram(8+i*24,0,14,i,18,'#2f6c9c'));halo(61,96,62,FA,5,'12');
   casita(44,64,14,17,'#2a6494',1);casita(62,58,11,22,'#2a6494',2);casita(76,66,16,15,'#2a6494',3);R(36,64,62,3,'#3a7cac');N(4,i=>pg('#235a8a',40+i*16,67,46+i*16,67,43+i*16,78));
   casita(8,92,18,24,'#2f70a2',4);casita(28,96,14,17,'#2f70a2',5);casita(84,92,16,28,'#2f70a2',6);casita(101,96,18,20,'#2f70a2',7);R(0,92,44,4,'#4488b8');R(82,92,42,4,'#4488b8');pg('#265e90',0,96,44,96,30,120,0,122);pg('#265e90',82,96,122,96,122,122,96,120);
   for(const y of [92,64]){const n=y===92?9:0;for(let i=0;i<n;i++)R(44+i*4.3,y+3*sin(i/8*PI),3.4,2,ML);if(n)tl(MO,1,44,86,62,89,82,86)}
   mini(54,95,MZ);mini(68,95,LR);mini(23,72,AZ);mini(90,64,VE);guirn(0,58,61,46,7,8);guirn(61,46,122,58,7,8);
   pg('#7ab8d8',34,142,88,142,70,112,56,112);pg('#a4d8ec',50,142,72,142,65,112,60,112);casita(4,128,24,24,'#3a80b0',8);casita(94,128,24,27,'#3a80b0',9);R(0,128,32,14,'#4a94c0');R(90,128,32,14,'#4a94c0');nieve(0,129,32,2,3);nieve(90,129,32,5,3);mini(56,124,LR);mini(70,118,VE);mini(61,114,MZ);for(const x of [38,83])farol(x,120,14)});
  for(const d of [-1,1]){const x=329+d*66;R(x-4,Y-88,8,88,MA);R(x-4,Y-88,2,88,ML);R(x+2,Y-88,2,88,MO);R(x-6,Y-90,12,3,ML);nieve(x-7,Y-90,14,x,4);farol(x,Y-94,30)}
  cartel(NT('BIENVENIDOS','WELCOME','BEM-VINDOS'),329,Y-140,LR,CR)}
 // termómetro del portero y gorros de los que ya entraron
 {const x=252;R(x-4,-60,9,36,MA);R(x-3,-59,7,34,NV);R(x,-56,1,26,'#c4d4e4');R(x,-40,1,12,LR);EB(x-2,-31,5,5,LR);N(5,i=>R(x+2,-55+i*5,2,1,GO))}
 pilar(w-12,-160,Y,12,HC,7);farol(w-6,Y-60,18);velo(66,-50,72,50,'#6aa4cc');caram(w-13,-128,12,3,9);cresta(-24,238,2);cresta(238,w,5)},
piso(w,h){piso(w,h,()=>{pez(70,64,1);pez(94,73,1,undefined,10);pez(110,58,1,undefined,11);helecho(196,64,30);helecho(206,66,20,'#2c6a78',-.3);bolson(330,62,54,34,()=>{const q=[];N(30,i=>{const a=i*.55,r=11-i*.36;q.push([cos(a)*r-3,sin(a)*r])});EB(-14,-11,23,23,'#7a5a5c');TL(q,'#c09a7c',2);N(16,i=>P(-3+cos(i*.4)*10,sin(i*.4)*10,'#f0d8b8'));for(const [a,b] of [[2,5],[0,1],[-3,-2]])tl('#2a6a94',1,8,a,14,a-1,19,b)});pez(396,96,-1)},3)},
vivo(w,t){const n=fl(t*3)%2,q=fl(t*1.4)%2;
 // un trineo se acerca por el valle con su farolito
 {const u=(t*.05+.35)%1,x=150-u*95,y=-34+u*17;R(x,y-2,5,2,GO);R(x+2,y-5,2,3,LR);P(x+5,y-4,FC);N(3,i=>R(x-4-i*3,y-1-(i+n)%2,2,2,'#2c3c60'))}
 N(9,i=>{const y=(t*(9+i%3*3)+i*17)%112;P((i*29+sin(t+i)*6+230)%205-6,y-116,NV)}); // cae nieve, afuera
 // el tiro espera la sopa: cuatro perros y la nena que reparte
 perro(150,0,0,q?2:1,1,LR);perro(168,0,1,n,1,LR);
 pon('nena'+n,192,1,36,28,()=>{per(4,0,{d:-1,t:'#e86a8a',g:'#f0c040',bu:'#f0c040',br:[[-7,n?0:-3],[4,5]]});R(-12,n?-13:-16,8,4,MZ);R(-12,n?-13:-16,8,1,CR)});
 // el portero saluda con el farol
 pon('port'+q,299,31,34,40,()=>{per(0,0,{d:-1,t:AZ,p:SK[2],br:[[-6,q?-7:-4],[3,5]]});farol(-10,q?-21:-17,12)});
 corren(HIE.esc.boca,240,126,t,50)},
piezas:[{x:66,f:()=>S(74,52,()=>{ // trineo de carga: leña, tambos de leche y el correo
 R(2,49,64,3,'#ffcf5a');R(2,49,64,1,CR);tl('#ffcf5a',3,66,50,71,46,72,40);for(const x of [8,30,54])R(x,41,4,8,'#b8683c');
 R(0,26,68,4,'#e8884a');R(0,26,68,1,CR);R(0,29,68,1,'#a8502c');R(2,30,64,12,'#c8623a');for(const x of [2,23,44,63])R(x,30,3,12,'#8e3c2c');R(5,34,18,1,'#e88a5a');R(26,34,18,1,'#e88a5a');EB(28,31,12,10,CR);tl(AZ,1,34,32,34,39);tl(AZ,1,31,34,37,38);tl(AZ,1,37,34,31,38);
 R(36,2,28,3,'#fff0c0');R(34,0,32,3,'#5ad0c0');R(34,0,32,1,CR);R(36,3,28,23,'#2f9c94');R(36,3,3,23,'#6ad4c8');R(60,3,4,23,'#1c6c74');R(36,12,28,2,'#ffcf5a');R(48,3,3,23,'#ffcf5a');pg(CR,41,16,58,16,58,23,41,23);tl('#d8484a',1,41,16,49,20,57,16);
 for(const x of [3,14]){R(x+1,14,9,12,'#dce8f4');R(x+1,14,2,12,'#ffffff');R(x+8,14,2,12,'#8a9cc0');R(x+3,10,5,4,'#dce8f4');R(x+2,9,7,2,'#8a9cc0');R(x+1,18,9,2,AZ)}}),pl:[[0,68,26],[33,66,52]]}],
obst:[
 {b:'wk',n:2,v:28,fps:7,hb:[17,12],x:216,f:i=>S(22,16,()=>{ // cachorro que se llevó una media
  const c='#ff9a4a',w='#fff4e0';tl(c,3,17,7,20,4,18,1);EB(6,6,14,8,c);for(const [x,a] of [[7,i?-1:1],[16,i?1:-1]]){R(x+a,11,3,5,c);R(x+a,15,4,1,w)}EB(1,2,11,9,c);EB(-1,5,7,6,w);pg('#c8622c',3,4,2,-1,6,3);pg('#c8622c',8,3,10,-1,11,5);R(-1,6,2,2,INK);R(4,5,2,2,INK);P(4,5,CR);R(0,9,3,6,'#e03c50');R(-2,13,5,3,'#e03c50');R(0,10,3,1,CR);R(0,12,3,1,CR)})},
 {b:'st',x:156,f:()=>S(18,14,()=>{ // termo y tazas de sopa
  R(0,5,8,9,'#ffcf3a');R(0,5,8,2,'#fff4b8');R(6,7,2,7,'#d8902a');tl('#ffcf3a',2,-1,8,-1,12);R(2,2,1,2,CR);R(5,1,1,3,CR);R(9,2,9,12,'#e8384c');R(9,2,2,12,'#ff8a8a');R(16,2,2,12,'#a82440');R(10,-1,7,3,CR);R(9,7,9,3,CR);R(12,8,3,1,'#e8384c')})},
 {b:'rl',n:8,v:34,fps:10,x:392,f:i=>memo('ovi',()=>giro(7,(u,v,rr)=>rr>40?'#b83280':abs(u-v-1)<2.6?((u+v+20)%3?'#ffd84a':'#d8902a'):u>v?((u+20)%3?'#ff7ab8':'#c83a80'):((v+20)%3?'#ff9acc':'#c83a80')))[i]} // ovillo de lana
]};
/* == cantera: la luz baja por el tajo abierto. Cortan bloques en terrazas, los izan con un contrapeso de tres perros y los apilan para viajar == */
const bloque=(x,y,w,h,c='#7cc4e0',n)=>{R(x,y-h,w,h,c);R(x,y-h,w,3,mix(c,NV,.7));R(x,y-h,2,h,mix(c,NV,.4));R(x+w-3,y-h+3,3,h-3,no(c,.25));R(x,y-1,w,1,no(c,.35));tl(mix(c,NV,.5),1,x+w*.3,y-h+6,x+w*.45,y-h+h*.5,x+w*.35,y-4);if(n)txt(n,x+w/2-1,y-h/2-1,'#2a6a9c',1,.5)};
// escalón de cantera: cara vertical con las marcas de la sierra y cornisa al sol
const tajo=(x,y,w,h,c,s)=>{R(x,y-h,w,h,c);for(let i=0,k=0;i<w;k++){const n=16+fl(hs(k,s)*16),m=min(n,w-i),r=hs(k,s+1);if(r>.72)R(x+i,y-h,m,h,mix(c,NV,.16));else if(r<.28)R(x+i,y-h,m,h,no(c,.13));if(k%3===1)for(let j=4;j<m-2;j+=4)R(x+i+j,y-h+4,1,5+hs(j+k,s)*9,mix(c,NV,.3));R(x+i,y-h,1,h,no(c,.35));R(x+i+1,y-h,1,h,mix(c,NV,.3));if(r>.4&&m>9)pg(mix(c,NV,.5)+'50',x+i+3,y,x+i+m*.6,y-h*.7,x+i+m*.75,y-h*.7,x+i+m*.45,y);const j=y-rd(h*(.3+hs(k,s+4)*.35));if(j>y-h+8){R(x+i,j,m,1,no(c,.32));R(x+i+1,j+1,m-1,1,mix(c,NV,.4))}i+=n}R(x,y-h,w,5,mix(c,NV,.75));R(x,y-h,w,2,NV);R(x,y-h+5,w,1,no(c,.25));R(x,y-5,w,5,no(c,.3)+'70')};
const falta=(x,y,w,h,c)=>{R(x,y-h,w,h,no(c,.42));R(x,y-h,w,3,no(c,.6));R(x,y-h,3,h,no(c,.58));R(x+3,y-3,w-3,3,mix(c,NV,.55));R(x+w-2,y-h+3,2,h-6,mix(c,NV,.2))}; // hueco de un bloque que ya se llevaron
const viga=(x,y,w)=>{R(x,y,w,6,MA);R(x,y,w,2,ML);R(x,y+5,w,1,MO);for(let i=8;i<w;i+=22)R(x+i,y+2,1,2,MO);nieve(x,y,w,x,3)};
const poste=(x,y0,y1,d=0)=>{R(x,y0,6,y1-y0,MA);R(x,y0,2,y1-y0,ML);R(x+5,y0,1,y1-y0,MO);R(x-2,y1-4,10,4,MO);for(const s of d?[d]:[-1,1])tl(MA,3,x+3,y0+18,x+3+s*14,y0+2)};
HIE.esc.cantera={w:420,perfil:[[270,-26,48]],
cruce:{t:'fija',n:2,f:w=>S(w,[132,0],()=>{ // pilar que quedó en pie: bloques encimados y un tablón arriba
 R(3,6,w-6,126,'#4aa0cc');for(let j=0;j<7;j++){const y=6+j*18,m=j%2?3:5;R(m,y,w-m*2,18,['#6cc0e0','#58b0d6','#4a9cc8','#3a86b4','#2e72a2','#245f90','#1c4e7c'][j]);R(m,y,w-m*2,2,'#b8ecf8');R(m,y,2,18,'#a0dcf0');R(w-m-3,y+2,3,16,'#2a6a9c');R(rd(w*(j%2?.35:.6)),y+2,1,16,'#2a6a9c')}
 R(0,0,w,6,'#e8884a');R(0,0,w,1,CR);R(0,5,w,1,'#9c4a2c');for(let x=9;x<w;x+=9)R(x,2,1,3,'#b8603a');R(w/2-3,9,6,6,'#ffcf4a');R(w/2-2,10,4,4,CR)})},
fondo(w){const Y=26;
 GRAD(0,-150,w,180,['#5cb0d4','#3f8cb8','#2c6e9e'],14);
 // el tajo abierto: allá arriba, el cielo de la tarde
 pg('#d8f4fa',112,-150,306,-150,286,-136,292,-126,262,-120,240,-126,206,-118,170,-124,146,-120,130,-132);pg('#f8feff',150,-150,276,-150,264,-134,236,-130,206,-125,170,-130,152,-137);
 hielo(0,-150,116,60,'#3a82b0',31,1.2);hielo(304,-150,w-304,60,'#3a82b0',35,1.2);
 tajo(62,-90,282,34,'#92d2e8',2);falta(96,-90,24,26,'#92d2e8');falta(222,-90,58,22,'#92d2e8');falta(286,-90,24,30,'#92d2e8');
 tajo(26,-54,372,37,'#6cb8da',7);falta(60,-54,30,26,'#6cb8da');falta(176,-54,22,32,'#6cb8da');falta(300,-54,42,20,'#6cb8da');
 tajo(0,0,272,54,'#4c9cc8',11);tajo(268,Y,w-268,72,'#4c9cc8',17);tajo(256,20,26,50,'#4c9cc8',18);falta(22,-20,32,28,'#4c9cc8');falta(330,Y-18,34,34,'#4c9cc8');bloque(116,-90,26,17,'#a8e0f0');perro(36,-22,1,3);R(47,-26,6,4,LR);R(46,-27,8,1,MZ);txt('Z',43,-42,NV);
 // lo que apareció al cortar
 helecho(158,-7,34,'#9cdcc8',.12);helecho(171,-7,22,'#9cdcc8',-.2);pez(300,-26,1,'#b8e4ee',16);pez(320,-34,1,'#b8e4ee',12);pez(312,-16,1,'#b8e4ee',12);
 // rayos de luz que caen del tajo
 for(const [a,b,c,d,o] of [[140,196,54,140,'30'],[204,244,160,236,'3c'],[252,282,250,306,'2c']])pg('#f4fdff'+o,a,-150,b,-150,d,0,c,0);
 // terraza alta: el que cortó todo alrededor de sus pies
 bloque(240,-90,20,20,'#a4dcee');per(250,-110,{t:MZ,g:LR,br:[[-3,-8],[3,-8]],b:1,p:SK[3]});bloque(68,-90,22,17,'#a4dcee','7');bloque(180,-90,20,15,'#a4dcee');bloque(202,-90,18,12,'#a4dcee','8');
 per(320,-90,{t:VE,d:-1,p:SK[1],br:[[-5,3],[-4,-1]]});tl(MA,1,313,-85,313,-91);R(309,-94,9,4,GO);
 // muñeco de nieve cuadrado, en la terraza del medio
 bloque(352,-54,17,13,'#c4ecf6');bloque(354,-67,13,10,'#d4f2fa');bloque(356,-77,9,8,'#e4f8fc');R(354,-87,13,2,GO);R(356,-92,9,6,GO);R(356,-88,9,1,LR);P(358,-82,INK);P(362,-82,INK);R(360,-80,4,1,FB);R(354,-77,13,2,LR);R(364,-76,3,7,LR);tl(MO,1,354,-73,347,-79);tl(MO,1,367,-73,373,-78);
 tl(ML,2,30,-54,30,-90);tl(ML,2,38,-54,38,-90);N(8,i=>R(30,-87+i*4,9,1,MA));
 // la viga de la grúa, con sus carámbanos
 poste(6,-80,0,1);poste(142,-80,0);poste(258,-80,0,-1);viga(0,-80,270);caram(12,-74,250,6,9);viga(312,-54,w-312);poste(402,-54,Y,-1);caram(318,-48,78,8,8);
 for(const x of [193,229]){R(x-1,-74,3,3,GO);EB(x-4,-73,9,9,GR);EB(x-2,-71,5,5,GO)}R(193,-75,37,2,GO);
 colg(60,-74,-46,24);colg(166,-74,-42,24);colg(366,-48,-22,24);
 // patio de abajo: bloques numerados, la pizarra y la merienda
 for(const [x,y,n] of [[340,Y,'12'],[364,Y,'13'],[352,Y-18,'14']])bloque(x,y,24,18,'#8cd0e8',n);per(363,Y-36,{t:LR,g:AZ,sit:1,z:1,br:[[-3,4],[4,4]]});
 R(290,-22,36,26,MO);R(291,-21,34,24,'#24506a');txt(NT('HOY','NOW','HOJE'),308,-19,FC,1,.5);txt('48',301,-10,NV,2,.5);bloque(313,0,9,9,'#8cd0e8');
 for(const [x,a,n] of [[0,1,60],[w-70,-1,70]])N(5,i=>R(a>0?x:x+i*12,-150,n-i*12,150+(a<0?26:0),HE+'14'));velo(66,-50,66,50);pilar(w-10,-140,Y,10,'#4a94c0',3);pilar(0,-134,0,7,'#4a94c0',5);for(let x=100;x<318;x++){const y=-139+rd(3*sin(x*.09)+3*sin(x*.031));R(x,-150,1,y+150,HC);R(x,y,1,2,'#8ccce4')}for(let x=106;x<310;x+=34)caram(x,-139,20,x,9);cresta(0,w,1,-150,7)},
piso(w,h){piso(w,h,h=>{ // el depósito: bloques esperando, y los rieles del trineo de carga
 N(3,i=>{const x=36+i*88,y=54;R(x-3,y-27,62,31,'#1c4c7a');R(x-3,y-27,62,2,HE);N(4,k=>bloque(x+k*14,y,13,k===i+1?9:12,'#64b0d4'));N(3,k=>k===i||bloque(x+7+k*14,y-12,13,11,'#74bcdc'));R(x-3,y,62,4,MA);R(x-3,y,62,1,ML)});farol(116,46,18);
 bolson(360,70,70,38,()=>{pez(-14,-4,1,'#2a5c84',22);pez(12,7,1,'#2a5c84',16);pez(16,-8,1,'#2a5c84',11)});pez(80,92,-1);pez(200,100,1);helecho(250,112,34)},7)},
vivo(w,t){const n=fl(t*3)%2,s=rd(sin(t*4)*3),Y=26;
 // la sierra de a dos
 pon('hoja',129+s,-106,40,4,()=>{R(-19,-4,38,2,'#dce8f4');N(12,i=>P(-18+i*3,-2,'#dce8f4'))});R(122+rd(s/2),-107,14,3,'#3a7cac');
 pon('sa'+s,108+s,-90,30,26,()=>per(-2,0,{t:LR,p:SK[1],g:VE,br:[[6,-3],[6,-3]]}));pon('sb'+s,150+s,-90,30,26,()=>per(2,0,{t:AZ,d:-1,g:MZ,br:[[-6,-3],[-6,-3]]}));
 N(3,i=>{const u=(t*2+i*.33)%1;P(120+i*7+s,-106-u*2,NV);P(140-i*4,-104+u*12,NV)});
 // la balanza: sube el bloque del pez, bajan tres perros
 {const u=rd(sin(t*.9)*15),a=-34+u,b=-26-u;R(193,-70,1,a+50,MO);R(229,-70,1,b+48,MO);
  pon('izo',194,a+16,34,42,()=>{tl(MO,1,-12,-24,0,-40,13,-24);bloque(-14,0,29,25,'#9cdcf0');R(-14,-25,2,25,LR);R(12,-25,2,25,LR);pez(0,-11,1,'#4a94bc',17)});
  pon('ctr'+n,230,b+14,42,42,()=>{tl(MO,1,-18,-2,0,-37,18,-2);perro(-12,-6,1,2);perro(12,-6,0,2,-1);perro(1,-6,2,n?1:0);R(-21,-7,42,8,MA);R(-21,-7,42,1,ML);txt('90KG',0,-5,FC,1,.5)})}
 // el que barre las astillas
 pon('bar'+n,330,Y+1,40,26,()=>{per(0,0,{t:VI,d:-1,g:LR,br:[[-6,3],[-4,6]]});tl(ML,1,-3,-17,n?-14:-11,-3);R(n?-18:-14,-4,7,4,MZ)});N(2,i=>P(312-i*4-n*2,Y-2-i,NV));
 N(8,i=>{const u=(t*.12+i*.125)%1;P(140+i*17-u*24,-120+u*112,i%2?'#ffffff':'#d8f4fa')})},
piezas:[{x:66,f:()=>S(66,52,()=>{ // bloques atados, listos para viajar
 const b=(x,y,w,h)=>{R(x,y,w,h,'#7ce0f4');R(x,y,w,2,'#e4fcff');R(x,y,3,h,'#c4f4fc');R(x+w-4,y+2,4,h-2,'#3aa4d0');tl('#e4fcff',1,x+8,y+5,x+12,y+10,x+9,y+h-3)};
 b(2,29,30,20);b(33,29,31,20);R(0,26,66,4,'#f08a3c');R(0,26,66,1,CR);R(0,29,66,1,'#a84a28');for(const x of [10,48]){R(x,30,4,19,'#e8384c');R(x,30,1,19,'#ff8a8a')}R(0,49,66,3,'#f08a3c');R(0,49,66,1,'#ffd08a');
 b(28,4,34,22);R(26,0,38,4,'#f08a3c');R(26,0,38,1,CR);R(42,4,4,22,'#e8384c');R(42,4,1,22,'#ff8a8a');EB(40,11,8,7,'#ffd84a');for(const [x,y] of [[8,12],[14,17]]){R(x,y+4,4,9,'#ffd84a')}EB(5,10,16,13,'#ffd84a');EB(8,13,10,7,'#e0902a');EB(10,15,6,4,'#ffd84a')}),pl:[[0,66,26],[26,64,52]]}],
obst:[
 {b:'cae',alto:58,bits:['#ffffff','#a8f0ff','#5ac8f0'],x:120,f:()=>S(9,17,()=>{ // carámbano flojo, con el trapito que avisa
  pg('#7ce8ff',0,0,9,0,7,8,4.5,17,2,8);pg('#ffffff',1,0,4,0,4,10,2.5,7);R(7,1,2,5,'#38a8e0');R(0,3,9,3,'#ff5a3c');R(0,3,9,1,'#ffb08a')}),
  resto:()=>S(14,10,()=>{pg('#7ce8ff',0,10,2,3,5,6,7,0,10,5,12,2,14,10);pg('#ffffff',2,9,3,5,5,9);pg('#ffffff',6,8,7,2,9,8);R(9,8,5,2,'#ff5a3c')})},
 {b:'st',x:28,f:()=>S(20,13,()=>{ // caja de herramientas con la pinza de hielo
  tl('#ffd84a',2,4,4,8,-1,13,-1,16,4);R(0,5,20,8,'#f0503c');R(0,5,20,2,'#ff9a7a');R(16,7,4,6,'#b0303c');R(0,9,20,1,'#b0303c');R(8,7,4,4,'#ffd84a');R(9,8,2,2,INK);R(2,2,2,3,CR);R(16,1,2,4,'#3ad0c0')})},
 {b:'wk',n:2,v:26,fps:6,hb:[15,13],x:290,f:i=>S(20,18,()=>{ // zorrito que lleva un cubo a la espalda
  const c='#fff4e8',s='#d8b8c0';EB(14,5+i,9,10,c);EB(18,5+i,4,5,s);EB(5,9,12,7,c);R(6,10,9,4,'#ff8a2c');R(6,10,9,1,'#ffd08a');for(const [x,a] of [[6,i],[13,1-i]])R(x+a,14,3,4,'#5a4a6a');EB(0,6,10,8,c);R(-2,10,4,3,c);R(-2,10,1,2,INK);R(2,8,2,3,INK);P(2,8,CR);R(5,11,2,1,'#ffb0b8');pg(c,1,8,1,0,5,6);pg(c,5,7,7,0,9,7);R(1,1,1,3,INK);R(6,1,2,2,INK);R(8,0,10,9,'#5ad8f8');R(8,0,10,2,'#ffffff');R(8,0,2,9,'#c0f4ff');R(16,2,2,7,'#2a98d0');R(12,0,2,9,'#e8384c')})}
]};
/* == tobogán: así se baja al centro. Arriba la largada, un tubo de hielo que serpentea con gente adentro, y abajo la tribuna: se pasa por debajo, agachado, mientras el jurado pone la nota == */
const senda=(()=>{const p=[],a=[[96,-118],[330,-104],[330,-68],[196,-46],[196,-12],[338,0],[338,26],[226,36],[214,72]];N(a.length-1,i=>{const [x0,y0]=a[i],[x1,y1]=a[i+1],v=abs(x1-x0)<20,n=rd(Math.hypot(x1-x0,y1-y0)*(v&&i<7?1.5:1)/2),d=x0>260?1:-1;N(n,k=>{const u=k/n;p.push([x0+(x1-x0)*u+(v&&i<7?d*sin(u*PI)*18:0),y0+(y1-y0)*(v?(1-cos(u*PI))/2:u)])})});return p})();
// el que baja por adentro, acostado en su bandeja
const tubo=(i,d)=>memo('tub'+i+d,()=>draw(16,14,()=>{g.translate(8,13);R(-6,-3,12,2,MO);R(-5,-6,9,3,[LR,MZ,VE,VI][i]);R(d>0?-6:4,-6,3,3,GO);R(d>0?2:-6,-9,5,5,SK[i]);R(d>0?2:-6,-10,5,2,[MZ,LR,CR,FB][i]);P(d>0?5:-5,-7,INK);R(d>0?6:-8,-6,2,2,CR)}));
const banda=(x,y,w,h,a='#e8604c',b=CR)=>{R(x,y,w,h,b);for(let i=-h;i<w;i+=10)for(let j=0;j<h;j++){const X=x+i+h-j,q=max(X,x);R(q,y+j,min(X+5,x+w)-q,1,a)}};
HIE.esc.tobogan={w:420,perfil:[[40,-84,140]],cintas:[[40,310,1.45]],tunel:[[262,72]],
fondo(w){const e=HIE.esc.tobogan,Y=84,py=x=>-rd(perfilE(e,x));
 GRAD(0,-150,w,240,['#0f2c54','#17447a','#22609a','#2f7cb0'],20);hielo(0,-150,w,234,'#1b4c80',41,.8);
 // grietas hondas, con ventanas encendidas al fondo
 for(const [x,q,a] of [[70,12,-150],[140,20,-150],[270,16,-150],[392,14,-150]]){pg('#0c2648',x-q,a,x+q,a,x+q*.5,a+60,x+q*.9,a+110,x+2,Y,x-q*.5,a+120,x-q*.2,a+66);tl('#4a94c0',1,x-q,a,x-q*.2,a+66,x-q*.5,a+120,x+2,Y)}
 for(let i=0;i<20;i++){const x=20+hs(i,51)*380,y=-128+hs(i,52)*170;if(y<py(x)-40){R(x-1,y-1,6,8,'#4a94c0');R(x,y,4,6,i%4?FA:FC);R(x,y+3,4,1,MA);P(x+1,y+4,MO)}}
 // andamio y tubo: el tobogán de los chicos
 for(const [x,a] of [[212,-52],[318,-104],[262,-108]]){R(x,a,4,Y-a,'#5a4a58');R(x,a,1,Y-a,'#8a7078');for(let y=a+14,i=0;y<Y-16;y+=26,i++)if(x<300)tl('#5a4a58',1,x,y,x+(x<250?50:56),y+24)}
 for(const [r,c] of [[8,'#8cd4ec'],[7,'#3f8cba'],[5,'#5ab0d4']])senda.forEach(([x,y])=>EB(x-r,y-r,r*2,r*2,c));senda.forEach(([x,y],i)=>{R(x-2,y-5,3,2,'#d4f4fc');if(i%13===6)EB(x-7,y-7,14,14,'#d8a04a');if(i%13===6)EB(x-6,y-6,12,12,'#4a9cc6')});
 EB(82,-131,24,26,MA);EB(85,-128,18,20,HE);R(60,-106,46,4,MA);R(60,-106,46,1,ML);nieve(60,-106,24,3,2);mini(76,-106,LR);mini(68,-106,MZ);tl(MA,2,64,-102,64,-90);
 // la largada
 for(const x of [6,44]){R(x,-66,5,66+(x>9?4:0),MA);R(x,-66,2,66,ML);R(x+4,-66,1,66,MO)}banda(2,-74,52,9);nieve(2,-74,52,3,4);cartel(NT('LARGADA','START','LARGADA'),28,-60,LR,CR);farol(11,-78,20);farol(46,-78,20);
 per(20,0,{t:VI,g:MZ,br:[[-3,5],[3,4]]});R(22,-13,12,9,AZ);R(22,-13,12,1,'#8ac0e8');
 // la bajada: red naranja, faroles y banderines que siguen la pendiente
 for(let x=56;x<184;x++){const y=py(x);R(x,y-12,1,1,FB);R(x,y-5,1,1,FB);if(x%3===0)R(x,y-12,1,12,'#d8743c');if(x%32===24){R(x,y-34,3,34,MA);R(x,y-34,1,34,ML);farol(x+1,y-36,22);pg([LR,MZ,VE,LR][fl(x/32)-1]||LR,x+3,y-30,x+14,y-26,x+3,y-22)}}
 for(const [x,s] of [[104,1]]){const y=py(x)-44;pg(MO,x,y-13,x+13,y,x,y+13,x-13,y);pg('#ffcf4a',x,y-11,x+11,y,x,y+11,x-11,y);R(x-1,y+11,3,36,MA);pg(INK,x-7,y-2,x+7,y+5,x-7,y+5);tl(INK,2,x-3,y-2,x+5,y+2);EB(x-1,y-8,4,4,INK);tl(INK,2,x,y-4,x+1,y-1);tl(INK,1,x,y-4,x-3,y-6)}
 // tribuna: un bloque macizo con la boca rayada
 {const x=262,n=72;halo(x+36,40,50,FA,4,'12');R(x+4,71,n-8,13,HE);R(x-4,22,n+8,49,'#3f86b4');hielo(x-4,24,n+8,40,'#3f86b4',61,1.6);R(x-4,22,3,49,'#a8e0f0');R(x+n+1,22,3,49,'#1c4a78');
  for(let i=0;i<4;i++){const X=x+3+i*18;EB(X,30,14,14,'#8cd0e8');R(X,37,14,18,'#8cd0e8');EB(X+1,31,12,12,FA);R(X+1,37,12,17,FA);R(X+1,37,12,5,FC);g.save();g.beginPath();g.rect(X+1,30,12,24);g.clip();per(X+7,61-(i%2),{t:[VE,LR,VI,AZ][i],g:i%2?MZ:0,p:SK[i],d:i%2?-1:1,b:1});g.restore();R(X-1,54,16,3,NV)}
  banda(x-4,62,n+8,9,'#ff7a3c','#fff4d8');R(x-4,61,n+8,1,MO);R(x-4,70,n+8,1,'#8a3a2c');R(x-5,18,n+10,5,NV);R(x-5,22,n+10,1,'#8ccce4');for(const X of [x+16,x+52]){pg('#fff4d8',X-7,66,X+7,66,X,72)}
  for(const X of [x-1,x+n-2]){R(X,-14,3,33,MO)}banda(x-6,-20,n+12,7,LR,CR);nieve(x-6,-20,n+12,8,3);R(x+4,8,64,10,MA);R(x+4,8,64,2,ML);R(x+4,12,64,1,MO)}
 // el montón de nieve donde se frena, y el perro que rescata
 {const f=x=>30*sin(clamp((x-344)/66,0,1)*PI)**.7;for(let x=344;x<410;x++){const h=f(x)+2*hs(fl(x/4),3);R(x,Y-h,1,h,NV);if(x>384)R(x,Y-h*.8,1,h*.8,'#c4e0f2');else if(x%7<3)R(x,Y-h*.5,1,h*.2,'#d8ecf8')}
  for(const [x,y,s,c] of [[362,Y-22,-1,GO],[369,Y-25,1,GO]]){L(x,y,x+s*3,y-9,c,3);R(x+s*3-1,y-12,4,4,MO);R(x+s*3+(s>0?2:-3),y-12,3,3,MO)}R(384,Y-28,14,3,LR);tl(LR,2,384,Y-28,381,Y-31,383,Y-33)}
 R(238,20,2,64,MO);R(222,2,32,22,MO);R(223,3,30,20,'#16365c');txt('KM/H',238,15,FC,1,.5);nieve(222,2,32,4,3);
 pilar(0,-150,0,6,'#3a80b0',2);pilar(w-10,-150,Y,10,'#3a80b0',6);cresta(0,w,3)},
piso(w,h){piso(w,h,h=>{ // el río de abajo del glaciar, hecho rápido
 for(let x=5;x<w-5;x++){const a=44+rd(3*sin(x*.05)),b=78+rd(3*sin(x*.04+2));R(x,a-2,1,2,'#8ccce4');R(x,a,1,b-a,'#0e3058');R(x,b,1,2,'#5aa8d0')}
 N(70,i=>{const x=8+hs(i,71)*(w-30),y=52+hs(i,72)*22;R(x,y,6+hs(i,73)*12,1,i%3?'#2f7cb0':'#8cd4ec')});
 for(const x of [230,330]){R(x-12,62,26,5,x<300?LR:MZ);pg(x<300?LR:MZ,x-16,62,x-12,62,x-12,67);pg(x<300?LR:MZ,x+14,62,x+19,62,x+14,67);per(x,72,{t:x<300?VE:VI,sit:1,g:x<300?MZ:LR,br:[[-5,3],[6,1]]});R(x-12,63,26,4,x<300?LR:MZ);R(x-12,63,26,1,CR);tl(ML,1,x-9,71,x+12,56)}
 farol(282,46,20);farol(196,46,20);pez(20,66,1);pez(214,71,-1);helecho(22,114,26);bolson(200,104,46,24,()=>pez(0,0,1,'#2a5c84',26))},5)},
vivo(w,t){const n=fl(t*3)%2,Y=84,L2=senda.length;memo('tubos',()=>{N(8,i=>tubo(i>>1,i%2?1:-1));return 1});
 N(4,i=>{const k=fl((t*26+i*L2/4)%(L2-2)),[x,y]=senda[k],d=senda[min(L2-1,k+2)][0]>=x?1:-1;if(x<254||y<-28)D(tubo(i,d),x-8,y-9)});
 // la que baja la bandera, la nota del jurado y la velocidad
 pon('ban'+n,36,0,40,40,()=>{per(0,0,{t:LR,p:SK[2],br:[[-3,5],[5,n?-8:-3]]});tl(ML,1,6,n?-20:-14,14,n?-28:-18);N(9,i=>R(10+i%3*3,(n?-30:-20)+fl(i/3)*3,3,3,i%2?INK:CR))});
 const j=fl(t*.8)%3;N(3,i=>pon('jur'+i+(j===i),276+i*21,18,24,42,()=>{per(0,-3,{t:[VI,VE,AZ][i],p:SK[[4,3,1][i]],d:-1,g:i===1?0:[MZ,0,LR][i],b:j===i,br:j===i?[[-3,-8],[3,-8]]:[[-3,5],[3,5]]});if(j===i){R(-7,-34,15,11,CR);R(-7,-24,15,1,'#c8b49c');txt(['9','10','3'][i],1,-31,LR,1,.5)}R(-9,-10,20,10,MA);R(-9,-10,20,2,ML)}));
 pon('kmh'+j,238,13,28,10,()=>txt(['88','94','71'][j],0,-7,['#8af0c0','#ff8a5a','#8af0c0'][j],1,.5));
 perro(350,Y,2,n,1,LR);pon('tir'+n,372,Y-32,16,8,()=>N(3,i=>P(-6+i*5,-2-(i+n)%2*3,NV)));
 corren(HIE.esc.tobogan,42,306,t,120);N(7,i=>{const u=(t*1.6+i*.143)%1,x=44+u*290;R(x,-rd(perfilE(HIE.esc.tobogan,x))-3-i%3*4,9,1,'#e8fcff90')})},
obst:[
 {b:'rl',n:8,v:38,fps:12,x:128,f:i=>memo('dona',()=>giro(7,(u,v,rr)=>rr<6?'#3a2458':rr<12?'#c86a1c':fl((Math.atan2(v,u)+PI)/(2*PI)*7.99)%2?'#ffd23c':'#ff5a8c'))[i]}, // gomón que baja solo
 {b:'wk',n:2,v:34,fps:9,hb:[18,11],x:196,f:i=>S(24,[16,4],()=>{ // trineíto rojo a contramano
  pg('#f0384c',-1,9,4,6,22,6,22,12,2,12);R(3,6,19,1,'#ff9a9a');R(4,9,17,2,CR);R(2,14,21,2,'#ffd84a');tl('#ffd84a',2,2,14,-1,11);for(const x of [6,17])R(x,12,2,2,'#8a5a3a');EB(12,-4,7,7,'#b8a0d0');EB(13,-3,5,5,'#ff9ab0');EB(6,-2,10,9,'#d8c8ec');pg('#d8c8ec',7,1,3,5,8,7);R(2,4,2,2,'#ff5a7a');R(6,1,10,2,INK);EB(6,0,5,5,'#ffb02c');EB(7,1,3,3,'#3af0ff');P(8,1,CR);tl('#3ad0b0',2,14,7,19,4+i,23,5-i)})},
 {b:'fl',n:2,v:52,fps:7,y:[7,9],amp:1,hb:[16,11],x:240,f:i=>S(24,15,()=>{ // lechuza mensajera con bufanda
  const c='#fff8f0',s='#c8a8b8';if(i)pg(s,9,6,22,-1,20,5,14,9);else pg(s,9,7,21,14,14,14,10,11);EB(5,3,14,9,c);pg(c,16,6,23,7,18,10);if(i)pg(c,8,6,17,-1,18,3,13,8);else pg(c,8,7,17,15,11,14,8,10);for(const [x,y] of [[11,5],[15,7],[12,9]])P(x,y,s);EB(0,1,10,9,c);R(1,4,3,3,'#ffc83c');R(6,4,3,3,'#ffc83c');P(2,5,INK);P(7,5,INK);R(4,6,1,2,'#f07a2c');R(2,9,9,3,'#ff4a5c');R(9,10,3,4,'#ff4a5c');R(2,9,9,1,'#ffa0a0')})}
]};
/* == talleres: la calle de los escultores. Un barco de hielo a medio tallar, los intentos en cada escalón, los faroles de toda la ciudad y un arpa que se afina con guantes == */
const riel=(x,y,w)=>{R(x,y,w,5,GR);R(x,y,w,1,'#c4d0e4');R(x,y+4,w,1,GO);for(let i=10;i<w;i+=40){R(x+i,y-6,3,6,GO);R(x+i-3,y-2,9,2,GO)}};
const cisne=(x,y,s=1,c='#a8e4f4')=>{const q=v=>v*s;EB(x-q(9),y-q(8),q(18),q(8),c);pg(mix(c,NV,.6),x-q(10),y-q(5),x-q(11),y-q(12),x+q(3),y-q(6),x,y-q(3));tl(c,max(1,rd(2.4*s)),x+q(7),y-q(5),x+q(9),y-q(10),x+q(6),y-q(14),x+q(9),y-q(16));P(x+q(11),y-q(15),FB);R(x+q(9),y-q(16),q(2),q(2),FB)};
const nicho=(x,y,w,h,c='#143c68')=>{for(const [m,k] of [[5,'#4a9cc6'],[3,'#a0dcf0'],[0,c]]){EB(x-m,y-h-m,w+m*2,w+m*2,k);R(x-m,y-h+w/2,w+m*2,h-w/2,k)}};
const esfera=(x,y,on=1)=>{if(on)halo(x,y-5,15,FA,3,'1c');EB(x-5,y-10,11,10,'#8cd4ec');EB(x-4,y-9,9,8,on?FA:'#5aa4cc');if(on){R(x-1,y-7,3,5,FC);P(x,y-8,'#ffffff')}P(x-3,y-8,NV);R(x-2,y-11,5,2,MO)};
HIE.esc.talleres={w:420,perfil:[[222,26,50,5]],
cruce:{t:'sube',n:2,f:w=>S(w,[132,0],()=>{ // montacargas de tijera
 const c=w/2,m=w/2-7;for(let j=0;j<5;j++){const y=8+j*25;for(const s of [-1,1]){tl(s>0?'#ffb84a':'#d8803a',3,c-m*s,y,c+m*s,y+25)}EB(c-3,y+10,6,6,'#5a6a94');for(const s of [-1,1])EB(c+m*s-2,y-2,5,5,'#5a6a94')}
 R(0,0,w,8,'#38a8c8');R(0,0,w,1,CR);R(0,1,w,1,'#a8f0ff');R(0,6,w,2,'#1c6890');for(let x=4;x<w-4;x+=10)pg('#ffcf4a',x,3,x+4,3,x+2,6,x-2,6)})},
fondo(w){const Y=-26,GA='#9cdcf0';
 hielo(0,-150,w,150,'#22588a',81,1.1);
 // la nave grande: el barco
 {const f=q=>{const p=[[118-q,0]];N(15,i=>{const a=PI+i*PI/14;p.push([118+cos(a)*q,-46+sin(a)*q*.86])});p.push([118+q,0]);return p};for(const [q,c] of [[110,'#5aa8d0'],[107,'#a8e0f0'],[104,'#17446f'],[92,'#143c64'],[80,'#103256']])PG(f(q),c)}
 for(const a of [-60,-30,0,30,60])tl('#2c6a98',1,118+a,-46-90*rz(1-(a/104)**2),118+a*1.4,0);halo(154,-50,74,FA,5,'12');halo(154,-46,46,HA,3,'14');
 riel(12,-112,212);
 // plano del barco en la pared
 R(20,-94,46,32,'#d8ecf4');R(20,-94,46,1,'#ffffff');pg(AZ,26,-74,31,-70,53,-70,60,-77,56,-66,31,-66);R(26,-73,34,1,'#d8ecf4');for(const x of [37,48]){R(x,-89,1,18,AZ);R(x-4,-87,9,7,'#8ab8d8');R(x-4,-79,9,6,'#8ab8d8')}tl(LR,1,24,-63,62,-63);for(const [x,y] of [[20,-94],[64,-94]])R(x,y,2,2,LR);tl('#8ab8d8',1,30,-90,37,-89);
 {const b=(c,...l)=>pg(c,...l),X=132;for(const x of [118,152,188]){pg(MA,x-6,-1,x+7,-1,x+3,-12,x-2,-12);R(x-8,-3,17,3,MO)}
  b('#7cc8e2',96,-46,109,-46,112,-33,186,-33,198,-47,214,-62,216,-58,209,-40,197,-17,182,-8,116,-8,102,-22);b('#a8e6f6',96,-46,109,-46,112,-33,186,-33,198,-47,214,-62,211,-50,196,-36,186,-28,108,-28,99,-40);b('#4a9cc4',102,-22,120,-16,182,-16,199,-22,196,-16,182,-8,116,-8);
  for(let j=0;j<3;j++)tl('#5cb0d2',1,102+j*3,-27+j*5,150,-22+j*5,192-j*2,-24+j*4,206-j*4,-36+j*6);N(5,i=>{const x=120+i*15;halo(x+2,-23,8,FA,2,'22');EB(x-1,-27,8,8,'#d4f6fc');EB(x,-26,6,6,FA);R(x+2,-25,2,2,FC)});R(108,-35,82,3,'#d4f6fc');for(let x=112;x<186;x+=6)R(x,-41,1,6,'#b0e8f6');R(110,-42,78,1,'#d4f6fc');
  EB(209,-70,10,10,'#a8e6f6');EB(211,-68,5,5,'#17446f');P(217,-66,'#a8e6f6');tl(LR,2,209,-60,213,-58); // la voluta de proa
  for(const [x,h] of [[X,64],[X+38,56]]){R(x,-34-h,3,h,'#c4eef8');R(x,-34-h,1,h,NV);for(const [y,m,k] of [[-34-h+5,15,20],[-34-h+29,18,22]]){pg('#c8f0fad8',x-m+3,y,x+m,y,x+m+4,y+k*.5,x+m+1,y+k,x-m,y+k,x-m+5,y+k*.5);pg('#ffe0b050',x+2,y,x+m,y,x+m+4,y+k*.5,x+m+1,y+k,x+2,y+k);for(let i=-m+6;i<m;i+=6)L(x+i,y+1,x+i+1,y+k-1,'#8ccce4');R(x-m+2,y-2,m*2-1,2,'#ecfaff');R(x-m,y+k,m*2+2,1,'#6cb8d8')}pg(LR,x+3,-34-h,x+13,-31-h,x+3,-28-h)}
  tl('#a8dcee',1,X+1,-96,100,-46);tl('#a8dcee',1,X+39,-88,212,-60);tl('#a8dcee',1,X+2,-96,X+38,-88)}
 // escalera y andamio del que talla la popa
 for(const x of [88,100])R(x,-62,2,62,ML);N(8,i=>R(88,-58+i*8,14,1,MA));R(80,-40,20,3,MA);R(80,-40,20,1,ML);R(80,-37,2,37,MA);
 // los intentos, uno por escalón: cubo, papa, pato, cisne
 for(const [i,x,y] of [[0,228,-14],[1,244,-22],[2,260,-32]]){R(x-7,y-20,15,20,'#3a80b0');R(x-9,y-22,19,3,NV);R(x+5,y-19,3,19,'#22588a');const q=y-22;if(i===0)bloque(x-5,q,11,11,GA);if(i===1){EB(x-7,q-10,14,10,GA);EB(x-1,q-15,8,8,GA);P(x+3,q-12,HC)}if(i===2){EB(x-8,q-9,14,9,GA);EB(x-1,q-15,8,8,GA);R(x+6,q-12,4,2,FB);P(x+4,q-13,INK);pg(NV,x-8,q-6,x-10,q-11,x-2,q-6)}txt(''+(i+1),x-1,y-13,GA,1,.5)}
 // taller de los faroles
 nicho(282,Y,62,72,'#1c3c64');halo(313,Y-34,40,FA,4,'16');riel(222,-138,w-222);for(const y of [-60,-42]){R(284,Y+y+14,58,2,MA);R(284,Y+y+14,58,1,ML)}N(5,i=>esfera(290+i*11.5,Y-46,i!==3));N(5,i=>esfera(290+i*11.5,Y-28,i!==0));
 cartel(NT('FAROLES','LANTERNS','LAMPIÕES'),313,Y-94,LR,CR);
 // el arpa de hielo y su público
 nicho(354,Y,46,64,'#1c3c64');halo(377,Y-28,30,HA,3,'18');{const x=360;pg('#5cb4d8',x+2,Y,x+18,Y,x+14,Y-5,x+4,Y-5);tl(GA,3,x+5,Y-5,x+2,Y-42);tl('#d4f6fc',3,x+2,Y-42,x+9,Y-48,x+16,Y-40,x+25,Y-42);tl(GA,3,x+25,Y-41,x+15,Y-5);N(6,i=>L(x+6+i*3,Y-43+(i>1?i:2)*.9,x+7+i*1.6,Y-7-i*3,i%2?FC:NV));EB(x-1,Y-47,6,6,NV)}
 farol(349,Y-56,20);farol(276,Y-52,20);farol(218,-66,22);farol(8,-66,18);
 velo(20,-50,60,50,'#1c4a78');pilar(0,-140,0,8,'#3a80b0',2);pilar(w-9,-146,Y,9,'#3a80b0',5);caram(224,-133,40,9,9);cresta(0,w,7,-150,8)},
piso(w,h){piso(w,h,h=>{ // la vitrina de los premios, bajo la calle
 N(6,i=>{if(i===3)return;const x=[18,86,154,0,290,358][i],y=62;EB(x-2,y-34,44,40,'#8ccce4');R(x-2,y-14,44,16,'#8ccce4');EB(x,y-32,40,38,'#12365e');R(x,y-13,40,13,'#12365e');halo(x+20,y-10,17,FA,3,'20');R(x+10,y-4,20,4,MA);R(x+10,y-4,20,1,ML);R(x-3,y,46,3,'#a8dcf0');const X=x+20,Y=y-4,c='#b4ecf8';
  if(i===0)cisne(X-2,Y,.9,c);if(i===1){pg(c,X-9,Y,X-6,Y-9,X-2,Y-15,X+3,Y-15,X+6,Y-9,X+10,Y);R(X-1,Y-18,3,3,c);R(X-7,Y-5,14,1,HB);EB(X-1,Y-2,4,4,FB)}if(i===2){R(X-8,Y-10,16,10,c);pg(NV,X-11,Y-10,X,Y-19,X+11,Y-10);R(X-2,Y-6,4,6,FA)}
  if(i===3){EB(X-7,Y-11,13,11,c);tl(c,2,X+5,Y-6,X+10,Y-11);tl(c,2,X-7,Y-9,X-10,Y-6,X-6,Y-3);R(X-4,Y-13,7,2,NV)}if(i===4){const l=[];N(10,k=>{const a=-PI/2+k*PI/5,q=k%2?4:10;l.push([X+.5+cos(a)*q,Y-9+sin(a)*q])});PG(l,c)}if(i===5){tl(c,2,X,Y,X,Y-15);for(const s of [-1,1])for(const y of [5,9,13])tl(c,1,X,Y-y,X+s*(9-y*.4),Y-y-4)}});
 pez(120,100,1);pez(140,108,1);helecho(300,118,24)},11)},
vivo(w,t){const n=fl(t*4)%2,q=fl(t*1.3)%2,Y=-26;
 // cincel y maza en la popa; saltan esquirlas
 pon('esc'+n,86,-40,36,34,()=>{per(-2,0,{t:LR,p:SK[2],g:MZ,br:[[-2,n?-7:-1],[8,-1]]});R(5,-12,6,2,GR);const y=n?-22:-15;R(n?-10:-2,y,7,5,MA);R(n?-10:-2,y,7,1,ML)});if(!n)N(4,i=>P(98-i*3,-50+i*i*2-fl(t*8)%2*2,NV));
 // la capitana de estreno, con su catalejo de hielo
 pon('cap'+q,156,-34,30,30,()=>{per(0,0,{t:VI,p:SK[4],g:LR,d:q?1:-1,br:q?[[-2,5],[5,-4]]:[[-6,-4],[2,5]]});const d=q?1:-1;tl('#8ce4f8',2,d*3,-16,d*10,-18)});
 // el pulidor en su hamaca, contra el casco
 {const s=rd(sin(t*1.6)*2);tl(MO,1,184+s,-9,184,-34);pon('pul'+n,186+s,-6,30,28,()=>{R(-6,-3,14,2,MA);per(0,-2,{t:VE,sit:1,g:MZ,d:-1,p:SK[3],br:[[-6,n?-3:1],[2,5]]});R(-13,n?-14:-10,4,4,LR)})}
 // farolera: prende uno y se apaga otro
 pon('faq'+q,304,Y,40,30,()=>{per(-6,0,{t:MZ,p:SK[1],br:[[-2,5],[7,q?-3:0]]});R(3,-9,16,9,MA);R(3,-9,16,2,ML);esfera(8,q?-13:-9,q)});
 // el arpa, y el perro que canta
 pon('arp'+n,386,Y,30,28,()=>per(0,0,{t:AZ,d:-1,g:LR,sit:0,p:SK[0],br:[[-9,n?-3:1],[-7,n?3:-2]]}));
 perro(352,Y,3,2,1,LR);N(2,i=>{const u=(t*.45+i*.5)%1,x=358+i*14+rd(sin(t*3+i)*2),y=Y-46-u*26;R(x,y,3,2,FC);R(x+2,y-5,1,6,FC);R(x+2,y-5,3,1,FC)})},
piezas:[{x:20,f:()=>S(60,52,()=>{ // mesa de pulir y cajón de faroles listos
 R(0,26,60,5,'#ffb04a');R(0,26,60,1,CR);R(0,30,60,1,'#b0602c');for(const x of [3,52]){R(x,31,5,21,'#c86a3c');R(x,31,1,21,'#ffa06a')}R(8,42,44,3,'#c86a3c');R(12,31,36,8,'#e8844a');R(12,31,36,1,'#ffc08a');R(27,34,7,2,CR);
 R(10,45,9,7,'#e8384c');R(10,45,9,2,'#ff8a8a');R(24,46,12,6,'#3ab8d8');R(24,46,12,1,'#c4f4ff');R(41,44,7,8,'#8a5ac8');R(41,44,7,1,'#d0b0f8');
 R(24,0,34,4,'#38b0a8');R(24,0,34,1,CR);R(26,4,30,22,'#1c5a78');for(const x of [26,53])R(x,4,3,22,'#2a8c90');R(26,23,30,3,'#2a8c90');for(const x of [30,42]){EB(x,8,11,14,'#8ce8ff');EB(x+1,10,9,11,'#ffa02c');EB(x+3,12,5,7,'#ffe88a');P(x+2,10,'#ffffff')}
 EB(3,13,14,13,'#9cf0ff');EB(5,15,8,7,'#e4fcff');EB(9,18,7,7,'#4ac0e8');R(5,24,10,2,'#ffb04a')}),pl:[[0,60,26],[23,58,52]]}],
obst:[
 {b:'cp',x:196,hb:[14,13],f:i=>{const sierra=(x,y)=>{N(12,k=>{const a=k*PI/6;R(x+cos(a)*9-1,y+sin(a)*9-1,3,3,'#dce8ff')});EB(x-9,y-9,18,18,'#dce8ff');EB(x-7,y-7,14,14,'#8ab0e0');EB(x-6,y-7,8,7,'#c4dcff');EB(x-3,y-3,6,6,'#ffcf3a');P(x,y,INK)};
  return i?S(22,[24,79],()=>{R(10,-79,2,81,'#ffcf3a');for(let y=-77;y<0;y+=6)R(10,y,2,2,'#c87a2a');sierra(11,14);R(1,0,20,9,'#ff4a4a');R(1,0,20,2,'#ffa08a');R(1,7,20,2,'#b02c44');R(5,3,4,3,CR);R(13,3,4,3,CR)}) // arriba, colgada del riel
  :S(24,15,()=>{sierra(12,9);R(0,7,24,8,'#ff4a4a');R(0,7,24,2,'#ffa08a');R(0,13,24,2,'#b02c44');R(5,9,4,3,CR);R(15,9,4,3,CR);R(11,5,2,3,'#ffcf3a')})}}, // abajo, apoyada en su caja
 {b:'st',x:126,f:()=>S(14,14,()=>{ // balde con cinceles y pincel
  tl('#ffcf4a',2,3,-2,4,6);R(1,-3,4,3,'#5ae0d0');tl('#ff8a5a',2,8,0,8,6);R(7,-2,3,4,CR);tl('#c89aff',2,13,0,11,6);pg('#ff5aa0',0,5,14,5,12,14,2,14);R(0,5,14,2,'#ffb0d0');pg('#b8306c',11,7,14,7,12,14,10,14);R(4,9,4,3,CR)})},
 {b:'rl',n:8,v:34,fps:10,x:300,f:i=>memo('escapo',()=>giro(7,(u,v,rr)=>rr>38?'#c84a1c':abs(u)<1&&v<4?CR:v<-3&&abs(u)<4?'#7a3a8a':v>3?'#7a3a8a':rr<16?'#ffe07a':'#ff9a2a'))[i]} // un farol redondo que se escapó
]};
}

/* La ciudad del glaciar, segunda mitad: lejos (la caverna y su boca), hotel, lago, mamut, aurora (final) y cola. */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f());
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const rz=Math.sqrt,D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),DM=(k,f,x,y)=>D(memo(k,f),x,y),hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+2.3)*43758.5453;return q-fl(q)},md=(a,n)=>((a%n)+n)%n;
const H0='#0e2748',H1='#143a64',H2='#1d4c7c',H3='#2a6a9c',H4='#3f88b6',H5='#5aa8d0',H6='#84c8e2',H7='#a8e0f0',H8='#d4f2fa',NV='#f2faff',FA='#ffb45a',FB='#ff8a3c',FC='#ffe0a0',MA='#7a5444',ML='#a87858',MO='#4e3a40',RO='#d8484a',AU='#6af0b0',TE='#2f8f94',LA='#e8b84c';
const Ka='#ffffff',Kb='#1a4474',Kc='#8a3a4c',Kd='#5a6088',Ke='#2e3660',Kf='#296292',Kg='#3a7a88',Kh='#1a4876',Ki='#3a2c3c',Kj='#c8783c',Kk='#ffd060',Kl='#c4e4f2',Km='#a8505a',Kn='#3a4470',Ko='#e08a6a',Kp='#e8a84c',Kq='#8a4a2c',Kr='#ff9a30',Ks='#c84a3c',Kt='#e85a2c',Ku='#c8dcf4',Kv='#1f5486',Kw='#6a5058',Kx='#3574a4',Ky='#5296c0',Kz='#a8e8ec',K0='#28506e',K1='#c08458',K2='#a06a50',K3='#fff4d8',K4='#6a5aa8',K5='#e0a86a',K6='#8a94b0',K7='#3a7ac0',K8='#24598a',K9='#8a6a68',Qa='#112f55',Qb='#7ab0d0',Qc='#7a86a4',Qd='#8a5464',Qe='#b8685c',Qf='#e8e0f0',Qg='#6ab8d2',Qh='#7a4460',Qi='#5a6ac0',Qj='#8adcf8',Qk='#e8604c',Ql='#ffc83c',Qm='#ffb020',Qn='#357aa9',Qo='#4890be',Qp='#8a4a58',Qq='#2f7a9c',Qr='#e4fff4',Qs='#256c88',Qt='#f0e6d8',Qu='#c8646a',Qv='#6a5074',Qw='#3e6898',Qx='#c05a80',Qy='#8a2438',Qz='#c87a6a',Q0='#6a7498',Q1='#7adce8',Q2='#c0c8dc',Q3='#fff0a0',Q4='#e8303c',Q5='#b0d0dc',Q6='#ff9a4a',Q7='#ff9ab0',Q8='#a8b8e0'; // colores que se repiten
const an=(u,v)=>(Math.atan2(v,u)+PI)/(2*PI),ON=(x,n,k)=>sin(x*2*PI/PW*n+k); // ángulo en vueltas; onda que cierra en PW
const dr=(w,h,f)=>()=>draw(w,h,f);
const V=(x,y,w,h,c,l)=>{R(x,y,w,h,c);R(x,y,w,1,l)}; // caja con filo claro
const U=(l,f)=>l.forEach(q=>f(q)); // para cada uno
const N=(n,f)=>{for(let i=0;i<n;i++)f(i)}; // repite n veces
const W3=(...a)=>words280(...a),EQ=(x,y,d,c)=>EB(x,y,d,d,c),os=(c,k=.25)=>mix(c,H0,k),cl=(c,k=.25)=>mix(c,NV,k);
const encima=f=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';f();g.globalCompositeOperation=q};
const halo=(x,y,r,c=FA,a='1c')=>{U([1,.7,.42],k=>EQ(x-r*k,y-r*k,r*k*2,c+a))};
// hielo en facetas: la cara que mira a la luz, clara. t = tonos de oscuro a claro; px = período para repetir sin costura; k = más o menos luz; f = forma
const FR=[H0,H1,Kb,H2,K8,H3,Qn];
const hie=(x0,y0,w,h,o={})=>{const sx=o.sx||26,sy=o.sy||18,t=o.t||FR,s=o.s||0,n=t.length,px=o.px?rd(o.px/sx):0,K=new Map(),ce_=(i,j)=>{const k=i*4096+j;let c=K.get(k);if(!c){const a=px?md(i,px):i,b=j;K.set(k,c=[(i+.12+hs(a,b+s)*.76)*sx,(j+.12+hs(a+50,b+s)*.76)*sy,hs(a+90,b+s)])}return c};
 N(h,y=>{let l=null,a=0;for(let x=0;x<=w;x++){let c=null;if(x<w&&(!o.f||o.f(x,y))){const I=fl(x/sx),J=fl(y/sy);let d1=1e9,d2=1e9,q;for(let i=I-1;i<=I+1;i++)for(let j=J-1;j<=J+1;j++){const k=ce_(i,j),dx=(x-k[0])/sx,dy=(y-k[1])/sy,d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d;q=k}else if(d<d2)d2=d}
  const u=(x-q[0])/sx,v=(y-q[1])/sy,z=(n-2)*(.16+q[2]*.42-(u*.5+v*.75)*.5)+(o.k?o.k(x,y):0);c=t[clamp(fl(z+(d2-d1<.05&&u+v<0?1.3:.3)),0,n-1)]}
 if(c!==l){if(l)R(x0+a,y0+y,x-a,1,l);l=c;a=x}}})};
// carámbanos colgando de y; nieve apoyada sobre y
const car=(x,y,w,c=H7,m=9,s=1)=>{for(let i=0;i<w;){const a=3+fl(hs(i,x+s)*3),h=2+hs(i,x+s+7)**2*m;pg(c,x+i,y,x+i+a,y,x+i+a/2,y+h);R(x+i,y,1,h*.4,NV);i+=a+fl(hs(i,x+s+3)*5)}};
const nie=(x,y,w,h=3,c=NV)=>{N(w,i=>{const e=min(1,(i+1)/4,(w-i)/4),k=rd((h+sin((x+i)*.31)*.9+sin((x+i)*.13+2)*1.1)*e);R(x+i,y-k,1,k+1,c);if(k>1)P(x+i,y,Kl)})};

/* lejos: el glaciar por dentro. La ciudad en la pared, torres talladas a distintas profundidades; hacia el final se llega a la boca: mar, témpanos y aurora */
const PW=520,TW=[[0,58,.62],[150,46,.44],[285,66,.74],[430,50,.54]],TQ=560;
const chico=(x,y,c)=>{R(x-1,y-5,3,4,c);R(x-1,y-1,1,1,H0);R(x+1,y-1,1,1,H0);R(x-1,y-8,3,3,'#c8a890')};
const vl=(x,y,w,h,c=FA)=>{EB(x-2,y-2,w+4,w+4,FB+'50');R(x-2,y+w/2,w+4,h-w/2+1,FB+'50');EB(x,y,w,w,c);R(x,y+w/2,w,h-w/2,c);R(x,y+h-1,w,1,FC)}; // ventanita prendida
const brillo=(x,y,c=NV)=>{R(x-1,y,3,1,c);R(x,y-1,1,3,c)};
const pared=()=>draw(PW,H,()=>{const t=[Kv,Kf,'#2f6fa2','#397eb0',Qo,'#5fa6cc'],mt=W>H?H*.5:H*.55;
 hie(0,0,PW,H,{sx:40,sy:H/fl(H/46),px:PW,s:3,t,k:(x,y)=>1.1-abs(y-mt)/H*3.6+.5*ON(x,3,y*.012)});
 U([[60,26,70],[250,40,90],[400,18,60]],([x,w,d])=>{U([1,.55],k=>{U([-PW,0],s=>pg('#c8f0ff14',x+s-w*k/2,0,x+s+w*k/2,0,x+s+w*k-d,H*.86,x+s-w*k-d,H*.86))})}); // luz que baja por las grietas
 N((H>W?6:2),r=>{U([[40,84],[212,70],[372,96]],([a,n])=>{const x0=a+fl(hs(r,a)*50),y0=62+r*52+fl(hs(r,a+1)*8);U([x0-9,x0+n-1],x=>{R(x,y0+1,11,2,'#a4d4e8');R(x+1,y0+3,8,3,Kv)});U([x0-1,x0+n-1],x=>R(x,y0-9,2,10,Kw));for(let i=0;i<=n;i++){const y=rd(y0+36*(i/n)*(1-i/n));P(x0+i,y,Kw);P(x0+i,y-6,'#4a5a80');if(i%4<3)P(x0+i,y+1,'#9a7a70');if(i%8===4)R(x0+i,y-6,1,6,'#4a5a80');if(i%13===6){EQ(x0+i-3,y-9,7,FA+'40');R(x0+i,y-7,1,3,FC)}}chico(x0+(n>>1),y0+9,[Km,Kg,'#c89a50'][r%3])})}); // puentes colgantes
 for(let r=0,y=34;y<H-10;r++,y+=52){N(PW,x=>{const v=y+rd(3*ON(x,2,r)+2*ON(x,7,r*2));if(ON(x,3,r*1.9)>-.35){R(x,v,1,2,'#a4d4e8');R(x,v+2,1,3,Kv)}});
 for(let i=0;i<9;i++){const x=i*58+12+hs(i,r)*22,v=y+rd(3*ON(x,2,r)+2*ON(x,7,r*2)),q=hs(i,r+20);if(ON(x,3,r*1.9)<-.3||ON(x+16,3,r*1.9)<-.3)continue;
  if(q<.34){vl(x,v-12,5,8);if(q>.2)vl(x+9,v-12,5,8);else R(x+9,v-10,5,10,Kb)}else if(q<.58){EB(x-3,v-19,20,20,Kb);R(x-3,v-9,20,9,Kb);EB(x,v-15,14,14,FB+'90');R(x,v-8,14,8,FB+'90');chico(x+7,v,[Qp,Kg][i&1])}
  else if(q<.76){R(x,v-13,18,13,K9);pg('#dcf0f8',x-3,v-12,x+9,v-20,x+21,v-12);vl(x+3,v-9,4,5);R(x+11,v-9,4,9,'#5a4450')}else if(q<.9){N(13,n=>R(x+n*2,v-n*4,3,2,'#94c8e0'))}else{R(x+4,v-14,1,14,Kb);EQ(x+2,v-17,5,FA);halo(x+4,v-15,11)}}}
 for(let y=rd(H*.8);y<H;y+=6)R(0,y,PW,6,H0+['20','30','42','56','6c','80','94'][min(6,fl((y-H*.8)/8))]);
});
// torre tallada en un bloque: k = alto en pantalla
const torre=(i)=>draw(90,H,()=>{const [,w,k]=TW[i],h=rd((H-20)*k*(H>W?.86:1)+14),T=H-h,x0=45-w/2,f=(x,y)=>{const v=y+T-T,u=w/2*(.72+.28*min(1,v/90))+2*sin(v*.13+i);return abs(x-45)<u&&y>=abs(x-45+6)*.5+2*sin(x*.5)};
 g.save();g.translate(0,T);hie(0,0,90,h,{sx:17,sy:24,s:i*7,f,t:[H1,Kb,'#205380',Kf,Kx,Ky],k:(x)=>(45-x)*.035});
 for(let x=0;x<90;x++)for(let y=0;y<24;y++)if(f(x,y)){R(x,y,1,3+(x%3),'#e4f4fc');break}
 for(let y=30,r=0;y<h-12;y+=34,r++){R(x0-4,y+14,w+8,2,'#8ac4de');R(x0-4,y+16,w+8,2,H1);for(let a=0;a<w+6;a+=5)R(x0-3+a,y+10,1,4,'#6aa8ca');for(let a=8;a<w-8;a+=13){const q=hs(a,r+i*5);if(q>.3)vl(x0+a,y-2,5,9);else R(x0+a,y,5,8,H1)}if(hs(r,i)>.5)chico(x0+w*hs(r,i+3),y+14,Km)}
 g.restore()});
const techo=()=>{const h=H>W?120:46;return draw(PW,h,()=>{const f=x=>h*.32+h*.14*ON(x,2,0)+h*.08*ON(x,5,1);hie(0,0,PW,h,{sx:26,sy:h/fl(h/14),px:PW,s:9,t:[H0,Qa,H1,Kh,K8],f:(x,y)=>y<f(x)});N(40,i=>{const x=i*13+hs(i,2)*6,w=5+hs(i,3)*8,l=(6+hs(i,4)**2*h*.55);pg(Kh,x,f(x)-3,x+w,f(x+w)-3,x+w/2,f(x)+l);pg(Qo,x,f(x)-3,x+2,f(x)-3,x+w/2,f(x)+l)})})};
const BO=170,boca=()=>draw(BO,H,()=>{const b=y=>{const v=y/H;return 40+112*(1-v)**3+26*v**4+4*sin(y*.21)+3*sin(y*.083+1)+(md(y,31)<9?-3:0)};const z=y=>16+9*sin(y*.045)+5*sin(y*.13+2)+(md(y,23)<7?4:0);hie(0,0,BO,H,{sx:22,sy:24,s:14,t:[H1,Kb,'#205380',Kf,Kx,Ky],f:(x,y)=>x<b(y)&&x>=z(y),k:(x,y)=>-2+3.4*x/b(y)});N(H,y=>{const x=b(y);R(z(y),y,1,1,H5);R(z(y)-2,y,2,1,H1);R(x-3,y,3,1,'#6ac4c8');R(x-1,y,2,1,'#b8f8e0')});
 N(13,i=>{const y=6+i*i*H/420,x=b(y)-2;if(y<H*.42)pg(H6,x-6,y,x,y,x-3,y+8+hs(i,5)*H*.07)})});
const noche=()=>draw(W,H,()=>{GRAD(0,0,W,H*.84,['#0a1c42','#102c5c',H2,Qq,'#66b8b8'],20);R(0,H*.84,W,H,'#66b8b8');N(W*H/420,i=>{const x=hs(i,1)*W,y=hs(i,2)**1.3*H*.66;P(x,y,i%3?Qb:NV);if(i%19===4){brillo(x,y,'#b0dcf0');P(x,y,Ka)}})});
// una cortina de aurora: rayos verticales, filo brillante abajo y violeta arriba
const AW=360,cort=(s,h)=>draw(AW,h,()=>{N(AW,x=>{const u=x*2*PI/AW,b=.55+.25*sin(u*7+s)+.2*sin(u*17+s*3)+.16*(hs(x>>1,s)-.5),l=h*(.5+.4*b);N(l,j=>{const v=j/l,a=(v<.05?1.05:v<.3?.8:.9*(1-v))*b,q=min(12,fl(a*13+((x+j)&1)*.5));if(q>0)P(x,h-1-j,mix(v<.04?Qr:AU,'#b070f0',(0,clamp(fl((v-.3)*8)/5,0,1)))+(q*20).toString(16).padStart(2,'0'))})})});
const MW=480,mar=()=>draw(MW,130,()=>{const t=(x,y,w,h,c,s)=>{U([-MW,0,MW],d=>{pg(c[1],x+d,y,x+d+w*.12,y-h*.7,x+d+w*.34,y-h,x+d+w*.55,y-h*.62,x+d+w*.8,y-h*.72,x+d+w,y);pg(c[0],x+d,y,x+d+w*.12,y-h*.7,x+d+w*.34,y-h,x+d+w*.4,y-h*.5,x+d+w*.3,y);pg(c[2],x+d+w*.12,y-h*.7,x+d+w*.34,y-h,x+d+w*.55,y-h*.62,x+d+w*.36,y-h*.72);for(let j=1;j<h*.8;j+=2)R(x+d+w*(.1+.03*sin(j*1.7+s)),y+j,w*(.8-j/h*.5),1,AU+'30')})};
 g.translate(0,34);N(96,y=>R(0,y,MW,1,['#2f7f94',Qs,'#1c587c','#17496e',H1][min(4,fl(y/9))]));R(0,0,MW,1,'#a8f0d0');
 N(170,i=>{const y=1+hs(i,3)**1.5*70,x=hs(i,1)*MW,w=3+y*.25+hs(i,2)*6;U([-MW,0],d=>R(x+d,y,w,1,i%3?AU+'48':'#0f3458'))});
 t(30,3,52,13,['#8ad4e0','#5aa4c0','#d8fcf0'],1);t(300,4,80,24,['#94dce4','#5aa4c0',Qr],2);t(196,9,40,14,['#9ce0e8','#5298b8',Qr],3);t(420,14,46,12,[Kz,'#5298b8','#f0fff8'],4);t(110,20,66,20,[Kz,'#4c90b0','#f0fff8'],5);
 // un barco que vuelve, con las luces prendidas
 pg('#183a5c',244,3,274,3,270,9,248,9);R(252,-2,13,5,K0);R(261,-7,3,5,'#8a4450');N(4,i=>P(253+i*3,0,FA));R(248,-8,1,11,K0);P(248,-9,FC);N(6,j=>R(250+j%2,10+j*2,14-j,1,FA+'60'))});
let va=0,uu=-1e9,tt=0,u0=0;
HIE.lejos=(F,u,av)=>{const dt=t-tt;va=dt>0&&dt<.3&&abs(u-uu)<30?va+clamp(av-va,-dt*.3,dt*.3):av;uu=u;tt=t; // que la luz no salte
 const id=W+'x'+H,al=H>W,k=clamp((va-.6)/.32,0,1),mm=(n,f)=>memo(n+id,f),hz=F-(al?64:46);if(k<=0)u0=u;
 if(k>0){D(mm('no',noche),0,0);const c0=mm('c0',()=>cort(1,al?210:108)),c1=mm('c1',()=>cort(4,al?170:84));
 U([[c1,al?.36:.4,5,0],[c0,al?.52:.6,-8,2]],([c,y,v,o])=>{for(let x=0;x<W;x+=4){const X=md(x+u*.03+t*v+o*70,AW-6),q=H*y+(al?26:13)*sin(x*.013+t*.22+o)+(al?9:5)*sin(x*.037-t*.3+o);g.drawImage(c,fl(X),0,4,c.height,x,rd(q-c.height),4,c.height)}});
 const m=mm('ma',mar),o=md(rd(u*.05),MW);for(let x=-o;x<W;x+=MW)D(m,x,hz-34);R(0,hz+95,W,H,H1)}
 const bo=mm('bo',boca);if(k>=1)return;const S0=W+BO,cs=(p,m,ex)=>[rd(u*p+k*S0*m),k<=0?W+999:rd(W+ex-k*S0*m-(u-u0)*p)];
 const tira=(cv,Q,off,y,L)=>{for(let x=-md(off,Q);x<min(W,L);x+=Q){const n=min(Q,L-x);if(x+n>0)g.drawImage(cv,0,0,n,cv.height,x,y,n,cv.height)}};
 const [a,la]=cs(.05,1,0);tira(mm('pa',pared),PW,a,0,la);const [c]=cs(.2,1,0);tira(mm('te',techo),PW,c,0,la);if(k>0)D(bo,la-30,0);
 const [b,lb]=cs(.13,1.25,-30);TW.forEach(([x],i)=>{const cv=mm('to'+i,()=>torre(i));for(let X=md(x-b,TQ)-90;X<W;X+=TQ)if(X+90<lb)D(cv,X,0)});
 // cabina que cruza por el cable y su luz
 const yc=rd(H*(al?.3:.34)),xc=md(-u*.09-t*9,W+80)-30;if(k<=0){L(0,yc,W,yc+8,Qb);const y=yc+8*(xc+8)/W;halo(xc+8,y+11,15);DM('cab',dr(17,18,()=>{R(8,0,1,5,H1);R(0,5,17,12,'#8a4450');R(0,5,17,2,NV);R(2,9,5,5,FA);R(9,9,5,5,FA);R(0,16,17,1,H1)}),xc,y)}};

/* piezas de la ciudad (y = pie de cada cosa) */
// bloques cortados con sierra
const blo=(x,y,w,h,c=H3,s=1,bw=22,bh=12)=>{R(x,y,w,h,os(c,.32));for(let j=0;j*bh<h;j++)for(let a=-hs(j,s)*bw,i=0;a<w;i++){const n=bw*.7+fl(hs(i,j+s)*bw*.7),x0=max(0,rd(a)),x1=min(w,rd(a+n-1)),b=min(bh-1,h-j*bh),v=hs(i+3,j*3+s);if(x1>x0&&b>0){const q=v>.75?cl(c,.12):v<.25?os(c,.14):c;R(x+x0,y+j*bh,x1-x0,b,q);R(x+x0,y+j*bh,x1-x0,1,cl(q,.3));R(x+x0,y+j*bh,1,b,cl(q,.16));if(v>.6&&x1-x0>9&&b>7)L(x+x0+3,y+j*bh+7,x+x0+7,y+j*bh+3,cl(q,.3))}a+=n}};
const pil=(x,y0,y1,w=14,c=H4)=>{blo(x,y0,w,y1-y0,c,x+3,w*2.4,15);R(x,y0,2,y1-y0,cl(c,.4));R(x+w-3,y0,3,y1-y0,os(c,.3));R(x-2,y0-5,w+4,5,H6);nie(x-3,y0-4,w+6,3);car(x-1,y0,w+2,H6,5,x);V(x-1,y1-6,w+2,6,H5,H8)};
const far=(x,y,r=20)=>{halo(x,y+5,r);R(x-1,y-3,2,3,MO);R(x-4,y,8,2,MO);R(x-3,y+2,6,7,FC);R(x-3,y+5,6,4,FA);R(x-3,y+2,1,7,MO);R(x+2,y+2,1,7,MO);R(x-4,y+9,8,1,MO)};
const cart=(s,x,y,c=MA,f=FC,k=1)=>{const w=tw(s,k)+10,a=rd(x-w/2),h=5*k+6;R(a-1,y-1,w+2,h+2,MO);R(a,y,w,h,c);R(a,y,w,1,cl(c,.3));txt(s,x,y+3,f,k,.5);nie(a-2,y-1,w+4,2)};
const PIE=['#f0c09a',K1,MA,'#f6d0b0'];
// gente de 21 px sin gorro. o: p piel, c campera, g gorro, b bufanda, d lado, br brazos, sit sentado, pe pelo, m delantal, v pollera, n chico
const gen=(x,y,o={})=>{const d=o.d||1,p=PIE[o.p||0],c=o.c||RO,T=y-(o.sit?15:o.n?16:21),b=o.n?6:o.sit?7:9,br=o.br||[[-5,14],[5,14]];if(o.n&&!o.br)br[0]=[-5,11],br[1]=[5,11];
 if(br[0]){L(x-3,T+8,x+br[0][0],T+br[0][1],os(c,.3),2);R(x+br[0][0],T+br[0][1],2,2,p)}
 if(o.sit){R(d>0?x-3:x-6,T+13,9,2,Kn);R(x+(d>0?4:-6),T+13,2,5,Ke)}else if(o.v){pg(c,x-3,T+12,x+3,T+12,x+5,y-2,x-5,y-2);R(x-3,y-2,2,2,MO);R(x+1,y-2,2,2,MO)}else{R(x-3,y-6,2,5,Kn);R(x+1,y-6,2,5,Kn);R(x-3,y-1,3,1,MO);R(x+1,y-1,3,1,MO)}
 R(x-4,T+7,8,b,c);R(x-4,T+7,1,b,cl(c,.25));R(x+3,T+7,1,b,os(c,.28));if(o.m)R(x-2+(d>0?1:0),T+9,5,b-1,o.m);else R(x-4,T+6+b,8,1,cl(c,.45));
 EQ(x-4,T,8,p);R(x-4,T,8,2,o.pe||MO);R(d>0?x-4:x+2,T,2,o.la?9:5,o.pe||MO);P(x+(d>0?1:-2),T+4,INK);P(x+(d>0?3:-4),T+4,INK);P(x+(d>0?0:-1),T+5,Ko);if(o.bar)R(x+(d>0?0:-4),T+6,4,3,o.bar);
 if(o.b){R(x-4,T+7,8,2,o.b);R(x-d*3-(d>0?0:1),T+8,2,6,os(o.b,.15))}if(o.g){EB(x-4,T-3,8,7,o.g);R(x-4,T+1,8,1,cl(o.g,.6));R(x-1,T-4,2,2,cl(o.g,.6))}
 const q=br[1];if(q){L(x+2,T+8,x+q[0],T+q[1],cl(c,.1),2);R(x+q[0],T+q[1],2,2,p)}};
const GT=['#e09a5c',Kd,Qt,'#a8aec4',K9];
const mic=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.45),s=os(c,.3),h=o.pie?19:16,T=y-h;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);if(o.pie){R(x-4,y-5,3,5,c);R(x+1,y-5,3,5,c);R(x-4,T+9,8,8,o.m||c)}else EB(x-5,y-9,11,9,o.m||c);if(!o.m)EB(x-2,y-8,5,6,l);
 pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,10,c);R(x-1,T,2,2,s);EB(x-3,T+5,6,4,l);if(o.z){R(x-4,T+4,2,1,INK);R(x+2,T+4,2,1,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}R(x-1,T+5,2,1,Qu);if(o.b){R(x-4,T+9,8,2,o.b);R(x+2,T+10,2,5,os(o.b,.15))}if(o.g){EB(x-3,T-2,6,4,o.g);R(x-3,T+1,6,1,NV);P(x,T-3,NV)}
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],c,2);R(x+m[0],T+m[1],2,2,l)})};
const dorm=(x,y,k=0)=>{const c=GT[k],s=os(c,.3);EB(x-8,y-7,16,8,c);R(x,y-7,1,3,s);R(x+3,y-7,1,3,s);tl(s,2,x+7,y-2,x+2,y,x-3,y);pg(c,x-10,y-4,x-10,y-10,x-6,y-7);pg(c,x-5,y-7,x-1,y-10,x-1,y-4);EB(x-11,y-8,11,8,c);R(x-9,y-4,2,1,INK);R(x-5,y-4,2,1,INK);P(x-6,y-2,Qu)};
// perro sentado, 17 px
const perro=(x,y,o={})=>{const c=o.c||Qc,d=o.d||1,s=os(c,.3);tl(s,2,x-d*5,y-3,x-d*9,y-6,x-d*7,y-10);EB(x-6,y-9,11,9,c);EB(x-1+d*2-1,y-10,5,9,NV);R(x+d*2-1,y-2,4,2,NV);const X=x+d*2;pg(c,X-4,y-12,X-4,y-18,X-1,y-14);pg(c,X+1,y-14,X+4,y-18,X+4,y-12);EB(X-5,y-16,10,9,c);EB(X-3+d,y-12,6,5,NV);P(X-2+d,y-12,INK);P(X+2+d,y-12,INK);R(X+d*3-(d<0?1:0),y-10,2,1,INK);if(o.up){pg(c,X,y-13,X+d*7,y-19,X+d*4,y-9)}if(o.b)R(X-3,y-8,6,2,o.b)};
// pingüino de 14 px
const pin=(x,y,o={})=>{const d=o.d||-1;EB(x-5,y-12,10,12,Ke);EB(x-3+(d>0?1:-1),y-9,6,8,NV);EQ(x-4,y-15,8,Ke);EB(x-3+d,y-13,5,4,NV);P(x+d*2-(d<0?1:0),y-12,INK);R(x+(d>0?4:-7),y-11,3,2,FB);R(x-4,y-1,4,1,FB);R(x+1,y-1,4,1,FB);if(o.g){R(x-3,y-17,6,3,o.g);R(x-4,y-15,8,1,LA)}};
const humo=(x,y,t,n=3,c=NV+'50')=>{N(n,i=>{const u=(t*.6+i/n)%1;const s=rd(2+u*3);DM('hu'+s+c,dr(s,s,()=>EQ(0,0,s,c)),x+2*sin(t*2+i*2+u*3)-1,y-u*13)})};
const velo=(e,w,k='14')=>encima(()=>{for(let x=-24;x<w+24;x+=4){const y=-rd(perfilE(e,clamp(x,0,w)));N(4,i=>R(x,y-56+i*14,4,56-i*14,Qb+k))}});
// el piso: nieve pisada y abajo el glaciar
const sue=(w,h,o={})=>{hie(0,8,w,h-8,{sx:30,sy:20,s:o.s||4,t:[H0,Qa,H1,Kh,K8],k:(x,y)=>1.2-y/45});
 N(w,x=>{const k=7+rd(1.6*sin(x*.17+(o.s||1))+1.3*sin(x*.43));R(x,3,1,k-3,'#b0dcf0');P(x,k,H6);if(x%9<2)P(x,5,H8)});R(0,0,w,2,Ka);R(0,2,w,1,H8);
 if(!o.q)U([0,w-9],x=>{for(let y=8,i=0;y<h;y+=14,i++){const n=i%2?9:6,X=x?w-n:0,c=y>60?H1:y>30?H2:H3;R(X,y,n,13,c);R(X,y,n,1,cl(c,.25))}})};

/* hotel: vestíbulo con araña de hielo, cuartos con pieles, desayunador sobre el pasadizo de equipaje y termas abajo */
// alcoba con luz tibia
const alco=(x,y,w,h,f,n=1)=>{const b=y+h,r=w/2;EQ(x-5,y-5,w+10,H5);R(x-5,y+r,w+10,h-r,H5);for(let i=0;i<=10;i++){const a=PI+i*PI/10;L(x+r+cos(a)*r,y+r+sin(a)*r,x+r+cos(a)*(r+4),y+r+sin(a)*(r+4),H7)}for(let j=y+r;j<b;j+=9){R(x-5,j,5,1,H7);R(x+w,j,5,1,H7)}R(x+w,y+r,1,h-r,H2);
 const t=n?[Qv,Qd,Qe,K1]:[Kb,K0,K8,Qw];N(4,i=>{const m=i*w*.09,k=i*h*.1;EQ(x+m,y+k,w-m*2,t[i]);R(x+m,y+k+r-m,w-m*2,h-r-k+m,t[i])});N(5,i=>L(x+w*hs(i,x),y+r+hs(i,y)*8,x+w*hs(i,x)+5,y+r-6+hs(i,y)*8,'#ffffff28'));f(x+r,b);R(x-6,b,w+12,2,H7)};
// cama de hielo con pieles: x = lado de la almohada
const cama=(x,y,w,c=K2)=>{V(x,y-9,w,9,H5,H8);for(let i=6;i<w;i+=10)R(x+i,y-8,1,8,H4);V(x-1,y-19,4,19,H6,NV);EB(x+3,y-15,11,7,K3);R(x+11,y-14,w-10,6,c);R(x+11,y-15,w-11,2,cl(c,.35));N(w-10,i=>R(x+11+i,y-8,1,1+md(i*5,4),i%3?c:os(c,.2)))};
const HO={w:420,tunel:[[152,90]],
fondo(w){hie(0,-138,w,144,{sx:30,sy:20,s:5,t:[H1,Kb,Kv,Kf,Kx]});
 alco(22,-112,112,112,(m,b)=>{V(92,-62,36,22,MA,ML);N(3,j=>{N(6,i=>{R(95+i*5,-59+j*7,3,4,MO);if(hs(i,j)>.35)P(96+i*5,-57+j*7,LA)})});
 gen(116,-3,{c:TE,d:-1,p:1,g:0,pe:Ki,b:LA,br:[[-6,10],[4,13]]});R(82,-15,50,15,H5);R(80,-17,54,3,H8);N(5,i=>L(86+i*10,-3,92+i*10,-11,H7));EB(88,-22,7,5,LA);R(87,-18,9,1,MO);P(91,-23,LA);R(100,-19,8,2,NV)});
 cart('HOTEL',78,-99,Kc,FC,2);
 {const X=78,Y=-68;R(X,-88,1,16,H8);U([24,16],r=>halo(X,Y,r+6,FC,'16'));U([[22,-68],[14,-75]],([r,y])=>{R(X-r,y,r*2,2,H8);for(let i=0;i<=r*2;i+=4){const l=5+(1-abs(i-r)/r)*9;pg(i%8?H7:NV,X-r+i-1,y+2,X-r+i+2,y+2,X-r+i+.5,y+2+l)}for(let i=0;i<=r*2;i+=11){R(X-r+i,y-4,2,4,NV);R(X-r+i,y-6,2,2,FA)}})}
 // desayunador: ventanal al glaciar, encima del pasadizo de equipaje
 const Y=-62;alco(160,-114,74,52,(m,b)=>{U([178,197,216],x=>R(x,b-46,1,30,H4));R(160,b-24,74,1,H4);
 gen(174,b,{sit:1,c:K4,b:FA,p:3,pe:'#c8b8c0',br:[[4,9],[7,10]]});gen(196,b,{sit:1,d:-1,c:'#3a8a5a',g:RO,p:2,br:[[-7,10],[-4,8]]});mic(222,b-3,{c:2,b:RO});R(180,b-10,12,2,H7);R(185,b-8,2,8,H6);EB(182,b-14,7,4,RO);R(208,b-10,9,2,H7);R(211,b-8,2,8,H6);EB(209,b-14,7,4,Kg)},0);
 alco(250,-112,42,50,(m,b)=>{cama(251,b,42,'#8a6a80');gen(262,b-7,{sit:1,c:Qf,p:0,g:'#5a7ac0',br:[[4,9],[7,9]]});R(267,b-16,7,6,Kg);R(270,b-16,1,6,NV);R(264,b-9,20,3,'#8a6a80');far(283,b-40,14)});
 alco(303,-112,42,50,(m,b)=>{cama(304,b,42,Kg);far(324,b-46,14)});
 alco(356,-112,42,50,(m,b)=>{cama(357,b,42,K2);EB(364,b-17,30,10,K2);EB(372,b-20,18,9,'#c8a890');N(6,i=>P(368+i*4,b-14+i%2,Kw));EQ(362,b-17,8,PIE[0]);EB(361,b-20,9,6,RO);R(361,b-15,9,1,NV);P(364,b-13,INK);P(367,b-13,INK);far(388,b-42,14)});
 // planta baja: sala del hogar de vapor y la suite
 alco(256,-54,54,54,(m,b)=>{R(258,b-20,26,20,H6);R(258,b-20,26,2,NV);R(258,b-10,26,1,H4);gen(270,b-14,{sit:1,c:PIE[1],p:1,pe:MO,br:[[-8,6],[9,6]]});R(258,b-19,26,19,H6);R(258,b-19,26,2,NV);L(262,b-4,268,b-13,H8);R(292,b-24,9,2,MA);N(3,i=>R(292+i*3,b-28-i%2,3,4+i%2,[NV,RO,'#6ad0c8'][i]));L(296,b-22,296,b-9,NV,3);pin(303,b,{g:0})});
 alco(322,-54,78,54,(m,b)=>{R(334,b-40,20,15,MA);R(335,b-39,18,13,Qg);pg(NV,335,b-26,341,b-35,346,b-29,349,b-32,353,b-26);far(391,b-46,14);
 cama(328,b,64,Qh);U([327,390],x=>{R(x,b-37,2,37,H6);R(x,b-37,1,37,NV)});R(325,b-39,69,3,Kc);N(8,i=>EB(326+i*8.5,b-39,8,6,Kc));gen(343,b-7,{sit:1,c:Qf,p:3,pe:'#d8d0dc',b:TE,br:[[4,9],[7,9]]});R(348,b-16,8,6,LA);R(352,b-16,1,6,NV);R(339,b-9,26,3,Qh);dorm(376,b-14,0)});
 // cornisas de los pisos con baranda
 V(146,Y,w-160,5,H6,NV);R(146,Y+5,w-160,2,H2);car(244,Y+5,170,H6,7,2);
 // el pasadizo de equipaje: borde rayado a la altura de la cabeza
 {const [x,n]=[152,90];R(x,-13,n,13,H0);R(x+n-14,-13,14,13,Qh);R(x+n-6,-13,6,13,FB);blo(x,-57,n,38,H4,8,24,13);R(x,-57,2,44,H8);R(x+n-3,-57,3,44,H2);N(n,i=>{N(6,j=>P(x+i,-19+j,md(i+j,12)<6?FB:NV))});R(x,-13,n,1,MO);R(x,-20,n,1,H1);
 cart(W3('EQUIPAJE','LUGGAGE','BAGAGEM'),x+38,-50,H3);R(x+70,-52,14,16,H0);EQ(x+70,-52,14,H0);const X=x+77;R(X-1,-49,3,6,FC);pg(FC,X-5,-43,X+6,-43,X+.5,-37);
 U([10,34,58],a=>{R(x+a,-34,14,11,[Qe,'#4aa0a8',Kp][a%3]);R(x+a,-34,14,1,H8);R(x+a+5,-36,4,2,MO);R(x+a+3,-34,1,11,MO);R(x+a+10,-34,1,11,MO)});R(x+4,-23,n-10,2,MA)}
 velo(this,w);R(0,-140,w,4,H5);nie(-2,-139,w+4,4);car(0,-136,w,H6,9);pil(0,-134,0);pil(w-14,-134,0)},
piso(w,h){sue(w,h,{s:4});V(9,3,w-18,3,'#b83a4c','#e8687a');R(9,6,w-18,1,LA);for(let x=10;x<w-10;x+=3)P(x,7,LA);
 const o=x=>16+rd(3*sin(x*.05)+2*sin(x*.13)+max(0,(60-x)*.5)+max(0,(x-w+60)*.5));for(let x=26;x<w-26;x++){const y=o(x);R(x,y-1,1,2,H5);R(x,y+1,1,62-y,K0);const m=min(1,(x-20)/50,(w-20-x)/50),B=rd(38+26*rz(m)+2*sin(x*.09));for(let j=34;j<B;j++)P(x,j,j<36?Kz:['#4aa0a8',TE,'#2f7f94',Qs][min(3,fl((j-36+(x*7%5)*.5)/7))]);R(x,B,1,2,H5);R(x,B+2,1,2,H3)}N(19,i=>R(44+i*18,39+i%4*5,9,1,'#6ad0c8'));U([[62,0],[116,2],[130,3],[300,1]],([x,p])=>{U([-3,2],a=>{R(x+a,38,2,9,PIE[p]+'90');R(x+a+1,47,3,2,PIE[p]+'70')})});U([[160,0],[258,3]],([x,c])=>{EB(x-5,34,10,14,GT[c]+'80');U([-4,2],a=>R(x+a,46,2,5,GT[c]+'80'))});EB(196,46,18,8,Ke);EB(200,49,11,5,NV);pg(FB,195,49,190,51,196,52);P(199,48,NV);N(4,i=>P(192-i*2,43-i*2,NV));
 N(12,i=>{const x=40+i*30,y=o(x);pg(H6,x,y,x+4,y,x+2,y+5+i%3*3)});U([88,196,330],x=>{far(x,o(x)+2,18)});
 g.save();g.translate(0,-10);const cab=(x,p,f)=>{EQ(x-4,37,8,PIE[p]);R(x-4,37,8,2,f);P(x-2,41,INK);P(x+1,41,INK);R(x-6,45,12,2,'#ffffff80')};cab(62,0,NV);R(58,34,8,3,NV);cab(116,2,Ki);cab(130,3,K1);cab(300,1,NV);R(297,35,6,3,RO);
 U([[160,GT[0]],[258,GT[3]]],([x,c])=>{EB(x-6,35,12,10,c);pg(c,x-6,39,x-6,32,x-1,36);pg(c,x+1,36,x+6,32,x+6,39);R(x-4,39,2,1,INK);R(x+2,39,2,1,INK);R(x-1,41,2,1,Qu);R(x-4,34,8,2,NV)});
 EB(224,42,18,7,FA);EB(228,43,10,3,Kz);pin(233,44,{});R(366,30,14,14,H5);R(364,42,22,3,H7);R(370,34,6,4,RO);g.restore()},
vivo(w,t){const n=fl(t*2.2)%2;
 DM('alm'+n,dr(48,36,()=>{U([[12,1,Kp],[35,-1,Qx]],([x,d,c])=>{const a=(d>0)===!n;gen(x,35-(a?3:0),{n:1,d,c,p:d>0?0:2,pe:d>0?Kj:Ki,la:d<0,br:a?[[-d*4,6],[d*5,3]]:[[-4,3],[4,3]]});if(a)R(x+d*5-(d>0?0:6),16,8,6,NV)});EB(n?18:24,8,7,5,NV);N(4,i=>P(14+i*6,5+hs(i,n)*14,NV))}),301,-107);
 humo(184,-76,t);humo(212,-76,t+.7);humo(270,-28,t,4);U([90,205,285,350],x=>humo(x,32,t*.7+x,3,'#d8fff840'));
 const z=(t*.5)%1;txt('Z',374+z*6,-88-z*12,NV);DM('cam'+n,dr(12,5,()=>{if(n){R(0,2,2,1,FC);R(10,2,2,1,FC);P(5,0,FC)}}),86,-29);
 N(5,i=>{if(fl(t*3+i*1.7)%5===0){const x=58+i*10,y=-62+i%2*6;brillo(x,y)}})},
piezas:[{x:24,f:()=>S(56,51,()=>{ // carrito de valijas
 U([6,42],x=>{EQ(x,42,9,Ki);EQ(x+2,44,5,LA)});R(1,38,54,5,LA);R(1,42,54,1,'#a06a30');R(3,27,25,11,RO);R(29,27,24,11,'#2f9ca0');U([[3,Qy],[29,'#1c6470']],([x,c])=>{R(x+5,27,2,11,c);R(x+18,27,2,11,c);R(x+10,31,5,3,FC)});R(0,24,56,3,CREAM);R(0,26,56,1,K1);
 R(27,4,24,20,Kp);R(27,4,24,2,'#ffd07a');R(27,16,24,8,Kj);U([31,45],x=>R(x,4,2,20,Kq));EQ(34,8,9,NV);pg(RO,36,11,38.5,10,41,11,41,13,38.5,16,36,13);R(25,1,28,3,CREAM);R(3,1,2,23,LA);R(3,0,10,2,LA);R(8,12,12,12,Qi);R(8,12,12,2,'#8a9af0');R(12,10,4,2,MO)}),pl:[[0,56,25],[25,53,49]]}],
obst:[
 {b:'wk',x:118,hb:[16,14],f:i=>S(26,20,()=>{ // el botones, con la valija a la rastra
 R(13,8,12,10,RO);R(13,8,12,2,'#ff8a7a');R(16,8,2,10,Qy);R(21,8,2,10,Qy);EQ(14,16,4,INK);EQ(21,16,4,INK);L(10,10,15,7,LA);EB(2,6,10,13,Ke);EB(2,9,6,9,Ka);EQ(2,2,9,Ke);EB(2,5,5,4,Ka);P(4,6,INK);R(-1,7,4,2,Kr);R(2+i*2,18,4,2,Kr);R(8-i*2,18,3,2,Kr);R(3,-1,7,4,RO);R(2,2,9,1,Kk)})},
 {b:'rl',v:32,n:8,fps:10,x:285,f:i=>memo('manta',()=>giro(8,(u,v,r)=>{const q=sqrt(r),a=an(u,v);if(r>49)return a<.12?K3:'#e8842c';return (q+a*3.2)%3.2<1.2?K3:q<2?Kc:RO}))[i]},
 {b:'hg',x:408,f:()=>S(18,49,()=>{ // farol de carámbanos que baja de la cornisa
 R(8,0,2,27,'#ffd07a');for(let q=2;q<26;q+=5)R(8,q,2,2,Ks);g.translate(0,15);R(2,12,14,3,Ks);R(5,10,8,2,Ks);R(3,15,12,9,Kk);R(5,16,4,6,K3);U([3,8,14],x=>R(x,15,1,9,Kc));N(5,q=>pg(q%2?Ka:Qj,1+q*3.2,24,5+q*3.2,24,3+q*3.2,31+(q===2?3:q%2)))})}
]};
HIE.esc.hotel=HO;


/* lago: el lago helado de la ciudad. Cascada congelada, patinadores, pesca, chocolate y los vecinos de abajo del hielo */
const LG={w:420,tablas:[[236,26],[286,26]],
fondo(w){const O=-42;
 // el acantilado y la cascada que se congeló cayendo
 const f=(x,y)=>{const X=x+96,u=abs(X-184)/92,T=8+u*u*u*60+4*sin(X*.13)+3*sin(X*.31);return y>=T&&u<1.02};
 hie(96,-140,184,100,{sx:24,sy:20,s:21,f,t:[H1,H2,Kf,Kx,H4]});for(let x=0;x<184;x++)for(let y=0;y<100;y++)if(f(x,y)){R(96+x,y-141,1,4+x%2,NV);break}
 const ch=(x0,n,y0,l,q)=>{N(n,i=>{const x=x0+i*3,v=hs(i,60+q),e=abs(i-n/2)/n*2,y=y0+e*e*9+v*3,z=min(O,y+l*(1-e*e*.45)+v*9),c=e>.8?H4:[H5,H6,H7,H8][fl(v*4)];R(x,y,3,z-y,c);R(x,y,1,z-y,i%3?cl(c,.3):NV);R(x+2,y+3,1,z-y-3,os(c,.12));pg(c,x,z,x+3,z,x+1,min(O,z+9));N(2,j=>R(x+1,y+6+hs(i,j+62)*l*.7,1,6,NV))});N(n/3,i=>{const x=x0+i*9-2,e=abs(i-n/6)/n*6;EB(x,y0+e*e*9-4+hs(i,q)*3,13,9,i%2?H8:H7);EB(x+1,y0+e*e*9-4+hs(i,q)*3,9,4,NV)})};
 ch(160,17,-130,44,1);ch(151,24,-98,36,2);ch(144,29,-70,34,3);
 N(9,i=>{const x=142+i*10;EB(x,O-9+hs(i,64)*4,15,12,i%2?H7:H6);EB(x+2,O-9+hs(i,64)*4,8,4,NV)});
 // la orilla de enfrente
 for(let x=-24;x<w+24;x++){const y=O-5-rd(3*sin(x*.045)+2*sin(x*.13+1)+(x<140?(140-x)*.03:x>228?(x-228)*.03:-4));if(x<140||x>228){R(x,y,1,O-y,H8);R(x,y,1,2,NV);if(x%7<2)P(x,y+5,H6)}}
 U([[112,Qp,0],[88,'#4a7088',1],[262,'#8a6448',1],[290,Qh,0],[318,'#4a7a78',1]],([x,c,k])=>{const y=O-5;R(x-9,y-13,18,13,c);for(let j=0;j<13;j+=3)R(x-9,y-13+j,18,1,os(c,.2));pg(NV,x-13,y-12,x,y-23,x+13,y-12);pg(Kl,x,y-23,x+13,y-12,x+7,y-12);R(x-6,y-9,5,5,FA);R(x+2,y-9,5,9,k?MO:FA);R(x+5,y-24,3,6,MO);halo(x-3,y-6,11)});
 // el lago en perspectiva: brillos, rayas de patines y reflejos
 for(let y=O;y<1;y++){const k=(y-O)/42;R(-24,y,w+48,1,[Ky,H5,Qg,H6,H6][min(4,fl(k*5))])}R(-24,O,w+48,1,H8);
 N(24,i=>R(150+i*3,O+1,2,5+hs(i,61)*14,NV+'40'));U([112,88,262,290,318],x=>N(6,j=>R(x-6+j%2,O+2+j*3,6-j%3,1,FA+'a0')));
 N(46,i=>{const y=O+3+hs(i,70)*37,k=(y-O)/42,x=hs(i,71)*w,n=8+k*26;N(n,j=>P(x+j,y+rd((hs(i,72)-.5)*8*k*(j/n)**2*2),i%3?Kl:H4))});
 for(let k=0;k<4;k++){const a=8+k*138,b=a+138;for(let i=0;i<=69;i++){const x=a+i*2,u=i/69,y=-84+22*4*u*(1-u);if(x>w-8)break;P(x,y,MO);P(x+1,y,MO);if(i%7===3){EQ(x-2,y+1,5,[FA,'#f0706a',FC][fl(i/7)%3]);EQ(x-4,y-1,9,FA+'30')}}}
 U([146,284],x=>{R(x-1,-84,3,84,MO);R(x-1,-84,1,84,ML);nie(x-4,0,9,3);far(x,-94,20);R(x-1,-86,3,3,LA)});
 // casilla de pesca
 R(24,-3,62,3,MO);pg(MO,18,-5,26,-3,26,0);R(28,-6,3,3,MO);R(78,-6,3,3,MO);R(26,-42,56,37,Km);for(let x=26;x<82;x+=6)R(x,-42,1,37,'#7e343e');R(26,-42,56,2,Qz);pg('#8a6448',20,-40,54,-60,88,-40);pg(NV,18,-42,54,-64,90,-42,90,-39,54,-58,18,-39);R(68,-70,5,16,Kd);R(66,-71,9,3,Q0);nie(66,-71,9,2);
 V(31,-33,17,28,Ki,FC);R(33,-31,13,26,Kj);EB(36,-28,8,8,FC);R(34,-14,11,9,Kd);R(35,-12,3,5,FA);R(40,-12,3,5,FA);R(56,-32,18,14,NV);R(58,-30,14,10,FA);R(64,-30,2,10,NV);mic(66,-19,{c:3,z:1});R(56,-21,18,3,NV);R(56,-18,18,4,Km);cart(W3('PESCA','FISHING','PESCA'),53,-54,H3);
 N(3,i=>{pg('#94c8e0',58+i*7,-13,61+i*7,-13,62+i*7,-6,57+i*7,-6);P(59+i*7,-7,INK)});L(56,-14,78,-14,MO);
 EB(98,-3,14,4,H1);EB(100,-2,10,2,H0);R(88,-8,9,8,Qc);R(88,-8,9,2,H7);gen(92,-7,{sit:1,c:'#3a7a5a',g:FB,b:Qi,bar:Qf,br:[[4,10],[8,9]]});L(99,-14,107,-24,MO);L(107,-24,106,-3,NV);
 // hielo fino, rajado
 U([220,322],x=>{R(x,-26,2,26,ML);pg(RO,x+2,-26,x+13,-22,x+2,-18)});R(228,-15,2,15,ML);R(264,-15,2,15,ML);cart(W3('HIELO FINO','THIN ICE','GELO FINO'),247,-24,LA,Ki);
 U([249,299],X=>N(9,i=>{const a=PI+i*PI/8,n=9+hs(i,X)*9;let x=X,y=-1;N(n,j=>{x+=cos(a)*1.5;y+=sin(a)*.6-(hs(i,j)-.5)*.6;P(x,y,NV);P(x,y+1,Qq)})}));
 g.save();g.translate(-8,0);  R(344,-17,66,17,MA);for(let x=344;x<410;x+=9)R(x,-17,1,17,MO);V(341,-20,72,3,ML,FC);U([345,406],x=>R(x,-52,3,32,ML));N(10,i=>{const x=338+i*7.8;pg(i%2?NV:RO,x+3,-62,x+9,-62,x+8,-49,x,-49);EB(x,-52,8,6,i%2?NV:RO)});nie(338,-62,80,4);
 R(348,-49,58,29,'#4a3a58');R(348,-34,58,2,ML);N(8,i=>{R(351+i*7,-39,5,5,[RO,TE,LA][i%3]);P(355+i*7,-37,NV)});halo(378,-42,17);gen(394,-13,{d:-1,c:'#e8d8c8',m:RO,g:TE,p:2,br:[[-9,9],[5,12]]});V(341,-20,72,3,ML,FC);R(344,-17,66,8,MA);
 R(356,-34,17,14,Kj);R(356,-34,17,2,K5);R(358,-32,2,10,K5);EB(355,-38,19,7,'#a85a30');R(363,-40,3,3,MO);tl(Kj,2,373,-24,378,-28,379,-31);
 cart(W3('CHOCOLATE','COCOA','CHOCOLATE'),377,-12,Kc);g.restore();
 velo(this,w,'10');U([0,w-12],x=>{pil(x,-46,0,12);far(x+6,-66,16)})},
piso(w,h){const c=['#1f6a94','#1a5c88','#174e7a','#14416a','#0f3458','#0e2b4b'];R(0,0,w,h,c[5]);for(let y=12;y<h;y++)for(let x=0;x<w;x+=2){const v=(y-12+3*sin(x*.04)+2*sin(x*.11+y*.05))/20;R(x,y,2,1,c[clamp(fl(v),0,5)])}
 U([[105,9],[249,26],[299,26],[40,12]],([x,n])=>pg('#a8e8f420',x-n/2,10,x+n/2,10,x+n+18,110,x-n-6,110));
 // el hielo, visto de canto
 N(w,x=>{const b=11+rd(1.6*sin(x*.09)+1.2*sin(x*.27));R(x,3,1,b-3,x%13<2?H8:H6);R(x,b-2,1,2,H5);P(x,b,'#b8f0f4')});N(40,i=>EQ(hs(i,80)*w,5+hs(i,81)*4,2,NV));R(0,0,w,2,Ka);R(0,2,w,1,H8);
 U(LG.tablas,([x,n])=>{g.clearRect(x,0,n,5);V(x,5,n,9,c[0],Q1);U([x-2,x+n],a=>R(a,2,2,10,NV));N(4,i=>pg(H8,x+2+i*6,7+i%2*2,x+6+i*6,6+i%2*2,x+5+i*6,10+i%2*2))});
 V(101,0,9,13,c[0],Q1);L(106,0,106,38,'#8ac4de');tl(LA,1,106,38,106,41,104,41);
 // el fondo, con lo que se le fue cayendo a la gente
 N(w,x=>{const y=104+rd(7*sin(x*.021)+3*sin(x*.07));R(x,y,1,h-y,'#183a5c');R(x,y,1,2,'#4a86a0');R(x,y+22,1,h,Qa);R(x,y+50,1,h,H0)});
 N(13,i=>{const x=20+i*33+hs(i,83)*12,n=18+hs(i,84)*26;N(n,j=>R(x+3*sin(j*.2+i),108-j,2,1,j%5?'#2f8a80':'#5ac0a0'))});
 N(9,i=>{const x=hs(i,85)*w;EB(x,99+hs(i,86)*8,14+hs(i,87)*12,10,K0);EB(x+2,99+hs(i,86)*8,8,3,'#4c90b0')});
 pg(MA,168,94,226,90,219,108,174,110);R(168,93,58,2,ML);N(5,i=>L(176+i*10,95,178+i*9,107,MO));R(190,78,2,16,ML);pg(Kl,192,79,206,86,192,90); // un velerito hundido
 EB(300,98,9,8,RO);R(301,104,7,2,NV)},
vivo(w,t){const n=fl(t*3)%2;
 {const a=t*.55,x=246+cos(a)*52,y=-29+sin(a)*3,d=sin(a)<0?1:0;const q=memo('pa1'+n,dr(30,30,()=>{gen(14,26,{c:Qi,g:RO,b:FA,br:n?[[-8,9],[9,12]]:[[-7,12],[9,8]]});R(9,26,6,1,NV);R(14,25,6,1,NV);L(8,16,3,19,FA)})),v=flipX(q);D(d?q:v,x-15,y-26)}
 {const f=fl(t*4)%4;DM('bai'+f,dr(34,32,()=>{const d=f<2?1:-1;gen(17-d*5,28,{c:Qx,v:1,d,pe:'#e8b86a',la:1,p:3,br:[[-d*7,f%2?3:7],[d*6,8]]});gen(17+d*5,28,{c:TE,d:-d,p:2,br:[[d*7,f%2?4:8],[-d*6,8]]});R(6,28,22,1,NV)}),188,-39)}
 {const q=memo('mi'+n,dr(28,24,()=>{mic(14,21,{pie:1,c:4,b:TE,br:n?[[-10,9],[8,15]]:[[-8,15],[10,9]]});R(8,21,6,1,NV);R(15,21,6,1,NV)})),v=flipX(q);D(cos(t*.6)>0?q:v,244+54*sin(t*.6),-49)}
 DM('per',dr(26,22,()=>perro(12,20,{c:K6,d:-1,b:FB})),82,-21);
 // bajo el hielo
 const pez=(i,c,x,y,d)=>{const k=fl(t*4+i)%2,q=memo('pz'+i+k,dr(17,9,()=>{EB(3,1,12,7,c);EB(5,4,9,4,cl(c,.45));pg(c,5,4,0,1+k,0,8-k);P(12,3,INK);R(7,0,4,2,os(c,.2))})),v=flipX(q);D(d>0?q:v,x,y)};
 pez(0,'#f0884a',210+70*sin(t*.4),26+2*sin(t),cos(t*.4));pez(1,LA,300+60*sin(t*.33+2),40+3*sin(t*.8),cos(t*.33+2));pez(2,Qb,90+50*sin(t*.28+4),58+4*sin(t*.6),cos(t*.28+4));
 {const a=t*.3,x=350+44*sin(a),d=cos(a)>0;const q=memo('foca'+n,dr(42,18,()=>{EB(4,4,30,12,K6);EB(8,9,22,6,Q2);EB(26,2,13,12,K6);EB(33,6,7,6,Q2);P(34,5,INK);P(39,7,INK);pg(Q0,6,10,0,4+n*3,0,12+n*3);pg(Q0,20,13,15,17,24,14)})),v=flipX(q);D(d?q:v,x-20,22+3*sin(t*.7))}
 DM('buz'+n,dr(32,26,()=>{EB(8,8,16,8,Qk);EQ(20,5,10,LA);EQ(23,7,6,Kl);R(12,5,8,4,Kd);L(9,13,2,10+n*4,Kn,2);L(9,14,1,17-n*4,Kn,2);R(24,15,5,2,Qk);R(28,14,3,4,FC);pg(FC+'38',31,14,31,24,31,18)}),150+10*sin(t*.5),40+2*sin(t));N(4,i=>{const u=(t*.4+i*.25)%1;EQ(174+10*sin(t*.5)+2*sin(t*3+i),42-u*28,2+i%2,'#c8f4fc90')});
 humo(371,-32,t,4);humo(70,-72,t*.7,3,'#d0dcec60')},
piezas:[{x:116,f:()=>S(64,52,()=>{ // la pulidora del hielo
 U([5,43],x=>{EQ(x,36,16,'#2c2c4c');EQ(x+4,40,8,'#9aa4c4');N(8,i=>R(x+8+cos(i*PI/4)*7-1,44+sin(i*PI/4)*7-1,2,2,Kd))});R(-1,47,8,3,Q2);R(0,28,64,13,'#f0702c');R(0,28,64,2,FA);R(0,37,64,4,'#b84a28');N(6,i=>pg(NV,18+i*5,36,21+i*5,31,23+i*5,31,20+i*5,36));EQ(57,30,6,Q3);R(0,25,64,3,CREAM);R(0,27,64,1,'#8a3a28');
 R(2,9,24,16,'#2f9ca0');R(2,9,24,2,Q1);R(2,21,24,4,'#1c6470');EQ(9,12,9,NV);N(3,i=>{const a=i*PI/3;L(13-cos(a)*3,16-sin(a)*3,13+cos(a)*3,16+sin(a)*3,'#2f8ae0')});
 R(33,3,3,22,Ks);R(56,3,3,22,Ks);R(36,5,20,12,Kz);L(39,15,48,6,NV,2);V(33,17,26,8,'#f0702c',FA);L(52,17,55,11,INK,2);R(30,0,32,3,CREAM);R(30,2,32,1,'#8a3a28')}),pl:[[0,64,26],[30,62,51]]}],
obst:[
 {b:'wk',v:34,n:4,fps:6,x:320,hb:[16,11],f:i=>memo('pie'+i,()=>S(20,14,()=>{ // piedra de curling, con la manija que gira
 EB(0,4,20,10,K6);EB(1,4,18,5,'#d8d0dc');V(0,8,20,3,RO,'#ff8a7a');R(1,11,18,1,Kd);const a=[8,5,1,5][i];R(8,2,4,3,Ql);R(10-a,0,a*2,3,Ql);R(i===3?10:10-a,0,max(2,a),1,Q3);R([10-a-1,8,9,11][i],1,3,3,'#c8842c')}))},
 {b:'pp',n:3,per:2.6,duty:.4,hbA:[11,15],hbI:[0,0],x:205,f:i=>S(20,20,()=>{ // el pez que se asoma por el agujero
 EB(0,15,20,5,NV);EB(2,16,16,4,Kh);if(i===1){EB(5,14,4,3,H8);EB(11,13,3,3,H8);EB(7,16,7,3,Kr)}if(i===2){EB(4,2,11,16,FB);EB(4,6,5,11,FC);pg(Kt,12,8,18,5,16,13);pg(Kt,7,3,12,-1,13,4);EQ(5,4,4,Ka);R(5,5,2,2,INK);R(2,8,3,2,Ks);R(12,12,2,1,Kt);R(11,9,2,1,Kt);U([[1,12],[17,14],[0,5],[18,10]],([x,y])=>R(x,y,2,2,H8))}})},
 {b:'fl',v:54,y:[8,8],amp:1,x:375,hb:[14,9],f:i=>S(24,15,()=>{ // la gaviota que se lleva la bufanda
 pg(Ql,2,8,-1,9,2,10);EQ(2,5,6,Ka);EB(5,5,13,7,Ka);P(3,7,INK);pg(Ku,16,7,22,5,22,9);if(i)pg('#8a9cc8',8,7,17,7,17,-1,13,0);else pg('#8a9cc8',8,8,17,8,20,14,14,14);R(5,10,3,2,Kr);R(4,11,4,3,Q4);R(8,12,4,2,Ka);R(12,11,4,3,Q4);R(16,12,4,2,Ka);R(20,11,3,3,Q4)})}
]};
HIE.esc.lago=LG;


/* mamut: museo de lo congelado. Un curso de visita, la mamut con su cría y, tobogán abajo, la ola que se congeló rompiendo */
// mamut de k*60 px de alto; X, Y = esquina de arriba
const mam=(X,Y,k,cr)=>{const e=(x,y,w,h,c)=>EB(X+x*k,Y+y*k,w*k,h*k,c),r=(x,y,w,h,c)=>R(X+x*k,Y+y*k,w*k,h*k,c),z=(c,n,...l)=>tl(c,max(1,rd(n*k)),...l.map((v,i)=>i%2?Y+v*k:X+v*k)),a=cr?K9:Kw,b=cr?Kw:'#4a3a58',c=cr?'#b88c7c':K9,m=Qt;
 r(44,38,10,20,b);r(56,38,10,21,b);z(b,2,77,24,81,34,79,42);if(!cr)z('#a8aec4',3,20,27,12,40,2,43,-7,37,-8,28);
 e(46,12,33,36,a);e(24,cr?8:3,36,38,a);r(31,36,12,24,a);r(66,36,11,24,a);r(31,56,12,4,b);r(66,56,11,4,b);U([32,36,40,67,71],q=>r(q,57,2,3,'#c8b8c0'));
 N(50*k,i=>{const h=(6+4*hs(i,90)+3*sin(i*.5))*k,x=X+28*k+i;R(x,Y+40*k,1,h,i%3?a:b)});
 N(150*k,i=>{const x=X+(28+hs(i,91)*46)*k,y=Y+(12+hs(i,92)*28)*k;L(x,y,x+1,y+3*k,i%3?c:b)});
 e(6,2,26,28,a);e(11,-2,17,14,c);e(7,16,14,14,a);z(a,7,12,26,9,36,9,44);z(a,5,9,44,6,50,1,50);z(a,3,1,50,-2,46);N(5,i=>r(6.5,28+i*4,5,1,b));N(7,i=>z(i%2?b:c,1,13+i*2,-1,12+i*2.4,6));
 e(23,12,9,13,b);e(24,13,6,9,c);r(12,15,3,3,INK);P(X+12*k,Y+15*k,NV);r(11,13,5,1,b);if(!cr){z(m,4,15,27,8,40,-3,45,-13,39,-14,29);z(Ka,1,8,40,-3,44,-13,38)}else z(m,1,12,27,8,31)};
const hel=(x,y,h,c,d=1)=>{N(h,i=>{const X=x+d*i*i/h*.4,l=(h-i)*.34;P(X,y-i,c);if(i>2&&i%2){L(X,y-i,X-l,y-i-l*.4,c);L(X,y-i,X+l,y-i-l*.4,c)}})};
const fos=(x,y,c,d=1)=>{EB(x-6,y-3,11,6,c);pg(c,x-d*5,y,x-d*10,y-4,x-d*10,y+4);R(x-1,y-4,4,1,os(c,.2));P(x+d*3,y-1,INK);EB(x-3,y,6,2,cl(c,.4))};
// ventana al hielo hondo: luz por detrás y marco de bloques
const vit=(x,y,w,h,f,s=1)=>{V(x-4,y-4,w+8,h+8,H5,NV);R(x-4,y+h+3,w+8,1,H2);for(let j=0;j<h;j+=1)for(let i=0;i<w;i+=2){const u=(i-w/2)/w,v=(j-h*.52)/h,q=1.25-(u*u+v*v)*4.6+.18*sin(i*.12+j*.07+s);R(x+i,y+j,2,1,[Kh,Kf,Qn,Ky,Qg,H6][clamp(fl(q*5),0,5)])}f();
 N(w/12,i=>{const a=x+hs(i,s+20)*(w-16),b=y+hs(i,s+21)*(h-16),n=8+hs(i,s+22)*26;L(a,b,min(x+w-1,a+n*.6),max(y,b-n),'#e8fbff60');if(i%2)pg('#d8f6ff20',a,b,a+12,b,min(x+w,a+12+n*.7),max(y,b-n),min(x+w,a+n*.7),max(y,b-n))});N(w/4,i=>EQ(x+2+hs(i,s+23)*(w-5),y+2+hs(i,s+24)*(h-5),1+(i%5===0?1:0),'#f0fdff90'));for(let j=0;j<h;j+=14){R(x-4,y+j,4,1,H7);R(x+w,y+j,4,1,H7)}};
const MU={w:420,perfil:[[214,-44,88]],cintas:[[214,190,1.45]],
fondo(w){const py=x=>-rd(perfilE(MU,x));hie(0,-138,w,190,{sx:28,sy:20,s:31,t:[H1,Kb,Kv,Kf,Kx]});
 // sala 1: helechos y peces
 vit(20,-108,66,100,()=>{U([[28,44,1],[40,58,-1],[56,40,1],[72,62,-1],[80,36,1]],([x,h,d])=>hel(x,-10,h,Kg,d));U([[34,30,-1],[64,34,1]],([x,h,d])=>hel(x,-9,h,'#5aa890',d));U([[36,-90,Qz],[52,-84,'#c89a6a'],[68,-92,'#b86a74'],[46,-74,'#c89a6a'],[74,-78,Qz]],([x,y,c])=>fos(x,y,c))},3);
 // sala 2: una familia de mamuts, a su tamaño (43 px)
 vit(98,-120,112,112,()=>{N(9,i=>hel(102+i*13,-14,12+hs(i,95)*14,i%2?Kg:'#4a988c',i%2?1:-1));R(98,-20,112,12,'#4a86a0');for(let x=98;x<210;x++)R(x,-21-rd(1.5*sin(x*.2)),1,3,Kl);for(const [x,h] of [[106,62],[118,44],[196,58],[206,40]])hel(x,-18,h,'#3f8fa0',x<150?1:-1);mam(158,-58,.6);mam(108,-65,.74);mam(171,-41,.34,1)},5);
 // rieles de focos
 R(14,-129,204,3,MO);U([52,126,184],x=>{R(x-1,-126,2,4,MO);pg(LA,x-5,-118,x-3,-123,x+3,-123,x+5,-118);R(x-4,-118,9,1,FC);pg(FC+'16',x-4,-117,x+5,-117,x+20,-10,x-20,-10)});
 // el que se despertó: un hueco con forma de michi, y la notita
 {const X=240,Y=-46;vit(X-17,Y-34,34,50,()=>{U([[NV,1,0],[NV,-1,0],[NV,0,1],[NV,0,-1],[Qa,0,0]],([c,a,b])=>{g.save();g.translate(a,b);EB(X-9,Y-14,18,24,c);EB(X-8,Y-26,16,15,c);pg(c,X-8,Y-18,X-8,Y-31,X-1,Y-25);pg(c,X+1,Y-25,X+8,Y-31,X+8,Y-18);tl(c,3,X+7,Y+6,X+13,Y+2,X+12,Y-6);g.restore()});U([[-3,-34],[6,-37],[-9,-38]],([x,y])=>L(X,Y-26,X+x*1.6,Y+y+4,NV))},9);cart(W3('SALÍ A COMER','OUT TO LUNCH','FUI ALMOÇAR'),X,Y-49,Qt,Kc)}
 // la bajada, para atrás en el tiempo
 for(let x=208;x<306;x++){const y=py(x);R(x,y-17,1,2,H7);R(x,y-18,1,1,NV);if(x%8<2)R(x,y-15,2,15,H5)}
 U([[286,'10.000']],([x,s])=>{const y=py(x)-46;V(x-14,y,28,15,H5,NV);R(x-13,y+1,26,13,Kh);txt(s,x,y+3,FC,1,.5);N(5,i=>P(x-8+i*4,y+11,FA))});
 // la ola que se congeló rompiendo, con el cardumen adentro
 {const B=40;vit(308,-58,92,B+58,()=>{for(let x=308;x<400;x++){const u=(x-308)/92,T=-36+rd(58*(1-sin(u*1.75))**.8);R(x,T,1,B-T,'#1f6a94');R(x,T,1,B-T,x%7<2?'#397eb0':Qq);R(x,T,1,3,H8)}
  N(34,i=>{const a=-2.6+i*.1,r=31;const X=362+cos(a)*r,Y=-10+sin(a)*r*.86;EQ(X-4,Y-4,8+i%3,i%3?H8:NV)});EB(336,-30,46,42,Ky);EB(340,-24,42,36,Qg);N(9,i=>tl(i%2?H7:Qo,1,346+i*5,-34,340+i*6,-16,344+i*6,4,354+i*5,20));
  N(16,i=>{const a=2.2+i*.17;EQ(357+cos(a)*27,-10+sin(a)*20,2+i%3,NV)});N(12,i=>EQ(318+hs(i,97)*52,-42+hs(i,98)*22,2,NV));
  U([[320,26,Ko],[336,30,K5],[352,22,'#d8707c'],[368,30,Ko],[384,20,K5],[376,6,'#d8707c'],[390,33,Ko],[392,2,K5]],([x,y,c])=>fos(x,y,c,-1))},7);
 V(306,-92,96,22,H4,NV);cart(W3('LA OLA','THE WAVE','A ONDA'),332,-86,H3);R(362,-89,34,15,Kh);txt('30.000',379,-86,FC,1,.5);N(5,i=>P(371+i*4,-77,FA))}
 // cuerda, el curso y la guía
 velo(this,w,'10');U([100,128,156,184,210],x=>{R(x-1,-13,2,13,LA);EQ(x-2,-15,4,FC);if(x<210)N(28,i=>R(x+i,-12+rd(5*4*(i/28)*(1-i/28)),1,2,RO))});
 cart(W3('MUSEO','MUSEUM','MUSEU'),53,-124,Kc);cart(W3('NO LAMER','DO NOT LICK','NÃO LAMBER'),281,-34,LA,Ki);
 R(0,-140,w,4,H5);nie(-2,-139,w+4,4);car(0,-136,w,H6,8,3);pil(0,-134,0);pil(w-14,-134,44)},
piso(w,h){sue(w,h,{s:33});
 for(let x=214;x<404;x++){R(x,3,1,7,x<302?'#5ac0e0':'#6acce4');P(x,3,H8);P(x,10,H8);if(x%16<2)R(x,4,1,6,Qj)}
 // túnel de los que excavan
 EB(28,22,132,36,H0);R(40,44,108,8,H0);R(38,52,112,3,H4);N(12,i=>pg(H4,44+i*9,24+abs(i-5.5),50+i*9,24+abs(i-5.5),47+i*9,29+abs(i-5.5)+i%3*2));
 gen(66,52,{c:LA,g:FB,p:1,br:[[5,12],[9,10]]});L(74,44,82,38,ML);L(79,35,84,41,H7,2);gen(120,52,{d:-1,c:TE,g:FB,p:2,br:[[-9,12],[-5,14]]});pg(FC+'30',70,33,100,26,100,50);pg(FC+'30',116,33,92,26,92,50);
 {const x=93,y=46;for(let a=0;a<17;a+=.25){const r=a*.42;EQ(x+cos(a)*r-1,y-1+sin(a)*r*.9,2+(a>10?1:0),fl(a*2)%3?'#f0c09a':K1)}}far(144,30,16);R(46,48,12,4,MA);R(46,46,12,2,ML);EQ(48,42,5,'#c8b8a8');EQ(53,43,4,'#a89aa0');
 // y uno que nadie encontró todavía
 {const y=x=>30+3*sin((x-296)*.06);for(let x=310;x<388;x++){const u=(x-310)/78;R(x,y(x),1,2,H8);if(x%4===0){const n=11*sin(PI*min(1,u*1.1+.05))**.7;L(x,y(x),x+3,y(x)-n,Q5);L(x,y(x),x+3,y(x)+n+1,Q5)}}pg(H8,312,22,300,27,294,33,302,38,313,38);EQ(302,28,4,H1);N(4,i=>P(296+i*3,34,H1));pg(Q5,386,31,400,20,396,32,401,42)}
 N(22,i=>{const x=hs(i,40)*w,y=66+hs(i,41)*(h-80);if(i%3)hel(x,y,9+hs(i,42)*8,Qs,i%2?1:-1);else{for(let a=0;a<11;a+=.4)P(x+cos(a)*a*.45,y+sin(a)*a*.45,'#6a9cb4')}})},
vivo(w,t){const n=fl(t*2)%2,py=x=>-rd(perfilE(MU,x));
 // el hielo te lleva: flechas que corren cuesta abajo
 const fle=memo('fle',dr(9,7,()=>{pg(Ka,0,0,4,0,9,3.5,4,7,0,7,4,3.5);pg(FB,0,1,3,1,7,3.5,3,6,0,6,4,3.5)}));N(11,i=>{const x=214+md(i*17+t*88,182);D(fle,x,py(x+4)+3)});
 N(4,i=>{const u=md(t*1.4+i*.27,1),x=216+u*150;R(x,py(x)-4-i*5,14,1,'#e8fbff90')});
 DM('gui'+n,dr(34,40,()=>{gen(17,39,{d:1,c:TE,g:'#1c587c',p:1,pe:Kq,la:1,b:FC,br:[[-8,6],[11,n?5:8]]});L(8,24,8,3,ML);pg(FB,7,3,0,6,7,9)}),92,-39);
 for(const [x,c,g_,b,p,d] of [[126,Kp,K7,RO,0,1],[143,K4,LA,TE,2,1],[160,'#4a9a6a',RO,FA,3,1]])DM('ch'+x+((fl(t*2.4+x)%3)===0),()=>{const u=(fl(t*2.4+x)%3)===0;return draw(24,24,()=>{gen(12,23,{n:1,c,g:g_,b,p,d,br:u?[[-5,11],[6,2]]:[[-5,11],[5,11]]});R(5,13,4,6,os(c,.45));R(5,13,4,1,FC)})},x-12,-23);
 // el que lamió el hielo, y el amigo que tira
 DM('len'+n,dr(40,26,()=>{gen(12+n,25,{n:1,c:RO,g:TE,d:-1,p:0,br:[[-5,9],[4,11]]});R(3,16,7+n,1,'#ff8a9a');gen(26+n*2,25,{n:1,c:K7,g:FB,d:-1,p:2,br:[[-8,10],[-6,12]]})}),306,19);
 DM('res'+n,dr(26,46,()=>{U([6,17],x=>L(x,45,x+(x<9?2:-2),14,ML,2));N(5,j=>R(7,18+j*6,11,1,ML));gen(13,30,{d:-1,c:NV,g:RO,p:1,b:K7,br:[[-9,n?6:9],[4,13]]});L(2,n?14:17,-1,n?12:16,LA,2)}),201,-88);
 const q=md(t,4);if(q<.16){EQ(134,-19,9,'#ffffffc0');R(131,-15,15,1,Ka)}
 N(4,i=>{const s=fl(t*3+i*1.3)%4;if(!s){const x=[132,176,336,374][i],y=[-92,-58,-34,8][i];brillo(x,y)}})},
piezas:[{x:22,f:()=>S(60,53,()=>{ // cajón del museo, con dos bloques recién sacados
 R(1,29,58,23,Kj);N(3,j=>{R(1,29+j*8,58,7,j%2?'#d89048':Kj);R(1,35+j*8,58,1,Kq)});U([1,54],x=>{R(x,29,5,23,FA);R(x+4,29,1,23,Kq)});L(8,50,50,31,FA,3);R(20,35,20,12,K3);pg(RO,26,37,34,37,32,42,28,42);R(29,42,2,3,RO);R(27,44,6,1,RO);R(0,26,60,3,CREAM);R(0,28,60,1,Kq);
 R(24,4,32,22,'#5ac0e0');R(24,4,2,22,H8);R(53,4,3,22,H4);EB(31,9,16,10,Q6);EB(33,13,11,5,FC);pg(Q6,44,14,51,8,51,20);R(37,8,5,2,'#d8603a');P(34,12,INK);R(33,11,1,2,INK);L(27,22,33,8,H8);L(47,24,52,12,H8);R(22,1,36,3,CREAM);R(22,3,36,1,H4);
 EB(4,12,15,14,LA);for(let a=0;a<12;a+=.3)P(11+cos(a)*a*.5,19+sin(a)*a*.5,Kq)}),pl:[[0,60,27],[22,58,52]]}],
obst:[
 {b:'hp',v:24,bh:15,per:.85,fps:4,x:150,hb:[14,10],f:i=>S(20,13,()=>{ // un trilobite que se descongeló
 const y=i?0:2;EB(1,y,18,11,Kt);EB(2,y+1,15,6,Q6);N(4,k=>L(9+k*3,y,8+k*3,y+10,'#a8341c'));EB(0,y+1,8,10,'#ff7a3c');EQ(2,y+3,3,Ka);P(2,y+4,INK);L(2,y+1,-1,y-2,Kk);L(4,y,3,y-2,Kk);N(5,k=>R(3+k*3,y+10,1,i?1:2,'#8a2c1c'))})},
 {b:'rl',v:33,n:8,fps:10,x:270,f:i=>memo('amo',()=>giro(8,(u,v,r)=>{const q=sqrt(r),a=an(u,v),s=(q+a*3)%3;if(q>8-a*1.6)return null;return s<.8?'#8a3a6c':fl(a*18)%2?Q7:'#ffd8e4'}))[i]},
 {b:'st',x:352,hb:[13,14],f:()=>S(16,17,()=>{ // piso mojado, versión michi
 pg('#c89020',9,1,12,1,16,17,12,17);pg('#ffd83c',4,0,11,0,14,17,0,17);R(4,0,7,2,Q3);EQ(7,4,4,INK);L(7,8,4,11,INK,2);L(5,11,9,12,INK);L(4,8,2,6,INK);L(9,9,11,7,INK);R(3,14,8,1,'#2f8ae0')})}
]};
HIE.esc.mamut=MU;


/* aurora: del arco al balcón, con fuentes de fuego, xilofón de carámbanos y el cielo encendido */
const bala=(x0,x1,y)=>{V(x0,y-3,x1-x0,3,H5,H8);for(let x=x0+2;x<x1-3;x+=8){R(x+1,y-12,3,9,H6);EB(x,y-9,5,5,H7);R(x+1,y-12,1,9,NV);R(x+3,y-9,1,6,H4)}V(x0,y-15,x1-x0,3,H7,NV);for(let x=x0;x<x1;x++)if(sin(x*.21)+sin(x*.083)>.3)R(x,y-16,1,2,NV)};
// alguien de espaldas, apoyado en la baranda
const esp=(x,y,c,q,n)=>{const T=y-(n?16:21);R(x-3,y-6,2,6,Ke);R(x+1,y-6,2,6,Ke);R(x-4,T+7,8,n?6:10,c);R(x-4,T+7,1,n?6:10,cl(c,.3));R(x-3,T+7,6,2,cl(q,.3));EQ(x-4,T,8,q);R(x-4,T+4,8,1,cl(q,.6));R(x-1,T-2,2,2,cl(q,.6));P(x-2,T,AU);P(x-3,T+1,AU);R(x-4,T+7,3,1,AU)};
const mesp=(x,y,k)=>{const c=GT[k];tl(os(c,.25),2,x+5,y-2,x+9,y-4,x+9,y-9);EB(x-5,y-11,11,11,c);pg(c,x-5,y-11,x-5,y-18,x-1,y-14);pg(c,x+1,y-14,x+5,y-18,x+5,y-11);EB(x-5,y-16,11,8,c);R(x-1,y-15,2,3,os(c,.3));L(x-5,y-17,x-2,y-14,AU);P(x+4,y-17,AU)};
// fuente de fuego: pie torneado y copa de hielo
const fuen=(x,y)=>{halo(x,y-34,34,FA,'18');V(x-9,y-3,18,3,H5,NV);R(x-6,y-6,12,3,H6);R(x-3,y-18,6,12,H6);R(x-3,y-18,2,12,NV);R(x+2,y-18,1,12,H4);EB(x-5,y-14,10,5,H7);pg(H5,x-14,y-27,x+14,y-27,x+7,y-18,x-7,y-18);pg(H7,x-13,y-26,x-2,y-26,x-4,y-19,x-7,y-19);R(x-15,y-28,30,2,H8);R(x-12,y-26,24,1,FA);car(x-13,y-26,27,H7,5,x)};
const fue=(i,k=1)=>memo('fue'+i+k,dr(26,30,()=>{U([[Kt,1,26],[FB,.74,20],[Kk,.48,14],['#fff4c0',.24,8]],([c,m,h])=>N(h*k,q=>{const u=q/(h*k),a=11*m*rz(1-u)*(1-.3*u),d=u*3.4*sin(i*PI/2+q*.33);R(13+d-a,29-q,a*2+1,1,c);if(q>h*.35*k&&q%3===i%3&&m===1)R(13+d+(i%2?a+1:-a-3),29-q,2,2,c)}))}));
// la barranca de afuera: casitas encendidas mirando al mar
const barr=(w,h,s,a=w,b=0)=>{sue(w,h,{s,q:1});for(let r=0;r<fl(h/34);r++){const y=34+r*36;for(let i=0;i<fl(w/48);i++){const x=14+i*48+rd(hs(i,r+s)*14)+(r%2)*9;if(x>w-34||x+26>a&&x-8<b)continue;const q=hs(i,r+s+4);V(x-6,y,30,3,H6,NV);R(x-6,y+3,30,2,H0);car(x-5,y+3,28,H5,5,i+r);
 if(q<.36){R(x,y-14,17,14,[Qp,Qw,MA][(i+r)%3]);pg(NV,x-3,y-13,x+8.5,y-22,x+20,y-13);vl(x+2,y-10,5,6);R(x+10,y-10,5,10,MO)}else if(q<.68){EQ(x-1,y-19,20,H4);R(x-1,y-9,20,9,H4);EQ(x+1,y-17,16,K2);R(x+1,y-9,16,9,K2);EQ(x+4,y-14,10,FA);R(x+4,y-9,10,9,FA);if(q<.52)mic(x+9,y,{c:i%5,z:1});else{R(x+3,y-3,12,1,MO);EB(x+6,y-7,6,4,RO)}}else{vl(x,y-12,5,9);vl(x+10,y-12,5,9)}}}};
const Y1=-24,AR={w:420,perfil:[[98,24,48,4]],
fondo(w){
 // el arco de salida
 const f=(x,y)=>x<92-26*(y/138)**.6+5*sin(y*.12)+3*sin(y*.29)&&!(y>50&&x>19&&x<63&&(y>72||(x-41)**2+(y-72)**2<484));
 hie(0,-138,110,138,{sx:20,sy:18,s:41,f,t:[H1,H2,H3,Qn,H4,H5]});N(138,y=>{let x=rd(92-26*(y/138)**.6+5*sin(y*.12)+3*sin(y*.29));R(x-2,y-138,2,1,'#a8f0d0');P(x-3,y-138,H6)});nie(-2,-138,92,5);
 R(19,-66,44,66,Qd);N(4,i=>{const m=i*4;EQ(19+m,-88+m,44-m*2,[Qv,Qd,Qe,Ko][i]);R(19+m,-66,44-m*2,66,[Qv,Qd,Qe,Ko][i])});for(let i=0;i<=12;i++){const a=PI+i*PI/12;R(41+cos(a)*24-3,-66+sin(a)*24-3,6,6,i%2?H7:H6);P(41+cos(a)*24-3,-66+sin(a)*24-3,NV)}for(let y=-62;y<0;y+=8)U([14,62],x=>{V(x,y,6,7,y%16?H6:H7,NV)});
 gen(34,-1,{c:Qx,g:LA,b:NV,la:1,pe:MO,br:[[-5,14],[4,13]]});gen(46,-1,{n:1,c:K7,g:RO,p:0,br:[[-7,10],[6,5]]});
 cart(W3('AL MIRADOR','LOOKOUT','MIRANTE'),44,-106,Kc);far(12,-82,14);far(71,-84,14);
 for(let x=84;x<148;x++){const y=-rd(perfilE(AR,x));R(x,y-14,1,2,H7);P(x,y-15,NV);if(x%8<3)R(x,y-12,1,12,x%8?H5:H7)}
 bala(146,w,Y1);
 esp(196,Y1,Km,LA);esp(207,Y1,Qw,RO);esp(217,Y1,'#5a9a78',Qf,1);mesp(154,Y1,0);mesp(300,Y1,3);esp(316,Y1,K4,TE);R(320,Y1-13,5,2,K4);esp(328,Y1,Kp,Kc);mesp(398,Y1,2);
 R(230,Y1-42,3,42,MA);R(278,Y1-42,3,42,MA);V(226,Y1-45,59,4,ML,FC);U([228,276],x=>{R(x,Y1-2,8,2,MO)});N(9,i=>{const x=236+i*4.6,l=30-i*2.3;L(x+1,Y1-41,x+1,Y1-38,FC);pg(i%2?H7:H8,x,Y1-38,x+4,Y1-38,x+2.5,Y1-38+l,x+1.5,Y1-38+l);R(x,Y1-38,1,l*.6,NV)});nie(227,Y1-45,57,2);
 U([176,353],x=>fuen(x,Y1));
 velo(this,w,'0c');{const x=w-13;pil(x,Y1-34,Y1,13);far(x+6,Y1-55,18)}},
piso(w,h){barr(w,h,51,96,150);N(98,x=>{if(x%9<6)R(x,3,1,2,'#e8909a')})},
vivo(w,t){const i=fl(t*7)%4;U([[176,0],[353,2]],([x,o])=>{D(fue((i+o)%4),x-13,Y1-56);N(3,k=>{const u=md(t*.5+k*.33+o*.2,1);R(x+6*sin(t*2+k*3),Y1-48-u*34,1,1,k%2?FC:FA)})});
 const n=fl(t*3)%4;DM('xil'+n,dr(36,34,()=>{gen(12,31,{c:TE,g:Qk,b:FC,p:2,br:[[9,n%2?6:12],[13,n%2?12:5]]});L(21,n%2?16:22,26,n%2?11:19,ML);EQ(25,n%2?9:17,3,RO);L(26,n%2?22:15,31,n%2?19:9,ML);EQ(30,n%2?17:7,3,RO)}),222,Y1-31);
 {const u=md(t*.8,1),x=246+md(fl(t*.8)*13,30);R(x,Y1-52-u*16,1,5,FC);R(x,Y1-52-u*16,3,1,FC);EB(x-2,Y1-48-u*16,3,2,FC)}
 DM('aul'+(fl(t*.8)%3>0),()=>{const u=fl(t*.8)%3>0;return draw(28,24,()=>perro(12,22,{c:Qc,up:u,b:RO}))},364,Y1-22);
 if(fl(t*.8)%3)N(2,k=>{const u=md(t*.8+k*.5,1);P(388+u*8,Y1-20-u*8,NV);P(389+u*8,Y1-21-u*8,NV)})},
piezas:[{x:282,f:()=>S(58,54,()=>{ // el banco de la plaza: bloques de hielo con velas adentro
 R(1,29,56,25,'#4ab4e4');N(3,i=>{R(3+i*18,32,16,19,Qj);EB(4+i*18,34,14,16,FA);EB(6+i*18,37,10,12,Kk);R(10+i*18,39,2,6,Ka);R(9+i*18,45,4,5,Qk);R(3+i*18,32,16,1,Ka)});R(1,51,56,3,H4);R(0,26,58,3,CREAM);R(0,28,58,1,H4);
 R(16,5,26,21,'#4ab4e4');R(18,7,22,17,Qj);EB(20,8,18,16,FB);EB(23,11,12,12,Kk);pg(Ka,29,12,32,18,29,22,26,18);R(18,7,22,1,Ka);R(14,2,30,3,CREAM);R(14,4,30,1,H4)}),pl:[[0,58,27],[14,44,51]]}],
obst:[
 {b:'st',x:232,hb:[13,14],f:()=>S(16,18,()=>{ // tacho con brasas
 pg('#ff5a2c',2,9,3,3,6,6,8,-1,11,5,14,2,14,9);pg(Ql,5,9,6,5,8,3,11,7,12,9);V(0,8,16,3,Kd,Q8);pg(Kn,1,11,15,11,13,16,3,16);U([4,7,10],x=>R(x,12,2,2,Kr));R(2,16,3,2,Kd);R(11,16,3,2,Kd)})},
 {b:'hp',v:24,bh:15,per:.85,fps:4,x:120,hb:[13,13],f:i=>S(20,19,()=>{ // liebre de las nieves, con bufanda
 EB(6,i?6:8,13,i?9:10,Ka);EQ(16,i?8:11,4,Ku);EB(1,5,9,8,Ka);pg(Ka,4,6,5,-2,8,6);pg(Ku,7,6,9,-1,10,7);P(5,1,Q7);P(5,3,Q7);R(2,8,2,2,INK);P(1,10,'#ff7a90');R(3,12,8,3,'#ff4a5c');R(9,13,3,5,'#c82c44');if(i){R(3,15,5,2,Ka);R(14,15,6,2,Ku)}else{R(4,17,3,2,Ka);R(12,17,6,2,Ku)}})},
 {b:'fl',v:52,y:[8,8],amp:1,x:382,hb:[14,9],f:i=>S(22,16,()=>{ // búho de las nieves
 EB(3,4,15,9,Ka);N(4,k=>R(9+k*2,6+k%2*3,1,1,Qc));EB(0,3,9,9,Ka);R(1,6,2,2,Qm);R(5,6,2,2,Qm);P(1,7,INK);P(5,7,INK);R(3,8,2,2,INK);pg(Ku,16,7,22,5,22,11);if(i)pg(Q8,8,6,17,6,19,-1,13,1);else pg(Q8,8,8,17,8,20,15,13,15);R(7,12,2,2,Qm);R(11,12,2,2,Qm)})}
]};
HIE.esc.aurora=AR;

/* cola: el balcón sigue, la gente se queda mirando */
HIE.esc.cola={w:240,
fondo(w){bala(0,w,0);U([[26,Km,TE],[36,Kp,Qi],[112,'#4a8a6a',RO],[196,K4,LA]],([x,c,q])=>esp(x,0,c,q));esp(121,0,K7,LA,1);mesp(52,0,1);mesp(184,0,0);mesp(214,0,2);
 fuen(150,0);R(77,-46,3,46,H5);R(77,-46,1,46,NV);R(74,-3,9,3,H6);far(78,-58,20);nie(73,-3,11,2);perro(96,0,{c:K6,b:FB,up:1});velo(this,w,'0c')},
piso(w,h){barr(w,h,60)},
vivo(w,t){D(fue(fl(t*7)%4),137,-56);N(3,k=>{const u=md(t*.5+k*.33,1);R(150+6*sin(t*2+k*3),-24-u*34,1,1,k%2?FC:FA)})}};
}


/* ============ Picos de Hielo, la calle: el comedor de los iglúes, la feria de esculturas y el refugio de la telesilla ============ */
{
const M={},memo=(k,f)=>M[k]||(M[k]=f()),CR=CREAM,SK=SKINS;
const par=l=>l.flatMap((v,i)=>i%2?[]:[[v,l[i+1]]]),pg=(c,...l)=>PG(par(l),c),tl=(c,k,...l)=>TL(par(l),c,k); // puntos en fila
const hs=(i,j=0)=>{const q=sin(i*127.1+j*311.7+4.1)*43758.5453;return q-fl(q)},N=(n,f)=>{for(let i=0;i<n;i++)f(i)},EQ=(x,y,d,c)=>EB(x,y,d,d,c);
const D=(c,x,y)=>g.drawImage(c,rd(x),rd(y)),W3=(...a)=>words280(...a),rz=Math.sqrt;
const pon=(k,x,y,w,h,f)=>D(memo(k,()=>draw(w,h,()=>{g.translate(w>>1,h);f()})),x-(w>>1),y-h); // pose horneada: x al centro, y al pie
const NV='#f2faff',N2='#c4def2',N3='#94bce0',HA='#a8e0f0',HB='#5aa8d0',HC='#2a6a9c',HD='#143a64',FA='#ffb45a',FB='#ff8a3c',FC='#ffe2a0',MA='#7a5444',ML='#a87a5c',MO='#4e3444',LR='#d8484a',AZ='#3a78b8',VE='#3aa08c',MZ='#e8a83c',VI='#7a5a9c',GO='#3a4460';
const os=(c,k=.28)=>mix(c,'#1c2c5c',k),cl=(c,k=.3)=>mix(c,NV,k);
const halo=(x,y,r,c=FA,n=3,a='1c')=>N(n,i=>{const k=r*(1-i/n);EB(x-k,y-k,k*2,k*2,c+a)});
const nieve=(x,y,w,m=3)=>{for(let i=0;i<w;i++){const e=min(1,(i+1)/4,(w-i)/4),k=rd((m+sin((x+i)*.31)+sin((x+i)*.13+2)*1.2)*e);R(x+i,y-k,1,k+1,NV);if(k>1)P(x+i,y,N2)}};
const caram=(x,y,w,m=8,c=HA)=>{for(let a=0,i=0;a<w-2;i++){const n=2+fl(hs(i,x)*3),l=2+hs(i,x+1)**2*m;pg(c,x+a,y,x+a+n,y,x+a+n/2,y+l);P(x+a,y,NV);a+=n+fl(hs(i,x+2)*4)}};
const farol=(x,y,r=18)=>{halo(x,y-4,r);R(x-4,y-9,9,2,MO);R(x-3,y-7,7,7,FA);R(x-1,y-6,3,5,'#fffbe8');R(x-3,y-7,1,7,FB);R(x+3,y-7,1,7,FB);R(x-4,y,9,2,MO);R(x-1,y-11,3,2,MO)};
const cart=(s,x,y,c=LR,f=CR,k=1)=>{const w=tw(s,k)+10,h=5*k+7,a=rd(x-w/2);R(a-1,y-1,w+2,h+2,MO);R(a,y,w,h,c);R(a,y,w,1,cl(c));R(a,y+h-1,w,1,os(c));txt(s,x,y+4,f,k,.5);nieve(a-1,y-1,w+2,2)};
const palo=(x,y,h,w=4,c=MA)=>{R(x,y-h,w,h,c);R(x,y-h,1,h,cl(c));R(x+w-1,y-h,1,h,os(c))};
const troncos=(x,y,w,h,c=MA)=>{for(let j=0;j<h;j+=6){R(x,y-h+j,w,6,c);R(x,y-h+j,w,1,cl(c,.28));R(x,y-h+j+5,w,1,os(c,.4));N(w/18,i=>R(x+hs(i,j+x)*(w-8),y-h+j+3,6,1,os(c,.16)))}};
// vecino de parka, 21 px: d lado, p piel, t parka, g gorro (si no, capucha), br brazos, sit sentado, n chico, z dormido
const per=(x,y,o={})=>{const d=o.d||1,p=o.p||SK[0],t=o.t||LR,n=o.n?5:0,T=y-(o.sit?17:21)+n,B=o.br||[[-2,6],[2,6]],b=y-(o.sit?3:6)+(n?2:0),q=o.k||GO;
 if(o.sit){R(d>0?x-2:x-5,y-5,8,4,q);R(d>0?x+4:x-5,y-4,2,4,MO)}else{const h=n?4:6;R(x-3,y-h,3,h,q);R(x+1,y-h,3,h,os(q));R(x-3-(d<0?1:0),y-2,4,2,MO);R(x+1-(d<0?1:0),y-2,4,2,MO)}
 R(x-4,T+8,9,b-T-9,t);R(x-5,b-4,11,3,t);R(x-5,b-1,11,1,'#f0e6dc');R(d>0?x-4:x+3,T+8,2,b-T-9,os(t));P(x+d,T+11,FC);
 if(o.g){EQ(x-4,T,9,p);R(x-4,T+1,9,3,o.g);R(x-3,T,7,1,o.g);R(x-4,T+3,9,1,cl(o.g,.5));R(x-1,T-2,3,2,NV);R(x-4,T+8,9,2,o.bu||cl(o.g,.2))}else{EQ(x-5,T-1,11,t);EQ(x-4,T,9,'#f0e6dc');EQ(x-3,T+1,7,p)}
 const e=x+d;if(o.z){R(e-3,T+5,2,1,INK);R(e+1,T+5,2,1,INK)}else{R(e-2,T+4,1,2,INK);R(e+2,T+4,1,2,INK)}P(e-3,T+6,'#f0888a');P(e+3,T+6,'#f0888a');if(o.b)R(e,T+6,1,2,'#7a3040');
 B.forEach((m,i)=>{const a=x+(i?4:-4);L(a,T+10,a+m[0],T+10+m[1],i?cl(t,.12):os(t),2);R(a+m[0]-(m[0]<0?1:0),T+10+m[1],3,3,o.mi||MZ)})};
const GT=['#e09a58','#6a6e8c','#f0e6d8','#b0b0c0'];
const michi=(x,y,o={})=>{const c=GT[o.c||0],l=cl(c,.5),s=os(c),T=y-16;tl(s,2,x+4,y-2,x+8,y-3,x+9,y-9);EB(x-5,y-9,11,9,o.t||c);if(!o.t)EB(x-2,y-8,5,6,l);
 pg(c,x-6,T+5,x-6,T-3,x-1,T+1);pg(c,x+1,T+1,x+6,T-3,x+6,T+5);P(x-5,T,'#e8a0a0');P(x+4,T,'#e8a0a0');EB(x-6,T,12,10,c);R(x-1,T,2,2,s);EB(x-3,T+5,6,4,l);if(o.z){R(x-4,T+4,2,1,INK);R(x+2,T+4,2,1,INK)}else{R(x-4,T+3,1,2,INK);R(x+3,T+3,1,2,INK)}R(x-1,T+5,2,1,'#c8646a');if(o.b){R(x-4,T+9,8,2,o.b);R(x+2,T+10,2,4,os(o.b))}
 (o.br||[]).forEach((m,i)=>{L(x+(i?3:-4),T+10,x+m[0],T+m[1],o.t||c,2);R(x+m[0],T+m[1],2,2,l)})};
// perro de nieve, 17 px: sentado (o dormido con z)
const perro=(x,y,o={})=>{const c=o.c||'#7a86a4',d=o.d||1,s=os(c),X=x+d*2;if(o.z){EB(x-9,y-8,18,8,c);tl(s,3,x-d*8,y-3,x-d*2,y-1,x+d*4,y-1);EB(x+d*5-5,y-9,10,8,c);pg(s,x+d*3,y-7,x+d*2,y-12,x+d*6,y-8);R(x+d*6-1,y-5,3,1,INK);EB(x+d*8-3,y-5,6,4,NV);return}
 tl(s,2,x-d*5,y-3,x-d*9,y-6,x-d*7,y-10);EB(x-6,y-9,11,9,c);EB(x-2+d*2,y-10,5,9,NV);R(x+d*2-1,y-2,4,2,NV);pg(c,X-4,y-12,X-4,y-18,X-1,y-14);pg(c,X+1,y-14,X+4,y-18,X+4,y-12);EB(X-5,y-16,10,9,c);EB(X-3+d,y-12,6,5,NV);P(X-2+d,y-12,INK);P(X+2+d,y-12,INK);R(X+d*3-(d<0?1:0),y-10,2,1,INK);if(o.b)R(X-4,y-8,8,2,o.b)};
const pin=(x,y,d=-1,b)=>{EB(x-5,y-12,10,12,'#2c3860');EB(x-3+d,y-9,6,8,NV);EQ(x-4,y-15,8,'#2c3860');EB(x-3+d,y-13,5,4,NV);P(x+d*2-(d<0?1:0),y-12,INK);R(x+(d>0?4:-7),y-11,3,2,FB);R(x-4,y-1,4,1,FB);R(x+1,y-1,4,1,FB);if(b){R(x-4,y-8,8,2,b);R(x+2,y-7,2,4,os(b))}};
const pez=(x,y,c)=>{EB(x-2,y,5,11,c);pg(c,x-3,y-3,x+4,y-3,x+.5,y+2);P(x,y+8,INK);R(x-2,y+4,1,4,cl(c,.5))};
const velo=(w,k='12')=>{const q=g.globalCompositeOperation;g.globalCompositeOperation='source-atop';N(4,i=>R(-24,-56+i*13,w+48,56-i*13,'#8ac0ec'+k));g.globalCompositeOperation=q}; // aire detrás de lo que se juega
const suelo=(x0,x1,h=4,s=0)=>{for(let x=x0;x<x1;x++){const e=min(1,(x-x0+1)/9,(x1-x)/9),k=rd((h+1.6*sin(x*.11+s)+sin(x*.29))*e);R(x,-k,1,k,NV);P(x,-1,N2)}}; // nieve amontonada al pie
const humo=(x,y,t,n=3,c='#f2faff50')=>N(n,i=>{const u=(t*.5+i/n)%1,s=rd(2+u*3);D(memo('hu'+s+c,()=>draw(s,s,()=>EQ(0,0,s,c))),x+2*sin(t*2+i*2+u*3)-1,y-u*15)});

/* ---------- 1 · los iglúes: el comedor del barrio, visto por dentro. Al lado levantan otro iglú y el albañil quedó del lado de adentro ---------- */
// cúpula de bloques cortados: las hiladas se cierran hacia arriba. n = bloques por hilada, corte = alto donde todavía no hay techo
const cupula=(X,Y,w,h,n,s=1,corte=1e3)=>{const q=j=>w/2*max(0,1-(j/h)**2.3)**.5;for(let j=0;j<h;j++){const r=fl(j/8),a=q(j);for(let x=-rd(a);x<a;x++){const u=(x/a+1)/2*n+(r%2)*.5,b=fl(u),v=hs(b,r+s);if(j>corte-(b%3)*4)continue;const m=(u-b)*a*2/n,c=j%8===7?N3:m<1.2?N2:mix(v>.6?'#ffffff':v>.25?NV:'#dcedf8',"#7aa6d4",clamp((x/a-.05)*.75,0,.6));P(X+x,Y-j,c)}}};
const T1={w:320,
fondo(w){
 // iglú en obra: tres hiladas y media
 cupula(34,0,62,44,9,3,27);pg('#6a94c4',24,0,24,-13,29,-18,39,-18,44,-13,44,0);pg('#33507e',27,0,27,-12,30,-15,38,-15,41,-12,41,0);
 N(3,i=>{R(1+i*3,-8-i*7,14,7,i%2?'#d0e6f6':NV);R(1+i*3,-8-i*7,14,1,'#ffffff');R(12+i*3,-7-i*7,3,6,N3)});
 // terraza de nieve con dos iglúes chicos y su escalera
 for(let x=190;x<318;x++){const y=-44-rd(3*sin(x*.05)+2*sin(x*.13))+(x<206?(206-x)**2*.17:x>306?(x-306)**2*.3:0);if(y>0)continue;R(x,y,1,-y,'#a4c8e8');R(x,y,1,4,NV);R(x,y+4,1,2,'#d4e8f6');if(x%17<9)R(x,y+13+x%3,1,2,'#bcd8f0')}
 N(9,i=>{const x=204+i*3,y=-4-i*5;R(x,y,15,5,i%2?'#dcecf8':NV);R(x,y+4,15,1,N3)});
 cupula(256,-45,42,28,7,5);pg('#6a94c4',247,-45,247,-55,251,-59,260,-59,264,-55,264,-45);pg(FB,249,-45,249,-54,252,-57,259,-57,262,-54,262,-45);R(251,-52,9,7,FC);cupula(297,-46,30,20,5,7);R(291,-55,6,9,FA);R(291,-55,6,1,HC);R(294,-55,1,9,HC);michi(256,-45,{c:1,z:1});
 palo(276,-46,34,3);farol(277,-80,20);pg(LR,279,-74,292,-70,279,-66);
 // tendedero de pescado (y quien lo cuida)
 for(const x of [226,312])tl(MA,2,x-7,0,x,-32,x+7,0);R(222,-32,94,2,ML);N(9,i=>{R(233+i*8.6,-30,1,4,MO);pez(233+i*8.6,-23,['#8a9cc4','#c88a7c','#7ab0c0'][i%3])});
 // el comedor: medio iglú abierto, para mirar adentro
 {const X=128,W2=132;cupula(X,0,W2,92,17,11);const f=(q,h,c)=>{for(let j=0;j<h;j++){const a=q*max(0,1-(j/h)**2.4)**.5;R(X-a,-j-1,a*2,1,c)}};f(56,78,'#7aa6d4');f(54,76,'#3c2c50');f(50,71,'#543a5c');f(43,62,'#744a5c');f(34,50,'#985c58');
  // cocina en el medio, con su caño que sale por la punta
  R(X-3,-98,7,60,'#5a6484');R(X-3,-98,2,60,'#8a96b8');R(X-5,-102,11,4,'#5a6484');nieve(X-5,-102,11,2);for(const y of [-84,-66,-50])R(X-4,y,9,2,GO);
  halo(X,-22,40,FA,4,'14');R(X-15,-20,31,20,GO);R(X-15,-20,31,2,'#6a7698');R(X-9,-13,19,10,INK);N(3,i=>R(X-13+i*12,-1,4,1,INK));
  // el estante de los cuencos, cada uno con su dueño
  for(const [a,b,y] of [[84,112,-41],[144,172,-41]]){R(a,y,b-a,2,ML);N(3,i=>{const x=a+3+i*9;EB(x,y-6,7,6,[LR,VE,MZ,AZ,CR,VI][i+(a>99?3:0)]);R(x,y-6,7,3,'#543a5c');R(x,y-4,7,1,CR)})}
  // bancos de hielo con pieles y los que ya comen
  for(const [a,b] of [[76,107],[151,181]]){R(a,-8,b-a,8,HB);R(a,-8,b-a,1,HA);R(a+1,-11,b-a-2,4,'#a07060');N(rd((b-a)/3),i=>P(a+2+i*3,-7,'#a07060'))}
  michi(170,-10,{c:2,b:LR,br:[[-7,9],[-5,11]]});EB(156,-14,9,6,MZ);R(156,-14,9,2,'#fff0c8')}
 cart(W3('SOPA','SOUP','SOPA'),128,-90,LR,CR);farol(76,-52,16);farol(181,-52,16);
 perro(200,0,{c:'#b87850',d:-1,b:VE});R(211,-3,9,3,LR);R(210,-4,11,1,CR);
 suelo(0,72,5);suelo(184,w,4,2);velo(w)},
vivo(w,t){const n=fl(t*2)%2,q=fl(t*3)%4;
 // el fuego de la cocina, la olla y la cocinera
 D(memo('fg'+q,()=>draw(17,8,()=>N(5,i=>{const h=3+hs(i,q)*5;pg(FB,i*3.4,8,i*3.4+4,8,i*3.4+2,8-h);pg(FC,i*3.4+1,8,i*3.4+3,8,i*3.4+2,9-h*.6)}))),120,-11);
 pon('coc'+n,128,-14,44,34,()=>{per(-13,0,{t:CR,p:SK[2],g:LR,br:[[-1,5],[9,n?-3:0]]});tl(ML,1,0,n?-13:-11,3,-3)});
 R(118,-31,21,11,'#c8643c');R(118,-31,21,2,FC);R(118,-22,21,2,os('#c8643c'));R(116,-28,2,4,MO);R(139,-28,2,4,MO);
 humo(124,-33,t,3);humo(133,-34,t+.4,3);humo(128,-104,t*.7,4,'#dceaf840');
 pon('co1'+n,86,-9,30,24,()=>{per(0,0,{t:VI,sit:1,g:MZ,p:SK[1],b:n,br:[[4,n?-1:2],[5,n?-1:2]]});EB(5,n?-9:-6,8,5,VE)});
 pon('co2'+n,101,-9,26,24,()=>{per(0,0,{t:AZ,sit:1,n:1,d:-1,p:SK[3],br:[[-3,1],[3,n?-6:1]]})});
 // el albañil encerrado saluda por arriba; la ayudante le alcanza el último bloque
 pon('alb'+n,37,-23,40,26,()=>{g.save();g.beginPath();g.rect(-20,-26,40,24);g.clip();per(0,4,{t:MZ,p:SK[1],g:VE,b:1,br:[[-5,n?-8:-5],[5,n?-8:-3]]});g.restore()});
 pon('ayu'+n,70,0,34,40,()=>{per(0,0,{t:LR,d:-1,p:SK[4],br:[[-4,n?-8:-6],[1,n?-9:-7]]});R(-12,n?-30:-28,14,8,NV);R(-12,n?-30:-28,14,1,'#ffffff');R(0,n?-29:-27,2,7,N3)});
 // la gaviota y el pescado que se le resiste
 pon('gav'+n,274,-32,24,20,()=>{EB(-7,-9,13,7,NV);EQ(4,-13,7,NV);pg('#8a9cc8',-9,-8,2,-9,-1,-4);pg('#5a6890',-12,-7,-7,-8,-7,-5);P(8,-11,INK);R(10,n?-9:-10,4,2,MZ);R(-1,-2,1,2,MZ);R(2,-2,1,2,MZ)})},
piezas:[{x:234,f:()=>S(62,52,()=>{ // mostrador de sopa para llevar: cajón de verduras y el tacho grande
 R(2,30,58,22,'#c8603a');for(const x of [2,16,30,44])R(x,30,1,22,'#8a3a2c');R(2,30,58,2,'#f0a070');R(2,49,58,3,'#8a3a2c');R(9,35,44,11,CR);R(9,45,44,1,'#c8a888');N(4,i=>{const x=13+i*10;EB(x,36,8,7,i%2?'#ff9a3c':'#6ab85a');R(x+3,35,2,2,i%2?'#4a9a4a':'#ffe070')});
 R(0,26,62,4,'#ffb04a');R(0,26,62,1,CR);R(0,29,62,1,'#a85a2c');
 R(30,4,28,22,'#3a9ec0');R(30,4,4,22,'#8ae0f0');R(53,4,5,22,'#246c94');R(30,9,28,1,'#246c94');R(30,21,28,1,'#246c94');R(28,0,32,4,'#ffb04a');R(28,0,32,1,CR);R(28,3,32,1,'#a85a2c');EB(38,11,12,9,CR);R(38,11,12,4,'#3a9ec0');R(38,14,12,1,'#ff8a5a');
 N(3,i=>{const y=22-i*5;R(8,y-1,13,5,['#f0504c','#ffd050','#3ab09c'][i]);R(8,y-1,13,1,CR)});tl(CR,1,13,11,18,4)}),pl:[[0,62,26],[28,60,52]]}],
obst:[
 {b:'st',x:206,hb:[15,13],f:()=>S(18,14,()=>{ // olla con la tapa que baila
  R(2,5,14,9,'#ff6a3c');R(2,5,3,9,'#ffb080');R(13,5,3,9,'#b83a2c');R(-1,6,3,3,'#8a3050');R(16,6,3,3,'#8a3050');pg('#ffd84a',1,4,4,1,14,0,17,2,17,3);R(8,-2,3,3,'#8a3050');R(5,9,8,2,CR)})},
 {b:'wk',n:2,v:26,fps:5,x:60,hb:[17,12],f:i=>S(24,17,()=>{ // foca moza con la sopa en la nariz
  pg('#5a7ad0',18,11,25,7+i*2,25,14+i,19,15);EB(6,7,16,9,'#7a9af0');EB(9,11,12,5,'#c8d8ff');EB(3,3,9,11,'#7a9af0');EB(2,4,6,5,'#c8d8ff');R(5,5,2,2,INK);R(1,5,2,2,INK);R(3,10,8,2,'#ff4a5c');R(8,14,5+i,3,'#5a7ad0');EB(-1,0-i,8,5,'#ffd84a');R(-1,-1-i,8,2,CR)})}]};

/* ---------- 2 · la feria: un faro y una locomotora tallados en hielo, con luces de colores adentro; el jurado, los gorros y el que tenía frío ---------- */
const luz=['#5ad8d0','#f07ab8','#ffb45a','#8a8af0'];
// bloque de hielo con luz: cuerpo translúcido, canto claro a la izquierda y sombra a la derecha
const hie=(x,y,w,h,c)=>{R(x,y,w,h,mix(mix(HA,HB,.3),c,.5));R(x,y,max(1,w*.16),h,NV);R(x+w-max(1,w*.16),y,max(1,w*.16),h,mix(HC,c,.35));R(x,y+h-1,w,1,mix(HC,c,.4));R(x,y,w,1,'#ffffff');if(w>9&&h>9)tl(cl(mix(HA,c,.3),.6),1,x+w*.35,y+3,x+w*.55,y+h*.45,x+w*.42,y+h-2)};
const T2={w:320,
fondo(w){
 // portal de bloques con el nombre
 for(const x of [2,54]){N(9,j=>{const m=j%2;hie(x-m,-10-j*10,13+m*2,10,luz[(j+(x>9?2:0))%4])});R(x-3,-3,19,3,N3);nieve(x-2,-90,17,3)}
 N(11,i=>{const a=PI+i*PI/10,X=34.5+cos(a)*26,Y=-92+sin(a)*22;hie(X-5,Y-5,10,10,luz[i%4])});nieve(22,-117,26,3);farol(34,-98,20);
 cart(W3('FERIA DE HIELO','ICE FAIR','FEIRA DE GELO'),40,-84,AZ,CR);
 // puesto de gorros y manoplas
 {const x=273;R(x,-52,46,52,'#4a3450');R(x,-20,46,20,MA);for(let i=0;i<46;i+=7)R(x+i,-20,1,20,MO);R(x-3,-22,52,3,ML);R(x-3,-22,52,1,FC);
  for(const y of [-42,-31]){R(x+2,y,42,1,ML);N(5,i=>{const X=x+2+i*8.6,c=[LR,MZ,VE,AZ,VI][(i+(y>-40?2:0))%5];if(y<-40){EB(X,y-7,8,8,c);R(X,y-2,8,2,CR);R(X+3,y-9,2,2,NV)}else{R(X+1,y+1,5,6,c);R(X+1,y+1,5,2,CR);R(X+6,y+4,2,2,c)}})}
  for(let i=0;i<7;i++){const X=x-4+i*7.6;pg(i%2?CR:LR,X+1,-62,X+8.3,-62,X+7.3,-52,X,-52);EB(X,-54,7,6,i%2?CR:LR)}nieve(x-3,-62,53,4);
  R(x+6,-16,34,11,CR);txt(W3('GORROS','HATS','GORROS'),x+23,-13,LR,1,.5)}
 // el faro: bloques cada vez más angostos y una lámpara de verdad
 {const X=198;N(12,j=>{const a=15-j*.75;hie(X-a,-9-j*8.5,a*2,9,luz[(j>>1)%4])});R(X-19,-3,38,3,'#7ea8d4');R(X-19,-3,38,1,NV);pg(HC,X-5,-1,X-5,-12,X,-16,X+5,-12,X+5,-1);pg(FA,X-3,-1,X-3,-11,X,-14,X+3,-11,X+3,-1);for(const [y,s] of [[-40,-2],[-66,1]]){R(X+s-2,y,5,8,HC);R(X+s-1,y+1,3,6,FC)}
  R(X-11,-107,22,3,HB);R(X-11,-107,22,1,NV);for(let i=0;i<22;i+=4)R(X-11+i,-112,1,5,HA);R(X-11,-113,22,1,NV);R(X-6,-122,12,15,HC);R(X-5,-121,10,13,FC);R(X-2,-119,4,9,'#ffffff');pg(HB,X-8,-122,X+8,-122,X,-132);pg(NV,X-8,-122,X-2,-128,X,-132,X+1,-130);R(X-1,-137,2,6,HA);halo(X,-114,26,FC,3)}
 // la locomotora, a su tamaño, sobre su tarima
 {const X=92;R(X-2,-7,92,7,'#7ea8d4');R(X-2,-7,92,2,NV);for(let i=0;i<92;i+=11)R(X-2+i,-5,1,5,'#5a86bc');R(X,-10,88,1,HB);
  hie(X+4,-24,80,6,luz[3]);hie(X+4,-47,27,24,luz[1]);R(X+9,-43,17,11,HC);R(X+10,-42,15,9,FA);R(X+17,-42,1,9,HC);R(X+1,-51,33,5,NV);R(X+1,-47,33,1,HB);nieve(X+1,-51,33,2);
  hie(X+31,-42,46,19,luz[0]);for(const x of [41,53,65])R(X+x,-42,2,19,'#ffffffb0');R(X+33,-40,42,2,'#ffffffc0');hie(X+40,-49,9,7,luz[2]);hie(X+53,-47,7,5,luz[2]);
  hie(X+64,-56,8,14,luz[1]);R(X+61,-60,14,5,HA);R(X+61,-60,14,1,'#ffffff');EB(X+74,-40,9,15,HB);EB(X+75,-38,7,11,HA);EB(X+80,-36,6,6,FC);halo(X+84,-33,13,FC,2);
  pg(HA,X+80,-20,X+92,-8,X+78,-8);for(let i=0;i<4;i++)L(X+80,-19+i*3,X+82+i*3,-9,NV);
  for(const [x,r] of [[14,9],[33,9],[52,9],[70,6]]){const y=-10-r;EQ(X+x-r,y-r,r*2,NV);EQ(X+x-r+2,y-r+2,r*2-4,HC);N(4,i=>{const a=i*PI/4+.3;L(X+x-cos(a)*(r-2),y-sin(a)*(r-2),X+x+cos(a)*(r-2),y+sin(a)*(r-2),HA)});EQ(X+x-2,y-2,4,NV)}R(X+14,-20,39,2,NV);caram(X+5,-18,24,5);
  R(X+30,-6,30,6,LR);txt('1',X+45,-6,CR,1,.5)}
 // sillón de hielo: lo probó y ahora no se puede levantar
 hie(68,-13,18,13,luz[3]);hie(81,-27,7,27,luz[3]);R(65,-16,4,16,HA);per(76,-10,{t:'#8ab4d8',d:-1,sit:1,g:'#7a9ac8',p:'#a8c4dc',br:[[-3,3],[-5,2]]});caram(71,-19,8,4);
 suelo(182,w,4,1);velo(w,'08')},
vivo(w,t){const n=fl(t*3)%2,q=fl(t*1.1)%2;
 // la luz del faro gira; las de la locomotora cambian de a una
 {const f=fl(t*2)%4;if(f!==1)pon('haz'+f,198,-90,130,50,()=>{const d=f?f===2?-1:1:0;if(d)for(const k of [1,.6])pg('#ffe9a840',d*5,-24,d*64,-24-17*k,d*64,-24+17*k);else halo(0,-24,24,'#fff4c8',2,'50')})}
 N(6,i=>{if((i+fl(t*3))%3===0)R(128+i*7,-31,4,3,luz[(i+fl(t))%4])});
 // el maquinista toca la campana y salen copos por la chimenea
 pon('maq'+n,109,-32,24,24,()=>{g.save();g.beginPath();g.rect(-8,-20,16,9);g.clip();per(0,2,{t:AZ,p:SK[2],g:LR,b:n});g.restore()});N(5,i=>{const u=(t*.45+i*.2)%1;R(159+u*9+2*sin(t*2+i*2),-62-u*30,2,2,'#ffffff')});
 // el jurado mide el faro con la cinta
 pon('jur'+q,205,0,34,32,()=>{per(0,0,{t:VI,d:-1,p:SK[4],g:CR,br:[[-7,q?-6:3],[3,2]]});R(-13,q?-17:-7,6,8,CR);R(-12,q?-15:-5,4,1,GO);R(-12,q?-13:-3,4,1,GO)});
 // la nena y el secador: la oveja negra del concurso
 pon('sec'+n,52,0,30,30,()=>{per(-2,0,{t:LR,n:1,p:SK[3],g:MZ,b:1,br:[[-2,4],[6,n?-1:0]]});R(6,n?-10:-9,5,4,VI);R(11,n?-10:-9,2,4,CR);R(7,n?-6:-5,2,3,VI)});N(3,i=>{const u=(t*1.4+i*.33)%1;P(65+u*4,-9+i*2-n,FC);P(66+i*4,-5+u*5,HA)});
 pon('ven'+q,297,-22,26,24,()=>{g.save();g.beginPath();g.rect(-13,-24,26,24);g.clip();michi(0,5,{c:3,b:MZ,br:q?[[-9,2],[7,11]]:[[-6,11],[9,2]]});g.restore()})},
piezas:[{x:212,f:()=>S(58,52,()=>{ // mesa del jurado: planillas, copa y tarima
 R(3,30,52,22,'#e04a5c');N(5,i=>{R(3+i*11,30,5,22,'#fff0d8')});R(3,30,52,3,'#a82c48');for(let x=3;x<55;x+=6)pg('#ffd050',x,33,x+6,33,x+3,38);R(0,26,58,4,'#ffb04a');R(0,26,58,1,CR);R(0,29,58,1,'#a85a2c');
 R(24,4,30,22,'#38a8b0');R(24,4,3,22,'#8af0e0');R(50,4,4,22,'#1f7488');EB(33,8,12,11,'#ffd84a');R(33,8,12,3,'#fff4b0');tl('#ffd84a',1,32,10,30,13,33,16);tl('#ffd84a',1,45,10,48,13,45,16);R(38,18,3,4,'#d89a2c');R(35,21,9,3,'#d89a2c');R(22,0,34,4,'#ffb04a');R(22,0,34,1,CR);R(22,3,34,1,'#a85a2c');
 R(6,18,12,8,CR);R(7,20,9,1,'#8a9cc4');R(7,22,7,1,'#8a9cc4');tl('#e04a5c',1,14,17,19,12)}),pl:[[0,58,26],[22,56,52]]}],
obst:[
 {b:'st',x:178,hb:[13,14],f:()=>S(17,17,()=>{ // reflector que ilumina las esculturas
  tl('#5a5a88',2,8,9,3,16);tl('#5a5a88',2,8,9,13,16);R(7,9,3,7,'#5a5a88');pg('#ffb02c',3,2,12,-1,15,8,6,11);pg('#ffe070',3,2,12,-1,13,2,4,5);EB(0,2,7,10,'#fff8d0');EB(1,4,4,6,'#ffffff');R(9,4,3,2,'#c8642c')})},
 {b:'wk',n:2,v:34,fps:9,x:64,hb:[17,10],f:i=>S(24,15,()=>{ // armiño que se escapa con un gorro
  tl('#fffaf0',3,18,8,22,5+i,24,2+i);R(23,1+i,2,2,INK);pg('#fffaf0',5,6,12,i?4:7,20,7,20,12,5,12);for(const [x,a] of [[7,i?-2:1],[17,i?2:-1]])R(x+a,11,2,4,'#fffaf0');EB(0,3,9,8,'#fffaf0');EQ(5,2,3,'#ffc0c8');R(2,6,2,2,INK);P(0,8,'#ff6a80');EB(-1,-1,10,6,'#ff4a5c');R(-1,3,10,2,'#ffd84a');EQ(3,-3,4,'#3ad0c0')})}]};

/* ---------- 3 · el refugio: la casa de troncos donde termina la montaña, y la telesilla que no para nunca ---------- */
const RA=[166,-88],RB=[296,-124]; // poleas de abajo y de arriba
const T3={w:324,
fondo(w){
 // refugio: piedra abajo, troncos arriba, techo con medio metro de nieve
 R(10,-40,104,40,'#7a86aa');N(40,i=>{const x=11+hs(i,1)*94,y=-38+fl(hs(i,2)*6)*6;R(x,y,8+hs(i,3)*5,5,hs(i,4)>.5?'#8c98ba':'#68749a')});R(8,-42,108,3,MO);troncos(14,-42,96,36,'#94604a');
 pg('#94604a',14,-78,110,-78,62,-112);for(let j=0;j<32;j+=6)R(62-48*(1-j/34),-79-j,96*(1-j/34),1,os('#94604a',.4));
 pg(MO,2,-68,62,-119,122,-68,116,-66,62,-111,8,-66);for(let i=0;i<=62;i++){const y=-118+i*.86,k=7+rd(1.5*sin(i*.4)+1.2*sin(i*.17));for(const x of [62-i,62+i]){R(x,y-k,1,k,x>62?'#d4e6f6':NV);R(x,y-1,1,2,N3)}}caram(3,-64,12,8);caram(110,-64,12,8);
 R(86,-124,11,26,'#7a86aa');for(let y=-120;y<-100;y+=6)R(86,y,11,1,'#5a668c');nieve(85,-124,13,4);
 // ventanas prendidas y su gente
 for(const [x,y,ww,h] of [[22,-68,17,17],[86,-68,17,17],[54,-99,17,14]]){R(x-2,y-2,ww+4,h+4,CR);R(x,y,ww,h,FA);R(x,y,ww,5,FC);nieve(x-3,y+h+3,ww+6,2)}
 EB(27,-60,8,8,os(SK[2],.2));R(25,-54,12,3,os(LR));R(94,-62,5,10,'#a86a48');EB(91,-66,11,7,VE);R(62,-99,1,14,CR);R(54,-93,17,1,CR);
 // puerta, balcón con frazadas y esquís apoyados
 R(50,-72,24,30,CR);R(52,-70,20,28,'#4a3450');R(54,-68,16,26,FB);R(54,-68,16,10,FC);R(48,-34,27,34,MO);R(50,-32,23,32,'#a84a44');for(let x=50;x<73;x+=6)R(x,-32,1,32,'#7e343e');EQ(57,-27,9,FC);R(61,-27,1,9,'#a84a44');R(68,-15,2,3,MZ);R(46,-2,31,2,N2);
 R(6,-44,112,4,ML);R(6,-44,112,1,FC);for(let x=8;x<116;x+=6)if(x<48||x>74)R(x,-55,2,11,ML);for(const [a,b] of [[7,49],[75,117]]){R(a,-57,b-a,2,MA);nieve(a,-57,b-a,2)}
 for(const [x,a,b] of [[12,VE,CR],[88,LR,MZ]]){R(x,-57,18,14,a);R(x,-54,18,2,b);R(x,-48,18,2,b);N(6,i=>R(x+i*3+1,-43,1,2,a))}
 for(const [x,c] of [[80,LR],[86,LR],[96,AZ],[102,AZ]]){L(x,0,x+2,-33,c,2);R(x+2,-35,2,3,c)}cart(W3('REFUGIO','LODGE','REFÚGIO'),27,-40,MA,FC);
 // estación de la telesilla: caseta y torre
 {const [x,y]=RA;R(136,-40,50,40,'#3a5a88');for(let i=136;i<186;i+=6)R(i,-40,1,40,'#2a4470');R(142,-33,20,15,CR);R(144,-31,16,11,FA);R(140,-18,24,3,ML);R(170,-31,12,31,MO);R(171,-30,10,30,'#c8643c');pg(LR,130,-40,192,-40,184,-50,138,-50);pg(cl(LR),130,-40,138,-50,140,-50,134,-40);nieve(136,-50,50,5);palo(x-3,-50,40,6,'#5a6a94');for(let j=0;j<4;j++)R(x+3,-86+j*9,4,1,'#8a9ac0');
  const [X,Y]=RB;for(let i=0;i<118;i++){const m=4-i*.018;R(X-m,Y+6+i,m*2,1,'#5a6a94');R(X-m,Y+6+i,1,1,'#a0b0d0')}for(let i=6;i<104;i+=10)R(X+3,Y+12+i,4,1,'#8a9ac0');R(X-9,Y+3,18,4,'#5a6a94');nieve(X-9,Y+3,18,2);R(X-9,-5,18,5,'#7a86aa');nieve(X-10,-5,20,2);
  L(x,y-7,X,Y-7,GO);L(x,y+7,X,Y+7,GO)}
 cart(W3('TELESILLA','CHAIRLIFT','TELEFÉRICO'),161,-45,AZ,CR);
 // loma de nieve con pinos
 for(let x=188;x<w-2;x++){const y=-rd((10+13*sin(clamp((x-188)/132,0,1)*PI*.55)+2*sin(x*.12))*min(1,(x-187)/8,((w-1-x)/22)**.5));R(x,y,1,-y,x%19<8?'#e4f0fa':NV);R(x,y,1,2,'#ffffff');if(x>w-22)R(x,y+3,1,-y-3,'#d0e4f4')}
 for(const [x,y,h] of [[206,-14,30],[275,-20,30],[310,-12,38]]){R(x-1,y-4,3,6,MO);N(4,i=>{const a=h*.3-i*h*.055,b=y-3-i*h*.21;pg('#2f6a78',x-a,b,x+a,b,x+.5,b-h*.36);pg(NV,x-a*.55,b-h*.17,x+a*.3,b-h*.2,x+.5,b-h*.36)})}
 perro(126,0,{c:'#c88a58',d:-1,b:LR});R(117,-4,4,4,CR);
 suelo(0,46,4);suelo(78,136,4);velo(w,'0e')},
vivo(w,t){const n=fl(t*2.4)%2,[ax,ay]=RA,[bx,by]=RB;
 // poleas
 {const f=fl(t*8)%4;for(const [x,y] of [RA,RB])D(memo('pol'+f,()=>draw(16,16,()=>{EQ(0,0,16,GO);EQ(1,1,14,MZ);EQ(3,3,10,GO);N(3,i=>{const a=(i+f/4)*PI/3;L(8-cos(a)*6,8-sin(a)*6,8+cos(a)*6,8+sin(a)*6,MZ)});EQ(6,6,4,CR)})),x-8,y-8)}
 // las sillas: suben por el cable de arriba y vuelven por el de abajo
 const silla=k=>memo('sil'+k,()=>draw(30,36,()=>{g.translate(15,0);R(-2,0,4,2,GO);R(0,0,1,16,GO);tl(GO,1,0,14,-9,14,-9,30,9,30);R(-9,24,2,7,GO);R(-8,28,17,2,LR);
  if(k===0)per(1,32,{t:VE,sit:1,p:SK[2],g:MZ});if(k===1)michi(1,28,{c:0,b:AZ});if(k===2)pin(1,28,1,LR);if(k===3){R(-7,31,22,1,AZ);per(1,32,{t:VI,sit:1,p:SK[0],g:LR,b:1})}if(k===4)perro(0,28,{c:'#5a6480',b:MZ})}));N(6,k=>silla(k));
 N(6,k=>{const u=(t*.045+k/6)%1,v=u<.5?u*2:(1-u)*2,o=(u<.5?-7:7)*min(1,v/.06,(1-v)/.06);const x=ax+(bx-ax)*v,y=ay+(by-ay)*v+o;if(u<.5||k!==5)D(silla(u<.5?k:5),x-15,y)});
 // el boletero, el que se quebró una pata y firma autógrafos, y humo
 pon('bol'+n,152,-18,22,16,()=>{g.save();g.beginPath();g.rect(-8,-13,16,13);g.clip();per(0,7,{t:MZ,p:SK[4],g:AZ,z:n,b:!n});g.restore()});
 pon('yes'+n,30,0,40,30,()=>{R(-12,-7,18,7,MA);R(-12,-8,18,2,ML);per(-3,-5,{t:AZ,sit:1,p:SK[1],g:LR,b:n,br:[[-3,3],[4,n?-6:0]]});R(3,-9,12,5,NV);R(13,-11,4,7,NV);P(6,-7,LR);P(9,-6,AZ);R(12,-4,5,4,MA)});
 pon('fir'+n,53,0,24,24,()=>{per(0,0,{t:MZ,n:1,d:-1,p:SK[3],br:[[-5,n?1:-1],[3,4]]})});humo(91,-126,t,4,'#dceaf850')},
piezas:[{x:212,f:()=>S(62,52,()=>{ // trineo de rescate con mochila y frazadas
 R(1,48,58,3,'#ffd050');R(1,48,58,1,CR);tl('#ffd050',3,59,49,64,45);for(const x of [8,30,50])R(x,42,3,7,'#a83a3c');R(2,30,58,13,'#e8504c');R(2,30,58,2,'#ff9a88');R(2,41,58,2,'#a83a3c');EB(22,31,12,11,CR);R(26,33,4,7,'#e8504c');R(24,35,8,3,'#e8504c');R(0,26,62,4,'#ffb04a');R(0,26,62,1,CR);R(0,29,62,1,'#a85a2c');
 R(26,4,30,22,'#3a9a6a');R(26,4,4,22,'#8ae0a0');R(51,4,5,22,'#226a54');R(34,12,14,12,'#ffd050');R(34,12,14,3,'#fff0a0');R(39,16,4,3,'#a85a2c');R(24,0,34,4,'#ffb04a');R(24,0,34,1,CR);R(24,3,34,1,'#a85a2c');
 N(3,i=>{const y=21-i*5;R(4,y,17,5,['#6a8af0','#ff9a5a','#c86ad0'][i]);R(4,y,17,1,CR);R(18,y+1,3,3,'#00000030')})}),pl:[[0,62,26],[24,58,52]]}],
obst:[
 {b:'rl',n:8,v:34,fps:10,x:122,f:i=>memo('tronco',()=>giro(7,(u,v,r)=>{const q=rz(r);return q>5.8?(Math.atan2(v,u)>1?'#58b04a':'#8a4a2c'):abs(u-v)<.8&&u>0?'#8a4a2c':fl(q)%2?'#ffd08a':'#f09a4a'}))[i]}, // rodaja de tronco con musgo
 {b:'wk',n:2,v:34,fps:6,x:190,hb:[17,13],f:i=>S(26,18,()=>{ // marmota que aprende a esquiar
  R(0,16,24,2,'#3ae0d0');R(-2,14,3,2,'#3ae0d0');tl('#ffffff',1,5,6,i?1:4,15);tl('#ffffff',1,16,8,i?22:19,15);EB(6,5,12,11,'#d88a4a');EB(5,8,7,7,'#ffd8a0');EB(3,0,11,9,'#d88a4a');EQ(11,0,4,'#a85a30');R(3,3,9,3,'#5a3ad0');R(4,3,3,2,'#b0f0ff');R(2,6,3,2,INK);R(4,8,2,2,'#ffffff');R(5,9,10,2,'#ff4a7a');R(14,10,4,2+i,'#ff4a7a')})}]};

calleSecreta(27,{tramos:[T1,T2,T3],
 cruce:{t:'fija',n:2,f:w=>S(w,46,()=>{ // témpano con su viajero congelado adentro
  pg('#3f94c8',2,5,w-2,5,w-6,20,w*.78,30,w*.6,46,w*.42,46,w*.2,31,5,18);pg('#8adcf4',2,5,w*.36,5,w*.3,24,w*.2,31,5,18);pg('#5ab8e0',w*.36,5,w*.72,5,w*.6,46,w*.42,46,w*.3,24);
  R(0,0,w,6,'#dff4ff');R(0,0,w,1,CR);R(0,1,w,1,'#ffffff');R(0,5,w,1,'#a4d4ee');for(let x=2;x<w-3;x+=7)pg('#dff4ff',x,6,x+5,6,x+2,9+x%4);EB(w/2-6,14,12,6,'#2a6a9c');pg('#2a6a9c',w/2+4,17,w/2+9,13,w/2+9,21);P(w/2-4,16,CR)})}});
}


camino(27, { st: 'glaciar', say: ['LA CIUDAD DEL GLACIAR', 'THE GLACIER CITY', 'A CIDADE DA GELEIRA'], cartel: [['GLACIAR', 'GLACIER', 'GELEIRA'], '#1d4c7c', '#a8e0f0', '#ffb45a'], base: '#143a64', bajo: '#163e68',
  salida: () => RK.salida({ wall: '#5aa8d0', line: '#2a6a9c', cap: '#f2faff', capS: '#a8e0f0', frame: '#a8e0f0', door: '#d8484a', plain: 1 }),
  p: .92, max: 4, secs: 32, aire: 1, hielo: 1, inicio: 'boca', final: 'aurora', mazo: ['cantera', 'tobogan', 'talleres', 'hotel', 'lago', 'mamut'], foto: ['talleres', 60], ...HIE });
TH[27].tabla = ['#8accec', '#f2faff', '#3a86b8']; // las tablas flojas son de hielo

