// Itinerario de aprendizaje: arroces valencianos. Dos revisiones independientes antes de publicarlo.
// Fuentes leídas el 15-dic-2026. Donde las fuentes discrepan, se dice quién dice qué.

const F = {
  gvaPaella: "Generalitat Valenciana (Turisme), receta «Paella valenciana», 4 raciones: https://multimedia.comunitatvalenciana.com/02DE7ACEB70B406FB083C79314A85B50/doc/3502033B71664D279541A3778485E8DD/Paella_Valenciana_ES_1.pdf",
  gvaBanda: "Generalitat Valenciana (Turisme), receta «Arroz a banda», 2 raciones: https://multimedia.comunitatvalenciana.com/9A5376070280474A9A8597A4DB6B956F/doc/D60657A1DAEE4BB3BB432419E3780A96/Arroz_a_banda_ES..pdf",
  gvaNegro: "Generalitat Valenciana (Turisme), receta «Arroz negro», 4 raciones: https://multimedia.comunitatvalenciana.com/33E70586E12C44D7ACBD573EDC59F5D2/doc/B3B6AB7C647A4EA79BFCB8A1899ED38A/Arroz_negro_ES..pdf",
  gvaHorno: "Generalitat Valenciana (Turisme), receta «Arroz al horno», 4 raciones: https://multimedia.comunitatvalenciana.com/C942487C0D194FCDBBE3CDAB798396DD/doc/24B854BB88014664B662069E1ABA5620/Arroz_al_horno_ES..pdf",
  gvaFideua: "Generalitat Valenciana (Turisme), receta «Fideuà de Gandia», 6 raciones: https://multimedia.comunitatvalenciana.com/4515D7DCAF9247BD9164A53F3D4FBF95/doc/BBE3CA027D6245C4BC26AC8294B1AD05/Fideua_de_Gandia_ES..pdf",
  gvaFideuaVideo: "Generalitat Valenciana (Turisme), «Fideuà de Gandia» (vídeo y texto): https://www.comunitatvalenciana.com/mediterraneo-en-accion/fideua-de-gandia-1",
  dacosta: "Quique Dacosta, cinco claves del arroz (¡Hola!, 2022): https://www.hola.com/cocina/noticias/20220705212326/como-hacer-el-arroz-perfecto-quique-dacosta/",
  dacostaCaldo: "Quique Dacosta, caldo de marisco para arroces (Directo al Paladar): https://www.directoalpaladar.com/cultura-gastronomica/esta-receta-caldo-marisco-chef-quique-dacosta-para-cualquier-tipo-arroz-plato-nochevieja",
  wpIngredientes: "Wikipaella, «Ingredientes»: https://wikipaella.org/ingredientes/",
  wpLena: "Wikipaella, «La leña, ingrediente de la paella» (2021): https://wikipaella.org/2021/11/25/la-lena-ingrediente-de-la-paella/",
  wpForn: "Wikipaella, «Arròs al forn, el padre de la paella» (2021): https://wikipaella.org/2021/11/24/arros-al-forn-el-padre-de-la-paella/",
  pliego: "Pliego de condiciones de la DOP Arroz de Valencia (MAPA, versión 2024): https://mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/arroz_de_valencia_2024_04_18_tcm30-211433.pdf",
  ucv: "Estudio de la Universidad Católica de Valencia impulsado por Rafael Vidal: los 10 ingredientes (Diari de Tarragona, 18-mar-2022): https://www.diaridetarragona.com/sociedad/154625/la-autentica-paella-10-ingredientes-y-los-domingos-20220318-0065-hjdt202203180065.html",
  sueca: "Receta del Concurso Internacional de Paella Valenciana de Sueca, avalada por el Club de Jefes de Cocina de la C. Valenciana (Esdiario, 10-sep-2017): https://www.esdiario.com/comunidad-valenciana/valencia/170910/13498/la-mejor-paella-del-mundo-se-cocina-en.html",
  dap: "Directo al Paladar, «Paella valenciana: la receta tradicional»: https://www.directoalpaladar.com/recetas-de-arroces/paella-valenciana-receta-tradicional",
  repsol: "Repsol, tienda de paelleros (preguntas frecuentes sobre diámetro y aros): https://www.repsol.es/tienda/hogar/cocina/paelleros",
  wikiBanda: "Wikipedia, «Arroz a banda»: https://es.wikipedia.org/wiki/Arroz_a_banda",
  wikiNegro: "Wikipedia, «Arroz negro (cocina española)»: https://es.wikipedia.org/wiki/Arroz_negro_(cocina_española)",
  wikiAlioli: "Wikipedia, «Alioli»: https://es.wikipedia.org/wiki/Alioli",
  wikiFideua: "Wikipedia, «Fideuá»: https://es.wikipedia.org/wiki/Fideuá",
  wikiHorno: "Wikipedia, «Arroz al horno»: https://es.wikipedia.org/wiki/Arroz_al_horno",
  senyoret: "Valencia Bonita, «Arroz del senyoret» (receta de Adolfo Cuquerella, 2020): https://www.valenciabonita.es/2020/05/08/arroz-del-senyoret/",
  march: "Lourdes March, «El libro de la paella y de los arroces», Alianza Editorial, 3.ª ed. 2017 (ISBN 978-84-9104-754-4); primer capítulo: https://alianzaeditorial.es/primer_capitulo/el-libro-de-la-paella-y-de-los-arroces.pdf",
  dapMorralla: "Directo al Paladar, «Cómo hacer un buen caldo de pescado a base de morralla» (1 kg de morralla, 2 l de agua, 30–40 min a fuego lento): https://www.directoalpaladar.com/recetas-de-sopas-y-cremas/como-hacer-un-buen-caldo-de-pescado-a-base-de-morralla",
  holaTipos: "¡Hola!, «Diferencias para preparar un arroz caldoso, un arroz meloso y un arroz seco» (con Quique Dacosta, Ángel León y Martín Berasategui): https://www.hola.com/cocina/noticias/20200714171976/arroz-meloso-caldoso-diferencias/",
  dapCaldoso: "Directo al Paladar, «Cómo hacer un arroz caldoso»: https://www.directoalpaladar.com/curso-de-cocina/como-hacer-un-arroz-caldoso",
  gvaCostra: "Generalitat Valenciana (Turisme), receta «Arroz con costra», 4 raciones: https://multimedia.comunitatvalenciana.com/09D08F4C137344CFB5297BDBEED211AF/doc/9F195051EC224622831EADFEDB12DC14/Arroz_con_costra_ES.pdf",
  wikiCostra: "Wikipedia, «Arroz con costra»: https://es.wikipedia.org/wiki/Arroz_con_costra",
  spainCostra: "Spain.info (Turespaña), receta «Arroz con costra»: https://www.spain.info/es/receta/arroz-con-costra/",
  aesan: "AESAN, «Intoxicación y toxiinfección por Bacillus cereus»: https://www.aesan.gob.es/dam/jcr:42f74eae-c50a-4b56-abca-22c0b76f7561/Intoxicaci%C3%B3n%20y%20toxiinfecci%C3%B3n%20por%20Bacillus%20cereus.pdf",
};

const SEG_ARROZ = "Arroz cocido y sobras (AESAN, Bacillus cereus): a la nevera enseguida si no se come en el momento y nunca más de 2 horas a temperatura ambiente; recipientes sin apilar para que enfríen parejo; al recalentar, al menos 74 °C durante 15 segundos. La toxina emética no se destruye al recalentar: lo que protege es enfriar pronto.";
const SEG_CALDO = "Caldo o fumet que sobre: a la nevera en cuanto deje de humear; la AESAN pide no dejar nada cocinado más de 2 horas a temperatura ambiente.";
const SEG_HUEVO = "Si lo ligas con yema cruda: a la nevera nada más hacerlo y sin guardar sobras; para gente vulnerable, huevo pasteurizado.";

export const ARROCES = {
  id: "arroces", nombre: "Arroces valencianos", lema: "La paella y sus arroces: fuego, caldo, punto y socarrat",
  intro: "Un recorrido para hacer una buena paella valenciana y, desde ella, los arroces del mar, la fideuà y el arroz al horno. Primero el recipiente, el fuego y el grano; después la paella completa, el punto y el socarrat; al final, las variantes con fumet y horno. Cada práctica es una prueba que se repite, en casa, anotando cantidades, tiempos y resultado.",
  etapas: [
    {
      id: "ar-1", titulo: "La paellera y el fuego",
      objetivo: "Elegir la paella y el fuego según los comensales y conseguir un hervor parejo en toda la base.",
      txt: "Todas las fuentes atan el resultado al recipiente y al fuego antes que a la receta: la capa de arroz debe ser fina y el calor debe llegar a toda la base. Sin eso, los tiempos y las proporciones de las etapas siguientes no se pueden comparar de una prueba a otra.",
      practicas: [
        {
          id: "ar-1-1", t: "El mapa de calor del fuego",
          que: "Ver dónde calienta de verdad el fuego bajo la paella antes de echar ingredientes.",
          como: "Usa la paella con la que vas a practicar y cubre el fondo con agua (en una de 40 cm, unos 1.000 ml). Enciende el fuego que vayas a usar (placa, paellero o leña) a potencia alta y mira dónde aparecen las primeras burbujas y dónde tarda en hervir. Repite con la potencia media y, si el paellero tiene dos aros, con uno y con los dos. Haz una foto o un dibujo de cada caso.",
          fijate: ["Si el hervor llega al borde a la vez que al centro", "Qué combinación de aros o potencia da el hervor más parejo", "Si la paella está plana o baila sobre el fuego"],
          receta: null, tecnicas: ["zonas-calor"], coste: "€", seguridad: ""
        },
        {
          id: "ar-1-2", t: "Tamaño de paella para cuántos",
          que: "Relacionar diámetro, comensales y grosor de la capa de arroz.",
          como: "Las fuentes no dan una única tabla: la Generalitat recomienda entre 42 y 55 cm para 4 personas; Quique Dacosta pone 220–240 g de arroz para 2 personas en una de 40–42 cm; la fideuà de Gandia de la Generalitat usa 47 cm para 6. Los fabricantes dan raciones distintas para la misma medida. Con la paella de práctica, haz un arroz sencillo con la cantidad de Dacosta y mide con una regla el grosor de la capa al echar el arroz. Anota diámetro, gramos de arroz y grosor.",
          fijate: ["Grosor de la capa: cuanto más fina, más uniforme sale", "Si el arroz cubre todo el fondo o deja zonas vacías", "Qué cantidad de arroz te da la capa que buscas en cada paella"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: ""
        },
        {
          id: "ar-1-3", t: "El paellero de gas",
          que: "Ajustar un paellero a la paella y usar sus aros para subir y bajar el fuego.",
          como: "Según Repsol, el paellero debe medir unos 10–15 cm menos que la paella para repartir el calor, y los de dos o más aros permiten paellas más grandes y controlar el fuego por zonas. Con agua en la paella, ensaya la secuencia de fuego que usarás en la etapa 2: fuerte, medio y suave, cronometrando cuánto tarda el hervor en responder a cada cambio. Anota la posición de la llave en cada fase.",
          fijate: ["Cuántos segundos tarda el hervor en bajar al cerrar un aro", "Si la llama sobresale del fondo y calienta los bordes o las asas", "Que puedas repetir la misma potencia otro día"],
          receta: null, tecnicas: ["zonas-calor"], coste: "€€", seguridad: "Paellero y bombona al aire libre o en un sitio bien ventilado; revisa la goma y las conexiones antes de encender."
        },
        {
          id: "ar-1-4", t: "Fuego de leña",
          que: "Preparar la leña por tamaños y usarla para dar potencia o mantener el hervor.",
          como: "Wikipaella prefiere leña de naranjo (poda de cítricos) o de vid, secada al sol, y la clasifica en tres grosores: «branqueta» (hasta 6–8 cm) para hacer brasa y combustión lenta; «mitjaneta» (1,5–3 cm), de 6 a 8 minutos de potencia moderada; y «arremulla» (hasta 1 cm), llama fuerte de 1 a 3 minutos, la de los primeros minutos de hervor del arroz. Prepara tres montones separados y, con agua en la paella, cronometra cuánto mantiene cada uno el hervor fuerte.",
          fijate: ["Cuánto dura el hervor fuerte con cada tamaño", "Si la llama lame toda la base o solo el centro", "Cómo bajar la potencia apartando leña sin apagar el fuego"],
          receta: null, tecnicas: ["zonas-calor"], coste: "€", seguridad: "Fuego solo donde esté permitido, con agua o extintor a mano."
        }
      ],
      fuentes: [F.gvaPaella, F.dacosta, F.gvaFideua, F.repsol, F.wpLena]
    },
    {
      id: "ar-2", titulo: "El arroz: variedades, proporción y tiempos",
      objetivo: "Elegir variedad, medir el caldo y repartir el tiempo de cocción en fases de fuego.",
      txt: "Con el fuego conocido, lo siguiente es el grano: cada variedad absorbe y aguanta distinto, y las proporciones de caldo cambian según el fuego y la paella. Aquí se practica con un «arroz sencillo»: solo arroz, aceite, sal y el líquido, sin carne ni verdura, para que solo cambie una cosa cada vez. Como el caldo en la propia paella se aprende en la etapa 3, en esta etapa el líquido es agua con sal o, si se quiere más sabor, un mismo caldo comprado (de pollo o de verduras) en todas las pruebas, para poder compararlas.",
      practicas: [
        {
          id: "ar-2-1", t: "Cata de variedades de la DO",
          que: "Comparar Bomba, Senia y Albufera en el mismo caldo y la misma paella.",
          como: "Compra un paquete de 1.000 g de cada variedad con DOP Arroz de Valencia. Haz tres arroces sencillos en días distintos, con la misma paella, el mismo líquido y el mismo fuego: 220 g de arroz y 1.100 ml de agua con sal o de caldo comprado en una de 40–42 cm (la proporción de Dacosta). El pliego de la DO da una amilosa del 16,3 % para Senia, 24,9 % para Bomba y 25,6 % para Albufera; Dacosta llama a la Bomba la más resistente (para empezar), a la Albufera más pequeña y elástica, con buena cremosidad, y a la Senia la más frágil y jugosa (para avanzados).",
          fijate: ["Cuál se pasa antes si alargas 2 minutos", "Cuál queda más suelto y cuál más meloso", "Cuál absorbe más sabor con el mismo líquido"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-2", t: "Proporción de caldo y evaporación",
          que: "Medir cuánto líquido necesita una paella concreta con un fuego concreto.",
          como: "Las fuentes dan referencias distintas: Dacosta, 1.100–1.200 ml de caldo por 220–240 g de arroz en paella de 40–42 cm; la Generalitat calcula el agua como el triple del volumen del arroz y, en su receta, para 400 g de arroz deja 1,2 l al echarlo (unas 3 veces el peso del arroz); Directo al Paladar parte también de tres volúmenes y avisa de que el fuego, la humedad y el tamaño de la paella lo cambian. Haz el mismo arroz con la proporción de Dacosta y con la de la Generalitat, y anota si sobra o falta caldo al final.",
          fijate: ["Si el arroz se queda duro con el caldo ya consumido (faltaba)", "Si queda caldo cuando el grano ya está hecho (sobraba)", "La cifra propia: ml de caldo por gramo de arroz para esa paella y ese fuego"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-3", t: "Las fases del fuego",
          que: "Repartir la cocción del arroz en fuego fuerte, medio y suave.",
          como: "Prueba las dos pautas publicadas. Generalitat: 5 minutos a fuego fuerte, 5 a medio y entre 5 y 8 a fuego muy suave, y 5 de reposo. Dacosta: 10 minutos a fuego vivo, 6 a media potencia y 2 al mínimo (unos 18 en total), y 2–3 de reposo, con la nota de que varía con gas o leña. Usa la misma variedad y proporción en las dos pruebas y cronometra cada fase.",
          fijate: ["Si el grano está hecho por igual en el centro y en el borde", "Cuál de las dos pautas encaja con el fuego usado", "Cuánto caldo queda al pasar a cada fase"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-4", t: "Repartir el arroz y no tocarlo",
          que: "Echar el arroz de forma que quede repartido sin tener que remover después.",
          como: "Directo al Paladar echa el arroz en diagonal, «en caballete», sobre el caldo hirviendo; después se extiende y ya no se remueve. Prueba a marcar el caballete y a repartir con la paleta una sola vez, con 220 g de arroz. Repite otro día removiendo a media cocción para notar la diferencia: remover suelta almidón y el arroz queda más cremoso.",
          fijate: ["Si queda una capa de grosor igual en toda la paella", "Que no queden granos pegados en el borde fuera del caldo", "La textura con y sin remover"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.pliego, F.dacosta, F.gvaPaella, F.dap]
    },
    {
      id: "ar-3", titulo: "Sofrito y caldo en la propia paella",
      objetivo: "Dorar la carne, sofreír verdura, pimentón y tomate y sacar el caldo en la misma paella, a una altura marcada.",
      txt: "En la paella valenciana el caldo no se hace aparte: sale del sofrito y del agua en la propia paella. Es la parte donde más sabor se gana o se pierde, y conviene dominarla antes de juntar todos los ingredientes.",
      practicas: [
        {
          id: "ar-3-1", t: "Dorar pollo y conejo",
          que: "Sellar la carne troceada en la paella sin quemar el fondo.",
          como: "Compra 480 g de pollo y 320 g de conejo troceados (cantidades de la Generalitat para 4). Calienta 120 ml de aceite de oliva virgen extra y dora la carne a fuego medio, en una capa, dándole la vuelta hasta que quede bien sellada por todos los lados. Wikipaella pide ser comedido con el aceite, porque el exceso da paellas grasientas.",
          fijate: ["Color tostado parejo en todas las piezas", "Que el fondo de la paella se dore sin ennegrecerse", "Cuánta grasa queda suelta al final"],
          receta: null, tecnicas: ["sellar-maillard", "despiezar-pollo"], coste: "€€", seguridad: ""
        },
        {
          id: "ar-3-2", t: "Pimentón y tomate sin quemar",
          que: "Añadir el pimentón con el fuego bajo y cubrirlo enseguida con el tomate.",
          como: "Con la carne dorada y las judías sofritas, baja el fuego, echa una cucharadita de pimentón dulce (unos 2 g) y remueve unos segundos; enseguida, 2 tomates maduros rallados (unos 200 g). Sofríe hasta que el tomate pierda el agua. Wikipaella recomienda pimentón de la Vega Baja y desaconseja el de la Vera; la receta de arroz a banda de la Generalitat, en cambio, usa pimentón de la Vera. Dacosta insiste en que las verduras evaporen su agua antes de seguir.",
          fijate: ["Que el pimentón no amargue (si huele a quemado, empieza otra vez)", "Que el tomate se reduzca y se oscurezca sin pegarse", "Diferencia de sabor entre los dos pimentones"],
          receta: null, tecnicas: ["sofrito"], coste: "€", seguridad: ""
        },
        {
          id: "ar-3-3", t: "El caldo y la marca de nivel",
          que: "Hervir el agua sobre el sofrito, salarla y reducirla hasta una altura conocida.",
          como: "Método de la Generalitat: echa el agua que corresponde al arroz (la Generalitat lo calcula como el triple de su volumen; en su receta, 1,2 l para 400 g de arroz, unas 3 veces el peso), fíjate en la altura a la que llega (en los remaches de las asas, por ejemplo) y añade el resto del agua hasta 2,6 l. Sala (unos 28 g) y hierve hasta que el caldo baje a la marca. Directo al Paladar deja cocer el caldo 25–30 minutos y echa el azafrán en ese momento. Prueba el caldo antes del arroz.",
          fijate: ["Que el caldo esté sabroso y algo salado antes de echar el arroz", "Cuánto tarda el fuego en bajar el caldo a la marca", "Si la marca te sirve para repetir la misma cantidad otro día"],
          receta: null, tecnicas: ["reducir"], coste: "€", seguridad: ""
        }
      ],
      fuentes: [F.gvaPaella, F.wpIngredientes, F.dap, F.dacosta, F.gvaBanda]
    },
    {
      id: "ar-4", titulo: "La paella valenciana completa",
      objetivo: "Hacer de principio a fin una paella valenciana con los ingredientes de consenso y saber qué es opcional según cada fuente.",
      txt: "Con fuego, grano y caldo practicados, toca juntar la receta. No hay una lista única: el estudio de la Universidad Católica de Valencia impulsado por Rafael Vidal da diez ingredientes que usan casi todos los cocineros (arroz, agua, aceite de oliva, sal, azafrán o colorante, tomate, judía verde plana, garrofó, pollo y conejo); la receta del concurso de Sueca añade ajo, pimentón y romero y admite como opcionales alcachofa, caracoles y pato; Wikipaella describe ingredientes básicos y variables según la comarca.",
      practicas: [
        {
          id: "ar-4-1", t: "La receta base para 4",
          que: "Seguir entera una receta publicada antes de cambiar nada.",
          como: "Receta de la Generalitat para 4, en paella de 42–55 cm: 480 g de pollo, 320 g de conejo, 200 g de judía verde, 24 granos de garrofó, 2 tomates rallados, 120 ml de aceite de oliva virgen extra, 0,8 cucharaditas de pimentón dulce, 32 hebras de azafrán, unos 28 g de sal, 400 g de arroz redondo DO Valencia y 2,6 l de agua reducidos a 1,2 l al echar el arroz. Ojo con el garrofó: la Generalitat pone «24 granos» para 4; Directo al Paladar, 500 g para 12 (unos 165 g para 4), y la práctica siguiente usa 150 g, mucho más. Orden: carne, judías, pimentón, tomate, agua, sal con garrofó (y tavella y caracoles si los usas), caldo, arroz, reposo de 5 minutos.",
          fijate: ["Sabor del caldo antes del arroz y del arroz al final", "Si el grano queda suelto y seco", "Qué cambiarías en la próxima: anótalo antes de comer"],
          receta: null, tecnicas: ["paella-socarrat", "sofrito"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-4-2", t: "Las legumbres frescas: ferraura y garrofó",
          que: "Conocer y tratar las dos legumbres de la paella.",
          como: "Wikipaella llama al garrofó «uno de los ingredientes con mayor personalidad» y a la judía verde plana (ferraura, bajoqueta, roiget) la segunda legumbre fresca presente en toda paella valenciana. Directo al Paladar avisa de que el garrofó congelado no es igual que el fresco de temporada. Haz la receta base dos veces: una con 150 g de garrofó fresco y otra con congelado (150 g está cerca de los 500 g para 12 de Directo al Paladar; la Generalitat, en la práctica anterior, pone solo «24 granos» para 4: anota la diferencia); mantén 200 g de ferraura troceada sofrita con la carne.",
          fijate: ["Textura del garrofó: entero y tierno o duro o deshecho", "Si la ferraura se dora sin quemarse", "Diferencia de sabor entre fresco y congelado"],
          receta: null, tecnicas: ["sofrito"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-4-3", t: "Los opcionales, uno cada vez",
          que: "Probar romero, ajo, caracoles, alcachofa o pato por separado para saber qué aporta cada uno.",
          como: "Cambia un solo ingrediente por paella. Romero: la Generalitat lo pone opcional al final, Directo al Paladar a mitad de cocción y lo retira antes de servir, la receta de Sueca lo incluye; el estudio de la UCV lo encuentra en el 52,2 % de los cocineros. Ajo: está en la receta de Sueca y no entre los diez de la UCV. Caracoles: opcionales en Sueca; para Wikipaella, «tercera proteína opcional». Alcachofa: 46,3 % y estacional según la UCV; fija en Castellón según Wikipaella. Pato: opcional en Sueca; Wikipaella aconseja reducir un 30 % el pollo si lo pones.",
          fijate: ["Qué aroma o sabor aporta cada uno", "Si alguno tapa al azafrán o al caldo", "Cuál entra en la paella habitual"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-4-4", t: "La paella grande del domingo",
          que: "Escalar la receta a 12 personas y llevar el fuego en una paella grande.",
          como: "Directo al Paladar, para 12: 1.500 g de arroz bomba, un pollo de corral, medio conejo, 500 g de judía verde plana, 500 g de garrofó y 500 g de caracoles (opcional), con cocción del arroz de 17–20 minutos y agua hirviendo a mano por si falta. Usa la proporción medida en la etapa 2 y anota cuánta agua hiciste falta.",
          fijate: ["Si el borde se cuece al mismo tiempo que el centro", "Si tuviste que añadir agua y dónde", "Cuánto tardó cada fase frente a la paella pequeña"],
          receta: null, tecnicas: ["paella-socarrat", "zonas-calor"], coste: "€€€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.ucv, F.sueca, F.wpIngredientes, F.gvaPaella, F.dap]
    },
    {
      id: "ar-5", titulo: "El punto del grano y el socarrat",
      objetivo: "Reconocer el punto del arroz y hacer socarrat sin quemar la paella.",
      txt: "Con la paella completa dominada, se afina el final: cuándo está el grano y cómo se forma la costra del fondo. Dacosta da cuatro factores para el socarrat: la potencia del fuego, la fécula del grano, algo de grasa (pollo, conejo, algunos pescados) y un caldo algo gelatinoso.",
      practicas: [
        {
          id: "ar-5-1", t: "Leer el punto del grano",
          que: "Probar el arroz a distintos minutos para saber cuándo está.",
          como: "En un arroz sencillo de 220 g, saca un par de granos del centro y del borde a los 12, 15 y 18 minutos de echar el arroz y muérdelos. Directo al Paladar busca un arroz «seco y suelto» al final de los 17–20 minutos; el pliego de la DO atribuye a la amilosa alta de la Bomba más resistencia a pasarse. Repite con Senia para ver la diferencia de margen.",
          fijate: ["El centro del grano: si queda blanco y duro, falta", "Granos enteros, sin abrirse", "Si centro y borde de la paella llegan juntos al punto"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-5-2", t: "El socarrat por el oído y el olfato",
          que: "Subir el fuego al final para tostar el fondo sin quemarlo.",
          como: "Con el caldo casi consumido y el grano a punto, sube el fuego 1–2 minutos hasta oír que crepita y huela a tostado; gira la paella si el fuego no es parejo. Raspa con la cuchara una esquina para mirar el color. Haz la prueba al menos tres veces, cambiando solo el tiempo del golpe final.",
          fijate: ["El sonido: crepitar seco, no hervor", "El olor: tostado, no a quemado", "Color de la costra: dorado oscuro y parejo en toda la base"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: ""
        },
        {
          id: "ar-5-3", t: "Caldo con gelatina para el socarrat",
          que: "Comprobar el efecto de un caldo algo gelatinoso en la costra.",
          como: "Dacosta cita como caldos algo gelatinosos los de pescado, huesos, costillas o manitas de cerdo. Haz el mismo arroz sencillo dos veces: una con agua y sofrito, y otra añadiendo al agua 500 g de costilla de cerdo troceada, hervida 30 minutos antes del arroz. Mismo fuego y mismo golpe final.",
          fijate: ["Si el socarrat se forma antes o más uniforme con el caldo de costilla", "Si se pega más el fondo", "Diferencia de sabor del grano"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-5-4", t: "El reposo",
          que: "Dejar reposar el arroz fuera del fuego el tiempo justo.",
          como: "Las pautas varían: la Generalitat reposa 5 minutos, Dacosta 2–3 y Directo al Paladar tapa la paella con un paño unos minutos. Prueba un día 2 minutos destapada y otro 5 minutos con paño, con el mismo arroz.",
          fijate: ["Si el grano termina de hacerse o se pasa", "Si el socarrat se reblandece con el paño", "Si el arroz llega a la mesa a buena temperatura"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.dacosta, F.gvaPaella, F.dap, F.pliego]
    },
    {
      id: "ar-6", titulo: "El fumet y el arroz a banda con su allioli",
      objetivo: "Hacer un fumet de pescado de roca, un allioli y un arroz a banda con ellos.",
      txt: "Es el primer arroz del mar: la técnica es la de la paella, pero el sabor sale de un caldo hecho aparte. El arroz a banda nació, según Wikipedia, como el segundo plato que los pescadores sacaban del caldo de morralla: primero el guiso con patatas y pescado, luego el arroz «aparte».",
      practicas: [
        {
          id: "ar-6-1", t: "Fumet de pescado de roca",
          que: "Extraer un caldo de pescado limpio y sabroso a fuego suave.",
          como: "Receta de Directo al Paladar («caldo de pescado a base de morralla», para 6): 1 kg de morralla o pescado de roca variado, 2 l de agua, 1 cebolla, 1 zanahoria, 1 tomate, la parte verde de 1 puerro y una ramita de perejil. Sofríe cebolla, puerro y tomate, saltea el pescado 4–5 minutos, añade el agua y cuece 30–40 minutos a fuego lento, sin que dé muchos borbotones; cuela. La fuente no dice cuánto caldo sale: mídelo al colar. La fideuà de la Generalitat usa otra base, sin dar el agua: 1,5 kg de morralla, 200 g de tomate, 1 cebolla, 1 ñora, 1 puerro, 1 zanahoria y perejil. Quique Dacosta, para su caldo de marisco con morralla, muslo de gallina y costilla de cerdo asados (otro caldo, no este fumet), lo cuece 1 hora a fuego lento sin que hierva, lo reposa 1 hora y lo cuela de una cazuela a otra sin triturar.",
          fijate: ["Caldo limpio, no turbio", "Sabor a pescado, no a marisco que tape todo", "Que no amargue (señal de hervor fuerte o de agallas)"],
          receta: null, tecnicas: ["fondo"], coste: "€€", seguridad: SEG_CALDO
        },
        {
          id: "ar-6-2", t: "Allioli de mortero",
          que: "Emulsionar ajo y aceite en el mortero, con y sin yema.",
          como: "Compra una cabeza de ajos y 250 ml de aceite de oliva. Maja 3 dientes con una pizca de sal hasta hacer pasta y añade el aceite casi gota a gota, sin parar de mover la maza, como describe Wikipedia; es la versión original, solo ajo y aceite. Si se te corta, el mismo artículo recoge que muchos añaden una yema al principio para ligar: haz la segunda prueba así.",
          fijate: ["Si liga y aguanta en la cuchara", "Cuánto aceite admite antes de cortarse", "Picor del ajo: crudo es mucho más fuerte"],
          receta: null, tecnicas: ["majado-almirez", "mayonesa"], coste: "€", seguridad: SEG_HUEVO
        },
        {
          id: "ar-6-3", t: "Arroz a banda para 2",
          que: "Cocer un arroz seco solo con fumet, ñora y sepia, sin tropezones de lucimiento.",
          como: "Receta de la Generalitat: 200 g de arroz, 1.200 ml de fumet caliente, 150 g de sepia y calamar, 3 ajos, 40 g de cebolla picada, 30 g de sofrito de tomate, 1 ñora, una cucharada de aceite, azafrán, una cucharadita de pimentón dulce de la Vera y sal. Remoja la ñora 15 minutos en agua caliente y raspa la pulpa. Sofríe ajo y cebolla, añade ñora y pimentón, luego la sepia y el calamar, el tomate y el azafrán; rehoga el arroz 2 minutos, echa el fumet, 8–10 minutos a fuego fuerte, 8–10 más a fuego bajo sin remover y 5 de reposo. Sírvelo con allioli.",
          fijate: ["Grano suelto y con sabor a mar", "Socarrat: aquí sale igual que en la paella", "Si el pimentón de la Vera ahúma demasiado; prueba otro día con pimentón dulce sin ahumar"],
          receta: null, tecnicas: ["paella-socarrat", "limpiar-calamar"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-6-4", t: "Los dos platos del pescador",
          que: "Sacar de un mismo fumet un guiso de patata y pescado y un arroz a banda.",
          como: "Según Wikipedia, en el caldo de morralla con sofrito de ajo y ñora se cuecen patatas y se sirven en plato sopero con allioli (caldero marinero), y con el resto del caldo se hace el arroz. Haz el doble de fumet de pescado de roca (etapa 6) (2 kg de morralla y 4 l de agua, la misma proporción). Al colarlo, aparta primero 1.200 ml para el arroz a banda de la práctica anterior; en el resto, cuece 500 g de patata y, al final, 300 g de pescado de roca limpio.",
          fijate: ["Que la patata absorba el caldo sin deshacerse", "Que el pescado no se pase", "Cuánto caldo sale del doble de receta: anótalo"],
          receta: null, tecnicas: ["fondo"], coste: "€€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.wikiBanda, F.gvaBanda, F.dapMorralla, F.gvaFideua, F.dacostaCaldo, F.wikiAlioli]
    },
    {
      id: "ar-7", titulo: "Arroz negro y arroz del senyoret",
      objetivo: "Limpiar sepia guardando la tinta y hacer un arroz negro y un senyoret con el mismo fumet.",
      txt: "Con el fumet y el allioli ya hechos, estos dos arroces cambian solo los tropezones y el color. El negro lleva la tinta de la sepia en el caldo; el senyoret lleva todo pelado y limpio, para comer sin mancharse las manos (Wikipedia).",
      practicas: [
        {
          id: "ar-7-1", t: "Limpiar sepia y guardar la tinta",
          que: "Abrir la sepia, quitar hueso y vísceras y apartar la bolsa de tinta sin romperla.",
          como: "Compra 400 g de sepia pequeña entera (sepionet). La Generalitat indica limpiar los sepionets, quitarles la barquilla (el hueso) y el estómago y guardar su tinta. Trabaja sobre una bandeja: localiza la bolsa de tinta, sepárala con cuidado y guárdala en un vaso con una cucharada de fumet.",
          fijate: ["Que la bolsa de tinta salga entera", "Que no queden restos de hueso ni de piel dura", "Cuánta tinta da cada pieza"],
          receta: null, tecnicas: ["limpiar-calamar"], coste: "€€", seguridad: ""
        },
        {
          id: "ar-7-2", t: "Arroz negro",
          que: "Cocer un arroz con la tinta disuelta en el fumet hasta que el color quede uniforme.",
          como: "Receta de la Generalitat para 4: 350 g de arroz bomba DO, 1,25 l de fumet de morralla, 3 ajos machacados, 2 cucharadas de salsa de tomate, 3 cucharadas de aceite, 8–10 sepionets y 8 mejillones. Sofríe la sepia con sal, añade ajo y tomate, luego el fumet y la tinta; cuando hierva, rectifica la sal, echa el arroz, espera 5 minutos y termina en el horno a 180 °C unos 16 minutos. Wikipedia lo describe también hecho en sartén o cazuela al fuego y servido con allioli.",
          fijate: ["Color negro uniforme, sin vetas", "Grano suelto, no pastoso", "Diferencia entre terminarlo en el horno y en el fuego (repítelo al fuego otro día)"],
          receta: null, tecnicas: ["paella-socarrat", "limpiar-calamar"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-7-3", t: "Mejillones abiertos aparte",
          que: "Abrir los mejillones con poco líquido y añadirlos al final.",
          como: "La receta de arroz negro de la Generalitat hierve los mejillones aparte y los coloca abiertos por la mitad al sacar el arroz. Compra 500 g de mejillón, límpialos, ábrelos tapados con un fondo de agua y aparta los que no se abran. El líquido que sueltan, colado, puede ir al fumet.",
          fijate: ["Que se abran sin encogerse", "Que el líquido no tenga arena", "Que lleguen calientes al arroz"],
          receta: null, tecnicas: ["purgar-abrir-bivalvos"], coste: "€", seguridad: "Desecha los mejillones que no se abran al cocerlos."
        },
        {
          id: "ar-7-4", t: "Arroz del senyoret",
          que: "Hacer un arroz de mar con todos los tropezones pelados y limpios.",
          como: "Receta de Adolfo Cuquerella (Valencia Bonita): sepia troceada y chipirones en su tinta sofritos a fuego lento con aceite y sal; a medio hacer, tomate rallado y 4 ajos laminados; el arroz, 1 minuto; fumet de pescado de roca; 7 minutos a fuego alto y luego medio el tiempo que pida la variedad; las gambas peladas al final y 2 minutos de reposo. Como no da cantidades, usa las del arroz a banda (200 g de arroz y 1.200 ml de fumet para 2) con 150 g de sepia y 150 g de gamba pelada. Wikipedia añade que en la Región de Murcia a este arroz se le llama arroz a banda.",
          fijate: ["Que la gamba quede jugosa, no seca", "Que todo se coma sin pelar ni cortar", "Diferencia de sabor con el arroz a banda"],
          receta: null, tecnicas: ["paella-socarrat", "limpiar-calamar"], coste: "€€€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.gvaNegro, F.wikiNegro, F.senyoret, F.wikiBanda]
    },
    {
      id: "ar-8", titulo: "La fideuà",
      objetivo: "Hacer una fideuà de Gandia en paella, con el fideo en su punto y el marisco encima.",
      txt: "La fideuà usa la paella y el fumet de las etapas anteriores, pero con fideo en lugar de arroz: según Wikipedia nació en Gandia cambiando el arroz del arroz a banda por fideos. Cambian los tiempos (el fideo tarda menos) y el grosor del fideo.",
      practicas: [
        {
          id: "ar-8-1", t: "Fideuà de Gandia",
          que: "Seguir la receta publicada de principio a fin.",
          como: "Receta de la Generalitat para 6, en paella de 47 cm: 600 g de fideo n.º 3, unos 2 l de fondo de pescado bien caliente, 500 g de rape, 6 cigalas, 6 gambas rojas, 200 g de tomate picado, 1 cebolla rallada, 1 ajo, 30 g de pimentón dulce, 150 ml de aceite y azafrán. Sofríe gambas y cigalas y apártalas; dora ajo y cebolla, añade pimentón y tomate, luego rape y azafrán, el fondo y los fideos. Cocción de 10–12 minutos: los 5 primeros a fuego máximo; en los 3 últimos, gambas y cigalas por encima. Reposo de 5 minutos.",
          fijate: ["Fideo hecho y seco, sin caldo en el fondo", "Que el marisco no se pase", "Reparto parejo del fideo en la paella"],
          receta: null, tecnicas: ["sofrito"], coste: "€€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-8-2", t: "Fideo n.º 3 o n.º 4, tostado o no",
          que: "Comparar grosores de fideo y el tostado previo.",
          como: "Las dos fuentes oficiales no coinciden: la receta escrita de la Generalitat usa fideo n.º 3 y lo echa sobre el fondo hirviendo; el texto del vídeo de la misma Generalitat dice que el fideo suele ser del n.º 4 y lo dora unos minutos antes de echar el caldo. Haz media receta (300 g de fideo, 1 l de fondo) de cada manera.",
          fijate: ["Textura: el n.º 4 es más grueso y aguanta más", "Si el tostado le da sabor o lo endurece", "Tiempo de cocción real de cada uno"],
          receta: null, tecnicas: ["sofrito"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-8-3", t: "Sofrito de cebolla caramelizada",
          que: "Pochar la cebolla hasta caramelizar antes del ajo, el rape y el tomate.",
          como: "El vídeo de la Generalitat aparta el marisco, pocha la cebolla picada «hasta que se caramelice» y luego añade ajo, rape y tomate rallado. Usa 200 g de cebolla y fuego medio-bajo; compara con el sofrito rápido de la receta escrita (cebolla rallada dorada).",
          fijate: ["Color de la cebolla: dorado oscuro parejo, sin quemar", "Dulzor en la fideuà final", "Tiempo que añade a la receta"],
          receta: null, tecnicas: ["pochar-caramelizar", "sofrito"], coste: "€", seguridad: ""
        }
      ],
      fuentes: [F.gvaFideua, F.gvaFideuaVideo, F.wikiFideua, F.wikiAlioli]
    },
    {
      id: "ar-9", titulo: "El arroz al horno",
      objetivo: "Hacer un arròs al forn en cazuela de barro con caldo de cocido, seco y suelto.",
      txt: "Va al final porque cambia el recipiente y la fuente de calor: cazuela de barro y horno en lugar de paella y fuego. Wikipaella lo llama «el padre de la paella»; ya aparece como «arròs en cassola al forn» en el Libre del coch de Rupert de Nola (1520), como recogen Wikipaella y Lourdes March.",
      practicas: [
        {
          id: "ar-9-1", t: "El caldo de cocido",
          que: "Hacer el caldo de huesos y verdura que da sabor al arroz al horno.",
          como: "La Generalitat usa caldo de cocido con huesos de cerdo y de ternera, gallina, cebolla, zanahoria y apio. Wikipedia explica que el plato nació para aprovechar los restos del cocido (garbanzos, cerdo, morcilla, caldo). Para practicar: 1.000 g de huesos y gallina, 1 cebolla, 1 zanahoria y 1 rama de apio, cubiertos de agua fría, espumados y cocidos a fuego suave; cuela y desgrasa. Para la práctica siguiente, cuece en este caldo 250 g de garbanzos puestos en remojo la noche antes, hasta que estén tiernos, y apártalos.",
          fijate: ["Caldo limpio y con cuerpo", "Sal moderada: luego se reduce en el horno", "Cantidad: necesitarás unos 640 ml para 4"],
          receta: null, tecnicas: ["fondo", "legumbres"], coste: "€€", seguridad: SEG_CALDO
        },
        {
          id: "ar-9-2", t: "Arròs al forn para 4",
          que: "Montar la cazuela y cocer el arroz en el horno hasta que no quede caldo.",
          como: "Receta de la Generalitat: precalienta el horno a 250 °C; sofríe 100 g de tomate rallado con 250 g de garbanzos ya cocidos (cocidos en el caldo de cocido de esta etapa) y un ajo; sofríe 4 tiras de panceta y 16 trozos de costilla. En la cazuela, el sofrito de garbanzos y 80 g de arroz por persona (320 g); caldo caliente en proporción 2 a 1 (640 ml); coloca encima panceta, costilla, 4 morcillas, 4 rodajas de tomate, 4 láminas de patata y una cabeza de ajos, prueba la sal y hornea 20–30 minutos hasta que no quede caldo. Nota: el PDF de la Generalitat pone los garbanzos solo remojados desde la noche anterior, pero así no se hacen en 20–30 minutos de horno; por eso aquí van ya cocidos, como en el origen del plato, que aprovechaba los restos del cocido (Wikipedia).",
          fijate: ["Que no quede caldo y el grano esté hecho", "Superficie dorada; Wikipaella lo describe como el más seco de los arroces secos", "Que la morcilla no se rompa"],
          receta: null, tecnicas: ["sofrito", "legumbres"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-9-3", t: "La cazuela y la capa",
          que: "Elegir una cazuela ancha y baja para que el arroz quede fino.",
          como: "Wikipaella pide un recipiente amplio y poco alto, con una capa de arroz de «dos dedos como máximo», y busca un arroz «sencer, solt, eixut i saborós» (entero, suelto, seco y sabroso). Mide el grosor de la capa en la cazuela con 320 g de arroz; si pasa de dos dedos, prueba con una cazuela más ancha o con menos arroz.",
          fijate: ["Grosor de la capa antes de hornear", "Si el arroz de arriba y el de abajo se hacen igual", "Si se forma costra en el fondo de la cazuela"],
          receta: null, tecnicas: [], coste: "€€", seguridad: "Cazuela de barro: no la pases de golpe de frío a caliente ni la apoyes caliente en superficie fría o mojada."
        },
        {
          id: "ar-9-4", t: "Las sobras del arroz",
          que: "Enfriar y guardar el arroz que sobra para comerlo sin riesgo.",
          como: "El arroz al horno y la paella del domingo suelen dejar sobras. La AESAN dice que, en la intoxicación emética por Bacillus cereus, «los alimentos más frecuentemente implicados son platos a base de arroz y pasta» y que «el arroz cocido está altamente asociado» con ella. Reparte las sobras en recipientes bajos, a la nevera en cuanto dejen de humear (nunca más de 2 horas fuera), sin apilarlos, y recaliéntalas hasta 74 °C durante al menos 15 segundos.",
          fijate: ["Tiempo desde que se apaga el fuego hasta la nevera", "Recipientes poco hondos y sin apilar", "Recalentar solo la ración que vas a comer"],
          receta: null, tecnicas: [], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.gvaHorno, F.wikiHorno, F.wpForn, F.march, F.aesan]
    },
    {
      id: "ar-10", titulo: "El arroz con costra",
      objetivo: "Hacer un arroz con costra de huevo en perol de barro, con el arroz a medio hacer y la costra cuajada en el horno.",
      txt: "Sigue al arroz al horno porque es su pariente: Lourdes March ve en el «arròs en cassola al forn» de Rupert de Nola (1520) algo «muy similar al actual arroz con costra», y Wikipaella dice que en Alicante la costra se hace batiendo huevos por encima. Según Wikipedia, es típico del Bajo Vinalopó y la Vega Baja del Segura, «especialmente de los municipios de Elche, Callosa de Segura y Orihuela»; en Elche se cuaja con la «costrera», una tapadera metálica con brasas encima.",
      practicas: [
        {
          id: "ar-10-1", t: "Arroz con costra para 4",
          que: "Seguir entera la receta publicada: caldo aparte, 8 minutos de arroz en el perol y la costra al horno.",
          como: "Receta de la Generalitat para 4: medio conejo (pollo y garbanzos, opcionales), 400 g de embutido fresco variado, 150 g de aceite de oliva virgen extra, 200 g de tomate rallado, 2 l de agua, 10 huevos, perejil picado, sal, 0,5 g de azafrán en hebra, tomillo y romero. Dora la carne sazonada y apártala; dora el embutido en trozos de unos 2 cm y apártalo. Fríe el tomate en el aceite que quede hasta que oscurezca. En una olla aparte, el agua con la carne, las hierbas, la sal y el azafrán tostado: 20 minutos de hervor (la ficha aconseja reposarlo un par de horas). En el perol de barro, la carne, 2 cucharadas del tomate y el caldo: 2 partes de caldo por 1 de arroz; en un perol de unos 25 cm, hasta un dedo del borde. Cuando hierva, echa el arroz, sala y retíralo a los 8 minutos, todavía duro. Pon encima el embutido y los huevos batidos con sal y perejil y, enseguida, al horno precalentado a 180 °C hasta que suba el huevo: unos 15–20 minutos (el primer paso de la misma ficha dice 10). La ficha no da los gramos de arroz: mídelo en volumen, la mitad que de caldo.",
          fijate: ["Que la costra suba y se dore por igual", "El arroz bajo la costra, hecho y no pasado", "Cuánto arroz usaste para esa medida de caldo: anótalo"],
          receta: null, tecnicas: ["sofrito", "fondo"], coste: "€€", seguridad: "Huevo: la costra, cuajada del todo. " + SEG_ARROZ
        },
        {
          id: "ar-10-2", t: "Dos maneras de cuajar la costra",
          que: "Comparar la costra hecha despacio a 180 °C con la hecha a fuego vivo en pocos minutos.",
          como: "Repite la receta y cambia solo el horno: una vez como la Generalitat (180 °C hasta que suba el huevo, unos 15–20 minutos) y otra como la receta de Spain.info, «5 ó 6 minutos a fuego vivo, para que se forme la costra». Wikipedia describe el acabado tradicional en horno de leña, «durante unos 10 minutos».",
          fijate: ["Altura y esponjosidad de la costra", "Si el arroz de abajo se seca con el horno fuerte", "Color: dorado, no tostado"],
          receta: null, tecnicas: ["gratinar"], coste: "€€", seguridad: "Huevo: la costra, cuajada del todo. " + SEG_ARROZ
        }
      ],
      fuentes: [F.gvaCostra, F.wikiCostra, F.spainCostra, F.wpForn, F.march]
    },
    {
      id: "ar-11", titulo: "Arroz caldoso y arroz meloso",
      objetivo: "Hacer un arroz caldoso y uno meloso y saber en qué se diferencian del seco: líquido, remover y reposo.",
      txt: "Quique Dacosta pide pensar primero qué arroz se va a hacer, porque «no es lo mismo un arroz seco en paella, un arroz caldoso, un meloso o un risotto». Va al final porque usa los caldos de las etapas anteriores y porque cambia lo aprendido en la paella: el meloso se remueve y el caldoso se sirve con caldo y sin reposo.",
      practicas: [
        {
          id: "ar-11-1", t: "Arroz caldoso",
          que: "Cocer el arroz con mucho caldo y servirlo enseguida, de cuchara.",
          como: "Mide el arroz en volumen (un vaso, por ejemplo) y usa el caldo de cocido (etapa 9) o el fumet de pescado de roca (etapa 6). ¡Hola! da 4 partes de líquido por 1 de arroz, sin remover, 15–18 minutos y a la mesa sin reposo; Directo al Paladar pide como mínimo 4 veces de líquido, unos 18 minutos desde que se echa el arroz y remover al echarlo y cuando vuelva a hervir. Prueba un día cada manera de remover. Arroz redondo: Ángel León recomienda Senia o Bomba (¡Hola!).",
          fijate: ["Que quede caldo en el plato, no una sopa espesa", "El grano entero, sin abrirse", "Directo al Paladar avisa de que a los 10 minutos ya está pasado: haz la cantidad justa"],
          receta: null, tecnicas: ["arroz-absorcion"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-11-2", t: "Arroz meloso",
          que: "Soltar el almidón del grano para que el caldo quede cremoso.",
          como: "Según ¡Hola!: 2,5–3 partes de caldo por 1 de arroz, una variedad con mucho almidón (Senia o Bomba), 15–18 minutos removiendo de vez en cuando para que suelte el almidón, y un reposo antes de servir. Usa el mismo caldo y la misma variedad que en el caldoso para comparar.",
          fijate: ["Textura de crema que se mueve en el plato, ni seca ni con caldo suelto", "Cuánto cambia al remover más o menos", "Cómo espesa durante el reposo"],
          receta: null, tecnicas: ["arroz-absorcion"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-11-3", t: "Seco, meloso y caldoso, uno al lado del otro",
          que: "Hacer los tres con el mismo arroz y el mismo caldo para ver qué cambia.",
          como: "Tres cazuelas pequeñas con la misma cantidad de arroz y el mismo caldo: seco, con «el doble de caldo (y un pelín más)» y sin remover (¡Hola!); meloso, 2,5–3 partes y removiendo de vez en cuando; caldoso, 4 partes y sin reposo. Para el seco, la paella de la Generalitat usa el triple del volumen del arroz: es otra referencia, para paella. Anota cuánto líquido queda en cada uno al servir.",
          fijate: ["El líquido que queda en el plato en cada uno", "Grano suelto en el seco, cremoso en el meloso, entero en el caldo", "Cuál pide servirse antes"],
          receta: null, tecnicas: ["arroz-absorcion"], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.dacosta, F.holaTipos, F.dapCaldoso, F.gvaPaella]
    }
  ]
};
