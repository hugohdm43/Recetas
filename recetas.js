const DEFAULT_RECIPES = [
  // ================= COMIDAS =================
  {
    id: 'vago_1',
    title: 'Huevos Rotos Express con Patatas de Bolsa',
    category: 'Comidas',
    time: '7 min',
    laziness: 'Pereza Máxima',
    tools: '1 sartén',
    servings: '1-2 pers.',
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80',
    description: 'El clásico de taberna española hecho en tiempo récord sin pelar ni cortar una sola patata. Crujiente, jugoso y listo antes de que te entre hambre de verdad.',
    ingredients: [
      '1 bolsa mediana de patatas fritas lisas',
      '3 huevos camperos grandes',
      '80g de taquitos de jamón serrano',
      '2 cucharadas de aceite de oliva virgen extra',
      '1 pizca de sal'
    ],
    steps: [
      'Vacía la bolsa de patatas fritas directamente en una fuente o plato grande apto para servir.',
      'Pon las 2 cucharadas de aceite a calentar a fuego medio-alto en una sartén antiadherente durante 1 minuto.',
      'Casca los 3 huevos dentro de la sartén con cuidado de no romper las yemas. Añade una pizca de sal solo sobre las claras.',
      'Cocina los huevos durante 2 minutos y medio hasta que la clara esté cuajada y con puntilla dorada, pero la yema siga completamente líquida.',
      'En los últimos 20 segundos, echa los taquitos de jamón en un hueco de la sartén solo para que suelten su aroma sin llegar a secarse.',
      'Desliza los huevos y el jamón justo encima de las patatas. Con un cuchillo y tenedor, rompe las yemas y mezcla todo en la mesa.'
    ],
    tip: 'Si no quieres ni encender el fuego, pon las patatas en un plato hondo, casca los huevos encima, pincha ligeramente las yemas con un palillo y mételo al microondas 1 minuto y 30 segundos.'
  },
  {
    id: 'vago_2',
    title: 'Pasta Cremosa en Una Sola Olla (Sin Escurrir)',
    category: 'Comidas',
    time: '15 min',
    laziness: 'Cero esfuerzo',
    tools: '1 olla',
    servings: '2 pers.',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    description: 'La pasta se cuece directamente en su propia salsa, soltando el almidón natural para crear una crema espectacular sin tener que usar escurridor ni manchar otra sartén.',
    ingredients: [
      '200g de pasta corta (macarrones o hélices)',
      '450ml de caldo de pollo o verduras',
      '150ml de tomate triturado',
      '100g de queso crema',
      '1 cucharadita de ajo en polvo',
      '1 lata de atún al natural'
    ],
    steps: [
      'Mete en una olla mediana la pasta cruda, el caldo, el tomate triturado y el ajo en polvo. Todo junto en frío.',
      'Enciende el fuego al máximo hasta que empiece a hervir con burbujas fuertes.',
      'Baja el fuego a nivel medio y deja cocer destapado durante 10-11 minutos, removiendo cada 2 minutos para que no se pegue.',
      'Cuando quede apenas un dedo de líquido en el fondo y la pasta esté tierna, apaga el fuego.',
      'Añade inmediatamente el queso crema y el atún escurrido y remueve con energía 30 segundos hasta formar una salsa cremosa.'
    ],
    tip: 'Respeta la proporción de líquido (aproximadamente el doble de volumen que de pasta). Si ves que se seca antes de estar blanda, añade un chorrito de agua caliente.'
  },
  {
    id: 'vago_5',
    title: 'Arroz Tres Delicias en 4 Minutos de Microondas',
    category: 'Comidas',
    time: '5 min',
    laziness: 'Pereza Máxima',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    description: 'El truco definitivo usando vasitos de arroz ya cocido. Sabe igual que el del restaurante chino pero sin encender los fogones.',
    ingredients: [
      '1 vasito de arroz cocido',
      '1 huevo grande',
      '50g de taquitos de jamón cocido',
      '50g de guisantes de lata',
      '1 cucharada de salsa de soja',
      '1 cucharadita de aceite de oliva'
    ],
    steps: [
      'En un bol apto para microondas, bate el huevo con una pizca de sal y la cucharadita de aceite.',
      'Mete el bol con el huevo al microondas durante 45 segundos a máxima potencia hasta que cuaje como una tortilla esponjosa.',
      'Saca el bol y, con el mismo tenedor, trocea el huevo cuajado en pedacitos pequeños.',
      'Vuelca encima el vasito de arroz cocido desmenuzado, los taquitos de jamón y los guisantes escurridos.',
      'Añade la cucharada de salsa de soja, remueve bien todo y vuelve a meter el bol al microondas 2 minutos más.'
    ],
    tip: 'Añade unas gotas de aceite de sésamo o un poco de tortilla francesa cortada en tiras si te sobró de otra comida.'
  },
  {
    id: 'vago_8',
    title: 'Ensalada Templada de Garbanzos y Atún',
    category: 'Comidas',
    time: '5 min',
    laziness: 'Sin cocinar',
    tools: '1 bol',
    servings: '1-2 pers.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    description: 'Nutritiva, saciante y lista en el tiempo que tardas en abrir dos conservas. No requiere encender absolutamente nada.',
    ingredients: [
      '200g de garbanzos cocidos',
      '2 latas de atún en aceite de oliva',
      '1 tomate maduro',
      '1/4 de cebolleta',
      '2 cucharadas de aceite de oliva'
    ],
    steps: [
      'Vuelca los garbanzos en un colador y enjuágalos bajo el grifo con agua fría durante 10 segundos hasta que deje de salir espuma.',
      'Escúrrelos bien y ponlos en un bol amplio.',
      'Corta el tomate en cuadraditos pequeños y añádelo al bol junto con la cebolleta picada.',
      'Abre las latas de atún, escúrrelas ligeramente y desmenúzalo por encima.',
      'Aliña con aceite de oliva, unas gotas de vinagre y sal. Mezcla suavemente y listo para comer.'
    ],
    tip: 'Si te apetece templada en invierno, mete los garbanzos escurridos 1 minuto al microondas antes de añadir el tomate y el atún.'
  },
  {
    id: 'vago_16',
    title: 'Gnocchi Salteados con Pesto y Cherrys en 6 Minutos',
    category: 'Comidas',
    time: '6 min',
    laziness: 'Pereza Máxima',
    tools: '1 sartén',
    servings: '1-2 pers.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    description: 'Los ñoquis frescos no hace falta ni cocerlos en agua: directos a la sartén quedan crujientes por fuera y tiernos por dentro.',
    ingredients: [
      '300g de gnocchi frescos de patata',
      '2 cucharadas de salsa pesto',
      '100g de tomates cherry',
      '30g de queso parmesano rallado',
      '1 cucharada de aceite de oliva'
    ],
    steps: [
      'Calienta la cucharada de aceite en una sartén amplia a fuego medio-alto.',
      'Echa los gnocchi directamente del paquete junto con los tomates cherry enteros.',
      'Saltea removiendo durante 5 minutos hasta que los gnocchi estén doraditos y los tomates empiecen a abrirse.',
      'Apaga el fuego, añade las 2 cucharadas de pesto, mezcla bien y sirve con parmesano por encima.'
    ],
    tip: 'Si quieres añadir proteína sin esfuerzo, tira unas bolitas de mozzarella fresca al apagar el fuego.'
  },
  {
    id: 'vago_17',
    title: 'Arroz Frito con Pollo y Salsa Teriyaki Express',
    category: 'Comidas',
    time: '9 min',
    laziness: 'Cero esfuerzo',
    tools: '1 sartén',
    servings: '1 pers.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80',
    description: 'Plato único completo usando vasito de arroz y tiras de pollo ya cocinadas. Sabor de restaurante asiático en un periquete.',
    ingredients: [
      '1 vasito de arroz basmati o largo cocido',
      '120g de tiras de pollo asado',
      '1 huevo',
      '2 cucharadas de salsa teriyaki o soja',
      '1 cucharada de aceite de oliva'
    ],
    steps: [
      'Calienta el aceite en una sartén a fuego alto y saltea las tiras de pollo 2 minutos.',
      'Aparta el pollo a un lado de la sartén, casca el huevo en el hueco libre y revuélvelo 40 segundos hasta que cuaje.',
      'Vuelca el vasito de arroz cocido y desmenúzalo con la espátula mezclándolo todo.',
      'Vierte la salsa teriyaki, saltea 2 minutos más a fuego vivo y sirve caliente.'
    ],
    tip: 'Unas semillas de sésamo o cebolleta picada por encima le dan el toque final.'
  },
  {
    id: 'vago_18',
    title: 'Lentejas Express con Chorizo y Tomate',
    category: 'Comidas',
    time: '10 min',
    laziness: 'Cero esfuerzo',
    tools: '1 olla',
    servings: '2 pers.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    description: 'Platos de cuchara caseros sin remojar ni esperar una hora: usando lentejas ya cocidas quedan espectaculares en 10 minutos.',
    ingredients: [
      '1 bote grande de lentejas cocidas (400g)',
      '60g de chorizo en rodajas',
      '3 cucharadas de tomate frito',
      '250ml de caldo de verduras o agua',
      '1/2 cucharadita de pimentón dulce'
    ],
    steps: [
      'Dora las rodajas de chorizo en una olla pequeña a fuego medio durante 2 minutos para que suelten su sabor.',
      'Añade el tomate frito y el pimentón, remueve 15 segundos para que no se queme.',
      'Vuelca el bote de lentejas y el caldo caliente.',
      'Deja hervir suave durante 6 minutos para que se integren todos los sabores y sirve.'
    ],
    tip: 'Añade un puñado de espinacas frescas en el último minuto para sumar verdura sin picar nada.'
  },
  {
    id: 'vago_19',
    title: 'Pechuga de Pollo Jugosa a la Crema de Mostaza',
    category: 'Comidas',
    time: '12 min',
    laziness: 'Súper fácil',
    tools: '1 sartén',
    servings: '1-2 pers.',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    description: 'Filetes de pollo que nunca quedan secos gracias a una salsa cremosa hecha en la misma sartén en 2 minutos.',
    ingredients: [
      '2 filetes de pechuga de pollo',
      '100ml de nata líquida para cocinar',
      '1 cucharada de mostaza suave o antigua',
      '1 cucharada de aceite de oliva',
      'Sal y pimienta negra'
    ],
    steps: [
      'Salpimenta los filetes de pollo y dóralos en una sartén con aceite a fuego medio-alto 3 minutos por cada lado.',
      'Baja el fuego al mínimo y vierte directamente la nata líquida y la cucharada de mostaza en la sartén.',
      'Remueve bien para mezclar la salsa con los jugos del pollo y deja hacer chup-chup 2 minutos hasta que espese.',
      'Sirve el pollo bañado con la salsa.'
    ],
    tip: 'Acompaña con un vasito de arroz blanco o patatas de bolsa y tienes menú completo.'
  },
  {
    id: 'vago_20',
    title: 'Cuscús Express Mediterráneo con Pollo y Pasas',
    category: 'Comidas',
    time: '7 min',
    laziness: 'Pereza Máxima',
    tools: '1 bol + hervidor',
    servings: '1-2 pers.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    description: 'El cuscús no se cuece: solo se hidrata 5 minutos con agua caliente tapado con un plato. Limpio, rápido y completísimo.',
    ingredients: [
      '100g de cuscús precocido',
      '100ml de caldo caliente o agua con sal',
      '100g de tiras de pollo cocinado',
      '1 puñado de pasas y nueces',
      '1 cucharada de aceite de oliva'
    ],
    steps: [
      'Pon el cuscús seco en un bol, añade una pizca de sal y la cucharada de aceite.',
      'Vierte el mismo volumen de agua o caldo hirviendo encima, tapa el bol con un plato y deja reposar 5 minutos exactos.',
      'Destapa, ahueca los granos con un tenedor y mezcla con las tiras de pollo, las pasas y las nueces.',
      'Listo para comer templado o frío.'
    ],
    tip: 'Un chorrito de zumo de limón y un poco de comino lo dejan digno de restaurante.'
  },
  {
    id: 'vago_21',
    title: 'Macarrones Gratinados al Microondas en 5 Minutos',
    category: 'Comidas',
    time: '5 min',
    laziness: 'Pereza Máxima',
    tools: '1 plato hondo',
    servings: '1 pers.',
    image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?auto=format&fit=crop&w=800&q=80',
    description: 'Usando pasta ya cocida de bolsa (de las que vienen listas para calentar), tienes macarrones con tomate, atún y queso fundido sin encender el horno.',
    ingredients: [
      '1 bolsa individual de pasta cocida (200g)',
      '4 cucharadas de tomate frito',
      '1 lata de atún escurrida',
      '50g de queso rallado para fundir',
      '1 pizca de orégano'
    ],
    steps: [
      'Vuelca la pasta cocida en un plato hondo apto para microondas.',
      'Mezcla bien con el tomate frito y el atún desmenuzado.',
      'Cubre toda la superficie con el queso rallado y espolvorea orégano.',
      'Calienta en el microondas durante 2 minutos y medio hasta que el queso burbujee fundido.'
    ],
    tip: 'Si tienes freidora de aire, mételo ahí 4 minutos a 190°C en un molde apto y el queso quedará dorado y gratinado de verdad.'
  },
  {
    id: 'vago_22',
    title: 'Albóndigas de Bote Glaseadas con Patatas Paja',
    category: 'Comidas',
    time: '6 min',
    laziness: 'Pereza Máxima',
    tools: '1 sartén',
    servings: '1-2 pers.',
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80',
    description: 'Truco para convertir unas albóndigas en conserva normales en un plato sabroso y casero en cuestión de minutos.',
    ingredients: [
      '1 lata de albóndigas en salsa',
      '1 cucharada de salsa de soja o barbacoa',
      '1/2 bolsa de patatas paja',
      '1 pizca de pimienta negra'
    ],
    steps: [
      'Vuelca las albóndigas con su salsa en una sartén pequeña a fuego medio.',
      'Añade la cucharada de salsa de soja (o barbacoa) para potenciar el sabor y reducir la salsa.',
      'Deja hervir 4 minutos removiendo suavemente hasta que la salsa espese brillante.',
      'Sirve en el plato acompañadas al lado con las patatas paja crujientes.'
    ],
    tip: 'Un huevo frito encima de las patatas paja convierte esto en un festín total.'
  },
  {
    id: 'vago_23',
    title: 'Fajitas Express de Pollo y Pimientos Tricolor',
    category: 'Comidas',
    time: '11 min',
    laziness: 'Súper fácil',
    tools: '1 sartén',
    servings: '2 pers.',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    description: 'Salteado rápido en una sola sartén con tiras de carne y tiras de pimiento ya cortadas (frescas o congeladas).',
    ingredients: [
      '250g de tiras de pechuga de pollo',
      '150g de tiras de pimiento tricolor',
      '4 tortillas de trigo',
      '1 sobre de sazonador para fajitas',
      '1 cucharada de aceite de oliva'
    ],
    steps: [
      'Saltea en una sartén con aceite caliente el pollo y las tiras de pimiento a fuego fuerte durante 6 minutos.',
      'Espolvorea el sazonador de fajitas y añade 2 cucharadas de agua.',
      'Remueve 2 minutos más hasta que quede jugoso.',
      'Calienta las tortillas 20 segundos en el microondas y rellena al gusto.'
    ],
    tip: 'Compra las bolsas de pimientos en tiras ya cortados en la sección de congelados: cero cuchillo y cero desperdicios.'
  },
  {
    id: 'vago_41',
    title: 'Spaghetti Aglio, Olio e Peperoncino en 10 Minutos',
    category: 'Comidas',
    time: '10 min',
    laziness: 'Súper fácil',
    tools: '1 olla + 1 sartén',
    servings: '2 pers.',
    image: 'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?auto=format&fit=crop&w=800&q=80',
    description: 'La receta italiana de emergencia por excelencia con ingredientes eternos de despensa: ajo, aceite bueno y un toque picante.',
    ingredients: [
      '200g de espaguetis',
      '4 cucharadas de aceite de oliva virgen extra',
      '3 dientes de ajo laminados',
      '1 guindilla seca o cayena',
      '40g de queso parmesano rallado'
    ],
    steps: [
      'Cuece los espaguetis en agua hirviendo con sal siguiendo el tiempo del paquete.',
      'Mientras tanto, dora suavemente los ajos laminados y la guindilla en el aceite a fuego bajo sin que se quemen.',
      'Pasa los espaguetis directamente a la sartén con un cucharón del agua de cocción, remueve 1 minuto y sirve con parmesano.'
    ],
    tip: 'El agua de cocción con almidón emulsiona con el aceite creando una salsita brillante.'
  },
  {
    id: 'vago_42',
    title: 'Fabada Asturiana Express con Toque Casero',
    category: 'Comidas',
    time: '8 min',
    laziness: 'Pereza Máxima',
    tools: '1 cazuela',
    servings: '1-2 pers.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    description: 'Un clásico de bote elevado con un golpe de pimentón y aceite crudo para que parezca hecha a fuego lento.',
    ingredients: [
      '1 lata o tarro de fabada asturiana (420g)',
      '1/2 cucharadita de pimentón de la Vera',
      '1 cucharada de aceite de oliva virgen extra',
      'Pan rústico para mojar'
    ],
    steps: [
      'Vuelca la fabada en un cazo a fuego suave-medio durante 6 minutos removiendo con cuidado de no romper las fabes.',
      'Justo antes de retirar, añade el pimentón y mezcla suavemente.',
      'Sirve en plato hondo con un hilo de aceite de oliva crudo por encima.'
    ],
    tip: 'También puedes calentarla en un bol tapado en el microondas 3 minutos a potencia media.'
  },
  {
    id: 'vago_43',
    title: 'Burrito Bowl de Arroz, Alubias Negras y Maíz',
    category: 'Comidas',
    time: '7 min',
    laziness: 'Cero esfuerzo',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://images.unsplash.com/photo-1543352634-99a5d50ae78e?auto=format&fit=crop&w=800&q=80',
    description: 'Bol estilo mexicano completísimo sin cocinar nada: vasito de arroz caliente y conservas bien aliñadas.',
    ingredients: [
      '1 vasito de arroz integral o blanco cocido',
      '100g de alubias negras cocidas enjuagadas',
      '3 cucharadas de maíz dulce',
      '1/2 aguacate en dados',
      '2 cucharadas de salsa mexicana o guacamole y queso rallado'
    ],
    steps: [
      'Calienta el vasito de arroz 1 minuto en el microondas y ponlo de base en un bol.',
      'Coloca encima por secciones las alubias negras, el maíz, el aguacate y el queso.',
      'Corona con la salsa mexicana o guacamole y mezcla al comer.'
    ],
    tip: 'Unas tiras de pollo asado frío o caliente lo convierten en comida de atleta.'
  },
  {
    id: 'vago_44',
    title: 'Muslos de Pollo Crujientes en Freidora de Aire',
    category: 'Comidas',
    time: '20 min',
    laziness: 'Sin vigilar',
    tools: 'Airfryer',
    servings: '2 pers.',
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
    description: 'Meter en la freidora de aire, poner el temporizador y olvidarte hasta que pite. Piel crujiente y carne jugosa.',
    ingredients: [
      '4 contramuslos o muslos de pollo',
      '1 cucharada de aceite de oliva',
      '1 cucharadita de ajo en polvo',
      '1 cucharadita de pimentón dulce y sal'
    ],
    steps: [
      'Embadurna el pollo con el aceite, la sal, el ajo en polvo y el pimentón.',
      'Colócalo en la cesta de la freidora de aire a 195°C durante 18-20 minutos, dándole la vuelta a mitad de tiempo.',
      'Saca y sirve con ensalada de bolsa o patatas.'
    ],
    tip: 'Pon un papel de horno perforado en el fondo de la cesta para no tener que fregar grasa.'
  },

  // ================= CENAS =================
  {
    id: 'vago_3',
    title: 'Salmón con Verduras al Papel de Horno',
    category: 'Cenas',
    time: '18 min',
    laziness: 'Sin fregar',
    tools: '1 bandeja limpia',
    servings: '1 pers.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    description: 'Cocinado en papillote (envuelto en papel de horno): se hace en su propio vapor en 15 minutos,