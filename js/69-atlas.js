'use strict';
// Población de referencia, superficie redondeada, año y fuente por destino.
const census = [[1431419,828,2026,"Kyoto"],[2047602,105,2026,"Paris"],[9801536,606,2023,"Cairo"],[8804190,1224,2020,"New_York_City"],[15480,91,2021,"Santorini"],[9209944,1485,2020,"Mexico_City"],[2745062,1287,2026,"Rome"],[658236,100,2025,"Lisbon"],[3121707,206,2022,"Buenos_Aires"],[5638830,12368,2025,"Sydney"],[4772846,2461,2022,"Cape_Town"],[21893095,16411,2020,"Beijing"],[13010112,2562,2021,"Moscow"],[1505250,576,2022,"Córdoba,_Argentina"],[6730729,1221,2025,"Rio_de_Janeiro"],[442241,145,2020,"Miami"],[873965,601,2020,"San_Francisco"],[3472900,606,2025,"Madrid"],[1717247,101,2026,"Barcelona"],[2794356,631,2021,"Toronto"],[946447,219,2026,"Amsterdam"],[14254039,2194,2025,"Tokyo"],[294029,465,2024,"Bergen"],[2137847,728,2022,"Havana"],[1304379,999,2020,"Dallas"],[3596999,891,2022,"Berlin"],[9579449,605,2026,"Seoul"],[8305218,1569,2010,"Bangkok"],[1568800,606,2026,"Auckland"],[361625,102,2026,"Florence"],[9122909,1572,2025,"London"],[1429505,28311,2026,"Hawaii"],[3898747,1291,2020,"Los_Angeles"],[6269384,641,2017,"Santiago"],[428450,385,2017,"Cusco"],[12442373,603,2011,"Mumbai"],[643452,39,2021,"Athens"],[249385,416,2026,"Venice"],[15382791,2577,2025,"Istanbul"],[4945000,1491,2025,"Dubai"],[452563,159,2026,"Tallinn"]];
const milestones = [1,3,5,10,15,20,30];
const atlasRows = `🇯🇵|Asia|Japonés|Fue la capital de Japón durante más de mil años y tiene más de mil templos.|En Fushimi Inari podés caminar bajo túneles de puertas rojas llamadas torii.|Nintendo nació aquí en 1889. ¡Al principio fabricaba cartas para jugar!|Cerca de aquí, en Uji, se cultiva uno de los tés matcha más famosos del mundo.|En el barrio de Gion se puede ver a las geishas, artistas de la música y la danza.|En el castillo Nijō hay pisos que suenan como pájaros al pisarlos.
🇫🇷|Europa|Francés|El río Sena cruza la ciudad y pasa junto a la Torre Eiffel.|Le dicen la Ciudad Luz. Fue una de las primeras en iluminar sus calles de noche.|La Torre Eiffel iba a durar solo 20 años. Se salvó porque servía de antena.|La baguette es tan querida que la Unesco declaró patrimonio cultural el arte de hacerla.|La Mona Lisa, de Leonardo da Vinci, está en el museo del Louvre.|En verano el hierro de la torre se dilata y la hace crecer unos centímetros.
🇪🇬|África|Árabe|Está a orillas del Nilo, uno de los ríos más largos del mundo.|Los antiguos egipcios adoraban a los gatos. ¡Hasta los convertían en momias!|Las pirámides de Guiza, al lado de la ciudad, tienen unos 4.500 años.|El koshari, un plato muy popular en Egipto, mezcla arroz, lentejas, pasta y cebolla crocante.|Tutankamón fue faraón cuando era un niño. Su máscara de oro es famosa en todo el mundo.|La Gran Pirámide es la única de las siete maravillas antiguas que sigue en pie.
🇺🇸|América|Inglés|Manhattan, su parte más famosa, es una isla.|Le dicen la ciudad que nunca duerme. ¡Hasta el metro anda toda la noche!|La Estatua de la Libertad fue un regalo de Francia.|La pizza se vende en porciones enormes y finitas. ¡Muchos la doblan al medio para comerla!|La cantante Lady Gaga nació en esta ciudad.|La Estatua de la Libertad es verde porque su cobre reaccionó con el aire y la humedad.
🇬🇷|Europa|Griego|Esta isla griega es lo que quedó de un enorme volcán.|En el pueblo de Oia la gente se junta a ver uno de los atardeceres más famosos del mundo.|Hace unos 3.600 años, una erupción gigante le dio su forma de medialuna.|Sus casas blancas reflejan el sol, y sus iglesias de cúpula azul salen en miles de postales.|Platón contó la leyenda de la Atlántida. Quizás se inspiró en el volcán de esta isla.|Es una isla griega con playas de arena negra y de arena roja, hechas por el volcán.
🇲🇽|América|Español|Está a más de 2.200 metros de altura, donde antes había un lago.|En Xochimilco se pasea por canales en barcas de colores llamadas trajineras.|Se construyó sobre Tenochtitlan, la capital de los aztecas.|Los aztecas ya tomaban chocolate. Era una bebida amarga y con espuma.|Frida Kahlo nació y pintó aquí, en una casa azul que hoy es un museo.|El ajolote de Xochimilco puede regenerar una pata entera.
🇮🇹|Europa|Italiano|Le dicen la Ciudad Eterna y la cruza el río Tíber.|Adentro de la ciudad hay otro país, el Vaticano. ¡Es el más chico del mundo!|En el Coliseo peleaban los gladiadores ante unas 50.000 personas.|La pasta carbonara es típica de aquí y lleva huevo, queso y cerdo curado.|Miguel Ángel pintó el techo de la Capilla Sixtina en el Vaticano.|La gente tira una moneda a la Fontana di Trevi para volver algún día.
🇵🇹|Europa|Portugués|Es la capital de Portugal y está donde el río Tajo llega al Atlántico.|Los tranvías amarillos trepan por calles muy empinadas.|De aquí salió Vasco da Gama, el primer europeo que llegó a la India por mar.|Los pasteles de nata tienen hojaldre y crema horneada.|Cristiano Ronaldo empezó como futbolista profesional en un club de esta ciudad.|Tiene un puente rojo que se parece mucho al Golden Gate.
🇦🇷|América|Español|Está junto al Río de la Plata, uno de los más anchos del mundo.|La calle Caminito está llena de casas de colores.|El tango nació hace más de cien años en los barrios junto al Río de la Plata.|La pizza de la avenida Corrientes tiene masa alta y muchísimo queso. ¡Algunos la comen de pie!|Diego Maradona jugó en Boca Juniors, en un estadio que llaman la Bombonera.|La avenida 9 de Julio es una de las más anchas del mundo.
🇦🇺|Oceanía|Inglés|Es la ciudad más poblada de Australia, pero la capital es Canberra.|En Bondi, una de las playas más famosas de Australia, se hace surf todo el año.|El techo de la Ópera parece un barco con las velas abiertas. Abrió en 1973.|La Vegemite es una pasta oscura y muy salada que los australianos untan en las tostadas.|El actor Hugh Jackman nació en esta ciudad.|En Año Nuevo, los fuegos artificiales salen del puente, al lado de la famosa Ópera.
🇿🇦|África|Afrikáans, inglés y xhosa|La montaña de la Mesa tiene la cima plana, como una mesa gigante.|Hay pingüinos africanos en la playa de Boulders.|Nelson Mandela estuvo 18 años preso en una isla cercana. Después fue presidente de Sudáfrica.|El asado sudafricano se llama braai y es una fiesta con familia y amigos.|El médico Christiaan Barnard hizo aquí el primer trasplante de corazón entre personas, en 1967.|A la nube que cubre la cima plana de la montaña le dicen el mantel.
🇨🇳|Asia|Chino mandarín|Es la capital de China, uno de los dos países con más habitantes del mundo.|La Gran Muralla pasa cerca de la ciudad y se puede caminar por arriba.|En la Ciudad Prohibida vivían los emperadores. La gente común no podía entrar.|El pato laqueado, de piel crocante, es el plato más famoso de la ciudad.|Puyi se convirtió en emperador a los dos años. Fue el último de China.|Fue la primera ciudad en recibir Juegos Olímpicos de verano y también de invierno.
🇷🇺|Europa|Ruso|Es la capital de Rusia, el país más grande del mundo.|Su metro parece un palacio. Hay estaciones con mosaicos y lámparas de araña.|La catedral de San Basilio, con sus cúpulas de colores, está en la Plaza Roja.|Los blinis son panqueques finitos que pueden ser dulces o salados.|El ruso Yuri Gagarin fue la primera persona en viajar al espacio. Aquí lo recibieron como un héroe.|En el Kremlin hay una campana de unas 200 toneladas que nunca llegó a sonar.
🇦🇷|América|Español|Está casi en el centro de la Argentina, cerca de las sierras.|Le dicen la Docta porque tiene la universidad más antigua de la Argentina.|En esta ciudad argentina, los jesuitas dejaron edificios que hoy son Patrimonio de la Humanidad.|Aquí muchos alfajores llevan dulce de fruta en vez de dulce de leche.|La Mona Jiménez es el ídolo del cuarteto, la música más bailada de la ciudad.|En la Argentina todos reconocen su tonada. ¡Parece que cantaran al hablar!
🇧🇷|América|Portugués|Está entre montañas y playas, y fue la capital de Brasil hasta 1960.|Copacabana e Ipanema son dos de las playas más famosas del mundo.|El Cristo Redentor mide 30 metros y abre los brazos sobre la ciudad desde 1931.|El açaí es una fruta morada del Amazonas. En la playa se come helado y en tazón.|El futbolista Pelé hizo su gol número mil en el estadio Maracaná.|Su carnaval, con samba y carrozas gigantes, es el más famoso del mundo.
🇺🇸|América|Inglés y español|Está en Florida, y mucha gente habla español además de inglés.|Cerca están los Everglades, donde viven caimanes y también cocodrilos.|En la Pequeña Habana viven muchas familias que llegaron de Cuba.|La key lime pie, una tarta de limas con base de galletas, es un postre clásico de Florida.|Lionel Messi llegó en 2023 para jugar en un equipo de esta ciudad.|Le dicen la capital mundial de los cruceros.
🇺🇸|América|Inglés|Está en California y es famosa por su niebla y sus calles empinadas.|Sus tranvías antiguos suben las calles tirados por un cable que corre bajo el suelo.|El puente Golden Gate abrió en 1937. ¡No es dorado, es naranja!|Su pan de masa madre, de sabor un poco ácido, es famoso desde la fiebre del oro.|Levi Strauss vendía aquí los primeros jeans, pensados para trabajadores.|En la isla de Alcatraz hubo una cárcel de la que era casi imposible escapar.
🇪🇸|Europa|Español|Es la capital de España y está casi en el centro del país.|En la Puerta del Sol, miles de personas reciben el Año Nuevo comiendo doce uvas.|El Palacio Real de España tiene más de 3.000 habitaciones, ¡pero los reyes no viven ahí!|El sándwich de calamares fritos es un clásico de la ciudad, ¡aunque el mar queda lejos!|Diego Velázquez pintó Las meninas. Hoy el cuadro está en el Museo del Prado.|El restaurante más antiguo del mundo, según el Récord Guinness, abrió aquí en 1725.
🇪🇸|Europa|Catalán y español|Está junto al mar Mediterráneo, y se habla catalán además de español.|En el Parque Güell hay un lagarto de mosaicos de colores que es un símbolo de la ciudad.|La Sagrada Família empezó a construirse en 1882. ¡Más de 140 años después seguía en obra!|En Cataluña, el pan con tomate se prepara frotando un tomate maduro sobre el pan.|Antoni Gaudí llenó la ciudad de edificios con curvas, colores y formas de la naturaleza.|En los Juegos Olímpicos de 1992, un arquero lanzó una flecha de fuego para encender la llama.
🇨🇦|América|Inglés|Es la ciudad más poblada de Canadá y está a orillas del lago Ontario.|Las cataratas del Niágara quedan a menos de dos horas en auto.|La Torre CN fue la torre más alta del mundo durante más de 30 años.|Canadá produce la mayor parte del jarabe de arce del mundo, ideal para los panqueques.|El cantante Drake nació en esta ciudad.|Bajo el centro hay unos 30 kilómetros de pasillos con tiendas para escapar del frío.
🇳🇱|Europa|Neerlandés|Tiene más de cien canales y más de mil puentes.|Hay más bicicletas que habitantes.|Hace casi 400 años, algunos bulbos de tulipán llegaron a costar tanto como una casa.|Los stroopwafels son galletas finitas rellenas de caramelo.|Ana Frank escribió su famoso diario escondida en una casa de esta ciudad.|Muchas casas son tan angostas que los muebles entran por la ventana, colgados de un gancho.
🇯🇵|Asia|Japonés|Es la capital de Japón y, con sus alrededores, una de las ciudades más pobladas del mundo.|En el cruce de Shibuya, una multitud cruza en todas direcciones cuando cambia el semáforo.|El perro Hachiko esperó a su dueño en la estación casi diez años. Hoy tiene una estatua.|El nigiri, el sushi más conocido, nació aquí como comida rápida de la calle.|Hokusai, el artista que creó La gran ola, nació en esta ciudad.|El barrio de Akihabara es el paraíso del animé y los videojuegos.
🇳🇴|Europa|Noruego|Es la puerta de entrada a los fiordos, brazos de mar entre montañas altísimas.|Es una de las ciudades más lluviosas de Europa. Llueve más de 200 días por año.|Las casas de madera de colores de su puerto son Patrimonio de la Humanidad.|En el mercado del puerto se vende el famoso salmón noruego.|Su puerto inspiró Arendelle, el reino de Elsa y Anna en la película Frozen.|Cada invierno se arma una ciudad en miniatura de pan de jengibre.
🇨🇺|América|Español|Es la capital de Cuba, la isla más grande del Caribe.|Por sus calles todavía andan autos de los años 50, de todos los colores.|El castillo del Morro defendía el puerto contra los ataques de los piratas.|En Cuba la ropa vieja no se usa, ¡se come! Es carne deshilachada con salsa.|Celia Cruz, la reina de la salsa, nació aquí. Su grito era ¡Azúcar!|A las nueve de la noche un cañonazo recuerda el antiguo cierre de las murallas.
🇺🇸|América|Inglés|Está en Texas, el segundo estado más grande de Estados Unidos.|Cada otoño hay una feria enorme con un muñeco vaquero gigante llamado Big Tex.|Aquí se presentó en 1958 uno de los primeros microchips. Hoy hay varios en cada celular.|La barbacoa texana se cocina muy lento, con humo, durante horas.|Los Cowboys, uno de los equipos de fútbol americano más famosos, son de aquí.|En una plaza hay casi 50 toros de bronce, como los que arreaban los vaqueros.
🇩🇪|Europa|Alemán|Es la capital de Alemania y tiene más puentes que Venecia.|En muchos semáforos, el muñequito del peatón lleva sombrero.|Un muro dividió la ciudad durante 28 años, hasta que cayó en 1989.|La currywurst es una salchicha con salsa de tomate y curry. Se vende en puestos de la calle.|Albert Einstein vivió y trabajó aquí antes de mudarse a Estados Unidos.|El oso es el símbolo de la ciudad, y hay estatuas de osos por todas partes.
🇰🇷|Asia|Coreano|Es la capital de Corea del Sur y la cuna del K-pop.|Muchos visitantes se visten con hanbok, el traje tradicional, para pasear por los palacios.|El palacio Gyeongbokgung se fundó hace más de 600 años. Ahí se puede ver el cambio de guardia.|El kimchi, repollo picante fermentado, acompaña casi todas las comidas.|El grupo BTS se formó aquí y llevó el K-pop a todo el mundo.|El rey Sejong hizo crear el alfabeto coreano para que todos pudieran aprender a leer.
🇹🇭|Asia|Tailandés|Es la capital de Tailandia, y por su río pasan barcos todo el día.|En los mercados flotantes se vende fruta y comida desde los botes.|El Gran Palacio fue la casa de los reyes. Al lado hay un Buda tallado en piedra verde.|El pad thai, fideos salteados con maní y lima, es uno de los platos tailandeses más famosos.|Los luchadores de muay thai, el boxeo tailandés, usan puños, codos, rodillas y piernas.|Su nombre completo en tailandés tiene más de 160 letras. ¡Es el más largo del mundo!
🇳🇿|Oceanía|Inglés y maorí|Es la ciudad más poblada de Nueva Zelanda y está construida sobre volcanes.|Le dicen la Ciudad de las Velas porque está llena de barcos.|Los maoríes llegaron a Nueva Zelanda hace unos 700 años, navegando en grandes canoas.|En Nueva Zelanda hay muchas más ovejas que personas.|Edmund Hillary, que nació aquí, y Tenzing Norgay fueron los primeros en la cima del Everest.|El equipo de rugby de Nueva Zelanda baila el haka maorí antes de cada partido.
🇮🇹|Europa|Italiano|Está en Italia y es la cuna del Renacimiento, la época de Leonardo y Miguel Ángel.|En el Ponte Vecchio hay tiendas construidas sobre el puente. ¡Casi todas venden joyas!|La cúpula de su catedral tiene casi 600 años y es la más grande hecha de ladrillos.|Se dice que el helado italiano nació aquí, en las fiestas de la familia Médici.|Miguel Ángel esculpió el David, que está aquí y mide más de 5 metros.|Carlo Collodi, el autor de Pinocho, nació en esta ciudad.
🇬🇧|Europa|Inglés|Es la capital del Reino Unido y la cruza el río Támesis.|Big Ben no era el nombre de la torre ni del reloj. ¡Es el apodo de la campana!|Su metro es el más antiguo del mundo. Abrió en 1863, con trenes a vapor.|El fish and chips combina pescado rebozado y papas fritas.|William Shakespeare, autor de Romeo y Julieta, trabajó aquí en el teatro Globe.|Los guardias del palacio de Buckingham usan gorros altos de piel de oso.
🇺🇸|Oceanía|Hawaiano e inglés|Es el único estado de Estados Unidos formado solo por islas.|Aquí está el Kīlauea, uno de los volcanes más activos del mundo.|Hace siglos que aquí se hace surf. ¡Hasta los reyes se subían a la tabla!|Una bienvenida típica de estas islas es regalar un collar de flores, llamado lei.|Barack Obama, que fue presidente de Estados Unidos, nació aquí.|Si se mide desde el fondo del mar, el Mauna Kea es más alto que el Everest.
🇺🇸|América|Inglés y español|Está en California y es la capital del cine, porque aquí está Hollywood.|El cartel de Hollywood decía Hollywoodland. ¡Era la publicidad de un barrio!|La primera entrega de los Óscar se hizo aquí en 1929 y duró unos 15 minutos.|Cerca de Hollywood, los camiones que venden tacos son un clásico de la calle.|El Paseo de la Fama tiene más de 2.500 estrellas en la vereda con nombres de famosos.|En los pozos de asfalto de La Brea se encontraron huesos de tigres dientes de sable.
🇨🇱|América|Español|Es la capital de Chile y está al pie de la cordillera de los Andes.|En invierno se puede ir a esquiar a los Andes y volver en el mismo día.|Nació en 1541 junto al cerro Santa Lucía, que hoy es un parque.|La empanada de pino, con carne, huevo y aceituna, es la más famosa de Chile.|Pablo Neruda, poeta y premio Nobel, tuvo aquí una casa con partes que parecen un barco.|Chile es uno de los países más largos del mundo. Mide más de 4.000 kilómetros de norte a sur.
🇵🇪|América|Español y quechua|Está en los Andes de Perú, a unos 3.400 metros de altura.|Desde aquí se viaja a Machu Picchu, la ciudad inca escondida entre montañas.|Fue la capital del Imperio inca, el más grande de la América antigua.|La papa viene de los Andes. ¡En Perú hay miles de variedades!|El emperador inca Pachacútec vivió aquí. Se cree que mandó construir Machu Picchu.|Los muros incas encajan tan bien que entre las piedras no entra ni una hoja de papel.
🇮🇳|Asia|Maratí, hindi e inglés|Es una de las ciudades más grandes de la India y está junto al mar Arábigo.|Aquí está Bollywood, famoso por sus películas llenas de canciones y bailes.|Antes se llamaba Bombay. Cambió de nombre en 1995.|En sus calles se toma chai, el famoso té de la India con leche y especias.|Mahatma Gandhi organizó desde aquí protestas pacíficas por la independencia de la India.|Los dabbawalas reparten almuerzos caseros usando trenes, bicis y marcas en las viandas.
🇬🇷|Europa|Griego|Es la capital de Grecia y una de las ciudades más antiguas del mundo.|La democracia nació aquí hace unos 2.500 años.|El Partenón tiene casi 2.500 años y está en lo alto de una colina, la Acrópolis.|Al pie de la Acrópolis se come gyros, un pan pita relleno de carne, tomate y salsa de yogur.|Sócrates y Platón, dos de los filósofos más famosos de la historia, vivieron aquí.|En 1896 se celebraron aquí los primeros Juegos Olímpicos modernos.
🇮🇹|Europa|Italiano|Está en Italia, construida sobre más de cien islitas.|En el centro no hay autos. La gente se mueve en barco o caminando.|Sus casas se apoyan en miles y miles de troncos clavados en el barro.|Dicen que el tiramisú, el postre con café y cacao, nació cerca de estos canales italianos.|Marco Polo salió de aquí y viajó hasta China hace más de 700 años.|En su carnaval, la gente se disfraza con máscaras elegantes.
🇹🇷|Europa y Asia|Turco|Está en dos continentes a la vez, Europa y Asia.|Es famosa por sus gatos callejeros. Los vecinos los cuidan y les dan de comer.|Antes se llamó Bizancio, y después Constantinopla.|Las delicias turcas son dulces blanditos cubiertos de azúcar.|Los sultanes del Imperio otomano vivían en el palacio de Topkapi.|El Gran Bazar es un mercado techado con miles de tiendas.
🇦🇪|Asia|Árabe|Está en los Emiratos Árabes Unidos, entre el desierto y el mar.|Tiene una isla artificial con forma de palmera que se ve desde el espacio.|Antes del petróleo era un puerto de pescadores y buscadores de perlas.|En los Emiratos Árabes se recibe a las visitas con dátiles y café árabe.|Tom Cruise trepó por fuera del Burj Khalifa, el edificio más alto del mundo, para una película.|Tiene una pista de esquí con nieve de verdad adentro de un centro comercial.
🇪🇪|Europa|Estonio|Es la capital de Estonia, un país junto al mar Báltico.|Su casco viejo parece un cuento medieval, con murallas y torres de techo rojo.|En su plaza hubo uno de los primeros árboles de Navidad del mundo, según cuentan, en 1441.|Cuentan que el mazapán se inventó en su antigua farmacia, abierta hace unos 600 años.|Programadores de aquí ayudaron a crear Skype, que hizo famosas las videollamadas.|En el Festival de la Canción, miles de cantantes se reúnen en un mismo escenario.`.split('\n').map(s=>s.split('|'));
const atlasWorlds = {
  24:['Vida en el espacio','Las huellas de los astronautas siguen en la Luna. ¡No hay viento que las borre!','Desde la Estación Espacial Internacional se ven unos 16 amaneceres por día.','La Luna se aleja de la Tierra casi 4 centímetros por año.'],
  25:['Un jardín vivo','Los corales parecen plantas, ¡pero son animales!','El pulpo tiene tres corazones y sangre azul.','La Gran Barrera de Coral de Australia es tan grande que se ve desde el espacio.'],
  26:['Saltos y colores','La cama elástica te lanza hacia arriba porque sus resortes guardan energía al estirarse.','Una pulga puede saltar más de 100 veces su propio tamaño.','El arcoíris es un círculo entero. Desde el suelo solo vemos una parte.'],
  27:['Mundo helado','Casi todo el iceberg está bajo el agua. Solo asoma una décima parte.','Los osos polares viven en el norte y los pingüinos en el sur. ¡Nunca se encuentran!','El oso polar parece blanco, pero debajo del pelo su piel es negra.'],
  28:['Dulces secretos','El algodón de azúcar a máquina lo inventó... ¡un dentista!','El chocolate se hace con las semillas de un árbol, el cacao.','Para hacer medio kilo de miel, las abejas visitan unos dos millones de flores.'],
  29:['Noche de sustos','Los murciélagos son los únicos mamíferos que vuelan de verdad.','Halloween viene de una fiesta celta de hace unos 2.000 años.','El nombre de Drácula viene de un príncipe real que vivió hace más de 500 años.'],
  30:['Navidad por el mundo','En la Argentina y Australia la Navidad se festeja en verano.','La canción Noche de paz se cantó por primera vez en Austria, en 1818.','Los copos de nieve con forma de estrella suelen tener seis puntas.'],
  48:['Vida en el castillo','Muchos castillos tenían un foso con agua y un puente que se levantaba.','Para ser caballero había que empezar a entrenar a los siete años.','Hay cuentos de dragones en todo el mundo, desde Europa hasta China.'],
  49:['Huellas gigantes','Las aves son dinosaurios que sobrevivieron. ¡Hasta las gallinas!','El tiranosaurio y el estegosaurio nunca se cruzaron. Los separan unos 80 millones de años.','Un asteroide gigante cayó hace 66 millones de años y acabó con casi todos los dinosaurios.']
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
  card.append(atlasEl('b',(n===7?'🏅 ':'🐾 ')+visitTotal(i)+' · 📖 '+(isCity(i)?n+'/7':min(3,n)+'/3')));
  card.onclick=()=>atlasDetail(i);
  card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}};
}
function atlasArt(i){
  return cityPhoto(i,true); // foto grande, con el monumento entero al centro
}
function atlasDetail(i){
  const box=$('stamps'),outer=$('passportBook').querySelector('article'),outerPos=outer.scrollTop,pos=box.scrollTop,city=isCity(i),k=atlasIndex(i);
  const entries=city?cityFacts(i):atlasWorlds[i].slice(1),vis=visitTotal(i),level=min(entries.length,atlasLevel(i));
  const filters={query:$('cityQuery')?.value,region:$('cityRegion')?.value};
  bookTabs(0);box.className='reader';
  $('bookName').replaceChildren(city?travelFlag(i,.75):'✦',' '+TH[i].name);
  const back=atlasButton('‹ Ciudades',()=>{bookCities(filters);box.scrollTop=pos;outer.scrollTop=outerPos;});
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
