'use strict';
// Recorridos de calle. Los desniveles usan el mismo suelo que las monedas y el gato.
TH[40].hills={p:.45,max:72,step:[12,23],k:[2.7,3.6],deco:{k:'hedge',h:12,c:['#336451','#69a457','#dec798','#ff7763']}};
TH[10].hills={p:.48,max:82,step:[14,26],k:[2.2,3],stairs:3,deco:{k:'wall',stone:1,h:19,c:['#94766c','#624e57','#d9ba91','#c69a75'],fl:['#55844b','#ff8561']}};
TH[22].hills={p:.43,max:68,step:[10,20],k:[2,2.8],stairs:4,deco:{k:'wall',h:14,c:['#85494a','#552e40','#f2e5cb']}};

function mountainTransit(cy){
  const bergen=z===22, cape=z===10;
  const y=GY-112+rd(cy*.24), period=420, off=rd(viewX()*.15)%period;
  for(let a=-off;a<W;a+=period){
    const rise=x=>y+rd(abs(x-210)*.23);
    for(let k=0;k<2;k++){
      const x=a+k*210,b=rise(k*210),d=rise((k+1)*210);
      if(bergen){
        for(let j=0;j<210;j+=12)R(x+j,rise(k*210+j),3,126,'#564661');
        L(x,b+3,x+210,d+3,'#51425b',5);L(x,b,x+210,d,'#dbc6a6',2);
      }else{
        L(x,b,x+210,d,'#463954');
        R(x-2,b,4,124,'#554965');R(x-8,b-2,16,3,'#37304b');
      }
      const u=fl((t*22)%210),xx=x+u,yy=rise(k*210+u);
      if(bergen){
        for(let j=-1;j<=1;j++){
          const px=xx+9*j,py=yy+2*j*(k?1:-1);
          R(px-5,py-12,10,12,'#782d43');R(px-5,py-11,9,9,'#d85245');R(px-4,py-10,7,5,'#ffe0a1');R(px-5,py-13,10,2,CREAM);
        }
      }else{
        R(xx-1,yy,2,8,INK);R(xx-10,yy+6,20,13,INK);
        R(xx-9,yy+7,18,11,cape?'#eeaa32':'#db4057');R(xx-7,yy+18,14,2,INK);
        for(let j=-7;j<=3;j+=5)R(xx+j,yy+8,4,6,'#b6eafb');
        R(xx-8,yy+6,16,1,CREAM);
      }
    }
  }
}

{
  // id, nombre, entrada, base, sombra, acento, fondo, altura, escalones
  const routes=[
    [9,'PUENTE DE LA BAHÍA','BRIDGE','#59788c','#253751','#ffbb51','#556789',32,[12,12,-10,-14]],
    [17,'EL RETIRO','RETIRO','#ac7457','#584454','#9ed593','#496878',12,[0,4,-4,6,-6]],
    [19,'PISTA DE HIELO','ICE RINK','#85d6f3','#476796','#fff8ca','#485986',10,[0,0,2,-2]],
    [32,'MURO DE BERLÍN','MAUER','#a599a5','#4d465d','#ffee70','#675a78',22,[10,-12,0,6,-8]],
    [33,'DISTRITO NEÓN','네온','#443874','#191834','#52faff','#2c2352',30,[12,8,-14,-8]],
    [34,'MERCADO FLOTANTE','ตลาดน้ำ','#b47345','#573649','#ffd744','#367c79',10,[2,-2,0]],
    [35,'PUERTO DEPORTIVO','MARINA','#546984','#2e3957','#ffb941','#457ca0',10,[4,-4,0]],
    [42,'ESTACIÓN','स्टेशन','#bd7947','#532d45','#ffe694','#724969',22,[6,-6,0]],
    [47,'MURALLA MEDIEVAL','LINNAMÜÜR','#998693','#56455d','#edb15a','#654660',28,[8,10,-12,-8]]
  ];
  const snow='#f4fbff', glass='#9fdef0', red='#e64c58', pine='#275758';
  function truss(x,y,w,h,c){
    for(let i=0;i<w;i+=12)L(x+i,y+(i%24?h:0),x+min(w,i+12),y+(i%24?0:h),c,2);
    R(x,y,w,2,c);R(x,y+h,w,2,c);
  }
  function sail(x,y,c){
    R(x,y-44,2,43,INK);
    PG([[x-2,y-42],[x-2,y-9],[x-19,y-9]],snow);
    PG([[x+3,y-35],[x+17,y-9],[x+3,y-9]],c);
    PG([[x-23,y-6],[x+23,y-6],[x+16,y],[x-14,y]],INK);
    R(x-21,y-6,43,2,red);
  }
  // El portón, los mástiles y las torres comparten las coordenadas del lienzo.
  const towers = [[32,53],[152,53],[288,67],[431,47],[553,63]];
  function ashlar(x,y,w,h,rng,near){
    const colors=near?['#82718a','#918197','#87758b','#998697']:['#a39798','#b3a5a2','#ab9d9e','#b4a49e'];
    const pitch=near?8:5;
    R(x,y,w,h,near?'#615671':'#918796');
    for(let j=0;j<h;j+=pitch){
      for(let u=0;u<w;){
        const len=min(w-u,rng.i(near?10:5,near?20:13));
        R(x+u,y+j,len-1,min(h-j,pitch-1),rng.pick(colors));
        if(rng.chance(.45))R(x+u,y+j,len-2,1,near?'#ab97a1':'#cbb8ab');
        u+=len;
      }
    }
  }
  function oldTown(rng){
    // Silueta lejana de torres de iglesia y tejados a dos aguas.
    for(const x of [115,235,367,516]){
      const h=rng.i(29,53);
      R(x-6,h,13,100,'#716785');R(x-5,h,7,92,'#9282a1');
      PG([[x-8,h],[x,h-28],[x+8,h]],'#4d6175');
      R(x,h-31,1,6,'#594864');R(x-2,h-29,5,1,'#594864');
      for(const j of [-3,1])R(x+j,h+5,2,6,'#514f69');
    }
    for(let x=0;x<600;){
      const w=rng.i(16,32),y=rng.i(60,84);
      R(x,y,w,57,rng.pick(['#d7aa94','#c8adb0','#d9c9ab']));
      PG([[x-1,y],[x+fl(w*.4),y-17],[x+w+1,y]],rng.pick(['#994c58','#ab645b','#916172']));
      R(x+w-7,y-15,3,10,'#977587');
      for(let j=3;j<w-2;j+=6)R(x+j,y+3,3,6,'#696078');
      x+=w;
    }
    for(let x=0;x<600;x+=13)EB(x,80+rng.i(-6,6),24,32,rng.pick(['#52716d','#637e73','#607069']));
    R(0,0,600,121,'#ae99c026');
    ashlar(0,82,600,98,rng,false);
    for(let x=0;x<600;x+=12){R(x,76,8,7,'#b9ada7');R(x,76,8,1,'#e8d7bd');R(x+6,77,2,6,'#817787')}
    R(0,84,600,3,'#74677e');
    for(let x=0;x<600;x+=24){R(x,87,3,8,'#706278');R(x+3,87,1,8,'#cebaac')}
    // Puerta en arco con rastrillo, hojas de madera y umbral.
    ashlar(45,65,110,60,rng,false);
    R(44,63,112,4,'#79576a');R(44,62,112,2,'#c7765f');
    for(let x=52;x<150;x+=9)R(x,67,4,5,'#64566c');
    for(const [radius,col] of [[24,'#726275'],[22,'#e1c8ab'],[18,'#453952'],[15,'#65404a']]){
      EB(100-radius,98-radius,2*radius,2*radius,col);R(100-radius,98,2*radius,25,col);
    }
    for(let j=-14;j<=14;j+=4)R(100+j,98-rd(sqrt(225-j*j)),1,37,'#986155');
    R(99,83,2,40,'#372f47');
    for(const j of [99,112])for(const x of [85,104]){R(x,j,11,3,'#45394e');P(x+8,j+1,'#e8bb76')}
    R(97,74,6,7,'#efcfaa');R(77,122,46,3,'#d4ae92');
    for(const x of [69,128]){R(x,92,4,9,'#60475d');R(x,93,4,5,'#ffbd69');R(x+1,93,2,4,'#fff1bd')}
    for(const [x,y] of towers){
      ashlar(x-17,y,34,139-y,rng,false);
      R(x-17,y,4,139-y,'#ffe0af50');R(x+8,y,9,139-y,'#40385a47');R(x+14,y,3,139-y,'#46395855');
      for(let n=-12;n<14;n+=8){
        R(x+n,y+7,3,8,'#51465b');R(x+n,y+15,4,1,'#d6beac');
        R(x+n,y+28,3,7,'#55445a');if(rng.chance(.5))R(x+n+1,y+29,1,4,'#ffcd83');
      }
      R(x-19,y,38,4,'#714755');R(x-18,y+19,36,2,'#927780');
      PG([[x-20,y],[x,y-30],[x+20,y]],'#a34650');
      PG([[x-20,y],[x,y-30],[x-5,y]],'#e47b58');
      PG([[x+9,y],[x,y-30],[x+20,y]],'#763e51');
      for(let j=5;j<26;j+=5)R(x-fl(j*.65),y-30+j,fl(j*1.3),1,'#713d5144');
      R(x,y-44,1,16,'#493650');P(x,y-45,'#ffce88');
    }
    R(0,115,600,11,'#827481');
    for(let x=0;x<600;x+=12)R(x,116,11,1,'#bca49b');
    R(78,114,44,2,'#d4ae92');R(75,116,50,2,'#a78b88');
    R(0,126,600,54,'#69566c');R(0,126,600,2,'#ad8983');
  }
  function pennants(left,top){
    for(const [x,y] of towers){
      for(let j=0;j<14;j++){
        const u=left+x+1+j,v=top+y-43+rd(sin(j*.47-t*4+x)*j/10);
        R(u,v,1,3,'#3779bc');R(u,v+3,1,3,'#302a40');R(u,v+6,1,3,'#fff3de');
      }
    }
  }
  function tree(x,y,ice){
    R(x-2,y-34,4,38,'#55364c');
    for(let i=0;i<3;i++){
      const u=y-i*10;
      PG([[x-14+i*2,u-7],[x,u-31],[x+14-i*2,u-7]],i%2?pine:'#387367');
      if(ice)PG([[x-9+i,u-16],[x,u-31],[x+9-i,u-16]],snow);
    }
  }
  function glassHall(x,y){
    R(x,y-35,130,35,'#7fbac5');EB(x+40,y-68,50,48,'#b0e4e4');
    R(x+40,y-44,50,44,'#9ed4da');
    for(let j=0;j<=130;j+=10){
      const h=j>=40&&j<=90?44+rd(sqrt(625-(j-65)**2)):35;
      R(x+j,y-h,2,h,'#fff6db');R(x+j+2,y-h+2,2,h-3,'#c3ece6');
    }
    for(const h of [12,26,36])R(x-1,y-h,133,2,CREAM);
    R(x+55,y-23,21,23,pine);R(x+64,y-77,2,10,INK);
  }
  function backdrop(id,b,c,a,rng){
    if(id===47)return oldTown(rng);
    const y=112;
    R(0,y,600,68,b);
    for(let x=0;x<600;x+=30){
      if(id===17||id===19){
        tree(x+12,y+rng.i(-3,4),id===19);
      }else{
        const h=rng.i(28,id===33?106:68);
        R(x,y-h,29,h,b);R(x+2,y-h+1,24,2,c);
        for(let j=8;j<h;j+=8)for(let i=4;i<26;i+=7)if(rng.chance(.42))R(x+i,y-h+j,4,3,rng.chance(.5)?c:a);
      }
    }
    if(id===9){
      R(0,y-4,600,72,'#46718c');
      for(let i=0;i<90;i++)R(rng.i(0,590),rng.i(y,168),rng.i(2,10),1,'#76a3b4');
      for(let x=0;x<600;x+=300){
        let last=y;
        for(let j=0;j<=300;j+=10){
          const h=y-rd(86*sin(j*PI/300));
          if(j){L(x+j-10,last,x+j,h,b,5);L(x+j-10,last+10,x+j,h+10,c,3);L(x+j-10,last,x+j,h+10,c,2)}
          if(j%30===0)R(x+j,h,2,y-h,b);last=h;
        }
        R(x,y-10,300,7,'#273e57');R(x,y-11,300,2,'#97a6b3');
        for(const u of [x,x+281]){
          R(u,y-45,19,50,'#8c8990');R(u+14,y-45,5,50,'#676677');R(u,y-48,19,5,'#afa9a3');
          for(let k=3;k<16;k+=5)R(u+k,y-40,2,7,'#454657');
        }
      }
    }else if(id===17){
      for(const x of [50,347])glassHall(x,y);
      R(0,y-2,600,2,'#415a58');R(0,y,600,70,'#508d9a');
      for(const x of [50,347])for(let j=0;j<16;j++)R(x+3+j*8,y+2,4,rng.i(3,16),'#87c2c3');for(let i=0;i<100;i++)R(rng.i(0,590),rng.i(y,178),9,1,glass);
      for(const x of [250,542])sail(x,y+17,'#ffc862');
    }else if(id===19||id===42){
      if(id===19)for(const x of [40,242,476])winterLodge(x,y);
      for(let x=0;x<600;x+=75){
        R(x,y-61,3,67,INK);R(x,y-59,75,1,INK);
        if(id===42){truss(x,y-68,75,7,c);R(x,y-69,75,2,a);R(x+30,y-59,1,11,b);R(x+25,y-48,12,5,a)}
      }
      R(0,y,600,5,INK);R(0,y+1,600,1,CREAM);
      if(id===42)for(let x=0;x<600;x+=150){
        for(const d of [5,25])R(x+22+d,y-61,2,11,INK);
        R(x+22,y-51,32,16,INK);R(x+23,y-50,30,14,'#514054');txt('0'+(x/150+1),x+38,y-46,GOLD,1,.5);
      }
      if(id===19)for(let x=0;x<600;x+=75){
        L(x,y-59,x+37,y-54,'#635076');L(x+37,y-54,x+75,y-59,'#635076');
        for(let j=0;j<7;j++)EB(x+6+j*10,y-58+rd(5-abs(j-3)*1.3),4,5,[GOLD,glass,'#ff7890'][j%3]);
      }
    }else if(id===32){
      for(const x of [25,325]){
        R(x+42,y-48,92,48,'#4e455e');
        R(x+61,y-52,36,6,c);R(x+74,y-58,9,6,c);R(x+43,y-40,79,5,b);
        for(let j=0;j<5;j++)R(x+50+j*13,y-37,6,37,c);
        R(x+43,y-46,79,9,c);R(x+38,y-47,88,3,b);R(x+41,y-49,83,2,a);
      }
      R(0,y,600,97,'#564960');
      for(let j=0;j<600;j+=24){
        R(j,y+2,22,34,'#695269');R(j,y+2,22,2,'#a07881');
        for(let v=8;v<32;v+=8)for(let k=3;k<20;k+=6)R(j+k,y+v,4,5,rng.chance(.23)?'#f4b982':'#43384e');
      }
    }else if(id===33){
      for(let x=6;x<590;x+=60){
        const p=x%120===6?'#ff45a6':a,yy=rng.i(22,52);
        R(x+6,yy+46,4,112-yy-46,b);R(x,yy,17,46,p);R(x+1,yy+1,15,44,INK);
        for(let k=0;k<3;k++){R(x+4,yy+5+k*13,9,7,p);R(x+6,yy+7+k*13,5,3,INK);R(x+8,yy+3+k*13,1,11,p)}
      }
    }else if(id===34){
      for(let x=0;x<600;x+=60){
        R(x+4,y-26,52,40,'#7c4543');R(x+9,y-18,41,24,INK);
        PG([[x,y-20],[x+13,y-39],[x+47,y-39],[x+60,y-20]],x%120?red:'#2ba488');
        R(x,y-21,60,3,a);for(let j=8;j<58;j+=14)EB(x+j,y-17,6,8,'#ffaa44');
      }
      R(0,y+1,600,67,'#377778');
      for(let x=0;x<600;x+=15)R(x,y+3,3,20,'#603e41');
      for(let x=0;x<600;x+=60)R(x+2,y,56,4,'#936246');
    }else if(id===35){
      for(const x of [36,236,436]){
        truss(x,y-89,114,7,a);R(x+26,y-82,5,86,a);L(x+30,y-80,x+59,y,a,3);
        R(x+91,y-82,1,35,INK);R(x+72,y-47,40,17,red);for(let j=0;j<40;j+=4)R(x+72+j,y-46,2,15,'#ab4545');
        R(x-36,y-4,200,5,'#424c63');R(x-36,y+1,200,67,'#34678a');sail(x+12,y+13,CREAM);
      }
    }
  }
  function deck(id,c,b,a,{w,hh,rb,rng}){
    if(rb.tag==='g'){
      PG([[0,0],[w,0],[w-9,15],[9,15]],b);
      PG([[2,2],[w-2,2],[w-8,11],[8,11]],c);
      R(4,5,w-8,2,a);
      for(let x=15;x<w-10;x+=22){EB(x,6,6,6,INK);EB(x+1,7,4,4,glass)}
    }else if(id===9||id===33||id===42){
      R(0,0,w,9,b);truss(0,8,w,12,c);
      for(let x=10;x<w;x+=74){R(x,20,7,hh,b);R(x,20,2,hh,c);L(x+4,47,x+30,20,c,3)}
      for(let x=0;x<w;x+=14)R(x,4,7,2,id===33?'#ff5dba':a);
    }else if(id===19){
      R(0,0,w,hh,b);R(0,0,w,26,c);R(0,4,w,10,'#bdedff');
      for(let x=5;x<w;x+=23){L(x,13,x+9,5,snow,2);L(x+5,13,x+14,5,snow)}
      for(let x=0;x<w;x+=7)R(x,25,7,rng.i(2,12),'#608bb9');
    }else if(id===32||id===47){
      R(0,0,w,hh,c);
      if(id===47){
        ashlar(0,0,w,hh,rng,true);
        R(0,2,w,7,'#4b3c56');R(0,2,w,3,'#c69c85');R(0,9,w,2,'#75607a');
        for(let x=8;x<w;x+=18){
          R(x,4,6,8,'#66526a');R(x,4,4,6,'#ac8d8e');R(x,5,1,5,'#dbc19e');
        }
        for(let x=32;x<w-14;x+=80){
          R(x-2,20,9,20,'#b69c98');R(x-1,20,7,18,'#55455e');
          R(x,21,4,16,'#2c243d');R(x-3,26,11,3,'#352941');
          R(x-4,39,13,2,'#c5a490');
        }
        R(0,43,w,hh,'#30234538');
      }else{
        wallGallery(w,hh,rng);
      }
    }else{
      R(0,0,w,10,b);
      for(let x=0;x<w;x+=9){R(x,1,8,6,c);P(x+3,5,INK)}
      for(let x=5;x<w;x+=38){R(x,10,6,hh,b);R(x,10,2,hh,c);L(x+5,24,x+20,10,b,3)}
    }
    R(0,0,w,2,id===19?snow:a);
  }
  function transit(id,camX,cy,c,b,a){
    const y=GY+44-180+112+rd(camY*.8), off=fl(viewX()*.48);
    if(id===32)berlinTrain(y-29);
    if(id===19||id===42){
      const tram=id===19, len=tram?80:92;
      const start=rd((t*(tram?39:65))%(W+len*(tram?2:4)))-len*(tram?1:3);
      for(let i=0;i<(tram?1:3);i++){
        const x=start+i*len;
        if(x>W||x+len<0)continue;
        R(x,y-6,len,4,INK);R(x,y-28,len-3,23,tram?red:'#734292');R(x,y-25,len-3,14,CREAM);
        R(x+2,y-30,len-7,3,b);R(x+4,y-10,len-9,1,tram?'#ffad74':'#bb8fc2');
        for(let j=4;j<len-10;j+=11){R(x+j,y-24,9,10,INK);R(x+j+1,y-23,7,7,'#ffcf83')}
        for(const u of [7,len-18])EB(x+u,y-8,8,8,INK);
        if(tram){L(x+32,y-30,x+44,y-46,INK,2);L(x+44,y-46,x+34,y-59,INK,2)}
      }
      if(tram)for(let i=0;i<(richArt()?54:16);i++)R((i*73+W-(off%W)+sin(t+i)*4+5)%W,(i*31+t*17)%H,2,2,snow);
    }
    if([9,17,34,35].includes(id))RK.agua(GY+cy+2,id===34?'#267976':'#296e92',glass,snow,camX);
    if(id===33){
      for(let x=-(off%150);x<W;x+=150){
        for(const dx of [6,54]){R(x+dx,y-60,4,63,'#41396a');R(x+dx,y-60,1,63,'#9a5a9c')}
        R(x,y-88,64,31,'#fc54bb');R(x+2,y-86,60,27,INK);
        for(let i=0;i<11;i++){const h=rd(11+8*sin(i*.8+4*t));R(x+6+i*5,y-62-h,3,h,i%2?a:'#f069cb')}
      }
    }
    if(id===34){
      for(let x=-(off%120);x<W;x+=120){
        R(x,y-76,3,79,'#6f4141');R(x+1,y-76,1,79,'#e4a158');
        L(x,y-74,x+60,y-65,INK);L(x+60,y-65,x+120,y-74,INK);
        for(let j=0;j<4;j++){const xx=x+15+j*30,yy=y-64-rd(abs(j-1.5)*4.5);R(xx,yy-4,1,5,INK);EB(xx-4,yy,9,12,red);R(xx-1,yy,3,11,GOLD);R(xx,yy+11,1,4,red)}
      }
    }
  }
  for(const [id,name,sign,c,b,a,back,h0,steps] of routes){
    const key='via'+id, boat=id===34||id===35, neon=id===33, park=id===17;
    const prop=(kind,w,h,fn,pl=[])=>{
      ROOF_PROPS[key+kind]=()=>({pl,cv:S(w,h,fn)});
      return key+kind;
    };
    function stand(w,h){
      for(const x of [3,w-6])R(x,0,3,h,b);
      if(id===34){
        for(let x=0;x<w;x+=5)R(x,0,5,7,x%2?red:CREAM);
        R(0,h-8,w,8,c);
        for(let j=0;j<7;j++)EB(1+j*4,h-12-j%2*2,5,5,[GOLD,red,'#8bcc41'][j%3]);
      }else if(park){
        R(0,0,w,9,glass);for(let x=0;x<w;x+=6)R(x,0,2,9,CREAM);
        R(0,8,w,2,CREAM);R(1,h-4,w-2,4,pine);
        for(let x=3;x<w;x+=4)EB(x,h-6,3,4,red);
      }else if(id===47){
        R(2,0,w-4,h,c);R(0,3,w,2,b);R(10,10,11,h-10,b);R(13,9,5,10,INK);
      }else if(id===9||id===42){
        truss(0,0,w,8,c);L(4,h-1,w-5,8,b,2);L(4,8,w-5,h-1,b,2);
      }else{
        R(0,0,w,16,b);R(1,1,w-2,14,c);
        if(id===35){for(let x=3;x<w;x+=4)R(x,2,2,12,b)}
        else if(id===19){R(0,0,w,4,snow);for(let x=2;x<w;x+=5)R(x,4,2,3+x%6,snow)}
        else {R(2,2,w-4,12,b);txt(neon?'MEOW':'MIAU',w/2,5,a,1,.5)}
      }
      R(0,0,w,2,a);
    }
    const hut=prop('hut',32,27,stand,[[0,32,27]]);
    const tower=prop('tower',42,47,(w,h)=>{
      R(6,0,30,47,b);R(8,2,26,43,c);
      if(id===35||id===42){for(let x=9;x<35;x+=5)R(x,2,2,42,b);R(7,25,28,20,'#be5035')}
      else if(id===9){truss(7,3,28,17,b);truss(7,27,28,16,b)}
      else if(id===47){for(let x=7;x<35;x+=7)R(x,2,3,5,b);R(19,10,4,10,b);R(14,30,14,17,b)}
      else if(id===34){for(let j=0;j<2;j++){R(6,5+j*23,30,16,b);for(let x=6;x<35;x+=5)R(x,2+j*23,5,7,x%2?CREAM:red);for(let x=7;x<34;x+=6)EB(x,15+j*23,5,6,GOLD)}}
      else {for(let x=10;x<34;x+=8){R(x,5,6,37,neon?'#ff6ed2':glass);R(x,13,6,3,b);R(x,34,6,3,b)}}
      R(5,0,32,2,a);R(0,25,42,4,b);R(0,25,42,2,a);
    },[[0,42,22],[6,36,47]]);
    const decor=prop('decor',14,25,()=>{
      R(6,3,2,22,b);R(3,23,8,2,b);
      if(id===47){
        R(6,0,2,24,INK);R(7,0,7,3,'#388ddd');R(7,3,7,3,INK);R(7,6,7,3,snow);
      }else if(id===35||id===9){R(7,0,7,7,red);R(7,2,7,2,snow)}
      else {R(2,1,10,10,b);R(3,2,8,8,id===34?red:a);R(6,3,2,6,CREAM);R(4,0,6,1,b)}
    });
    ROOF_PROPS[key+'exit']=()=>RK.salida({wall:c,line:b,cap:a,capS:c,frame:CREAM,door:b});
    RK.st13(key+'box',()=>{
      R(1,2,11,12,c);R(0,1,13,3,b);R(1,1,11,1,a);R(1,9,11,2,b);
      if(boat||park){for(let x=0;x<11;x+=4)EB(x,0,5,5,park?red:GOLD)}
      else {R(4,4,5,5,b);R(6,4,1,3,a);P(6,8,a)}
    });
    RK.st20(key+'barrier',()=>{
      R(1,1,18,12,b);R(0,0,20,3,a);R(2,4,16,6,c);
      for(let x=3;x<16;x+=5)L(x,9,x+3,4,a,2);
    });
    if(id===19)RK.barra('iceGate',(w,h)=>{
      RK.postes('#425983',b,h);
      R(1,1,36,11,red);R(0,0,38,3,snow);
      for(let x=4;x<34;x+=8){L(x,5,x+3,8,snow,2);L(x+3,8,x+6,5,snow,2)}
    });
    roofCity(id,{st:key,entry:'pasillo',p:.6,secs:26,say:name+' ↓',h0,back,lit:a},{
      stops:true,open:1,noFar:neon||id===47||id===32||park,ice:id===19,bob:boat?2.5:0,
      pas:pasGen(sign,c,a,b),pHigh:.38,pDeco:.6,deco:[decor],
      high:['soga','tanque','palomar','andamio'],statics:id===19?['cable','aire','cajas']:['chim','aire','cajas'],enemies:['palomas','gato','rata'],
      cajas:[key+'box',key+'barrier'],hz:{cablePelado:id===19?'iceGate':'cablePelado',chimenea:key+'box',aireTecho:key+'barrier',vapor:key+'box'},
      pr:{caseta:hut,palomar:hut,andamio:hut,tanque:tower,salida:key+'exit'},
      hs:{flat:1,min:boat?7:6,max:boat?10:h0+26,steps,noGapRope:boat,
        len(n,sp){
          if(boat&&n%3!==0)return {len:max(100,sp*1.45),tag:'g'};
          return max(248,sp*(id===19?4.3:3.3))+rand()*110;
        }},
      rope:(w,h,top,ha,hb)=>draw(w,h,()=>{
        R(0,0,3,top-ha+1,b);R(w-3,0,3,top-hb+1,b);R(0,0,w,4,c);R(0,0,w,1,a);
        if(id===9||id===35||id===42)truss(0,2,w,6,b);
        else for(let x=5;x<w-4;x+=8)R(x,2,3,4,id===19?snow:neon?'#ef54c8':b);
      }),
      canvas:cfg=>deck(id,c,b,a,cfg),
      back:{cvW:600,cvH:id===32?209:180,par:.48,motion:id===47?pennants:id===32?(x,y)=>berlinSky(x,y):null,draw:(_,__,rng)=>backdrop(id,back,c,a,rng)},
      under:(x,y)=>transit(id,x,y,c,back,a)
    });
  }
}
