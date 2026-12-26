'use strict';
// Población de referencia, superficie redondeada, año y fuente por destino.
const census = [[1431419,828,2026,"Kyoto"],[2047602,105,2026,"Paris"],[9801536,606,2023,"Cairo"],[8804190,1224,2020,"New_York_City"],[15480,91,2021,"Santorini"],[9209944,1485,2020,"Mexico_City"],[2745062,1287,2026,"Rome"],[658236,100,2025,"Lisbon"],[3121707,206,2022,"Buenos_Aires"],[5638830,12368,2025,"Sydney"],[4772846,2461,2022,"Cape_Town"],[21893095,16411,2020,"Beijing"],[13010112,2562,2021,"Moscow"],[1505250,576,2022,"Córdoba,_Argentina"],[6730729,1221,2025,"Rio_de_Janeiro"],[442241,145,2020,"Miami"],[873965,601,2020,"San_Francisco"],[3472900,606,2025,"Madrid"],[1717247,101,2026,"Barcelona"],[2794356,631,2021,"Toronto"],[946447,219,2026,"Amsterdam"],[14254039,2194,2025,"Tokyo"],[294029,465,2024,"Bergen"],[2137847,728,2022,"Havana"],[1304379,999,2020,"Dallas"],[3596999,891,2022,"Berlin"],[9579449,605,2026,"Seoul"],[8305218,1569,2010,"Bangkok"],[1568800,606,2026,"Auckland"],[361625,102,2026,"Florence"],[9122909,1572,2025,"London"],[1429505,28311,2026,"Hawaii"],[3898747,1291,2020,"Los_Angeles"],[6269384,641,2017,"Santiago"],[428450,385,2017,"Cusco"],[12442373,603,2011,"Mumbai"],[643452,39,2021,"Athens"],[249385,416,2026,"Venice"],[15382791,2577,2025,"Istanbul"],[4945000,1491,2025,"Dubai"],[452563,159,2026,"Tallinn"]];
const milestones = [1,3,5,10,15,20,30];
const atlasRows = `🇯🇵|Asia|Japonés|El río Kamo cruza esta ciudad rodeada de montañas.|En Fushimi Inari podés caminar bajo túneles de puertas rojas llamadas torii.|Fue capital imperial desde 794. La pagoda de Yasaka tiene cinco pisos.|Los dulces de arroz llamados yatsuhashi pueden llevar canela.|La escritora Murasaki Shikibu retrató la vida de la corte en La historia de Genji.|En el castillo Nijō hay pisos que suenan como pájaros al pisarlos.
🇫🇷|Europa|Francés|El Sena divide la ciudad en dos orillas.|Los puestos verdes junto al río son librerías al aire libre.|La Torre Eiffel se levantó para la Exposición Universal de 1889.|En las panaderías buscá un pain au chocolat, una masa con barritas de chocolate.|Marie Curie investigó la radiactividad en París y ganó dos Nobel.|En verano el hierro de la torre se dilata y la hace crecer unos centímetros.
🇪🇬|África|Árabe|La ciudad está a orillas del Nilo, cerca de su delta.|En medio del río hay islas habitadas, como Gezira.|Al otro lado del Nilo, en Guiza, está la Gran Pirámide de Keops.|El koshari mezcla arroz, lentejas, pasta y cebolla crocante.|El escritor cairota Naguib Mahfuz ganó el Nobel de Literatura.|La Gran Pirámide es la única de las siete maravillas antiguas que sigue en pie.
🇺🇸|América|Inglés|El río Hudson bordea la isla de Manhattan.|Un ferry gratuito conecta Manhattan con Staten Island.|El Empire State abrió en 1931 y es un ejemplo de estilo art déco.|Un bagel se hierve antes de hornearse.|La cantante Alicia Keys nació en Manhattan.|La Estatua de la Libertad es verde porque su cobre reaccionó con el aire y la humedad.
🇬🇷|Europa|Griego|Estas islas volcánicas están en el mar Egeo.|Hay playas con arena negra de origen volcánico.|Una erupción cubrió de ceniza la antigua ciudad de Akrotiri y preservó sus casas.|La fava local es un puré de legumbres amarillas.|El arqueólogo Spyridon Marinatos dirigió las excavaciones de Akrotiri.|Los viñateros enrollan las vides como canastos para proteger las uvas del viento.
🇲🇽|América|Español|Está en un valle a más de 2.000 metros sobre el mar.|En Xochimilco hay huertas rodeadas por canales llamadas chinampas.|La antigua Tenochtitlan se levantó sobre islotes del lago de Texcoco.|En los puestos venden esquites, granos de maíz con limón y otros sabores.|Frida Kahlo pintó en la Casa Azul de Coyoacán.|El ajolote de Xochimilco puede regenerar una pata entera.
🇮🇹|Europa|Italiano|El río Tíber atraviesa la capital de Italia.|Dentro de la ciudad hay otro país, el Vaticano.|El Coliseo se inauguró en el año 80 con grandes espectáculos.|La pasta cacio e pepe combina queso pecorino y pimienta negra.|Miguel Ángel pintó el techo de la Capilla Sixtina en el Vaticano.|El techo del Panteón tiene un agujero abierto al cielo. Si llueve, entra agua.
🇵🇹|Europa|Portugués|La capital está donde el Tajo se ensancha antes del Atlántico.|Los tranvías amarillos trepan por calles muy empinadas.|La Torre de Belém se construyó para defender la entrada al puerto.|Los pasteles de nata tienen hojaldre y crema horneada.|El poeta Fernando Pessoa nació aquí y firmó con varios nombres.|En la plaza del Rossio, piedras claras y oscuras hacen que el piso parezca un mar de olas.
🇦🇷|América|Español|La capital argentina mira al Río de la Plata.|La calle Caminito está llena de casas de colores.|La Casa Rosada es la sede del gobierno nacional frente a la Plaza de Mayo.|En las pizzerías se puede comer una porción de fainá encima de la pizza.|Astor Piazzolla llevó el tango a nuevos sonidos con su bandoneón.|La línea A del subte abrió en 1913. Fue la primera de América Latina.
🇦🇺|Oceanía|Inglés|La ciudad creció junto a una enorme bahía del Pacífico.|Hay ferris amarillos y verdes que funcionan como colectivos acuáticos.|La Ópera abrió en 1973 y sus techos parecen velas.|En las panaderías hay pequeños pasteles de carne llamados meat pies.|El arquitecto danés Jørn Utzon diseñó la Ópera.|Las curvas del techo de la Ópera salen de una misma esfera imaginaria.
🇿🇦|África|Afrikáans, inglés y xhosa|La montaña de la Mesa se eleva junto a la costa atlántica.|Hay pingüinos africanos en la playa de Boulders.|En Robben Island estuvo preso Nelson Mandela durante 18 años.|El bobotie lleva carne especiada y una capa de huevo.|Desmond Tutu fue arzobispo de la ciudad y luchó contra el apartheid.|A la nube que cubre la cima plana de la montaña le dicen el mantel.
🇨🇳|Asia|Chino mandarín|La capital está al norte de la gran llanura china.|Los callejones tradicionales se llaman hutongs.|La Ciudad Prohibida fue hogar de emperadores durante casi cinco siglos.|El pato laqueado se sirve con finas tortitas.|El escritor Lao She contó historias de los barrios de Pekín.|La ciudad recibió los Juegos Olímpicos de verano en 2008 y los de invierno en 2022.
🇷🇺|Europa|Ruso|El río Moscova dibuja curvas por la capital.|Algunas estaciones de metro tienen lámparas de araña y mosaicos.|Las cúpulas de San Basilio se alzan en la Plaza Roja desde el siglo XVI.|Los blinis son panqueques finitos que pueden ser dulces o salados.|El novelista Fiódor Dostoievski nació en la ciudad.|En el Kremlin hay una campana de unas 200 toneladas que nunca llegó a sonar.
🇦🇷|América|Español|El río Suquía atraviesa la ciudad al este de las Sierras Chicas.|La Cañada es un arroyo encauzado entre muros de piedra.|El Arco de Córdoba recibe a quienes llegan por la antigua ruta a Rosario.|El choripán cordobés tiene hasta su propio festival.|Leonor Marzano marcó el ritmo del cuarteto con su piano.|La universidad nació en 1613. Es la más antigua de la Argentina.
🇧🇷|América|Portugués|La bahía de Guanabara se abre al Atlántico.|Al Pan de Azúcar se puede subir en teleférico.|Los Arcos de Lapa eran un acueducto y después recibieron las vías del tranvía.|En la playa se vende mate helado con galletitas de almidón.|El músico Tom Jobim compuso la melodía de Garota de Ipanema.|El bosque de Tijuca fue replantado en parte sobre antiguas fincas de café.
🇺🇸|América|Inglés y español|La bahía de Biscayne separa la ciudad de Miami Beach.|En la Pequeña Habana hay un parque donde se juega al dominó.|Miami Beach conserva hoteles art déco de colores pastel.|El sándwich cubano lleva cerdo, jamón, queso y pepinillos.|La cantante Gloria Estefan creció en Miami.|Los manatíes pueden nadar por los canales de la ciudad.
🇺🇸|América|Inglés|Ocupa una península entre el Pacífico y una bahía.|Los tranvías históricos se enganchan a un cable que corre bajo la calle.|El Golden Gate se abrió en 1937 y su color se llama naranja internacional.|La masa madre les da un sabor ácido a los panes locales.|La fotógrafa Dorothea Lange abrió aquí su estudio.|En el muelle 39 los lobos marinos se adueñaron de varias plataformas.
🇪🇸|Europa|Español|El Manzanares recorre la capital, en la meseta central.|En la Puerta del Sol está el kilómetro cero de las carreteras radiales.|La Puerta de Alcalá se inauguró en 1778.|El bocadillo de calamares es un clásico de la Plaza Mayor.|Diego Velázquez pintó Las meninas en la corte de Madrid.|En el Retiro hay un palacio de cristal que nació como invernadero.
🇪🇸|Europa|Catalán y español|La ciudad está entre la sierra de Collserola y el Mediterráneo.|Las esquinas recortadas del Eixample hacen cruces de ocho lados.|En 1882 empezó la construcción de la Sagrada Família.|Para hacer pa amb tomàquet se frota tomate maduro sobre pan.|Antoni Gaudí diseñó las casas Batlló y Milà.|El techo de la Casa Batlló parece el lomo de un dragón con escamas.
🇨🇦|América|Inglés|Se asoma al lago Ontario, uno de los cinco Grandes Lagos.|Hay un barrio de islas al que se llega en ferry.|La Torre CN abrió en 1976 para transmitir señales de radio y televisión.|En Kensington Market se mezclan cocinas de muchos países.|La escritora Margaret Atwood pasó parte de su infancia aquí.|El sistema PATH conecta edificios del centro por kilómetros de pasillos subterráneos.
🇳🇱|Europa|Neerlandés|El río Amstel llega a una red de canales.|Hay casas flotantes amarradas a los canales.|El anillo de canales se extendió en el siglo XVII.|Los stroopwafels son dos capas finas de masa con jarabe en el medio.|Rembrandt pintó aquí La ronda de noche.|Los ganchos de las fachadas sirven para subir muebles por las ventanas.
🇯🇵|Asia|Japonés|La metrópolis se abre a una bahía en la isla de Honshu.|En el cruce de Shibuya se puede caminar en diagonal.|La ciudad se llamaba Edo hasta 1868.|El sushi estilo Edomae nació cerca de la bahía.|El artista Hokusai, autor de La gran ola, nació en Edo.|Tokio administra las islas Ogasawara, a unos mil kilómetros del centro.
🇳🇴|Europa|Noruego|Está en la costa oeste de Noruega, entre montañas y fiordos.|Un funicular sube al monte Fløyen.|Los mercaderes de la Liga Hanseática usaban los almacenes de Bryggen.|En el puerto se prepara sopa cremosa de pescado.|El compositor Edvard Grieg nació en la ciudad.|Cada invierno se arma una ciudad en miniatura de pan de jengibre.
🇨🇺|América|Español|La capital de Cuba está en la costa norte de la isla.|El Malecón es un gran paseo junto al mar.|El castillo del Morro vigilaba la entrada a la bahía.|La ropa vieja es un plato de carne deshilachada con salsa.|La cantante Celia Cruz nació en La Habana.|A las nueve de la noche un cañonazo recuerda el antiguo cierre de las murallas.
🇺🇸|América|Inglés|El río Trinity atraviesa esta ciudad del norte de Texas.|En el centro hay esculturas de una manada de ganado de bronce.|La torre Reunion abrió en 1978, con una esfera en la punta.|La barbacoa texana cocina la carne lentamente con humo.|La cantante Erykah Badu nació en Dallas.|En el barrio de Deep Ellum hay un robot gigante de metal que parece caminar.
🇩🇪|Europa|Alemán|El río Spree pasa por la capital alemana.|En algunos semáforos el peatón lleva sombrero.|La Puerta de Brandeburgo quedó junto al muro que dividió la ciudad.|La currywurst combina salchicha, salsa de tomate y curry.|Albert Einstein vivió y trabajó en Berlín.|Un antiguo aeropuerto, Tempelhof, se convirtió en parque y se puede andar en bici por las pistas.
🇰🇷|Asia|Coreano|El río Han cruza la capital de Corea del Sur.|En las calles de Bukchon se conservan casas llamadas hanok.|El palacio Gyeongbokgung se fundó en 1395.|El tteokbokki combina pastelitos de arroz con salsa picante.|El rey Sejong impulsó la creación del alfabeto coreano.|El arroyo Cheonggyecheon estuvo tapado por una autopista y hoy vuelve a correr a cielo abierto.
🇹🇭|Asia|Tailandés|El río Chao Phraya serpentea por la ciudad.|Los barcos de pasajeros paran en muelles como si fueran colectivos.|El templo de Wat Arun tiene una torre decorada con porcelana.|El arroz pegajoso con mango lleva leche de coco.|El rey Rama I estableció aquí su capital en 1782.|En tailandés se la conoce como Krung Thep, una versión corta de un nombre ceremonial larguísimo.
🇳🇿|Oceanía|Inglés y maorí|Se extiende entre los puertos de Waitematā y Manukau.|La ciudad está sobre un campo con más de 50 volcanes.|La Sky Tower abrió en 1997 y mide 328 metros.|El hāngī maorí cocina alimentos en un horno bajo tierra.|Edmund Hillary, uno de los primeros en llegar a la cima del Everest, nació aquí.|La isla volcánica de Rangitoto apareció hace apenas unos 600 años.
🇮🇹|Europa|Italiano|El río Arno cruza esta ciudad de la Toscana.|En el Ponte Vecchio hay joyerías a ambos lados.|Brunelleschi levantó la enorme cúpula del Duomo con dos capas.|La ribollita es una sopa espesa con pan y verduras.|Leonardo da Vinci aprendió en el taller florentino de Verrocchio.|Por encima de las tiendas del Ponte Vecchio pasa un corredor que usaban los Médici.
🇬🇧|Europa|Inglés|El Támesis cruza la capital británica.|Big Ben es el apodo de la gran campana de la torre.|El Puente de la Torre se inauguró en 1894 y se abre para los barcos.|El fish and chips combina pescado rebozado y papas fritas.|William Shakespeare fue actor y autor en el teatro Globe.|El primer tren subterráneo de la ciudad funcionaba a vapor.
🇺🇸|Oceanía|Hawaiano e inglés|Este estado de EE. UU. es un archipiélago en el Pacífico.|Las islas crecieron gracias a volcanes submarinos.|El Kīlauea está en la isla de Hawái, la más grande del estado.|El poi se hace machacando la raíz cocida de taro.|Duke Kahanamoku, campeón olímpico de natación, difundió el surf por el mundo.|El Mauna Kea supera los 10.000 metros si se mide desde su base submarina.
🇺🇸|América|Inglés y español|Se extiende entre montañas y la costa del Pacífico.|El cartel de Hollywood originalmente decía Hollywoodland.|El edificio de Capitol Records parece una pila de discos.|En los puestos de tacos se mezclan muchas tradiciones de México.|La astronauta Sally Ride nació en Los Ángeles.|En los pozos de asfalto de La Brea se encontraron huesos de tigres dientes de sable.
🇨🇱|América|Español|El río Mapocho cruza la ciudad al pie de los Andes.|En días despejados se ven las cumbres nevadas desde el centro.|Pedro de Valdivia fundó la ciudad en 1541 junto al cerro Santa Lucía.|El mote con huesillos es una bebida con trigo y duraznos secos.|Pablo Neruda tuvo una casa llamada La Chascona en el barrio Bellavista.|Un funicular y un teleférico permiten recorrer el cerro San Cristóbal desde el aire y desde la ladera.
🇵🇪|América|Español y quechua|Esta ciudad de los Andes está a unos 3.400 metros de altura.|En la calle Hatun Rumiyoc hay una piedra de doce ángulos.|Fue capital del Imperio inca. Machu Picchu está en la misma región.|El choclo con queso combina granos grandes de maíz con queso fresco.|El Inca Garcilaso de la Vega nació aquí y escribió sobre el mundo inca.|En junio se celebra el Inti Raymi, la fiesta del Sol, cerca del solsticio de invierno.
🇮🇳|Asia|Maratí, hindi e inglés|La ciudad mira al mar Arábigo en la costa oeste de la India.|Varias islas se unieron ganando terreno al mar.|El arco de la Puerta de la India se terminó en 1924.|El vada pav es un pan con una croqueta de papa especiada.|El jugador de críquet Sachin Tendulkar nació en la ciudad.|Los dabbawalas reparten almuerzos caseros usando trenes, bicis y marcas en las viandas.
🇬🇷|Europa|Griego|La capital está en la región de Ática, cerca del mar Egeo.|La palabra acrópolis significa ciudad alta.|El Partenón fue dedicado a Atenea en el siglo V antes de Cristo.|En los puestos se vende koulouri, un aro de pan con sésamo.|El filósofo Sócrates conversaba con los vecinos en las plazas.|En 1896 se celebraron aquí los primeros Juegos Olímpicos modernos.
🇮🇹|Europa|Italiano|El centro histórico ocupa islas de una laguna del Adriático.|Los colectivos acuáticos se llaman vaporetti.|El puente de Rialto cruza el Gran Canal con un solo arco de piedra.|Los cicchetti son pequeños bocados que se sirven en bares.|Antonio Vivaldi, compositor de Las cuatro estaciones, nació aquí.|Las góndolas son asimétricas para compensar que se rema de un solo lado.
🇹🇷|Europa y Asia|Turco|El estrecho del Bósforo separa las dos orillas de la ciudad.|Podés pasar de Europa a Asia en un ferry urbano.|Santa Sofía se inauguró en el año 537 como iglesia bizantina.|El simit es un aro de pan cubierto de sésamo.|El arquitecto Sinan diseñó la mezquita de Süleymaniye.|El tren Marmaray conecta dos continentes por un túnel bajo el Bósforo.
🇦🇪|Asia|Árabe|La ciudad está entre el desierto y el golfo Pérsico.|Las abras son embarcaciones que cruzan la ría de Dubái.|El Burj Khalifa abrió en 2010 y mide 828 metros.|Los luqaimat son bolitas dulces fritas con jarabe.|La arquitecta Zaha Hadid diseñó aquí un edificio llamado The Opus.|En las casas tradicionales, las torres de viento dirigían aire fresco al interior.
🇪🇪|Europa|Estonio|La capital está a orillas del golfo de Finlandia.|Parte de la muralla medieval todavía rodea el casco viejo.|Las torres de Viru marcaban una entrada a la ciudad amurallada.|El pan oscuro de centeno acompaña muchas comidas.|El compositor Arvo Pärt estudió en el conservatorio de Tallin.|En el Festival de la Canción, miles de cantantes se reúnen en un mismo escenario.`.split('\n').map(s=>s.split('|'));
const atlasWorlds = {
24:['En órbita','La gravedad mantiene a los satélites dando vueltas alrededor de la Tierra.','La Estación Espacial Internacional da una vuelta en unos 90 minutos.','Desde allí se pueden ver unos 16 amaneceres en un día terrestre.'],
25:['Un jardín vivo','Los corales son animales diminutos llamados pólipos.','Muchos corales viven con algas que les dan alimento y color.','Una colonia puede formar un arrecife que sirve de refugio a miles de especies.'],
26:['Energía elástica','Al apretar un resorte guardás energía.','Cuando lo soltás, esa energía puede impulsar un objeto hacia arriba.','Una cama elástica también guarda energía al hundirse y te la devuelve al saltar.'],
27:['Hielo viajero','Un glaciar es una enorme masa de hielo que se mueve muy despacio.','Cuando un bloque se separa y flota en el mar se llama iceberg.','Cerca de nueve décimas partes de un iceberg quedan bajo el agua.'],
28:['Cocina de cristales','Los granitos de azúcar son cristales.','En agua caliente puede disolverse más azúcar que en agua fría.','Cuando el agua se evapora, el azúcar puede volver a formar cristales.'],
29:['Oídos en la oscuridad','Muchos murciélagos emiten sonidos demasiado agudos para nosotros.','Escuchan el eco que rebota en los objetos para ubicarlos.','Al acercarse a un insecto, aceleran los sonidos para seguirlo mejor.'],
30:['Dos Navidades','En diciembre es verano en Argentina e invierno en Noruega.','Las estaciones cambian porque el eje de la Tierra está inclinado.','En el extremo norte de Noruega hay días de diciembre en que el Sol no sale.'],
48:['Magia de espejos','La luz rebota en un espejo. A eso se lo llama reflexión.','Un periscopio usa dos espejos para mirar por encima de un obstáculo.','Un caleidoscopio repite la imagen de unas pocas piezas hasta crear una estrella de colores.'],
49:['Huellas gigantes','El estegosaurio vivió en el Jurásico y tenía placas en el lomo.','Sus patas traseras eran más largas que las delanteras.','El tiranosaurio vivió millones de años después. ¡Nunca se cruzaron!']
};
function itemOpen(t,i){
  const need=t===1?HAT_CITY[i]:t===4?CLOTH_CITY[i]:null;
  return need==null || [].concat(need).some(c=>save.visited.includes(c));
}
function shopCounts(){
  const fits=price=>price>0 && price<=save.money;
  const count=Array(8).fill(0);
  for(const t of [0,1,2,3,4,7]) count[t]=COSTS[t].filter((p,i)=>fits(p)&&itemOpen(t,i)&&!save.owned.includes(t+'-'+i)).length;
  const a=save.wear[0];
  count[5]=COATS[a].filter((_,i)=>fits(BREED_COST[i])&&!save.owned.includes('skin-'+a+'-'+i)).length;
  count[6]=POWERS.filter(([id,,prices])=>fits(prices[plv(id)])).length;
  const total=count.reduce((a,b)=>a+b,0);
  $('shop').classList.toggle('canPay',total>0);
  if($('store').hidden) return;
  $('afford').textContent = [total+' opciones a tu alcance',total+' affordable items',total+' opções acessíveis'][['es','en','pt'].indexOf(LANG)] || total+' opciones a tu alcance';
  if(total===1) $('afford').textContent= LANG==='es'?'1 opción a tu alcance':LANG==='pt'?'1 opção acessível':'1 affordable item';
  $('wallet').innerHTML=coinI+(+save.money||0);
  [...$('sect').children].forEach((b,k)=>b.classList.toggle('canPay',SECT[k][1].some(([t])=>count[t])));
  [...$('tabs').children].forEach((b,k)=>b.classList.toggle('canPay',count[SECT[sect][1][k][0]]>0));
}
const atlasIndex=i=>i<24?i:i-7;
const visitTotal=i=>save.visits[i] || (save.visited.includes(i)?1:0);
const atlasLevel=i=>milestones.filter(n=>visitTotal(i)>=n).length;
const atlasLabels=['🌍 Ubicación e idioma','👥 Población y superficie','💡 ¿Sabías que…?','🏛️ Historia','🍽️ Sabores y costumbres','⭐ Gente famosa','🏅 Secreto de oro'];
const scopeNames={4:'Municipio de Thira',9:'Gran Sídney',10:'Municipio metropolitano',11:'Municipio',21:'Metrópolis de Tokio',35:'Área urbana',37:'Gran Londres',38:'Estado de Hawái',40:'Gran Santiago',45:'Área urbana',46:'Área urbana',47:'Municipio'};
function cityFacts(i){
  const j=atlasIndex(i),[pop,area,year]=census[j],[flag,continent,language,geo,...more]=atlasRows[j];
  const num=n=>n.toLocaleString(localeTag());
  return [tr(TH[i].country+' · '+continent+' · '+language)+'. '+tr(geo),
    (scopeNames[i]||'Ciudad')+' · '+num(pop)+' habitantes ('+year+'). Superficie aproximada de '+num(area)+' km².',...more];
}
function atlasAwards(){
  const groups=new Map();
  for(const i of cityIds()){
    const region=atlasRows[atlasIndex(i)][1];
    for(const name of [TH[i].country,...region.split(' y ')]){
      if(!groups.has(name))groups.set(name,[]);
      groups.get(name).push(i);
    }
  }
  return [...groups].map(([name,ids])=>{
    const big=['Europa','Asia','América','Oceanía','África'].includes(name);
    return ['atlas-'+name,(big?'🌍 ':'🏅 ')+name,'Conseguí el sello de oro en cada destino de '+name+'.',ids.length,()=>ids.filter(i=>atlasLevel(i)===7).length,big?200:50];
  });
}
function atlasEl(type,content,cls){
  const el=document.createElement(type); if(cls)el.className=cls;
  if(content)el.textContent=content; return el;
}
function atlasButton(title,fn,cls=''){
  const b=atlasEl('button',title,cls);b.onclick=fn;return b;
}
function atlasSummary(){
  const ids=cityIds(),n=ids.reduce((s,i)=>s+atlasLevel(i),0),maxN=ids.length*7;
  const bar=atlasEl('section','','atlasBar');
  const meter=atlasEl('progress');meter.max=maxN;meter.value=n;
  bar.append(atlasEl('b','📚 '+n+' / '+maxN+' descubrimientos'),atlasEl('b','🏅 '+ids.filter(i=>atlasLevel(i)===7).length),meter,
    atlasEl('small',n?'Elegí un destino para abrir su ficha.':'Jugá una partida para conseguir tu primera ficha.'));
  bar.append(atlasEl('small','★ '+save.routes.length+' / '+Object.keys(ROOF_CITIES).length+' '+words280('rutas','routes','rotas')));
  $('stamps').append(bar);
}
function wireCity(card,i){
  const n=atlasLevel(i);
  card.classList.add('atlasCard'); card.tabIndex=0;card.setAttribute('role','button');
  card.append(atlasEl('b',(n===7?'🏅 ':'🐾 ')+visitTotal(i)+' · 📖 '+n+'/7'));
  card.onclick=()=>atlasDetail(i);
  card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}};
}
function secretNotes(i){
  const box=$('stamps'),wrap=atlasEl('section','','atlasSecret'),b=box.lastElementChild;
  wrap.append(b,atlasButton('📖 '+atlasWorlds[i][0]+' · '+min(3,atlasLevel(i))+'/3',()=>atlasDetail(i)));
  box.append(wrap);
}
function atlasArt(i){
  return cityPhoto(i,true); // foto grande, con el monumento entero al centro
}
function atlasDetail(i){
  const box=$('stamps'),outer=$('passportBook').querySelector('article'),outerPos=outer.scrollTop,pos=box.scrollTop,city=isCity(i),k=atlasIndex(i);
  const entries=city?cityFacts(i):atlasWorlds[i].slice(1),vis=visitTotal(i),level=min(entries.length,atlasLevel(i));
  const filters=city?{query:$('cityQuery')?.value,region:$('cityRegion')?.value}:null;
  bookTabs(city?0:3);box.className='reader';
  $('bookName').replaceChildren(city?travelFlag(i,.75):'✦',' '+TH[i].name);
  const back=atlasButton(city?'‹ Ciudades':'‹ Secretos',()=>{if(city)bookCities(filters);else bookSecrets();box.scrollTop=pos;outer.scrollTop=outerPos;});
  const playHere=atlasButton('Visitar ▶',()=>{$('passportBook').hidden=true;startMode('tour',i,false);},'gold');
  const row=atlasEl('section','','atlasActions');row.append(back,playHere);
  const paper=atlasEl('section','','paper');
  routeBadge(i,paper);
  paper.append(atlasArt(i),atlasEl('small',LM[i][0].n),atlasEl('h3',(level===7?'🏅 Sello de oro · ':'🐾 ')+vis+(vis===1?' visita':' visitas')+' · '+level+'/'+entries.length));
  entries.forEach((fact,j)=>{
    const unlocked=level>j,left=milestones[j]-vis;
    const tile=atlasEl('section','',unlocked?'fact':'fact closed');
    tile.append(atlasEl('b',(unlocked?'':'🔒 ')+(city?atlasLabels[j]:atlasWorlds[i][0]+' · '+(j+1))),
      atlasEl('p',unlocked?(city&&j===0?fact+" "+tr(capitalFact(i)).replace(/\.?$/,"."):fact):(left===1?'Falta 1 visita':'Faltan '+left+' visitas')+' · '+milestones[j]+' en total'));
    paper.append(tile);
  });
  if(city && level>=2){
    const link=atlasEl('a','Fuente de las cifras ↗');link.target='_blank';link.rel='noopener noreferrer';link.href='https://en.wikipedia.org/wiki/'+census[k][3];paper.append(link);
  }
  box.append(row,paper);box.scrollTop=0;outer.scrollTop=0;
}
