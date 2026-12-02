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
    image: 'https://image.pollinations.ai/prompt/Spanish%20huevos%20rotos%20on%20a%20ceramic%20plate%2C%20crispy%20golden%20potato%20chips%20topped%20with%20fried%20eggs%20with%20runny%20yolks%20and%20diced%20serrano%20ham%2C%20natural%20daylight%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1001',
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
    image: 'https://image.pollinations.ai/prompt/Creamy%20penne%20pasta%20in%20a%20rich%20tomato%20and%20cream%20cheese%20sauce%20with%20flaked%20tuna%20in%20a%20deep%20bowl%2C%20warm%20homemade%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1002',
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
    image: 'https://image.pollinations.ai/prompt/Chinese%20style%20fried%20rice%20with%20scrambled%20egg%20pieces%2C%20diced%20pink%20ham%2C%20and%20green%20peas%20in%20a%20ceramic%20bowl%2C%20appetizing%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1005',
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
    image: 'https://image.pollinations.ai/prompt/Mediterranean%20chickpea%20salad%20with%20flaked%20tuna%2C%20diced%20ripe%20red%20tomatoes%2C%20sliced%20scallions%2C%20and%20olive%20oil%20in%20a%20bowl%2C%20bright%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1008',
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
    image: 'https://image.pollinations.ai/prompt/Pan-seared%20golden%20potato%20gnocchi%20tossed%20with%20green%20basil%20pesto%2C%20blistered%20cherry%20tomatoes%2C%20and%20grated%20parmesan%20cheese%20on%20a%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1016',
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
    image: 'https://image.pollinations.ai/prompt/Teriyaki%20chicken%20fried%20rice%20with%20glazed%20chicken%20strips%2C%20scrambled%20egg%2C%20and%20sesame%20seeds%20in%20a%20bowl%2C%20appetizing%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1017',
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
    image: 'https://image.pollinations.ai/prompt/Spanish%20lentil%20stew%20with%20sliced%20red%20chorizo%20sausage%20in%20a%20rich%20tomato%20and%20paprika%20broth%20served%20in%20a%20rustic%20clay%20bowl%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1018',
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
    image: 'https://image.pollinations.ai/prompt/Pan-seared%20chicken%20breast%20fillets%20covered%20in%20a%20creamy%20golden%20mustard%20sauce%20with%20black%20pepper%20on%20a%20white%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1019',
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
    image: 'https://image.pollinations.ai/prompt/Fluffy%20yellow%20couscous%20salad%20with%20shredded%20chicken%2C%20raisins%2C%20walnuts%2C%20and%20olive%20oil%20in%20a%20ceramic%20bowl%2C%20natural%20daylight%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1020',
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
    image: 'https://image.pollinations.ai/prompt/Baked%20macaroni%20pasta%20with%20tomato%20sauce%2C%20tuna%2C%20and%20bubbling%20melted%20mozzarella%20cheese%20topped%20with%20oregano%20in%20a%20dish%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1021',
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
    image: 'https://image.pollinations.ai/prompt/Glossy%20glazed%20meatballs%20in%20rich%20brown%20sauce%20served%20next%20to%20crispy%20shoestring%20potatoes%20on%20a%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1022',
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
    image: 'https://image.pollinations.ai/prompt/Mexican%20chicken%20fajitas%20with%20sauteed%20red%2C%20yellow%20and%20green%20bell%20pepper%20strips%20inside%20warm%20wheat%20tortillas%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1023',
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
    image: 'https://image.pollinations.ai/prompt/Italian%20spaghetti%20aglio%20e%20olio%20with%20golden%20sliced%20garlic%2C%20red%20chili%20flakes%2C%20olive%20oil%2C%20and%20grated%20parmesan%20on%20a%20white%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1041',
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
    image: 'https://image.pollinations.ai/prompt/Traditional%20Spanish%20fabada%20asturiana%20white%20bean%20stew%20with%20chorizo%20and%20morcilla%20blood%20sausage%20in%20a%20terracotta%20bowl%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1042',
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
    image: 'https://image.pollinations.ai/prompt/Mexican%20burrito%20bowl%20with%20white%20rice%2C%20black%20beans%2C%20sweet%20corn%2C%20diced%20avocado%2C%20shredded%20cheese%2C%20and%20guacamole%2C%20bright%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1043',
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
    image: 'https://image.pollinations.ai/prompt/Crispy%20golden%20paprika%20roasted%20chicken%20thighs%20straight%20from%20air%20fryer%20on%20a%20wooden%20board%2C%20juicy%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1044',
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
  {
    id: 'vago_61',
    title: 'Arroz Cremoso con Champiñones y Queso Parmesano',
    category: 'Comidas',
    time: '9 min',
    laziness: 'Cero esfuerzo',
    tools: '1 sartén',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Creamy%20mushroom%20risotto%20style%20rice%20with%20sliced%20mushrooms%20and%20grated%20parmesan%20cheese%20in%20a%20bowl%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1061',
    description: 'Falso risotto express hecho con vasito de arroz cocido, champiñones laminados y un chorrito de nata.',
    ingredients: [
      '1 vasito de arroz redondo o basmati cocido',
      '150g de champiñones laminados',
      '80ml de nata líquida para cocinar',
      '30g de queso parmesano rallado',
      '1 cucharada de aceite de oliva y sal'
    ],
    steps: [
      'Saltea los champiñones laminados en una sartén con aceite y sal durante 4 minutos a fuego fuerte.',
      'Añade el vasito de arroz cocido, la nata líquida y el queso parmesano rallado.',
      'Remueve a fuego medio durante 2 minutos hasta que quede cremoso como un risotto.'
    ],
    tip: 'Un toque de pimienta negra recién molida le da sabor de restaurante italiano.'
  },
  {
    id: 'vago_62',
    title: 'Ensalada Completa de Pasta Fría con Maíz, Atún y Huevo',
    category: 'Comidas',
    time: '11 min',
    laziness: 'Súper fácil',
    tools: '1 olla',
    servings: '2 pers.',
    image: 'https://image.pollinations.ai/prompt/Cold%20fusilli%20pasta%20salad%20with%20tuna%2C%20sweet%20corn%2C%20halved%20cherry%20tomatoes%2C%20sliced%20boiled%20egg%2C%20and%20mayonnaise%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1062',
    description: 'Ideal para dejar hecha en un táper o comer fresca en 10 minutos sin complicaciones.',
    ingredients: [
      '180g de hélices o lazos de pasta',
      '1 lata de atún en aceite',
      '3 cucharadas de maíz dulce',
      '1 huevo ya cocido',
      '6 tomates cherry y 2 cucharadas de mayonesa o aceite'
    ],
    steps: [
      'Cuece la pasta en agua hirviendo 9 minutos, escúrrela y enfríala bajo el grifo con agua fría.',
      'Pon la pasta en un bol y mezcla con el atún, el maíz, los cherrys partidos y el huevo cocido troceado.',
      'Aliña con mayonesa o aceite de oliva y sal.'
    ],
    tip: 'Si usas pasta ya cocida de bolsa tardas literalmente 2 minutos en montarla.'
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
    image: 'https://image.pollinations.ai/prompt/Baked%20salmon%20fillet%20inside%20opened%20parchment%20paper%20papillote%20with%20sliced%20zucchini%20and%20roasted%20cherry%20tomatoes%2C%20natural%20daylight%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1003',
    description: 'Cocinado en papillote (envuelto en papel de horno): se hace en su propio vapor en 15 minutos, queda súper jugoso y cuando acabas tiras el papel a la basura y la bandeja está limpia.',
    ingredients: [
      '1 lomo de salmón fresco',
      '100g de tomates cherry',
      '1/2 calabacín',
      '1 cucharada de salsa de soja',
      '1 pizca de pimienta negra'
    ],
    steps: [
      'Precalienta el horno a 200°C (o la freidora de aire a 190°C) mientras preparas el paquete.',
      'Corta un trozo grande de papel de horno (unos 40 cm) y pon en el centro el calabacín en medias lunas y los tomates cherry enteros.',
      'Coloca el lomo de salmón encima de las verduras con la piel hacia abajo.',
      'Riégalo con la cucharada de salsa de soja y espolvorea pimienta negra.',
      'Dobla los bordes del papel hacia arriba y enróllalos como un caramelo gigante para que quede cerrado herméticamente.',
      'Hornea durante 14 minutos exactos (12 minutos si usas freidora de aire). Abre con cuidado con el vapor caliente.'
    ],
    tip: 'Puedes hacer esto mismo con filetes de merluza, pechuga de pollo fileteada o incluso con pescado congelado añadiendo 4 minutos extra.'
  },
  {
    id: 'vago_4',
    title: 'Quesadilla Crujiente de Pollo y Aguacate',
    category: 'Cenas',
    time: '10 min',
    laziness: 'Súper fácil',
    tools: '1 sartén',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Golden%20toasted%20flour%20tortilla%20quesadilla%20cut%20into%20triangles%20filled%20with%20melted%20cheese%2C%20shredded%20chicken%2C%20sliced%20avocado%2C%20and%20corn%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1004',
    description: 'Crujiente por fuera y fundida por dentro. Ideal para aprovechar pollo ya cocinado o tiras de pechuga compradas listas para comer.',
    ingredients: [
      '2 tortillas de trigo grandes',
      '100g de queso rallado',
      '100g de tiras de pechuga de pollo asada',
      '1/2 aguacate maduro',
      '2 cucharadas de maíz dulce'
    ],
    steps: [
      'Coloca una tortilla de trigo plana sobre una sartén grande a fuego medio-bajo sin aceite.',
      'Reparte la mitad del queso rallado por toda la superficie de la tortilla.',
      'Coloca encima las tiras de pollo desmenuzadas, el maíz escurrido y las láminas de aguacate.',
      'Cubre con el resto del queso rallado y tapa con la segunda tortilla presionando suavemente con la mano.',
      'Deja dorar 2 minutos y medio hasta que la base esté tostada y el queso se derrita.',
      'Con ayuda de un plato llano, dale la vuelta y tuesta el otro lado 2 minutos más. Corta en 4 triángulos.'
    ],
    tip: 'Si tienes tostadora vertical ancha o sandwichera, dóblala por la mitad en media luna y hazla ahí sin vigilarla.'
  },
  {
    id: 'vago_24',
    title: 'Tortilla Francesa Rellena de Jamón y Queso Fundido',
    category: 'Cenas',
    time: '5 min',
    laziness: 'Pereza Máxima',
    tools: '1 sartén',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Fluffy%20folded%20French%20omelette%20oozing%20with%20melted%20yellow%20cheese%20and%20diced%20ham%20on%20a%20ceramic%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1024',
    description: 'La cena salvavidas por excelencia: rápida, proteica, jugosa por dentro y lista en menos de cinco minutos.',
    ingredients: [
      '3 huevos grandes',
      '2 lonchas de jamón cocido o serrano',
      '2 lonchas de queso tierno',
      '1 cucharada de aceite de oliva',
      '1 pizca de sal'
    ],
    steps: [
      'Bate los 3 huevos en un plato hondo con una pizca de sal durante 20 segundos.',
      'Calienta el aceite en una sartén antiadherente a fuego medio y vierte los huevos.',
      'Cuando empiece a cuajar por abajo pero siga jugosa arriba (1 minuto), pon el jamón y el queso en el centro.',
      'Dobla los bordes hacia dentro con la espátula, deja 30 segundos para que funda el queso y sirve.'
    ],
    tip: 'No la cocines demasiado: apaga el fuego cuando aún esté algo brillante por dentro y se terminará de hacer con su propio calor.'
  },
  {
    id: 'vago_25',
    title: 'Pizza Express en Tortilla de Trigo o Pan de Pita',
    category: 'Cenas',
    time: '8 min',
    laziness: 'Cero esfuerzo',
    tools: 'Airfryer / Horno',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Crispy%20thin%20tortilla%20pizza%20topped%20with%20tomato%20sauce%2C%20bubbling%20melted%20mozzarella%2C%20pepperoni%20slices%2C%20and%20oregano%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1025',
    description: 'Base fina y súper crujiente sin amasar ni esperar fermentaciones. Se hace en 6 minutos en freidora de aire u horno.',
    ingredients: [
      '1 tortilla de trigo grande o pan de pita',
      '3 cucharadas de tomate frito',
      '80g de mozzarella rallada',
      '40g de pepperoni, jamón o atún',
      '1 pizca de orégano'
    ],
    steps: [
      'Extiende el tomate frito por toda la superficie de la tortilla dejando 1 cm en el borde.',
      'Reparte la mozzarella rallada y tus ingredientes favoritos encima.',
      'Espolvorea orégano y mete en la freidora de aire a 190°C durante 5 minutos (o en el horno 7 minutos).',
      'Saca cuando los bordes estén dorados y crujientes.'
    ],
    tip: 'Si usas dos tortillas pegadas con un poco de queso rallado en medio antes de poner el tomate arriba, tendrás borde relleno de queso.'
  },
  {
    id: 'vago_26',
    title: 'Wrap Frío de Salmón Ahumado, Queso Crema y Rúcula',
    category: 'Cenas',
    time: '4 min',
    laziness: 'Sin cocinar',
    tools: 'Ninguno',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Halved%20wheat%20tortilla%20wrap%20filled%20with%20white%20cream%20cheese%2C%20pink%20smoked%20salmon%20slices%2C%20and%20fresh%20green%20arugula%20leaves%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1026',
    description: 'Cena fresca, elegante y cero fogones. Untar, enrollar, cortar por la mitad y disfrutar.',
    ingredients: [
      '1 tortilla de trigo grande',
      '2 cucharadas generosas de queso crema',
      '80g de salmón ahumado en lonchas',
      '1 puñado de rúcula o canónigos',
      '1 pizca de pimienta negra'
    ],
    steps: [
      'Unta toda la tortilla de trigo con el queso crema.',
      'Coloca las lonchas de salmón ahumado en el centro y pon encima el puñado de rúcula.',
      'Añade un toque de pimienta negra, enrolla apretando bien y corta en diagonal en dos mitades.'
    ],
    tip: 'Funciona igual de bien cambiando el salmón por pechuga de pavo en lonchas y unas rodajas de aguacate.'
  },
  {
    id: 'vago_27',
    title: 'Crema de Calabacín y Quesitos en 12 Minutos',
    category: 'Cenas',
    time: '12 min',
    laziness: 'Súper fácil',
    tools: '1 olla + batidora',
    servings: '2 pers.',
    image: 'https://image.pollinations.ai/prompt/Velvety%20light%20green%20zucchini%20cream%20soup%20in%20a%20ceramic%20bowl%20topped%20with%20crispy%20croutons%20and%20a%20drizzle%20of%20olive%20oil%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1027',
    description: 'Reconfortante, suave y sin pelar el calabacín. Los quesitos en porciones le dan una textura aterciopelada al instante.',
    ingredients: [
      '2 calabacines medianos lavados (sin pelar)',
      '350ml de caldo de pollo o verduras',
      '3 quesitos en porciones',
      '1 cucharada de aceite de oliva',
      'Sal y pimienta'
    ],
    steps: [
      'Corta los calabacines en rodajas gruesas (no hace falta pelarlos, la piel da color y fibra).',
      'Ponlos en una olla con el caldo caliente y una pizca de sal, y cuece tapado a fuego fuerte durante 9 minutos hasta que estén tiernos.',
      'Retira del fuego, añade los 3 quesitos y el aceite de oliva, y tritura todo con la batidora hasta dejarla fina.'
    ],
    tip: 'Sírvela con unos picatostes de bolsa o taquitos de jamón por encima para darle contraste crujiente.'
  },
  {
    id: 'vago_28',
    title: 'Langostinos al Ajillo en Sartén en 4 Minutos',
    category: 'Cenas',
    time: '4 min',
    laziness: 'Pereza Máxima',
    tools: '1 sartén',
    servings: '1-2 pers.',
    image: 'https://image.pollinations.ai/prompt/Spanish%20gambas%20al%20ajillo%20sizzling%20peeled%20pink%20prawns%20in%20olive%20oil%20with%20golden%20garlic%20slices%20and%20chili%20in%20a%20small%20skillet%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1028',
    description: 'Usando colas de langostino ya peladas (frescas o descongeladas), tienes un plato de marisco en 4 minutos contados.',
    ingredients: [
      '200g de colas de langostino peladas',
      '3 cucharadas de aceite de oliva virgen extra',
      '1 cucharadita de ajo picado de bote (o 2 dientes)',
      '1 cayena (opcional) y sal'
    ],
    steps: [
      'Calienta el aceite en una sartén pequeña a fuego medio-alto con el ajo y la cayena 30 segundos.',
      'Echa las colas de langostino bien secas y una pizca de sal.',
      'Saltea 1 minuto y medio por cada lado hasta que cambien a color rosado brillante y sirve inmediatamente con pan para mojar.'
    ],
    tip: 'Ten siempre una bolsa de colas de langostino peladas en el congelador: se descongelan bajo el grifo en 3 minutos.'
  },
  {
    id: 'vago_29',
    title: 'Tosta Caliente de Atún Fundido (Tuna Melt)',
    category: 'Cenas',
    time: '7 min',
    laziness: 'Cero esfuerzo',
    tools: '1 bol + tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Open-faced%20tuna%20melt%20toast%20with%20creamy%20tuna%20salad%20covered%20with%20melted%20golden%20cheddar%20cheese%20on%20toasted%20bread%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1029',
    description: 'El clásico sándwich abierto americano: cremoso por dentro y con queso fundido por encima.',
    ingredients: [
      '2 rebanadas de pan rústico o de molde',
      '1 lata de atún escurrida',
      '1 cucharada de mayonesa',
      '2 lonchas de queso cheddar o gouda',
      '1 pizca de pimienta negra'
    ],
    steps: [
      'Tuesta ligeramente las rebanadas de pan.',
      'Mezcla en un bol el atún escurrido con la mayonesa y la pimienta.',
      'Reparte la mezcla sobre las tostadas, cubre cada una con una loncha de queso.',
      'Mete al microondas 40 segundos (o 3 minutos en freidora de aire) hasta que el queso se derrita.'
    ],
    tip: 'Unas rodajas finas de tomate debajo del atún le dan un frescor brutal.'
  },
  {
    id: 'vago_30',
    title: 'Champiñones Salteados con Jamón y Huevo Cuajado',
    category: 'Cenas',
    time: '9 min',
    laziness: 'Súper fácil',
    tools: '1 sartén',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Sauteed%20sliced%20mushrooms%20with%20diced%20serrano%20ham%20and%20two%20sunny-side%20eggs%20cooked%20together%20in%20a%20skillet%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1030',
    description: 'Compra la bandeja de champiñones ya laminados y ahorra todo el trabajo de limpieza y corte.',
    ingredients: [
      '200g de champiñones laminados',
      '60g de taquitos de jamón serrano',
      '2 huevos',
      '1 cucharada de aceite de oliva',
      '1/2 cucharadita de ajo en polvo'
    ],
    steps: [
      'Saltea los champiñones laminados en una sartén con aceite a fuego fuerte durante 4 minutos hasta que suelten el agua y se doren.',
      'Añade los taquitos de jamón y el ajo en polvo y saltea 1 minuto más.',
      'Haz dos huecos, casca los huevos dentro, tapa la sartén y deja 3 minutos a fuego medio hasta que cuajen las claras.'
    ],
    tip: 'Si tapas la sartén los últimos 2 minutos, el vapor cuaja la parte superior del huevo sin tener que darle la vuelta.'
  },
  {
    id: 'vago_31',
    title: 'Brócoli con Queso Fundido al Microondas en 5 Minutos',
    category: 'Cenas',
    time: '5 min',
    laziness: 'Pereza Máxima',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Steamed%20green%20broccoli%20florets%20smothered%20in%20melted%20cheddar%20and%20mozzarella%20cheese%20in%20a%20ceramic%20bowl%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1031',
    description: 'La forma más rápida y rica de comer verdura sin hervir ollas ni llenar la cocina de vapor.',
    ingredients: [
      '250g de arbolitos de brócoli (fresco o congelado)',
      '2 cucharadas de agua',
      '50g de queso rallado',
      '1 cucharada de aceite de oliva y sal'
    ],
    steps: [
      'Pon los arbolitos de brócoli en un bol apto para microondas con las 2 cucharadas de agua y una pizca de sal.',
      'Tapa el bol con un plato llano y cocina en el microondas 3 minutos y medio a máxima potencia.',
      'Escurre si queda algo de agua, echa el aceite y el queso rallado encima, y mete 45 segundos más sin tapa hasta que funda.'
    ],
    tip: 'Con unos taquitos de bacon o jamón por encima está tan bueno que parece otro plato.'
  },
  {
    id: 'vago_33',
    title: 'Ensalada Caprese en 3 Minutos (Mozzarella y Tomate)',
    category: 'Cenas',
    time: '3 min',
    laziness: 'Sin cocinar',
    tools: '1 plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Italian%20caprese%20salad%20with%20alternating%20slices%20of%20ripe%20red%20tomatoes%20and%20fresh%20white%20mozzarella%20cheese%2C%20olive%20oil%2C%20and%20oregano%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1033',
    description: 'Fresca, italiana y sin encender absolutamente nada. Solo cortar y aliñar.',
    ingredients: [
      '1 bola de queso mozzarella fresca',
      '2 tomates maduros',
      '2 cucharadas de aceite de oliva virgen extra',
      '1 cucharadita de orégano o albahaca seca',
      'Sal en escamas y vinagre balsámico'
    ],
    steps: [
      'Corta los tomates y la bola de mozzarella en rodajas del mismo grosor.',
      'Altérnalas en un plato formando un círculo o fila.',
      'Aliña con aceite de oliva, unas gotas de balsámico, sal y orégano por encima.'
    ],
    tip: 'Si usas tomatitos cherry y bolitas mini de mozzarella no hace falta ni usar cuchillo.'
  },
  {
    id: 'vago_34',
    title: 'Patata Asada Rellena al Microondas en 8 Minutos',
    category: 'Cenas',
    time: '8 min',
    laziness: 'Cero esfuerzo',
    tools: '1 plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Baked%20jacket%20potato%20cut%20open%20and%20loaded%20with%20melted%20cheese%2C%20tuna%2C%20and%20butter%20on%20a%20plate%2C%20appetizing%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1034',
    description: 'En el horno tarda 1 hora; en el microondas sale tierna por dentro en 7 minutos.',
    ingredients: [
      '1 patata grande lavada (con piel)',
      '1 lata de atún o taquitos de jamón',
      '40g de queso rallado',
      '1 cucharada de mantequilla o aceite',
      'Sal y pimienta'
    ],
    steps: [
      'Lava la patata, sécala y pínchala 6 o 7 veces por todos lados con un tenedor para que no reviente.',
      'Métela directamente en el microondas 7 minutos a máxima potencia (dándole la vuelta a mitad de tiempo).',
      'Ábrela por la mitad a lo largo, aplasta un poco la pulpa con el tenedor, pon la mantequilla, sal, el queso y el atún.',
      'Mete 45 segundos más para que se funda el queso y a comer con cuchara.'
    ],
    tip: 'Puedes usar las bolsas de patatas especiales para microondas del súper: salen aún más tiernas en 6 minutos.'
  },
  {
    id: 'vago_45',
    title: 'Sopa Rápida de Fideos con Huevo Escalfado en 6 Minutos',
    category: 'Cenas',
    time: '6 min',
    laziness: 'Pereza Máxima',
    tools: '1 cazo',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Warm%20golden%20chicken%20noodle%20soup%20with%20thin%20vermicelli%20noodles%2C%20poached%20egg%2C%20and%20diced%20ham%20in%20a%20bowl%2C%20cozy%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1045',
    description: 'Cena calentita de invierno en 6 minutos usando caldo de brick y fideos cabello de ángel.',
    ingredients: [
      '400ml de caldo de pollo de brick',
      '50g de fideos finos (cabello de ángel)',
      '1 huevo',
      '30g de taquitos de jamón serrano'
    ],
    steps: [
      'Pon el caldo a hervir en un cazo pequeño a fuego fuerte.',
      'Cuando hierva, echa los fideos finos y los taquitos de jamón.',
      'Al minuto, casca el huevo dentro del caldo hirviendo, apaga el fuego, tapa el cazo 2 minutos y sirve.'
    ],
    tip: 'El calor residual cuaja el huevo dejándolo tierno y delicioso sin manchar nada más.'
  },
  {
    id: 'vago_46',
    title: 'Huevos al Plato con Tomate y Guisantes al Microondas',
    category: 'Cenas',
    time: '4 min',
    laziness: 'Pereza Máxima',
    tools: '1 plato hondo',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Spanish%20huevos%20al%20plato%20with%20two%20baked%20eggs%20over%20rich%20red%20tomato%20sauce%2C%20green%20peas%2C%20and%20diced%20ham%20in%20a%20deep%20dish%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1046',
    description: 'Versión ultra rápida de los clásicos huevos a la flamenca sin encender el horno.',
    ingredients: [
      '4 cucharadas de tomate frito',
      '2 huevos',
      '2 cucharadas de guisantes de lata',
      '30g de taquitos de jamón o chorizo',
      'Sal y orégano'
    ],
    steps: [
      'Pon el tomate frito en la base de un plato hondo apto para microondas junto con los guisantes y el jamón.',
      'Casca los 2 huevos encima y pincha ligeramente cada yema con la punta de un cuchillo.',
      'Tapa con papel film o una tapa de microondas y cocina 1 minuto y 40 segundos a potencia media-alta.'
    ],
    tip: 'Pinchar la yema evita que explote en el microondas y deja que se cocine uniforme.'
  },
  {
    id: 'vago_47',
    title: 'Ensalada César Express con Pollo Crujiente',
    category: 'Cenas',
    time: '5 min',
    laziness: 'Sin cocinar',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Fresh%20chicken%20Caesar%20salad%20with%20crisp%20romaine%20lettuce%2C%20sliced%20crispy%20chicken%2C%20parmesan%20shavings%2C%20croutons%2C%20and%20creamy%20Caesar%20dressing%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1047',
    description: 'Bolsa de brotes tiernos, tiras de pollo ya hechas y salsa César: cena lista en 3 minutos.',
    ingredients: [
      '1 bolsa de lechuga romana o brotes tiernos',
      '120g de tiras de pollo asado o empanado',
      '30g de lascas de queso parmesano',
      '1 puñado de picatostes de bolsa',
      '3 cucharadas de salsa César'
    ],
    steps: [
      'Vuelca la bolsa de lechuga en un bol grande.',
      'Añade las tiras de pollo (puedes darles 40 segundos de microondas si las prefieres templadas).',
      'Incorpora el parmesano, los picatostes y la salsa César, mezcla y listo.'
    ],
    tip: 'Añade los picatostes justo al final para que no se ablanden.'
  },
  {
    id: 'vago_63',
    title: 'Revuelto de Gulas y Gambas al Ajillo en 5 Minutos',
    category: 'Cenas',
    time: '5 min',
    laziness: 'Pereza Máxima',
    tools: '1 sartén',
    servings: '1-2 pers.',
    image: 'https://image.pollinations.ai/prompt/Spanish%20scrambled%20eggs%20revuelto%20with%20gulas%20baby%20eels%20and%20pink%20shrimp%20in%20garlic%20olive%20oil%20served%20with%20crusty%20bread%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1063',
    description: 'Cena de lujo en cinco minutos abriendo una bandeja de gulas y otra de gambas peladas.',
    ingredients: [
      '1 bandeja de gulas (200g)',
      '100g de colas de gambas peladas',
      '2 huevos',
      '2 cucharadas de aceite de oliva y ajo picado'
    ],
    steps: [
      'Saltea en una sartén con aceite y ajo las gambas y las gulas durante 2 minutos a fuego medio-alto.',
      'Casca los 2 huevos directamente encima, baja el fuego y remueve suavemente 1 minuto hasta que cuajen jugosos.',
      'Sirve inmediatamente con pan tostado.'
    ],
    tip: 'No dejes que el huevo se seque: apaga el fuego en cuanto empiece a espesar.'
  },

  // ================= MERIENDAS (MUY SENCILLAS Y RÁPIDAS) =================
  {
    id: 'vago_32',
    title: 'Nachos Express con Queso y Guacamole en 3 Minutos',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Pereza Máxima',
    tools: '1 plato',
    servings: '1-2 pers.',
    image: 'https://image.pollinations.ai/prompt/Plate%20of%20crispy%20corn%20tortilla%20nachos%20covered%20with%20melted%20yellow%20cheddar%20cheese%20and%20a%20scoop%20of%20fresh%20green%20guacamole%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1032',
    description: 'Merienda salada súper rápida para compartir o picar viendo una serie sin manchar nada.',
    ingredients: [
      '1 puñado grande de totopos de maíz (nachos)',
      '60g de queso cheddar rallado',
      '2 cucharadas de guacamole preparado'
    ],
    steps: [
      'Extiende los totopos en un plato apto para microondas.',
      'Reparte el queso cheddar por encima y calienta 1 minuto hasta que funda.',
      'Pon cucharadas de guacamole frío encima y come al momento.'
    ],
    tip: 'Si tienes jalapeños en rodajas, pon 4 o 5 por encima antes de fundir el queso.'
  },
  {
    id: 'vago_35',
    title: 'Hummus con Zanahorias Baby y Picos de Pan',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Small%20bowl%20of%20creamy%20chickpea%20hummus%20with%20olive%20oil%20surrounded%20by%20fresh%20orange%20baby%20carrots%20and%20crunchy%20breadsticks%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1035',
    description: 'Merienda saludable en 2 minutos abriendo la tarrina y mojando directamente.',
    ingredients: [
      '1 tarrina de hummus clásico o de aguacate',
      '1 puñado de zanahorias baby lavadas',
      '4 picos de pan o regañás',
      '1 chorrito de aceite de oliva'
    ],
    steps: [
      'Sirve el hummus en un cuenco pequeño o ábrelo directamente.',
      'Riégalo con unas gotas de aceite de oliva.',
      'Moja las zanahorias baby y los picos de pan.'
    ],
    tip: 'Las zanahorias baby ya vienen peladas y listas para comer.'
  },
  {
    id: 'vago_48',
    title: 'Rollito Dulce de Plátano, Crema de Cacao y Tortilla',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 cuchillo',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Sliced%20sweet%20wheat%20tortilla%20roll-ups%20filled%20with%20chocolate%20hazelnut%20spread%20and%20whole%20banana%20slices%20on%20a%20small%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1048',
    description: 'Merienda dulce en 2 minutos enrollando un plátano entero dentro de una tortilla de trigo untada.',
    ingredients: [
      '1 tortilla de trigo mediana',
      '1 plátano maduro',
      '1 cucharada generosa de crema de cacao o cacahuete'
    ],
    steps: [
      'Extiende la tortilla de trigo en un plato y úntala con la crema de cacao o cacahuete.',
      'Coloca el plátano pelado entero en un extremo y enrolla apretando como un sushi gigante.',
      'Córtalo en rodajas gruesas o cómelo entero a mordiscos.'
    ],
    tip: 'Si lo metes 15 segundos al microondas antes de comer, el chocolate queda fundido.'
  },
  {
    id: 'vago_49',
    title: 'Tostada Rápida de Queso Crema y Mermelada de Fresa',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Two%20golden%20toasted%20bread%20slices%20thickly%20spread%20with%20white%20cream%20cheese%20and%20red%20strawberry%20jam%20on%20a%20plate%2C%20bright%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1049',
    description: 'Sabe exactamente igual que una tarta de queso pero tardas 3 minutos en prepararla.',
    ingredients: [
      '2 rebanadas de pan de molde o pan tostado',
      '2 cucharadas de queso crema tipo Philadelphia',
      '2 cucharaditas de mermelada de fresa o frambuesa'
    ],
    steps: [
      'Tuesta las rebanadas de pan hasta que estén crujientes.',
      'Unta una capa generosa de queso crema en cada rebanada.',
      'Pon encima la mermelada y disfruta.'
    ],
    tip: 'Si desmenuzas media galleta María por encima parece cheesecake auténtica.'
  },
  {
    id: 'vago_50',
    title: 'Palomitas Caseras en Bol de Cristal al Microondas',
    category: 'Meriendas',
    time: '4 min',
    laziness: 'Pereza Máxima',
    tools: '1 bol',
    servings: '1-2 pers.',
    image: 'https://image.pollinations.ai/prompt/Glass%20bowl%20overflowing%20with%20freshly%20popped%20fluffy%20salted%20popcorn%20on%20a%20cozy%20table%2C%20warm%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1050',
    description: 'Palomitas recién hechas sin aditivos en 3 minutos dentro de un bol tapado con un plato.',
    ingredients: [
      '50g de maíz para palomitas',
      '1 cucharadita de aceite de oliva o girasol',
      '1 pizca de sal'
    ],
    steps: [
      'Pon el maíz y la cucharadita de aceite en un bol hondo apto para microondas y remueve.',
      'Tapa el bol con un plato llano y mete al microondas 3 minutos a máxima potencia (para cuando pasen 2 segundos entre explosiones).',
      'Destapa con cuidado con el vapor, añade sal y a comer en el mismo bol.'
    ],
    tip: 'Si las prefieres dulces, espolvorea un poco de azúcar glas o canela recién hechas.'
  },
  {
    id: 'vago_51',
    title: 'Sándwich Rápido de Crema de Cacahuete y Plátano',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: 'Ninguno',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Halved%20soft%20sandwich%20filled%20with%20creamy%20peanut%20butter%20and%20fresh%20sliced%20banana%20on%20a%20plate%2C%20natural%20daylight%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1051',
    description: 'Merienda energética clásica de 2 minutos que quita el hambre al instante.',
    ingredients: [
      '2 rebanadas de pan de molde',
      '1 cucharada de crema de cacahuete',
      '1/2 plátano en rodajas'
    ],
    steps: [
      'Unta la crema de cacahuete en una rebanada de pan.',
      'Coloca encima el plátano cortado en rodajas.',
      'Tapa con la otra rebanada y listo.'
    ],
    tip: 'Unas pepitas de chocolate negro por dentro lo hacen irresistible.'
  },
  {
    id: 'vago_52',
    title: 'Bocadillo Rápido de Jamón Serrano, Tomate y Aceite',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Sin cocinar',
    tools: 'Ninguno',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Spanish%20crusty%20bread%20bocadillo%20sandwich%20filled%20with%20crushed%20red%20tomato%2C%20olive%20oil%2C%20and%20thin%20slices%20of%20serrano%20ham%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1052',
    description: 'La merienda española infalible de toda la vida en 3 minutos.',
    ingredients: [
      '1 panecillo o mollete abierto',
      '3 lonchas de jamón serrano',
      '2 cucharadas de tomate triturado natural',
      '1 chorrito de aceite de oliva virgen extra'
    ],
    steps: [
      'Abre el panecillo y úntalo con el tomate triturado.',
      'Añade un buen chorrito de aceite de oliva.',
      'Coloca las lonchas de jamón serrano encima y cierra el bocadillo.'
    ],
    tip: 'Si tuestas el pan 1 minuto antes queda aún más crujiente.'
  },
  {
    id: 'vago_53',
    title: 'Manzana en Gajos con Crema de Cacahuete y Canela',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Fresh%20sliced%20red%20apple%20wedges%20arranged%20next%20to%20a%20dollop%20of%20peanut%20butter%20dusted%20with%20cinnamon%20on%20a%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1053',
    description: 'Crujiente, dulce y saciante en dos minutos sin encender nada.',
    ingredients: [
      '1 manzana roja o verde lavada',
      '2 cucharadas de crema de cacahuete',
      '1 pizca de canela en polvo'
    ],
    steps: [
      'Corta la manzana en gajos quitando el corazón.',
      'Pon la crema de cacahuete en un lado del plato con un toque de canela.',
      'Moja cada gajo de manzana y come.'
    ],
    tip: 'Con un chorrito de miel por encima está brutal.'
  },
  {
    id: 'vago_54',
    title: 'Tosta Rápida de Aguacate y Pavo en 3 Minutos',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Crispy%20toast%20topped%20with%20mashed%20green%20avocado%20and%20folded%20sliced%20turkey%20breast%20with%20black%20pepper%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1054',
    description: 'Merienda salada ligera y proteica en menos de tres minutos.',
    ingredients: [
      '1 rebanada grande de pan tostado',
      '1/2 aguacate maduro',
      '2 lonchas de pechuga de pavo',
      '1 pizca de sal y pimienta'
    ],
    steps: [
      'Tuesta la rebanada de pan.',
      'Aplasta el medio aguacate encima con un tenedor y pon sal y pimienta.',
      'Coloca las lonchas de pavo encima y listo.'
    ],
    tip: 'Unas semillas de sésamo o chía por encima le dan un toque crujiente.'
  },
  {
    id: 'vago_55',
    title: 'Batido Cremoso de Plátano, Leche y Galletas en 2 Minutos',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 batidora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Tall%20glass%20of%20creamy%20frothy%20banana%20and%20biscuit%20milkshake%20dusted%20with%20cinnamon%20on%20top%2C%20bright%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1055',
    description: 'La merienda líquida clásica de infancia lista en 60 segundos de batidora.',
    ingredients: [
      '1 plátano maduro',
      '200ml de leche fría',
      '3 galletas tipo María',
      '1 pizca de canela'
    ],
    steps: [
      'Mete el plátano troceado, la leche fría, las galletas y la canela en el vaso de la batidora.',
      'Bate 30 segundos hasta que quede espumoso y sin grumos.',
      'Sirve en un vaso alto y bebe al momento.'
    ],
    tip: 'Añade una cucharadita de cacao en polvo si lo quieres de chocolate.'
  },
  {
    id: 'vago_64',
    title: 'Sándwich de Nocilla o Nutella Caliente y Crujiente',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Cero esfuerzo',
    tools: '1 sandwichera',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Golden%20toasted%20sandwich%20triangles%20oozing%20melted%20chocolate%20hazelnut%20spread%20on%20a%20plate%2C%20appetizing%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1064',
    description: 'Pan crujiente por fuera y crema de cacao fundida por dentro en 2 minutos de sandwichera o tostadora.',
    ingredients: [
      '2 rebanadas de pan de molde',
      '1 cucharada generosa de crema de cacao y avellanas'
    ],
    steps: [
      'Unta la crema de cacao en el interior de las rebanadas dejando 1 cm libre en los bordes.',
      'Cierra el sándwich y tuéstalo en la sandwichera o sartén 2 minutos hasta que quede dorado por fuera.',
      'Corta en triángulos y deja templar 30 segundos antes de morder.'
    ],
    tip: 'Si le metes 3 rodajas finas de plátano o fresa dentro antes de tostarlo es otro nivel.'
  },
  {
    id: 'vago_65',
    title: 'Yogur con Trozos de Chocolate Negro y Nueces',
    category: 'Meriendas',
    time: '1 min',
    laziness: 'Sin cocinar',
    tools: '1 cuchara',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Creamy%20natural%20yogurt%20in%20a%20bowl%20topped%20with%20chopped%20dark%20chocolate%20chunks%20and%20walnut%20halves%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1065',
    description: 'Merienda de 60 segundos directa en el envase o en un bol: saciante, crujiente y deliciosa.',
    ingredients: [
      '1 yogur natural o griego (125g)',
      '2 onzas de chocolate negro troceadas',
      '4 nueces peladas partidas con la mano'
    ],
    steps: [
      'Abre el yogur (o viértelo en un bol pequeño).',
      'Parte con los dedos las onzas de chocolate y las nueces directamente encima.',
      'Remueve y come al instante.'
    ],
    tip: 'Con un chorrito de miel por encima queda aún más dulce si usas yogur natural sin azúcar.'
  },
  {
    id: 'vago_66',
    title: 'Rollitos Rápidos de Jamón York y Queso Crema',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: 'Ninguno',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Rolled%20slices%20of%20cooked%20ham%20filled%20with%20white%20cream%20cheese%20arranged%20on%20a%20plate%2C%20clean%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1066',
    description: 'Merienda salada sin pan, súper proteica y lista en 2 minutos abriendo dos paquetes.',
    ingredients: [
      '4 lonchas de jamón cocido de buena calidad',
      '2 cucharadas de queso crema untable',
      '1 pizca de orégano o pimienta'
    ],
    steps: [
      'Extiende cada loncha de jamón cocido en un plato.',
      'Unta un poco de queso crema en el centro de cada loncha y espolvorea orégano.',
      'Enrolla cada loncha como un canelón y listo para comer con la mano.'
    ],
    tip: 'Puedes meter un palito de zanahoria o un pepinillo dentro de cada rollito para darle toque crujiente.'
  },
  {
    id: 'vago_67',
    title: 'Tostada Dulce de Mantequilla y Azúcar o Miel',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Warm%20golden%20toast%20with%20melting%20butter%20and%20a%20drizzle%20of%20golden%20honey%20on%20a%20ceramic%20plate%2C%20morning%20light%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1067',
    description: 'La merienda más sencilla y reconfortante que existe con pan recién tostado.',
    ingredients: [
      '2 rebanadas de pan de molde o barra',
      '1 cucharada de mantequilla',
      '1 cucharada de miel o azúcar'
    ],
    steps: [
      'Tuesta el pan hasta que esté bien caliente y dorado.',
      'Unta la mantequilla nada más salir de la tostadora para que se derrita al instante.',
      'Añade la miel (o espolvorea el azúcar) por encima y come caliente.'
    ],
    tip: 'Un toque de canela en polvo encima del azúcar o la miel la hace oler increíble.'
  },
  {
    id: 'vago_68',
    title: 'Quesadillas Express de Jamón y Queso en Microondas',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Pereza Máxima',
    tools: '1 plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Folded%20soft%20wheat%20tortilla%20half-moon%20filled%20with%20melted%20cheese%20and%20ham%20on%20a%20plate%2C%20simple%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1068',
    description: 'Merienda salada caliente en 60 segundos doblando una tortilla de trigo con queso y jamón.',
    ingredients: [
      '1 tortilla de trigo mediana',
      '2 lonchas de queso tierno o mozzarella',
      '2 lonchas de jamón cocido o pavo'
    ],
    steps: [
      'Pon el queso y el jamón en una mitad de la tortilla de trigo.',
      'Dóblala por la mitad formando una media luna.',
      'Mete en el microondas 45 segundos hasta que el queso se funda por completo.'
    ],
    tip: 'Si la quieres crujiente por fuera, métela 2 minutos en la tostadora en vertical o en la sandwichera.'
  },
  {
    id: 'vago_69',
    title: 'Batido Helado de Fresa y Yogur en 2 Minutos',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 batidora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Pink%20creamy%20strawberry%20yogurt%20smoothie%20in%20a%20glass%20with%20a%20fresh%20strawberry%20on%20the%20rim%2C%20bright%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1069',
    description: 'Smoothie cremoso tipo Petit Suisse líquido hecho en un minuto con fresas y yogur.',
    ingredients: [
      '6 fresas frescas lavadas (o congeladas)',
      '1 yogur griego natural',
      '50ml de leche fría',
      '1 cucharadita de miel o azúcar'
    ],
    steps: [
      'Quita las hojas verdes a las fresas y mételas en la batidora con el yogur, la leche y la miel.',
      'Bate 30 segundos hasta obtener una crema rosa suave y fría.',
      'Sirve en un vaso y bebe al momento.'
    ],
    tip: 'Si usas fresas congeladas te queda con textura de granizado cremoso al instante.'
  },
  {
    id: 'vago_70',
    title: 'Tosta de Queso Fresco de Burgos con Miel y Nueces',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Toasted%20rustic%20bread%20topped%20with%20thick%20slices%20of%20white%20fresh%20cheese%2C%20walnut%20pieces%2C%20and%20a%20drizzle%20of%20honey%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1070',
    description: 'Merienda mediterránea ligera, dulce-salada y lista en 3 minutos sin cocinar.',
    ingredients: [
      '2 rebanadas de pan tostado',
      '1 tarrina individual de queso fresco de Burgos',
      '4 nueces troceadas',
      '1 cucharada de miel'
    ],
    steps: [
      'Tuesta las rebanadas de pan.',
      'Corta el queso fresco en lonchas gruesas y colócalo encima del pan.',
      'Reparte las nueces troceadas por encima y termina con un hilo de miel.'
    ],
    tip: 'Funciona igual de bien con requesón o queso ricotta.'
  },
  {
    id: 'vago_71',
    title: 'Galletas María Rellenas de Crema de Cacao o Cacahuete',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 cuchillo',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Round%20classic%20tea%20biscuits%20sandwiched%20with%20chocolate%20cream%20filling%20on%20a%20plate%20next%20to%20a%20glass%20of%20milk%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1071',
    description: 'El clásico bocadito dulce de merienda infantil listo en 2 minutos para mojar en leche.',
    ingredients: [
      '6 galletas tipo María o Tostada',
      '2 cucharaditas de crema de cacao o cacahuete',
      '1 vaso de leche fría o templada'
    ],
    steps: [
      'Unta una galleta con crema de cacao o cacahuete y tápala con otra formando un sándwich.',
      'Repite hasta tener 3 sándwiches de galleta.',
      'Acompaña con un vaso de leche y disfruta.'
    ],
    tip: 'Si les pones queso crema dentro parecen mini tartas de queso crujientes.'
  },
  {
    id: 'vago_72',
    title: 'Montadito Rápido de Lomo Embuchado y Queso Manchego',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: 'Ninguno',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Small%20crusty%20Spanish%20baguette%20sandwich%20filled%20with%20sliced%20cured%20pork%20loin%20lomo%20embuchado%20and%20manchego%20cheese%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1072',
    description: 'Bocadito salado tradicional en 2 minutos abriendo el pan y metiendo embutido y queso.',
    ingredients: [
      '1 pulguita o trozo de barra de pan',
      '4 lonchas de lomo embuchado',
      '2 cuñas finas de queso semicurado o manchego',
      '1 chorrito de aceite de oliva'
    ],
    steps: [
      'Abre el pan por la mitad y echa un chorrito de aceite de oliva en la miga.',
      'Coloca las lonchas de lomo embuchado y el queso encima.',
      'Cierra el montadito y listo.'
    ],
    tip: 'Si le das 20 segundos de microondas el queso se ablanda y suelta todo su aroma.'
  },
  {
    id: 'vago_73',
    title: 'Plátano con Yogur Griego y Virutas de Chocolate',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Sliced%20ripe%20banana%20in%20a%20bowl%20topped%20with%20creamy%20white%20Greek%20yogurt%20and%20dark%20chocolate%20shavings%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1073',
    description: 'Merienda fresca, rápida y dulce que se prepara cortando un plátano en rodajas.',
    ingredients: [
      '1 plátano maduro',
      '1 yogur griego natural',
      '1 onza de chocolate rallado o en virutas'
    ],
    steps: [
      'Pela y corta el plátano en rodajas dentro de un bol.',
      'Echa el yogur griego por encima.',
      'Espolvorea el chocolate picado o rallado y come con cuchara.'
    ],
    tip: 'Un poco de coco rallado por encima le da un toque tropical buenísimo.'
  },
  {
    id: 'vago_74',
    title: 'Tosta de Paté o Sobrasada con un Toque de Miel',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Crispy%20toasted%20bread%20spread%20with%20Spanish%20red%20sobrasada%20sausage%20and%20a%20light%20drizzle%20of%20honey%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1074',
    description: 'Merienda salada con contraste dulce brutal lista en lo que tarda en saltar la tostadora.',
    ingredients: [
      '2 rebanadas de pan tostado o biscotes',
      '2 cucharadas de sobrasada untable o paté',
      '1 cucharadita de miel'
    ],
    steps: [
      'Tuesta las rebanadas de pan hasta que estén crujientes.',
      'Unta la sobrasada o el paté sobre el pan caliente para que se extienda fácil.',
      'Añade unas gotas de miel por encima y disfruta.'
    ],
    tip: 'Si usas biscotes crujientes ya comprados no necesitas ni tostadora: 30 segundos.'
  },
  {
    id: 'vago_75',
    title: 'Vaso de Leche con Cereales Crujientes y Fruta Picada',
    category: 'Meriendas',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Bowl%20of%20crunchy%20cornflakes%20cereal%20with%20cold%20milk%20and%20fresh%20sliced%20strawberries%20and%20banana%2C%20bright%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1075',
    description: 'El clásico bol de cereales mejorado con trocitos de fruta fresca en 2 minutos.',
    ingredients: [
      '200ml de leche fría (o bebida vegetal)',
      '1 puñado grande de tus cereales favoritos',
      '1/2 plátano o 3 fresas en rodajas'
    ],
    steps: [
      'Vierte la leche fría en un bol.',
      'Añade los cereales y corta encima el plátano o las fresas en rodajas.',
      'Come al momento antes de que se ablanden.'
    ],
    tip: 'Si te gusta el cacao, echa una cucharadita de cacao en polvo a la leche antes de poner los cereales.'
  },
  {
    id: 'vago_76',
    title: 'Salchichas Express al Microondas Envueltas en Pan de Molde',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Pereza Máxima',
    tools: '1 plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Two%20warm%20hot%20dogs%20wrapped%20in%20soft%20sliced%20bread%20with%20melted%20cheese%20and%20ketchup%20drizzle%20on%20a%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1076',
    description: 'Perrito caliente ultra rápido usando pan de molde normal y loncha de queso.',
    ingredients: [
      '2 salchichas tipo Frankfurt cocidas',
      '2 rebanadas de pan de molde sin corteza',
      '2 lonchas de queso fundido',
      'Kétchup o mostaza al gusto'
    ],
    steps: [
      'Pon una loncha de queso sobre cada rebanada de pan de molde y coloca una salchicha encima.',
      'Enrolla el pan abrazando la salchicha.',
      'Mete en el microondas 45 segundos hasta que el queso se funda y pegue el pan, y añade salsa encima.'
    ],
    tip: 'Si les das 2 minutos en freidora de aire quedan dorados y crujientes por fuera.'
  },
  {
    id: 'vago_77',
    title: 'Brochetas Frías de Tomatitos Cherry, Queso y Aceitunas',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Sin cocinar',
    tools: 'Palillos',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Small%20appetizer%20skewers%20with%20red%20cherry%20tomatoes%2C%20white%20cheese%20cubes%2C%20and%20green%20olives%20on%20a%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1077',
    description: 'Picoteo salado fresco en 3 minutos ensartando ingredientes listos de la nevera.',
    ingredients: [
      '6 tomates cherry lavados',
      '6 dados de queso semicurado o bolitas de mozzarella',
      '6 aceitunas sin hueso',
      '1 chorrito de aceite de oliva y orégano'
    ],
    steps: [
      'Ensarta en palillos un tomate cherry, un dado de queso y una aceituna.',
      'Colócalos en un plato y echa unas gotas de aceite de oliva y orégano por encima.',
      'Listo para picar.'
    ],
    tip: 'Puedes añadir un taquito de jamón serrano o pavo en cada palillo.'
  },
  {
    id: 'vago_78',
    title: 'Tosta de Crema de Cacahuete, Rodajas de Plátano y Miel',
    category: 'Meriendas',
    time: '3 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Golden%20toast%20spread%20with%20peanut%20butter%2C%20topped%20with%20overlapping%20banana%20slices%20and%20a%20drizzle%20of%20honey%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1078',
    description: 'Tostada crujiente dulce y energética lista en 3 minutos.',
    ingredients: [
      '2 rebanadas de pan tostado',
      '2 cucharadas de crema de cacahuete',
      '1 plátano en rodajas',
      '1 cucharadita de miel'
    ],
    steps: [
      'Tuesta el pan hasta que quede crujiente.',
      'Unta la crema de cacahuete mientras el pan aún está templado.',
      'Coloca las rodajas de plátano encima y termina con un hilo de miel.'
    ],
    tip: 'Unas semillas de chía o sésamo por encima quedan genial.'
  },

  // ================= DESAYUNOS =================
  {
    id: 'vago_6',
    title: 'Tostada Suprema de Aguacate, Huevo y Feta',
    category: 'Desayunos',
    time: '8 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Artisan%20sourdough%20toast%20topped%20with%20mashed%20avocado%2C%20sliced%20boiled%20eggs%2C%20crumbled%20white%20feta%20cheese%2C%20and%20olive%20oil%2C%20morning%20light%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1006',
    description: 'Un desayuno de cafetería moderna en menos de diez minutos. Llena muchísimo y tiene grasas saludables y proteínas.',
    ingredients: [
      '2 rebanadas de pan de hogaza',
      '1 aguacate maduro',
      '2 huevos cocidos',
      '30g de queso feta',
      '1 chorrito de zumo de limón',
      '1 cucharada de aceite de oliva'
    ],
    steps: [
      'Pon las dos rebanadas de pan en la tostadora hasta que queden bien crujientes para que aguanten el peso.',
      'Parte el aguacate por la mitad, saca la pulpa con una cuchara directamente sobre las tostadas y aplástala con un tenedor.',
      'Echa unas gotas de zumo de limón y sal por encima del aguacate.',
      'Corta los huevos cocidos en rodajas y repártelos encima de cada tostada.',
      'Desmenuza el queso feta por encima con los dedos y termina con un hilo fino de aceite de oliva.'
    ],
    tip: 'Compra los paquetes de huevos ya cocidos en el supermercado: duran semanas en la nevera y te ahorran 12 minutos de hervir agua.'
  },
  {
    id: 'vago_9',
    title: 'Tortitas de Plátano y Avena (3 Ingredientes)',
    category: 'Desayunos',
    time: '10 min',
    laziness: 'Súper fácil',
    tools: '1 sartén + vaso',
    servings: '1-2 pers.',
    image: 'https://image.pollinations.ai/prompt/Stack%20of%20golden%20banana%20oat%20pancakes%20topped%20with%20melted%20dark%20chocolate%20squares%20and%20cinnamon%20on%20a%20plate%2C%20breakfast%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1009',
    description: 'Sin azúcar añadido, saludables y tiernas. Solo tienes que aplastar un plátano, mezclar con huevo y avena, y directo a la sartén.',
    ingredients: [
      '1 plátano maduro',
      '2 huevos camperos grandes',
      '4 cucharadas de copos de avena',
      '1 pizca de canela en polvo'
    ],
    steps: [
      'Pela el plátano en un plato hondo y aplástalo con un tenedor hasta hacerlo puré.',
      'Añade los 2 huevos al plato y bate bien junto con el plátano.',
      'Incorpora las 4 cucharadas de avena y la canela, mezcla bien y deja reposar la masa 2 minutos.',
      'Calienta una sartén antiadherente a fuego medio con una gotita de aceite repartida con papel de cocina.',
      'Vierte cucharadas de masa formando tortitas pequeñas y cocina 1 minuto y medio por cada lado.'
    ],
    tip: 'Sírvelas con un par de onzas de chocolate negro por encima mientras aún están calientes para que se derrita solo.'
  },
  {
    id: 'vago_11',
    title: 'Revuelto Cremoso de Huevos y Queso en Taza',
    category: 'Desayunos',
    time: '3 min',
    laziness: 'Pereza Máxima',
    tools: '1 taza',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Fluffy%20creamy%20scrambled%20eggs%20with%20melted%20yellow%20cheese%20served%20inside%20a%20ceramic%20breakfast%20mug%20with%20black%20pepper%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1011',
    description: 'Huevos revueltos súper esponjosos listos en el microondas sin manchar una sola sartén ni tener que fregar aceite.',
    ingredients: [
      '2 huevos camperos grandes',
      '2 cucharadas de leche',
      '30g de queso rallado',
      '1 pizca de sal y pimienta'
    ],
    steps: [
      'Engrasa ligeramente el interior de una taza grande con una gota de aceite o mantequilla.',
      'Casca los 2 huevos dentro, añade la leche, la sal y la pimienta, y bate bien con un tenedor.',
      'Mete la taza al microondas 45 segundos a máxima potencia.',
      'Sácala, añade el queso rallado, remueve con el tenedor y mete 30 segundos más hasta que cuaje jugoso.'
    ],
    tip: 'Añade unos trocitos de pavo o cebollino picado con tijeras justo antes de la segunda tanda de microondas.'
  },
  {
    id: 'vago_12',
    title: 'Bol de Yogur Griego, Granola y Miel Crujiente',
    category: 'Desayunos',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Creamy%20Greek%20yogurt%20bowl%20topped%20with%20crunchy%20oat%20granola%2C%20sliced%20banana%2C%20fresh%20berries%2C%20and%20a%20drizzle%20of%20honey%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1012',
    description: 'Desayuno energético de cero esfuerzo: cremoso, crujiente y dulce en menos de lo que tarda en hacerse el café.',
    ingredients: [
      '200g de yogur griego natural',
      '4 cucharadas de granola crujiente',
      '1 plátano o puñado de frutos rojos',
      '1 cucharada de miel'
    ],
    steps: [
      'Vuelca el yogur griego en un bol y alísalo con el dorso de la cuchara.',
      'Corta el plátano en rodajas directamente encima del bol.',
      'Espolvorea la granola por encima para que mantenga todo su toque crujiente.',
      'Termina con un hilo de miel por encima y come al instante.'
    ],
    tip: 'Si le añades una cucharada de crema de cacahuete te aguanta el hambre hasta la hora de comer sin pestañear.'
  },
  {
    id: 'vago_13',
    title: 'Sándwich Mixto Dorado con Costra de Queso',
    category: 'Desayunos',
    time: '6 min',
    laziness: 'Súper fácil',
    tools: '1 sartén',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Golden%20pan-toasted%20ham%20and%20cheese%20sandwich%20with%20a%20crispy%20grilled%20cheese%20crust%20on%20the%20outside%2C%20cut%20in%20half%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1013',
    description: 'El bikini de toda la vida elevado a otro nivel tostando un poco de queso por fuera para dejarlo crujiente y dorado.',
    ingredients: [
      '2 rebanadas de pan de molde brioche',
      '2 lonchas de jamón cocido',
      '3 lonchas de queso havarti o cheddar',
      '1 nuez de mantequilla'
    ],
    steps: [
      'Monta el sándwich poniendo 2 lonchas de queso y el jamón en medio.',
      'Unta ligeramente las caras exteriores del pan con mantequilla.',
      'Dóralo en una sartén a fuego medio 2 minutos por un lado, dale la vuelta y pon la tercera loncha de queso encima.',
      'Cuando se funda un poco, dale una vuelta rápida 20 segundos para que ese queso exterior se tueste crujiente.'
    ],
    tip: 'Un toque de orégano seco por dentro lo convierte al instante en un sándwich estilo pizza.'
  },
  {
    id: 'vago_14',
    title: 'Avena Nocturna de Cacao (Overnight Oats)',
    category: 'Desayunos',
    time: '3 min',
    laziness: 'Sin cocinar',
    tools: '1 tarro',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Glass%20jar%20of%20creamy%20chocolate%20overnight%20oats%20topped%20with%20banana%20slices%20and%20chopped%20walnuts%2C%20morning%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1014',
    description: 'La preparas en 2 minutos por la noche removiendo en un vaso y por la mañana tienes un pudin frío cremoso listo en la nevera.',
    ingredients: [
      '5 cucharadas de copos de avena suaves',
      '150ml de leche o bebida vegetal',
      '1 cucharada de cacao puro en polvo',
      '1 cucharadita de miel o sirope'
    ],
    steps: [
      'Pon la avena, el cacao y la miel dentro de un tarro o vaso ancho.',
      'Vierte la leche encima y remueve con una cuchara hasta que no queden grumos secos.',
      'Tápalo y déjalo en la nevera toda la noche (mínimo 4 horas).',
      'Por la mañana remueve, pon unas rodajas de plátano o nueces encima y listo.'
    ],
    tip: 'Haz 2 o 3 tarros el domingo por la noche y tienes el desayuno de media semana solucionado.'
  },
  {
    id: 'vago_15',
    title: 'Torrija Express de Pan de Molde en Sartén',
    category: 'Desayunos',
    time: '8 min',
    laziness: 'Súper fácil',
    tools: '1 sartén + plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Golden%20caramelized%20French%20toast%20slices%20dusted%20with%20cinnamon%20sugar%20and%20drizzled%20with%20honey%20on%20a%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1015',
    description: 'Desayuno de domingo en menos de 10 minutos con ingredientes que siempre hay en casa.',
    ingredients: [
      '2 rebanadas gruesas de pan de molde',
      '1 huevo grande',
      '80ml de leche',
      '1 cucharadita de azúcar y canela',
      '1 nuez de mantequilla'
    ],
    steps: [
      'Bate en un plato hondo el huevo con la leche, el azúcar y la canela.',
      'Empapa las rebanadas de pan 15 segundos por cada lado sin que lleguen a romperse.',
      'Derrite la mantequilla en una sartén a fuego medio y dora las rebanadas 2 minutos por cada lado.',
      'Sirve calientes con un poco más de canela o un chorrito de miel.'
    ],
    tip: 'Si usas pan tipo brioche queda el doble de tierno y apenas necesita azúcar.'
  },
  {
    id: 'vago_56',
    title: 'Tostada Pan Tumaca con Aceite de Oliva Virgen Extra',
    category: 'Desayunos',
    time: '4 min',
    laziness: 'Cero esfuerzo',
    tools: '1 tostadora',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Spanish%20pan%20con%20tomate%20rustic%20toasted%20bread%20rubbed%20with%20fresh%20red%20tomato%2C%20extra%20virgin%20olive%20oil%2C%20and%20sea%20salt%20flakes%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1056',
    description: 'El desayuno mediterráneo más sencillo y agradecido de todos.',
    ingredients: [
      '2 rebanadas de pan de pueblo',
      '1 tomate maduro',
      '2 cucharadas de aceite de oliva virgen extra',
      '1 pizca de sal'
    ],
    steps: [
      'Tuesta el pan hasta que esté dorado.',
      'Parte el tomate por la mitad y frótalo directamente sobre el pan caliente.',
      'Riega con aceite de oliva y añade una pizca de sal.'
    ],
    tip: 'Si frotas medio diente de ajo suavemente antes del tomate gana muchísimo sabor.'
  },
  {
    id: 'vago_57',
    title: 'Gofres Rápidos en Sandwichera (2 Ingredientes)',
    category: 'Desayunos',
    time: '6 min',
    laziness: 'Súper fácil',
    tools: 'Sandwichera',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Golden%20crispy%20triangle%20waffles%20made%20in%20a%20sandwich%20press%20topped%20with%20Greek%20yogurt%20and%20chocolate%20drizzle%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1057',
    description: 'Truco viral para hacer gofres esponjosos sin tener gofrera.',
    ingredients: [
      '1 huevo',
      '3 cucharadas de harina de avena o trigo',
      '2 cucharadas de leche',
      '1 pizca de levadura química'
    ],
    steps: [
      'Mezcla todos los ingredientes en un vaso con un tenedor hasta que no haya grumos.',
      'Vierte la mezcla en la sandwichera caliente ligeramente engrasada.',
      'Cierra y cocina 3 minutos hasta que esté dorado.'
    ],
    tip: 'Sírvelo con yogur griego y miel o crema de cacao.'
  },
  {
    id: 'vago_79',
    title: 'Huevos Revueltos con Bacon Crujiente al Microondas',
    category: 'Desayunos',
    time: '4 min',
    laziness: 'Pereza Máxima',
    tools: '1 plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Fluffy%20scrambled%20eggs%20with%20crispy%20diced%20bacon%20bits%20served%20next%20to%20a%20slice%20of%20toast%20on%20a%20breakfast%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1079',
    description: 'Desayuno americano completo sin salpicaduras de aceite en la cocina.',
    ingredients: [
      '2 huevos',
      '40g de taquitos de bacon',
      '1 cucharada de leche',
      '1 pizca de pimienta negra'
    ],
    steps: [
      'Pon los taquitos de bacon en un plato hondo apto para microondas y calienta 1 minuto para que suelten su grasa y queden crujientes.',
      'Casca los 2 huevos encima, añade la leche y bate con un tenedor en el mismo plato.',
      'Cocina 1 minuto más removiendo a mitad de tiempo hasta que cuajen.'
    ],
    tip: 'Acompaña con una tostada y café y tienes energía para toda la mañana.'
  },

  // ================= POSTRES =================
  {
    id: 'vago_7',
    title: 'Mug Cake de Chocolate Fundido en 2 Minutos',
    category: 'Postres',
    time: '3 min',
    laziness: 'Pereza Máxima',
    tools: '1 taza',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Chocolate%20mug%20cake%20baked%20inside%20a%20ceramic%20mug%20with%20a%20spoon%20scooping%20out%20molten%20liquid%20chocolate%20center%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1007',
    description: 'Bizcocho de chocolate tierno con corazón líquido hecho y comido dentro de la misma taza. El remedio definitivo para un antojo dulce nocturno.',
    ingredients: [
      '4 cucharadas de harina de trigo',
      '3 cucharadas de azúcar',
      '2 cucharadas de cacao puro en polvo',
      '3 cucharadas de leche',
      '2 cucharadas de aceite suave',
      '1 onza de chocolate negro'
    ],
    steps: [
      'Coge una taza grande de desayuno (de al menos 300ml para que no rebose al subir).',
      'Echa dentro los ingredientes secos: la harina, el azúcar y el cacao en polvo. Mézclalos bien con un tenedor.',
      'Añade la leche y el aceite, y remueve con el tenedor hasta obtener una crema espesa y sin grumos.',
      'Clava la onza de chocolate justo en el centro de la masa hasta que quede cubierta.',
      'Mete la taza en el microondas durante 1 minuto y 15 segundos a 800W.',
      'Deja reposar 1 minuto antes de meter la cuchara para no quemarte con el chocolate fundido del interior.'
    ],
    tip: 'No te pases de tiempo en el microondas: 15 segundos de más pueden dejarlo seco. Si tu microondas es muy potente (1000W), ponlo solo 1 minuto.'
  },
  {
    id: 'vago_10',
    title: 'Tarta de Queso Rápida en Vaso (Sin Horno)',
    category: 'Postres',
    time: '6 min',
    laziness: 'Sin cocinar',
    tools: '1 vaso',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/No-bake%20cheesecake%20in%20a%20clear%20glass%20layered%20with%20crushed%20biscuit%20base%2C%20white%20cream%20cheese%20filling%2C%20and%20red%20strawberry%20jam%20on%20top%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1010',
    description: 'Todo el sabor de una cheesecake cremosa montada por capas en un vaso en 5 minutos, sin gelatina, sin horno y sin esperas.',
    ingredients: [
      '3 galletas tipo María o Digestive',
      '100g de queso crema',
      '2 cucharadas de yogur griego natural',
      '1 cucharada de miel',
      '2 cucharadas de mermelada de fresa'
    ],
    steps: [
      'Mete las galletas dentro de una bolsita o envuélvelas en papel de cocina y aplástalas con un vaso hasta hacerlas migas.',
      'Echa las migas de galleta en el fondo de un vaso ancho y presiónalas ligeramente con una cuchara.',
      'En un bol pequeño, mezcla el queso crema con el yogur griego y la miel removiendo 30 segundos hasta que quede una crema lisa.',
      'Vierte la crema de queso encima de la base de galleta en el vaso.',
      'Corona con las dos cucharadas de mermelada por encima y cómela al momento.'
    ],
    tip: 'Si usas galletas Lotus caramelizadas y crema de cacao o dulce de leche por encima, queda a nivel de pastelería.'
  },
  {
    id: 'vago_36',
    title: 'Vasito de Mousse Rápida de Chocolate (2 Ingredientes)',
    category: 'Postres',
    time: '5 min',
    laziness: 'Súper fácil',
    tools: '1 bol + varillas',
    servings: '2 pers.',
    image: 'https://image.pollinations.ai/prompt/Airy%20rich%20dark%20chocolate%20mousse%20in%20a%20small%20glass%20cup%20garnished%20with%20fresh%20raspberries%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1036',
    description: 'Textura aireada e intensa con solo chocolate negro y nata para montar.',
    ingredients: [
      '100g de chocolate negro postres',
      '200ml de nata líquida para montar (mín. 35% MG) muy fría'
    ],
    steps: [
      'Trocea el chocolate en un bol y derrítelo en el microondas en tandas de 30 segundos removiendo cada vez.',
      'Deja templar el chocolate 2 minutos mientras montas la nata fría hasta que forme picos suaves.',
      'Incorpora la nata al chocolate poco a poco con movimientos envolventes.',
      'Reparte en dos vasitos y deja enfriar 20 minutos en la nevera (o cómelo al momento).'
    ],
    tip: 'Unas escamas de sal o frambuesas por encima lo hacen parecer de restaurante.'
  },
  {
    id: 'vago_37',
    title: 'Plátano Asado al Microondas con Chocolate y Nueces',
    category: 'Postres',
    time: '3 min',
    laziness: 'Pereza Máxima',
    tools: '1 plato',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Warm%20roasted%20peeled%20banana%20split%20lengthwise%20filled%20with%20melted%20chocolate%2C%20chopped%20walnuts%2C%20and%20cinnamon%20on%20a%20plate%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1037',
    description: 'Postre caliente, dulce y natural sin azúcar añadido en menos de tres minutos.',
    ingredients: [
      '1 plátano maduro',
      '2 onzas de chocolate negro o con leche',
      '3 nueces troceadas',
      '1 pizca de canela'
    ],
    steps: [
      'Pela el plátano, ponlo en un plato y hazle un corte superficial a lo largo sin llegar al fondo.',
      'Mete las onzas de chocolate partidas dentro del corte del plátano.',
      'Calienta en el microondas 1 minuto y 15 segundos hasta que el plátano esté tierno y el chocolate fundido.',
      'Espolvorea las nueces troceadas y la canela por encima.'
    ],
    tip: 'Con una bola de helado de vainilla al lado es un espectáculo.'
  },
  {
    id: 'vago_38',
    title: 'Natillas Express de Microondas en 4 Minutos',
    category: 'Postres',
    time: '4 min',
    laziness: 'Súper fácil',
    tools: '1 bol',
    servings: '2 pers.',
    image: 'https://image.pollinations.ai/prompt/Spanish%20natillas%20creamy%20yellow%20vanilla%20custard%20in%20a%20ceramic%20bowl%20topped%20with%20a%20round%20Maria%20biscuit%20and%20cinnamon%20powder%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1038',
    description: 'Natillas caseras cremosas sin estar removiendo al fuego sin parar.',
    ingredients: [
      '250ml de leche',
      '2 yemas de huevo',
      '2 cucharadas de azúcar',
      '1 cucharada rasa de maicena',
      '1/2 cucharadita de esencia de vainilla y 2 galletas'
    ],
    steps: [
      'Bate en un bol apto para microondas las yemas, el azúcar, la maicena y la vainilla.',
      'Añade la leche poco a poco mezclando bien con varillas hasta que no queden grumos.',
      'Mete al microondas 2 minutos a máxima potencia, saca y bate fuerte con las varillas.',
      'Mete 1 minuto más, vuelve a batir hasta que espese cremosa, reparte en cuencos y pon una galleta encima.'
    ],
    tip: 'Espolvorea canela en polvo por encima mientras aún están templadas.'
  },
  {
    id: 'vago_39',
    title: 'Helado Cremoso Instantáneo de Plátano y Cacao',
    category: 'Postres',
    time: '4 min',
    laziness: 'Sin cocinar',
    tools: '1 batidora',
    servings: '1-2 pers.',
    image: 'https://image.pollinations.ai/prompt/Creamy%20chocolate%20banana%20nice%20cream%20scoops%20in%20a%20bowl%20topped%20with%20chocolate%20chips%20and%20chopped%20nuts%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1039',
    description: 'Helado tipo soft-serve súper cremoso triturando plátano congelado. Sin heladera y listo al momento.',
    ingredients: [
      '2 plátanos maduros cortados en rodajas y congelados',
      '1 cucharada de cacao puro en polvo',
      '2 cucharadas de leche'
    ],
    steps: [
      'Saca las rodajas de plátano del congelador y déjalas 2 minutos a temperatura ambiente.',
      'Ponlas en el vaso de la batidora o picadora junto con el cacao y las 2 cucharadas de leche.',
      'Tritura durante 1 minuto hasta que pase de migas a una crema suave y helada.',
      'Sirve inmediatamente con virutas de chocolate o frutos secos.'
    ],
    tip: 'Ten siempre una bolsa con plátanos maduros en rodajas en el congelador para hacer este helado cuando quieras.'
  },
  {
    id: 'vago_40',
    title: 'Fresas con Nata Montada Rápida y Virutas de Chocolate',
    category: 'Postres',
    time: '5 min',
    laziness: 'Sin cocinar',
    tools: '1 bol',
    servings: '1-2 pers.',
    image: 'https://image.pollinations.ai/prompt/Fresh%20quartered%20red%20strawberries%20in%20a%20glass%20dessert%20cup%20topped%20with%20swirled%20whipped%20cream%20and%20dark%20chocolate%20shavings%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1040',
    description: 'Clásico infalible, fresco y dulce sin encender ningún electrodoméstico.',
    ingredients: [
      '200g de fresas frescas lavadas',
      '150ml de nata montada en spray o para montar',
      '1 cucharada de azúcar (opcional)',
      '20g de chocolate negro rallado o en virutas'
    ],
    steps: [
      'Quita el rabito verde a las fresas y córtalas en cuartos dentro de un bol o copa.',
      'Si las fresas están algo ácidas, espolvorea la cucharada de azúcar y remueve.',
      'Cubre generosamente con la nata montada y termina con las virutas de chocolate por encima.'
    ],
    tip: 'Unas gotas de vinagre balsámico sobre las fresas antes de poner la nata potencian muchísimo su dulzor natural.'
  },
  {
    id: 'vago_58',
    title: 'Affogato Italiano (Helado de Vainilla con Café Caliente)',
    category: 'Postres',
    time: '2 min',
    laziness: 'Sin cocinar',
    tools: '1 copa',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Italian%20affogato%20dessert%20with%20two%20scoops%20of%20vanilla%20ice%20cream%20in%20a%20glass%20with%20hot%20espresso%20being%20poured%20over%20and%20a%20wafer%20biscuit%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1058',
    description: 'El postre más elegante de Italia en 2 minutos: contraste frío y caliente irresistible.',
    ingredients: [
      '2 bolas de helado de vainilla',
      '1 café expreso recién hecho bien caliente',
      '1 galleta barquillo o virutas de chocolate'
    ],
    steps: [
      'Pon las dos bolas de helado de vainilla en un vaso ancho o copa.',
      'Vierte por encima el café expreso recién hecho.',
      'Decora con un barquillo y come rápido antes de que se derrita del todo.'
    ],
    tip: 'Si usas café descafeinado puedes tomarlo de postre en la cena sin perder el sueño.'
  },
  {
    id: 'vago_59',
    title: 'Manzana Asada con Canela al Microondas en 4 Minutos',
    category: 'Postres',
    time: '4 min',
    laziness: 'Pereza Máxima',
    tools: '1 bol',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Warm%20baked%20red%20apple%20slices%20caramelized%20with%20brown%20sugar%20and%20cinnamon%20served%20with%20a%20dollop%20of%20Greek%20yogurt%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1059',
    description: 'Sabe a tarta de manzana caliente pero sin masa ni horno.',
    ingredients: [
      '1 manzana grande lavada',
      '1 cucharadita de azúcar moreno o miel',
      '1/2 cucharadita de canela',
      '1 cucharada de agua'
    ],
    steps: [
      'Quita el corazón de la manzana (o córtala en gajos gruesos) y ponla en un bol.',
      'Añade la cucharada de agua, el azúcar moreno y la canela.',
      'Tapa con un plato y cocina 3 minutos y medio en el microondas hasta que esté tierna.'
    ],
    tip: 'Acompáñala con una cucharada de yogur griego frío.'
  },
  {
    id: 'vago_60',
    title: 'Crema Rápida de Yogur, Limón y Galleta (Lemon Pie Express)',
    category: 'Postres',
    time: '4 min',
    laziness: 'Sin cocinar',
    tools: '1 vaso',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/No-bake%20lemon%20pie%20parfait%20in%20a%20glass%20with%20crushed%20digestive%20biscuits%2C%20creamy%20lemon%20yogurt%20mousse%2C%20and%20fresh%20lemon%20zest%20on%20top%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1060',
    description: 'Todo el frescor cítrico de una tarta de limón en vasito en 4 minutos.',
    ingredients: [
      '1 yogur griego natural azucarado',
      '1 cucharada de zumo de limón y ralladura',
      '2 galletas Digestive trituradas',
      '1 cucharadita de leche condensada'
    ],
    steps: [
      'Mezcla el yogur griego con el zumo de limón y la leche condensada.',
      'Pon las galletas trituradas en el fondo de un vaso.',
      'Vierte la crema de limón encima y decora con ralladura de limón.'
    ],
    tip: 'Si lo dejas 15 minutos en la nevera coge aún más cuerpo.'
  },
  {
    id: 'vago_80',
    title: 'Galletas con Pepitas de Chocolate en Taza en 1 Minuto',
    category: 'Postres',
    time: '3 min',
    laziness: 'Pereza Máxima',
    tools: '1 taza',
    servings: '1 pers.',
    image: 'https://image.pollinations.ai/prompt/Warm%20soft%20chocolate%20chip%20cookie%20baked%20in%20a%20mug%20with%20gooey%20melted%20chocolate%20chunks%20on%20top%2C%20food%20photography?width=800&height=600&model=flux&nologo=true&seed=1080',
    description: 'Una galleta gigante tierna y calentita hecha en una taza en 50 segundos de microondas.',
    ingredients: [
      '1 cucharada de mantequilla derretida',
      '1 cucharada de azúcar moreno',
      '1 yema de huevo',
      '3 cucharadas de harina de trigo',
      '1 puñado de pepitas o trocitos de chocolate'
    ],
    steps: [
      'Mezcla en una taza la mantequilla derretida con el azúcar moreno y la yema de huevo.',
      'Añade la harina y las pepitas de chocolate y remueve hasta formar una masa espesa.',
      'Cocina en el microondas 50 segundos a máxima potencia y come con cuchara aún templada.'
    ],
    tip: 'No la cocines más de 55 segundos para que quede jugosa por dentro como recién salida del horno.'
  }
];
