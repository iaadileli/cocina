// Itinerario de aprendizaje: arroces valencianos. Dos revisiones independientes antes de publicarlo.
// Método base: todo al fuego y con mucho caldo («Arroces contemporáneos»). Donde los libros discrepan, se dice quién dice qué.

const DAC = "Arroces contemporáneos, Quique Dacosta";
const HER = "Paella, Alberto Herraiz";
const RODEN = "The Food of Spain, Claudia Roden";
const PP = "Paella power, Rodrigo de la Calle";
const RTVE = "El gran libro de la cocina tradicional (RTVE), Sergio Fernández";
const BER = "Las 1.150 recetas definitivas, Martín Berasategui";

const F = {
  gvaPaella: "Generalitat Valenciana (Turisme), receta «Paella valenciana», 4 raciones: https://multimedia.comunitatvalenciana.com/02DE7ACEB70B406FB083C79314A85B50/doc/3502033B71664D279541A3778485E8DD/Paella_Valenciana_ES_1.pdf",
  gvaBanda: "Generalitat Valenciana (Turisme), receta «Arroz a banda», 2 raciones: https://multimedia.comunitatvalenciana.com/9A5376070280474A9A8597A4DB6B956F/doc/D60657A1DAEE4BB3BB432419E3780A96/Arroz_a_banda_ES..pdf",
  gvaNegro: "Generalitat Valenciana (Turisme), receta «Arroz negro», 4 raciones: https://multimedia.comunitatvalenciana.com/33E70586E12C44D7ACBD573EDC59F5D2/doc/B3B6AB7C647A4EA79BFCB8A1899ED38A/Arroz_negro_ES..pdf",
  gvaHorno: "Generalitat Valenciana (Turisme), receta «Arroz al horno», 4 raciones: https://multimedia.comunitatvalenciana.com/C942487C0D194FCDBBE3CDAB798396DD/doc/24B854BB88014664B662069E1ABA5620/Arroz_al_horno_ES..pdf",
  gvaFideua: "Generalitat Valenciana (Turisme), receta «Fideuà de Gandia», 6 raciones: https://multimedia.comunitatvalenciana.com/4515D7DCAF9247BD9164A53F3D4FBF95/doc/BBE3CA027D6245C4BC26AC8294B1AD05/Fideua_de_Gandia_ES..pdf",
  gvaFideuaVideo: "Generalitat Valenciana (Turisme), «Fideuà de Gandia» (vídeo y texto): https://www.comunitatvalenciana.com/mediterraneo-en-accion/fideua-de-gandia-1",
  gvaCostra: "Generalitat Valenciana (Turisme), receta «Arroz con costra», 4 raciones: https://multimedia.comunitatvalenciana.com/09D08F4C137344CFB5297BDBEED211AF/doc/9F195051EC224622831EADFEDB12DC14/Arroz_con_costra_ES.pdf",
  spainCostra: "Spain.info (Turespaña), receta «Arroz con costra»: https://www.spain.info/es/receta/arroz-con-costra/",
  pliego: "Pliego de condiciones de la DOP Arroz de Valencia (MAPA, versión 2024): https://mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/arroz_de_valencia_2024_04_18_tcm30-211433.pdf",
  wpLena: "Wikipaella, «La leña, ingrediente de la paella» (2021): https://wikipaella.org/2021/11/25/la-lena-ingrediente-de-la-paella/",
  wpForn: "Wikipaella, «Arròs al forn, el padre de la paella» (2021): https://wikipaella.org/2021/11/24/arros-al-forn-el-padre-de-la-paella/",
  aesan: "AESAN, «Intoxicación y toxiinfección por Bacillus cereus»: https://www.aesan.gob.es/dam/jcr:42f74eae-c50a-4b56-abca-22c0b76f7561/Intoxicaci%C3%B3n%20y%20toxiinfecci%C3%B3n%20por%20Bacillus%20cereus.pdf",
  aesanCoccion: "AESAN, informe del Comité Científico sobre las combinaciones tiempo-temperatura para el cocinado seguro de los alimentos (AESAN-2021-004): https://www.aesan.gob.es/dam/jcr:93104ea0-6546-4e98-ba54-6862810e4049/TIEMPO-TEMPERATURA.pdf",
};

const SEG_ARROZ = "Arroz y pasta cocidos y sus sobras (AESAN, Bacillus cereus): a la nevera enseguida si no se come en el momento y nunca más de 2 horas a temperatura ambiente; recipientes sin apilar para que enfríen parejo; al recalentar, al menos 74 °C durante 15 segundos. La toxina emética no se destruye al recalentar: lo que protege es enfriar pronto.";
const SEG_CALDO = "Caldo o fumet que sobre: a la nevera en cuanto deje de humear; la AESAN pide no dejar nada cocinado más de 2 horas a temperatura ambiente.";
const SEG_HUEVO = "Si lo ligas con yema cruda: a la nevera nada más hacerlo y sin guardar sobras; para gente vulnerable, huevo pasteurizado.";

// La tabla del arroz seco en paella del método base
const BASE = [["Arroz", "200 g (Sénia, Bahía o Vialone Nano)"], ["Caldo", "1.050 g, algo más de 1 litro"], ["Aceite", "25 g"], ["Sal", "Unos 7 g, disuelta en el caldo"], ["Paella", "40 cm, plana"], ["Tiempo", "17 minutos"], ["Raciones", "2"]];

export const ARROCES = {
  id: "arroces", nombre: "Arroces valencianos", lema: "Todo al fuego y con mucho caldo: capa fina, punto y socarrat",
  intro: "Un recorrido para hacer un arroz seco en paella y, desde él, la paella valenciana, los arroces del mar, la fideuà, el arroz al horno y los caldosos y melosos. El método base es el de un libro: la paella todo el tiempo al fuego, una capa de arroz muy fina y mucho caldo, 200 g de arroz y 1.050 g de caldo en una paella de 40 cm durante 17 minutos. Esas cifras están medidas en una paella plana de fondo difusor y piden un fuego potente que cubra toda la base, paellero de gas o leña; en un quemador de cocina se evapora menos y se empieza con menos caldo, como explica la etapa 2. Con otra paella y otro fuego sirven de punto de partida, y cada práctica pide anotar las propias. Donde otros libros o las recetas oficiales lo hacen de otra manera, se dice al lado.",
  etapas: [
    {
      id: "ar-1", titulo: "La paella y el fuego",
      objetivo: "Elegir la paella y el fuego y conseguir un hervor parejo en toda la base.",
      txt: "El resultado depende del recipiente y del fuego antes que de la receta. En el arroz seco los granos no deben montarse unos sobre otros: la capa tiene que ser muy fina y el calor llegar por igual a todo el fondo, porque al secarse el arroz los bordes se quedan antes sin caldo. Sin eso, los tiempos y las proporciones de las etapas siguientes no se pueden comparar de una prueba a otra.",
      practicas: [
        {
          id: "ar-1-1", t: "El mapa de calor del fuego",
          que: "Ver dónde calienta de verdad el fuego bajo la paella antes de echar ingredientes.",
          como: "Cubre el fondo de la paella con agua: en una de 40 cm, unos 1.000 ml. Enciende el fuego que vayas a usar (placa, paellero o leña) a potencia alta. Mira dónde aparecen las primeras burbujas y dónde tarda en hervir. Repite a potencia media y, si el paellero tiene dos aros, con uno y con los dos. Haz una foto o un dibujo de cada caso.",
          fijate: ["Si el hervor llega al borde a la vez que al centro", "Qué combinación de aros o potencia da el hervor más parejo", "Si la paella está plana o baila sobre el fuego"],
          mal: ["Paella abombada o que baila: el caldo se va a un lado y el otro se seca antes."],
          receta: null, tecnicas: ["zonas-calor"], coste: "€", seguridad: ""
        },
        {
          id: "ar-1-2", t: "Tamaño de paella y grosor de la capa",
          que: "Relacionar diámetro, gramos de arroz y grosor de la capa.",
          ficha: [["Método base", "200 g de arroz en 40 cm"], ["Generalitat", "400 g para 4 en 42–55 cm"], ["Roden", "100 g por persona; 40 cm para 4, 45 cm para 6"]],
          como: "Pesa 200 g de arroz y extiéndelo en crudo por el fondo de la paella de práctica. Mira si cubre todo el fondo sin que los granos se monten. Cuenta cuántos granos hay de alto. Repite con 300 g y con 400 g. Anota diámetro, gramos y granos de alto. Roden pone el límite en un dedo de grosor, 1 cm, y cuenta que hoy se busca una capa de solo tres granos. Herraiz usa paellas más anchas para la misma gente y aconseja no pasar de 6 raciones por paella: para 12, dos paellas de 6.",
          fijate: ["Que los granos no se monten unos sobre otros", "Si el arroz cubre todo el fondo o deja zonas vacías", "Qué cantidad de arroz da la capa fina en cada paella"],
          mal: ["Más arroz del que cabe en capa fina: se cuece desigual."],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: ""
        },
        {
          id: "ar-1-3", t: "El paellero de gas",
          que: "Ajustar el fuego a la paella y ensayar los cambios de potencia.",
          como: "Pon agua en la paella y enciende todos los aros. Ensaya la secuencia de la etapa 2: máxima potencia 8 minutos y mínima después. Cronometra cuánto tarda el hervor en responder a cada cambio. Anota la posición de la llave en cada fase. Si la paella es mayor que el fuego de la cocina, apóyala sobre dos fuegos y gírala un poco cada cierto tiempo. Roden recoge el consejo de encender en casa todos los fuegos e ir moviendo la paella para que el arroz se haga hasta los bordes; fuera, el aro de gas de varios círculos concéntricos da el calor repartido que hace falta. Otro libro tiene ese fogón paellero por básico para hacer un arroz en casa.",
          fijate: ["Cuántos segundos tarda el hervor en bajar al cerrar un aro", "Si la llama sobresale del fondo y calienta los bordes o las asas", "Que puedas repetir la misma potencia otro día"],
          receta: null, tecnicas: ["zonas-calor"], coste: "€€", seguridad: "Paellero y bombona al aire libre o en un sitio bien ventilado; revisa la goma y las conexiones antes de encender."
        },
        {
          id: "ar-1-4", t: "Fuego de leña",
          que: "Preparar la leña por tamaños y usarla para dar potencia o mantener el hervor.",
          ficha: [["Leña", "Naranjo o sarmiento de vid; nunca maderas resinosas"], ["Gruesa (6–8 cm)", "Hace brasa, combustión lenta"], ["Mediana (1,5–3 cm)", "6–8 minutos de potencia moderada"], ["Fina (hasta 1 cm)", "Llama fuerte 1–3 minutos"]],
          como: "Prepara tres montones separados: leña gruesa, mediana y fina. Pon agua en la paella y enciende. Cronometra cuánto mantiene cada montón el hervor fuerte. Ensaya a subir el fuego con ramas finas y a bajarlo apartando leña. Según el libro base, el fuego de leña es mucho más potente que el de una cocina: con hojarasca o ramas finas el caldo se evapora en segundos, y por eso da más control sobre el final. También trata el humo como una especia más: va bien a un arroz de conejo y caracoles y tapa a uno de sabores suaves. Según Wikipaella, la leña se seca al sol y se clasifica en esos tres grosores.",
          fijate: ["Cuánto dura el hervor fuerte con cada tamaño", "Si la llama lame toda la base o solo el centro", "Cómo bajar la potencia apartando leña sin apagar el fuego"],
          receta: null, tecnicas: ["zonas-calor"], coste: "€", seguridad: "Fuego solo donde esté permitido, con agua o extintor a mano."
        }
      ],
      fuentes: [DAC + " (seco en paella; a la brasa; ¿gas o leña?)", RODEN + " (capítulo del arroz)", HER + " (medidas de paella; cocción sin horno)", F.gvaPaella, F.wpLena]
    },
    {
      id: "ar-2", titulo: "El arroz: variedad, caldo y fuego",
      objetivo: "Elegir variedad, medir el caldo y llevar el fuego en un arroz seco de 17 minutos.",
      txt: "Con el fuego conocido, lo siguiente es el grano. Aquí se practica con un «arroz sencillo»: solo arroz, aceite, sal y el líquido, sin carne ni verdura, para que solo cambie una cosa cada vez. El método base cuece siempre con un caldo hecho aparte; como los caldos llegan en etapas posteriores, en esta el líquido es agua con sal o un mismo caldo comprado, bajo en sal y sin añadirle más, en todas las pruebas, para poder compararlas. Con tanto líquido, toda su sal acaba en el grano: el caldo tiene que saber suave antes de echar el arroz. El arroz de la primera práctica sirve de referencia en las siguientes si no cambian la paella, el fuego ni la variedad: no hace falta repetirlo cada vez.",
      practicas: [
        {
          id: "ar-2-1", t: "El arroz seco base",
          que: "Hacer el arroz seco de la tabla: capa fina, mucho caldo y todo al fuego.",
          ficha: BASE,
          como: "Usa siempre la misma variedad, por ejemplo Sénia. Disuelve 7 g de sal en los 1.050 g de agua y caliéntala aparte hasta que hierva. Con paellero de gas o leña, pon en la paella de 40 cm los 25 g de aceite y todo el líquido hirviendo. En un quemador de cocina, que evapora menos, pon solo 600 g y guarda el resto hirviendo al lado: es la proporción de 3 por 1 que el mismo libro usa a ebullición suave en su arroz a banda. Cuando rompa a hervir, reparte 200 g de arroz en lluvia por toda la paella. Iguálalo una sola vez con la paleta y no lo remuevas más. Mantén el fuego a máxima potencia 8 minutos. Bájalo al mínimo y deja que el caldo se consuma. Desde que bajes el fuego, vigila el caldo: si el grano está casi hecho y queda bastante, sube el fuego, que es la regla del libro; si se seca y el grano sigue duro, añade un poco del líquido hirviendo. Retira la paella a los 17 minutos y déjala reposar 3 minutos. No alargues la cocción para gastar el caldo que sobre: en la serie minuto a minuto del libro, el grano está en su punto en el 18 y empieza a abrirse en el 19. Anota si faltó o sobró caldo y en qué minuto se secó el borde. Según las recetas en paella del libro, que llevan 160–180 g de arroz y 1.100 g de fondo en paellas de 35 y 45 cm, son 8 minutos a máxima potencia y 6 a mínima, y entonces entran el azafrán y la verdura fina; no dicen cuánto sigue al fuego, y la tabla da 17 minutos en total. También cambia el orden en esas recetas: el arroz cae en lluvia sobre el sofrito y el caldo caliente entra después. Según el fondo de cerdo del mismo libro, que lleva 50 g de sal para unos 7 litros, salen los 7 g de sal de esta práctica. Roden da 1 cucharadita de sal para 400 g de arroz blanco y avisa de que hay que contar la sal que ya traiga el caldo. La Generalitat pone unos 28 g para 400 g de arroz en su paella, que lleva además 800 g de carne.",
          linea: [["0", "Caldo hirviendo en la paella; arroz en lluvia. Fuego al máximo."], ["8", "Fuego al mínimo."], ["17", "Fuera del fuego."], ["20", "A la mesa, tras 3 minutos de reposo."]],
          fijate: ["Granos sin montarse, con huecos entre ellos", "El arroz se seca a la vez en el centro y en el borde", "Grano cocido hasta el centro, entero"],
          mal: ["Remover después de igualar.", "Caldo templado: tarda en hervir y el tiempo deja de valer."],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-2", t: "Cuánto caldo pide cada paella",
          que: "Medir cuánto líquido necesita una paella concreta con un fuego concreto.",
          ficha: [["Todo al fuego (base)", "5,25 g de caldo por gramo de arroz"], ["Generalitat", "1,2 l para 400 g: 3 ml por gramo"], ["Herraiz", "400–600 ml para 200 g: 2–3 ml por gramo"], ["Cazuela de barro al horno (Roden)", "250 ml por 100 g: doble volumen"]],
          como: "En un quemador de cocina, empieza con 600 g de caldo para 200 g de arroz y ten 500 g más hirviendo aparte. Cuando el arroz se quede sin caldo y siga duro, añade caldo de 100 en 100 g y apunta el total. La segunda vez, pon de entrada ese total. Con paellero o leña, haz antes el arroz seco base con los 1.050 g y anota si el grano quedó duro con el caldo ya consumido o si sobró caldo con el grano hecho. Usa la misma paella, el mismo fuego y la misma variedad. Calcula la cifra propia: gramos de caldo usados por gramo de arroz, para esa paella y ese fuego. Según el libro base, cuanto mayor es el diámetro y más fuerte el fuego, más se evapora. La Generalitat dice que el agua es el triple del volumen del arroz y da 1,2 l para 400 g; por volumen saldrían unos 1,4 l (cuenta orientativa: 200 g de arroz son una taza, según Herraiz). Vale su cifra, 1,2 l. Herraiz usa entre 2 y 3 ml por gramo, tanto si termina la paella en el horno (12 minutos a 150 °C) como a la brasa (1,5 l hasta la marca para 600 g).",
          fijate: ["Si el arroz se queda duro con el caldo ya consumido (faltaba)", "Si queda caldo cuando el grano ya está hecho (sobraba)", "La cifra propia: gramos de caldo por gramo de arroz"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-3", t: "Las fases del fuego",
          que: "Repartir la cocción entre fuego fuerte y fuego suave.",
          ficha: [["Base (tabla y recetas del libro)", "8 min a máxima + mínima hasta secar; 17 en total; 3 de reposo"], ["Generalitat", "5 fuerte + 5 medio + 5–8 muy suave; 5 de reposo"], ["Tradicional (Roden, Berasategui)", "10 min a fuego vivo + 8–10 más suaves"], ["Con horno (Herraiz)", "5 fuertes + 2 moderados + 12 a 150 °C; 3 de reposo"]],
          como: "Haz el arroz seco base con la pauta de 8 minutos a máxima potencia y mínima después. Mira y apunta cuánto caldo queda al bajar el fuego. La segunda vez, repite con la pauta de la Generalitat: 5 minutos fuertes, 5 medios y de 5 a 8 muy suaves. Usa la misma variedad y la misma cantidad de caldo en las dos. Si el grano está casi hecho y queda mucho caldo, sube el fuego. Si el caldo se acaba y el grano está duro, baja el fuego y añade un poco de caldo hirviendo. Otra pauta del mismo libro base, para un arroz a banda muy fino: 12 minutos a ebullición suave y al mínimo hasta secar. La pauta tradicional, 10 minutos a fuego vivo y de 8 a 10 con el fuego más bajo, está en el recetario tradicional del libro base, en Roden y en Berasategui. Para elegir: la de 8 minutos a máxima va con mucho caldo y pide paellero o leña; en un quemador de cocina, con el caldo justo, sigue la tradicional.",
          fijate: ["Si el grano está hecho por igual en el centro y en el borde", "Cuál de las pautas encaja con el fuego usado", "Cuánto caldo queda al pasar a cada fase"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-4", t: "En lluvia y sin remover",
          que: "Comprobar qué cambia al remover el arroz durante la cocción.",
          como: "Haz el arroz seco base repartiendo el arroz en lluvia e igualándolo una sola vez. La segunda vez, repítelo removiendo cada 2 o 3 minutos. Compara el grano y el caldo que queda en el fondo. Según un ensayo de laboratorio del libro base, con 200 g de arroz, 1 litro de agua y 18 minutos, remover da un grano con menos consistencia y un caldo mucho más denso, porque el grano suelta más almidón; con aceite en el agua, todavía más.",
          fijate: ["Si queda una capa de grosor igual en toda la paella", "Que no queden granos pegados en el borde fuera del caldo", "La consistencia del grano con y sin remover"],
          mal: ["Remover «para que no se pegue»: el fondo se pega menos, pero el grano pierde consistencia."],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-5", t: "Sofreír el arroz o no",
          que: "Comparar el arroz echado en lluvia sobre el caldo con el arroz sofrito antes en aceite.",
          como: "Haz el arroz seco base echando el arroz en lluvia sobre el caldo hirviendo. La segunda vez, sofríe antes el arroz solo en los 25 g de aceite, 1 minuto, y moja después con el caldo hirviendo. Compara lo suelto del grano, su dureza al morder y cuánto sabe a caldo. Según un ensayo de laboratorio del libro base, hecho friendo el arroz 5 y 25 segundos en 300 ml de aceite a 180 °C, el arroz frito antes quedó más suelto, pero más seco por dentro, más blando y con menos sabor del caldo, aunque con más sabor propio. También avisa de que, si el arroz se «sofríe» junto a tomate o cebolla, que sueltan agua, empieza a cocerse antes de tiempo y la cuenta del caldo y de los minutos deja de valer; sofrito solo con aceite, en cambio, toma un punto tostado sin cambiar la cocción. Herraiz, en cambio, sofríe por norma el arroz hasta que queda translúcido cuando cocina dentro de casa, y lo echa en lluvia cuando cocina a la brasa; avisa de no alargarlo: si el grano vuelve a ponerse blanco opaco, se ha estropeado. Según Roden, las dos maneras tienen defensores apasionados.",
          fijate: ["Cuál queda más suelto", "Cuál sabe más al caldo", "Cuál aguanta mejor el mordisco"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-2-6", t: "Cata de variedades de la DO",
          que: "Comparar Sénia y Bomba en el mismo caldo y la misma paella.",
          ficha: [["Sénia", "Absorbe el sabor mejor que ninguna; cremosa; se abre si se pasa"], ["Bahía", "Tan parecida a la Sénia que la DO admite mezclarlas"], ["Bomba", "Alrededor de un 24 % de amilosa; no se abre; absorbe algo menos"], ["Amilosa (pliego de la DO)", "Sénia 16,3 %, Bomba 24,9 %, Albufera 25,6 %"]],
          como: "Compra un paquete de Sénia y otro de Bomba con DOP Arroz de Valencia, que digan la variedad. Haz el arroz seco base con cada una, con el mismo líquido y el mismo fuego. Prueba el grano en el minuto 17. Deja la paella 2 minutos más al fuego mínimo y vuelve a probar. Según el libro base, para el arroz seco en paella convienen arroces altos en amilosa, como la Bomba, porque aguantan sin pasarse y la sustancia del caldo que se evapora se adhiere al grano; su tabla admite también Sénia o Bahía. También da otras cifras de amilosa para la Sénia: un 19,3 % en una tabla y un 18,2 % en otra, las dos por encima del pliego.",
          fijate: ["Cuál se abre antes si alargas 2 minutos", "Cuál queda más suelta y cuál más cremosa", "Cuál absorbe más sabor con el mismo líquido"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [DAC + " (seco en paella; ¿removiendo o sin remover?; sofreír el arroz: ¿sí o no?; variedades de arroz; arroz Sénia de cerdo)", HER + " (las ocho etapas)", RODEN + " (capítulo del arroz)", BER + " (arroz con verduras y garrofón)", F.gvaPaella, F.pliego]
    },
    {
      id: "ar-3", titulo: "Sofrito y caldo en la propia paella",
      objetivo: "Dorar la carne, sofreír verdura, pimentón y tomate y sacar el caldo en la misma paella, a una altura marcada.",
      txt: "La paella valenciana es la excepción al método base: su caldo no se hace aparte, sale del sofrito y del agua en la propia paella. Es la parte donde más sabor se gana o se pierde, y conviene dominarla antes de juntar todos los ingredientes. Las cantidades de esta etapa y de la siguiente son las de la receta de la Generalitat para 4, en paella de 42 a 55 cm; en una de 40 cm, la mitad de todo: 200 g de arroz y 600 ml de agua en la marca. Esa es la versión prudente y la que vale para un quemador de cocina; con paellero o leña y la pauta de mucho caldo de la etapa 2, la marca se pone en la cifra propia medida allí. Las tres prácticas se hacen seguidas, el mismo día, y se rematan echando el arroz como en la receta base de la etapa 4.",
      practicas: [
        {
          id: "ar-3-1", t: "Dorar pollo y conejo",
          que: "Dorar la carne troceada en la paella sin quemar el fondo.",
          como: "Compra 480 g de pollo y 320 g de conejo troceados. Calienta 120 ml de aceite de oliva virgen extra en la paella. Dora la carne a fuego medio, en una sola capa. Dale la vuelta hasta que esté dorada por todos los lados.",
          fijate: ["Color tostado parejo en todas las piezas", "Que el fondo de la paella se dore sin ennegrecerse", "Cuánta grasa queda suelta al final"],
          mal: ["Carne amontonada: suelta agua y se cuece en vez de dorarse."],
          receta: null, tecnicas: ["sellar-maillard", "despiezar-pollo"], coste: "€€", seguridad: "Pollo y conejo crudos: tabla y cuchillo aparte, y manos lavadas después de tocarlos."
        },
        {
          id: "ar-3-2", t: "Pimentón y tomate sin quemar",
          que: "Añadir el pimentón con el fuego bajo y cubrirlo enseguida con el tomate.",
          como: "Sofríe 200 g de judía verde plana con la carne ya dorada. Baja el fuego. Echa 1 cucharadita rasa de pimentón dulce (la ficha oficial dice «0,8 cucharaditas») y remueve unos segundos. Añade enseguida 2 tomates maduros rallados, unos 200 g. Sofríe hasta que el tomate pierda toda su agua y oscurezca. Según el libro base, la cebolla y el tomate sueltan un agua que obliga a prolongar la cocción para evaporarla, y un medio ácido deja el grano menos firme.",
          fijate: ["Que el pimentón no amargue (si huele a quemado, empieza otra vez)", "Que el tomate se reduzca y se oscurezca sin pegarse", "Que no quede agua suelta en el sofrito"],
          mal: ["Pimentón sobre el aceite muy caliente: se quema en segundos y amarga."],
          receta: null, tecnicas: ["sofrito"], coste: "€", seguridad: ""
        },
        {
          id: "ar-3-3", t: "El caldo y la marca de nivel",
          que: "Hervir el agua sobre el sofrito, salarla y reducirla hasta una altura conocida.",
          como: "Echa sobre el sofrito solo el agua con la que va a cocer el arroz: 1,2 l para 400 g, o 600 ml para 200 g en la paella de 40 cm. Marca la altura a la que llega: mira los remaches de las asas o dobla sobre el borde una tira de papel de aluminio, como hace Herraiz. Añade después el resto del agua, hasta 2,6 l en total (1,3 l en la de 40 cm). Sala con la mitad de la sal de la ficha, unos 14 g (7 g en la de 40 cm). Hierve a fuego medio hasta que el caldo baje a la marca; Roden lo cuece unos 45 minutos, hasta que la carne está muy tierna. Prueba entonces el caldo y completa la sal: tiene que estar sabroso y algo salado. La ficha oficial echa de una vez unos 28 g para 400 g de arroz, el doble por gramo de arroz que el arroz seco base; Herraiz prueba y sala al echar el arroz y otra vez a los 5 minutos. Herraiz, para 6, añade sobre la marca medio litro más de agua, que deja evaporar. Según el libro base, el azafrán no entra todo al principio: la mitad a media cocción del arroz y la otra mitad al final, para recuperar el aroma que pierde al cocer; así se hace en la etapa 4. Roden y Herraiz lo echan entero con el arroz.",
          fijate: ["Que el caldo esté sabroso y algo salado antes de echar el arroz", "Cuánto tarda el fuego en bajar el caldo a la marca", "Si la marca sirve para repetir la misma cantidad otro día"],
          receta: null, tecnicas: ["reducir"], coste: "€", seguridad: ""
        }
      ],
      fuentes: [F.gvaPaella, DAC + " (la cocción con diferentes pH; tostar el azafrán)", HER + " (paella valenciana a la brasa)", RODEN + " (paella valenciana)"]
    },
    {
      id: "ar-4", titulo: "La paella valenciana completa",
      objetivo: "Hacer de principio a fin una paella valenciana y saber qué cambia de una receta a otra.",
      txt: "Con fuego, grano y caldo practicados, toca juntar la receta. No hay una lista única de ingredientes: casi todas las recetas publicadas coinciden en arroz, agua, aceite, sal, azafrán, tomate, judía verde plana, garrofó, pollo y conejo, aunque una usa caldo de ave y no pone tomate; difieren en el pimentón, el ajo, el romero, los caracoles, la alcachofa y el pato.",
      practicas: [
        {
          id: "ar-4-1", t: "La receta base para 4",
          que: "Seguir entera una receta publicada antes de cambiar nada.",
          ficha: [["Paella", "42–55 cm"], ["Arroz", "400 g, redondo, DO Valencia"], ["Agua", "2,6 l, reducidos a 1,2 l al echar el arroz"], ["Carne", "480 g de pollo y 320 g de conejo"], ["Verdura", "200 g de judía verde, unos 130 g de garrofó, 2 tomates"], ["Aceite y sal", "120 ml y hasta unos 28 g, en dos veces"], ["Especias", "1 cucharadita rasa de pimentón dulce y 32 hebras de azafrán"], ["Fuego", "5 min fuerte + 5 medio + 5–8 muy suave; 5 de reposo"]],
          como: "Dora la carne. Sofríe las judías. Añade el pimentón y enseguida el tomate. Echa el agua, marca el nivel y sala con la mitad de la sal. Añade el garrofó, y la tavella (judía de grano tierno) y los caracoles si los usas. Reduce el caldo hasta la marca; si la carne sigue dura, añade agua hirviendo y vuelve a reducir. Prueba y completa la sal. Reparte el arroz y no lo remuevas. Cuécelo 5 minutos a fuego fuerte, 5 a medio y de 5 a 8 muy suave. Echa la mitad del azafrán al pasar a fuego medio y la otra mitad cuando falten 2 minutos. Déjalo reposar 5 minutos. En un quemador de cocina vale también la pauta de Roden: 10 minutos y de 8 a 10 más con el fuego bajo. La Generalitat pone solo «24 granos» de garrofó para 4, y no dice cuándo entra el azafrán. Otros libros dan 150, 200 o 250 g, cocido o de bote, para 6; los 130 g de la tabla son los 200 g de Roden a escala.",
          fijate: ["Sabor del caldo antes del arroz y del arroz al final", "Si el grano queda entero y seco", "Qué cambiarías en la próxima: anótalo antes de comer"],
          receta: null, tecnicas: ["paella-socarrat", "sofrito"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-4-2", t: "Las legumbres: ferraura y garrofó",
          que: "Conocer y tratar las dos legumbres de la paella.",
          como: "Haz la receta base con garrofó fresco o congelado. La segunda vez, hazla con el mismo peso de garrofó de bote, escurrido. El fresco o congelado entra con el agua y cuece con el caldo. El de bote ya está cocido: échalo justo antes del arroz, como Roden, o por encima a los 5 minutos de cocción, como otro libro. Mantén en las dos 200 g de judía verde plana (ferraura) troceada y sofrita con la carne. Anota cuándo lo echaste y la textura del garrofó en cada una. Roden cuenta que la receta de origen usa garrofó fresco y admite el de bote. Otros dos libros lo ponen cocido; ninguno compara resultados.",
          fijate: ["Textura del garrofó: entero y tierno o duro o deshecho", "Si la ferraura se dora sin quemarse", "Diferencia de sabor entre fresco y de bote"],
          receta: null, tecnicas: ["sofrito"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-4-3", t: "Los opcionales, uno cada vez",
          que: "Probar romero, ajo, caracoles, alcachofa o pato por separado para saber qué aporta cada uno.",
          como: "Cambia un solo ingrediente por paella. Empieza por el romero: elige uno de los momentos que dan los libros y apúntalo. Anota qué aroma o sabor aporta y si tapa al azafrán o al caldo. La Generalitat pone el romero como opcional, al final. Roden lo añade justo antes del arroz, en lugar de los caracoles. Herraiz lo mete con el agua, atado en una bolsita con otras hierbas, y saca la bolsita durante la cocción del arroz. Otro libro lo reparte sobre el arroz al bajar el fuego.",
          fijate: ["Qué aroma o sabor aporta cada uno", "Si alguno tapa al azafrán o al caldo", "Cuál entra en la paella habitual"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-4-4", t: "Paella para 12",
          que: "Dar de comer a 12 sin perder la capa fina.",
          como: "Haz dos paellas de 6 en vez de una de 12. Multiplica la receta base por 1,5 para cada paella: 600 g de arroz, en paella de unos 60 cm, que pide paellero o leña. Marca el nivel del agua como en la etapa 3. Usa dos fuegos, o haz una detrás de otra. Ten agua o caldo hirviendo a mano por si falta. Anota cuánta añadiste y en qué zona. Roden, para 6, usa 500 g de arroz en una paella de 45 cm. Herraiz, para 6, 600 g de arroz y 2 l de agua: 1,5 l hasta la marca y 0,5 l más que se evaporan, en una paella de 60 cm.",
          fijate: ["Si el borde se cuece al mismo tiempo que el centro", "Si tuviste que añadir agua y dónde", "Cuánto tardó cada fase frente a la paella pequeña"],
          receta: null, tecnicas: ["paella-socarrat", "zonas-calor"], coste: "€€€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.gvaPaella, RODEN + " (paella valenciana)", HER + " (paella valenciana a la brasa; medidas de paella)", PP + " (paella valenciana)", DAC + " (cuándo y cómo incorporar el azafrán)"]
    },
    {
      id: "ar-5", titulo: "El punto del grano y el socarrat",
      objetivo: "Reconocer el punto del arroz y hacer socarrat sin quemar la paella.",
      txt: "Con el arroz completo dominado, se afina el final: cuándo está el grano y cómo se forma la costra del fondo. El socarrat aparece cuando el caldo se ha evaporado: lo favorecen una capa fina de arroz, el almidón que el grano ha soltado al caldo, un poco de grasa y un caldo rico en colágeno.",
      practicas: [
        {
          id: "ar-5-1", t: "Leer el punto del grano",
          que: "Probar el arroz minuto a minuto para saber cuándo está.",
          como: "Hierve 1 litro de agua en un cazo y echa 50 g de arroz. Saca unos granos en los minutos 7, 10, 16, 18, 19, 20 y 21. Córtalos por la mitad y muérdelos. Repite con la otra variedad. Según el libro base, el punto está cuando el grano ha cuajado en todo su volumen, y no cabe el arroz «al dente»: con el corazón crudo, el grano no ha absorbido todo el sabor que puede. También da la serie de fotos de la que sale la línea de tiempo, hecha con agua hirviendo.",
          linea: [["7", "El grano apenas ha cambiado de tamaño."], ["10", "Empieza a hincharse."], ["16", "«Al dente»: superficie hecha, interior crudo."], ["18", "Sénia y Bomba, en su punto."], ["19", "Sénia y Bomba empiezan a abrirse."], ["20", "El grano se abre por los extremos; en boca ya es pastoso."], ["21", "Pierde la estructura."]],
          fijate: ["El centro del grano: si queda blanco y duro, falta", "Granos enteros, sin abrirse por los extremos", "La Bomba aguanta mejor si te pasas"],
          mal: ["Arroz «al dente», con el corazón blanco.", "Grano abierto por los extremos: pasado."],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-5-2", t: "El socarrat por el oído y el olfato",
          que: "Tostar el fondo al final sin quemarlo.",
          ficha: [["Grosor", "El de un grano de arroz"], ["Señal", "Crepita y huele a tostado"], ["Fuego", "Mínimo y espera (base) o muy fuerte unos instantes (Herraiz)"]],
          como: "Haz el arroz seco base. Con el caldo consumido y el fuego al mínimo, deja la paella al fuego y escucha. Cuando crepite y huela a tostado, raspa un punto del borde con la cuchara y mira el color. Gira la paella si el fuego no es parejo. Repite la prueba al menos tres veces, cambiando solo el tiempo final. Según el libro base, el socarrat sale con la potencia al mínimo: lo que queda del caldo carameliza en el fondo. Herraiz hace lo contrario: fuego muy fuerte en cuanto el líquido se ha evaporado, y retira la paella cuando el vapor empieza a oler ligeramente acre. Según Roden, el crepitar avisa de que se está formando.",
          fijate: ["El sonido: crepitar seco, no hervor", "El olor: tostado, no a quemado", "Color de la costra: dorado oscuro y parejo, sin amargar"],
          mal: ["Olor a quemado o humo."],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-5-3", t: "Caldo con colágeno para el socarrat",
          que: "Comprobar el efecto de un caldo gelatinoso en la costra.",
          como: "Haz el arroz seco base con agua y sal. La segunda vez, hazlo con un caldo de 1 manita de cerdo y 250 g de costilla, escaldadas 10 minutos y cocidas muy despacio 4 horas en 2,5 l de agua. Cuela y desgrasa el caldo, aparta 1.050 g y sálalo igual que el agua. Usa el mismo fuego y el mismo final. Compara la costra de las dos. Según el libro base, son ricos en colágeno los huesos de ternera y su fondo de cerdo, que lleva orejas, manitas, costilla y gallina y cuece 4 horas. El caldo de esta práctica es ese fondo a un cuarto, sin orejas, gallina ni verduras.",
          fijate: ["Si el socarrat se forma antes o más uniforme con el caldo de manita", "Si se pega más el fondo", "Diferencia de sabor del grano"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ + " " + SEG_CALDO
        },
        {
          id: "ar-5-4", t: "El reposo",
          que: "Dejar reposar el arroz fuera del fuego el tiempo justo.",
          ficha: [["Base", "3 minutos; 4 a la brasa"], ["Generalitat", "5 minutos"], ["Herraiz", "3 minutos; sin horno, tapada con un paño húmedo"], ["Roden", "5–10 minutos con un paño húmedo, si el grano de arriba quedó duro"]],
          como: "Haz el mismo arroz seco dos veces. La primera, déjalo reposar 5 minutos destapado. La segunda, 5 minutos tapado con un paño limpio y húmedo. Prueba el grano de arriba y el socarrat en las dos.",
          fijate: ["Si el grano termina de hacerse o se pasa", "Si el socarrat se reblandece con el paño", "Si el arroz llega a la mesa a buena temperatura"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [DAC + " (la cocción, minuto a minuto; arroz al dente; seco en paella; arroz a banda fino; fondo de cerdo)", HER + " (el socarrat; las ocho etapas)", RODEN + " (capítulo del arroz)", F.gvaPaella]
    },
    {
      id: "ar-6", titulo: "El fumet y el arroz a banda con su allioli",
      objetivo: "Hacer un fondo de pescado de roca, un allioli y un arroz a banda con ellos.",
      txt: "Es el primer arroz del mar y el que mejor enseña el método base: un caldo hecho aparte y un arroz muy fino que solo sabe a ese caldo. El nombre, «a banda», viene de que el arroz se servía acompañado de una bandeja aparte con los pescados del caldo; hoy, donde el fondo se hace con espinas y pescado de roca, se sirve solo el arroz.",
      practicas: [
        {
          id: "ar-6-1", t: "Fondo de pescado de roca",
          que: "Sacar un caldo de pescado limpio y sabroso a fuego suave.",
          ficha: [["Pescado", "1 kg de pescadito de roca"], ["Marisco", "110 g de galera, 75 g de cangrejo y media cabeza de bogavante"], ["Verdura", "25 g de cebolla, 12 g de puerro, 2–3 g de ajo, un trozo de chirivía y un trozo de ñora"], ["Tomate", "25 g natural y 25 g frito"], ["Pimentón agridulce", "12 g"], ["Agua", "1,5 l"], ["Sal", "Ninguna: se sala cada arroz"], ["Aceite", "12 g, de oliva suave"], ["Sale", "Unos 1,25 l"]],
          como: "Pica las verduras muy finas. Ponlas en la cazuela, sin sofreír, con el aceite, la ñora, el pimentón y el tomate natural. Añade el pescado y el marisco, y después el agua, y enciende el fuego. Cuece 25–30 minutos en ebullición suave. Cuando falten 5 minutos, añade el tomate frito. Cuela por un colador fino. Vuelve a levantar el hervor. No lo sales: se sala cada arroz. Según el libro base, las cantidades son cuatro veces mayores: 5 litros de fondo con 4 kg de pescado y 6 l de agua; no dice cuándo entran la ñora y el pimentón. También lleva sal, 100 g para esos 6 l: queda salado, a la medida de su receta de arroz a banda, que usa poco fondo. Roden no pasa de 20–25 minutos, porque más tiempo lo amarga. Herraiz lo hierve 25 minutos y lo deja en infusión fuera del fuego. La Generalitat, en su fideuà, usa otra base, sin dar el agua: 1,5 kg de morralla, 200 g de tomate, 1 cebolla, 1 ñora, 1 puerro, 1 zanahoria y perejil.",
          fijate: ["Caldo limpio, no turbio", "Sabor a pescado de roca, con el marisco de fondo", "Que no amargue"],
          receta: null, tecnicas: ["fondo"], coste: "€€", seguridad: SEG_CALDO
        },
        {
          id: "ar-6-2", t: "Allioli de mortero",
          que: "Emulsionar ajo y aceite en el mortero: la versión original, solo ajo y aceite, y la versión con yema.",
          como: "Maja 3 dientes de ajo con una pizca de sal hasta hacer una pasta. Añade aceite de oliva suave casi gota a gota, hasta 250 ml si lo admite: es la proporción de un libro de cocina tradicional, 6 ajos y medio litro, con un chorrito de vinagre al final. No pares de mover la maza, siempre en el mismo sentido. Sin huevo es difícil: Roden avisa de que, sin mucha práctica, cuesta que ligue. La segunda vez, hazlo con yema, que ayuda a ligar. Roden da para la versión con huevo 2 yemas, 300 ml de aceite y de 3 a 5 ajos; usa dos tercios de girasol y un tercio de oliva virgen extra suave, porque solo con virgen extra queda demasiado fuerte. Si se corta, pon una yema en otro cuenco y ve añadiéndole lo cortado a cucharaditas, como Roden en su mayonesa.",
          fijate: ["Si liga y aguanta en la cuchara", "Cuánto aceite admite antes de cortarse", "Picor del ajo: crudo es mucho más fuerte"],
          mal: ["Aceite en chorro al principio: se corta.", "Esperar que el de solo ajo y aceite salga a la primera."],
          receta: null, tecnicas: ["majado-almirez", "mayonesa"], coste: "€", seguridad: SEG_HUEVO
        },
        {
          id: "ar-6-3", t: "Arroz a banda",
          que: "Cocer un arroz seco muy fino que solo lleva fondo, tomate y azafrán.",
          ficha: [["Arroz", "200 g de Sénia"], ["Fondo de pescado", "1.050 g, hirviendo"], ["Tomate maduro triturado", "40 g"], ["Aceite", "25 g"], ["Azafrán", "80 hebras, en dos veces"], ["Sal", "Unos 7 g, en el fondo"], ["Paella", "40 cm, plana"], ["Origen", "Cantidades y fuego del arroz seco base; sofrito y azafrán de la receta del a banda"]],
          como: "Sofríe el tomate con el aceite en la paella. Añade el arroz y la mitad del azafrán y rehoga. Sala el fondo con unos 7 g y pruébalo: tiene que saber suave. Moja con el fondo hirviendo y reparte el arroz. Mantén el fuego a máxima potencia 8 minutos. Bájalo al mínimo y deja que se seque y se forme el socarrat. En un quemador de cocina, sigue la proporción y el fuego de la receta del libro: 600 g de fondo, 12 minutos a ebullición suave y mínimo después. Añade la otra mitad del azafrán cuando falten 2 minutos. Déjalo reposar 3 minutos y sírvelo en la misma paella, con allioli. Según la receta del libro base, que es para una ración de 50 g de arroz, van 125 g de fondo, 10 g de tomate, 5 g de aceite y 25 g de un caldo de arroz que aquí no se hace, y el fuego es otro: 12 minutos a ebullición suave y mínimo después, sin tiempo total. También son suyos el sofrito de tomate y el azafrán en dos mitades de esta práctica; las cantidades, el fuego y los 17 minutos son los del arroz seco base. La Generalitat, para 2, usa 200 g de arroz y 1.200 ml de fumet, con 150 g de sepia y calamar, ajo, cebolla, ñora y pimentón; rehoga el arroz 2 minutos y lo cuece 8–10 minutos a fuego fuerte y 8–10 a fuego bajo, con 5 de reposo. Otra receta, tradicional y para 4: 400 g de arroz y 1 litro de caldo, 10 minutos a fuego vivo y fuego bajo hasta que quede casi seco.",
          linea: [["0", "Fondo hirviendo sobre el arroz rehogado. Fuego al máximo."], ["8", "Fuego al mínimo."], ["15", "Segunda mitad del azafrán."], ["17", "Fuera del fuego. Reposo."]],
          fijate: ["Grano entero y con sabor a mar", "Capa de un grano o dos, sin montarse", "Socarrat fino y brillante, como un lacado"],
          receta: null, tecnicas: ["paella-socarrat"], coste: "€€", seguridad: SEG_ARROZ + " " + SEG_HUEVO
        },
        {
          id: "ar-6-4", t: "Los dos platos del pescador",
          que: "Sacar de un mismo caldo un plato de pescado con patata y un arroz a banda.",
          como: "Haz el doble de fondo de pescado de roca. Al colarlo, aparta 1.050 g para el arroz a banda. Sala el resto con moderación. Cuece en él 500 g de patata y una cebolla en trozos. Al final, añade 300 g de pescado de roca de buena carne, limpio, y cuécelo en su punto. Sirve primero el pescado con la patata, regado con allioli. Haz después el arroz. Según la receta tradicional, que no da cantidades para este plato, el pescado se riega además con el mismo sofrito del arroz diluido en caldo.",
          fijate: ["Que la patata absorba el caldo sin deshacerse", "Que el pescado no se pase", "Cuánto caldo sale del doble de receta: anótalo"],
          receta: null, tecnicas: ["fondo"], coste: "€€", seguridad: SEG_ARROZ + " " + SEG_CALDO + " " + SEG_HUEVO
        }
      ],
      fuentes: [DAC + " (arroz a banda fino; arròs a banda tradicional)", F.gvaBanda, F.gvaFideua, RODEN + " (mayonesa; allioli; caldo de pescado)", RTVE + " (salsa alioli)", HER + " (caldos de pescado)"]
    },
    {
      id: "ar-7", titulo: "Arroz negro y arroz del senyoret",
      objetivo: "Limpiar sepia guardando la tinta y hacer un arroz negro y un senyoret con el mismo fondo.",
      txt: "Con el fondo y el allioli ya aprendidos, estos dos arroces cambian solo los tropezones y el color. El negro lleva la tinta de la sepia en el caldo; el senyoret lleva el marisco y el pescado pelados y sin espinas, para comerlo sin tocarlo con las manos.",
      practicas: [
        {
          id: "ar-7-1", t: "Limpiar sepia y guardar la tinta",
          que: "Abrir la sepia, quitar hueso y vísceras y apartar la bolsa de tinta sin romperla.",
          como: "Compra de 8 a 10 sepias pequeñas enteras (sepionets). Trabaja sobre una bandeja. Quita la barquilla (el hueso) y el estómago. Localiza la bolsa de tinta y sepárala con cuidado. Guárdala en un vaso con una cucharada de fondo.",
          fijate: ["Que la bolsa de tinta salga entera", "Que no queden restos de hueso ni de piel dura", "Cuánta tinta da cada pieza"],
          receta: null, tecnicas: ["limpiar-calamar"], coste: "€€", seguridad: ""
        },
        {
          id: "ar-7-3", t: "Mejillones abiertos aparte",
          que: "Abrir los mejillones con poco líquido y añadirlos al final.",
          como: "Limpia 16 mejillones, 8 para el arroz negro y 8 para el senyoret, y tira los de concha rota y los abiertos que no se cierren al golpearlos. Ábrelos tapados, con un dedo de agua hirviendo. Cuando se abran, déjalos tapados y hirviendo 90 segundos más y sácalos. Tira los que no se abran. Cuela el líquido que sueltan y añádelo al fondo. Guárdalos para colocarlos sobre el arroz negro al sacarlo.",
          fijate: ["Cuánto encogen con los 90 segundos de más", "Que el líquido no tenga arena", "Que lleguen calientes al arroz"],
          receta: null, tecnicas: ["purgar-abrir-bivalvos"], coste: "€", seguridad: "Desecha los mejillones que no se abran al cocerlos. El Comité Científico de la AESAN aconseja cocinar los moluscos «con agua hirviendo (>90 ºC) durante un mínimo de 90 segundos», por los virus: por eso aquí no se sacan nada más abrirse, como hace el libro del senyoret para que no se pasen."
        },
        {
          id: "ar-7-2", t: "Arroz negro",
          que: "Cocer un arroz con la tinta disuelta en el fondo hasta que el color quede uniforme.",
          ficha: [["Raciones", "4"], ["Recipiente", "Cazuela ancha y baja, para fuego y horno"], ["Arroz", "350 g de Bomba"], ["Fumet", "1,25 l"], ["Sepia", "8–10 sepionets, con su tinta"], ["Tinta envasada", "20 g: 5 sobres de 4 g"], ["Sofrito", "3 ajos machacados y 2 cucharadas de salsa de tomate"], ["Aceite", "3 cucharadas"], ["Mejillones", "8"]],
          como: "Precalienta el horno a 180 °C. Sofríe la sepia con sal. Añade el ajo y el tomate. Deshaz la tinta de los sepionets y la envasada en un poco de fumet y cuélala. Echa el fumet caliente y la tinta. Cuando hierva, rectifica la sal con cuidado, porque la tinta ya sazona, echa el arroz e iguálalo. Cuécelo 5 minutos al fuego. Termínalo en el horno a 180 °C, unos 16 minutos. Coloca encima los mejillones, abiertos aparte. La segunda vez, hazlo en paella y todo al fuego, con la pauta de Roden: 10 minutos a fuego medio y de 8 a 10 a fuego bajo, con agua hirviendo a mano por si se seca antes de estar hecho, y compara. Las dos pruebas gastan dos tandas de fondo. La Generalitat es la fuente de la receta con horno, que es para 4 y se hace en cazuela; solo lleva la tinta de los sepionets. Según Roden, con esa tinta sola el arroz sale gris claro: ella usa 4 o 5 sobres de 4 g para 500 g de arroz, y otro libro, 20 g para 300 g.",
          fijate: ["Color negro uniforme, sin vetas", "Grano entero, no pastoso", "Diferencia entre terminarlo en el horno y en el fuego"],
          receta: null, tecnicas: ["paella-socarrat", "limpiar-calamar"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-7-5", t: "La salmorreta",
          que: "Hacer el sofrito de ñora, ajo y tomate que lleva el arroz del senyoret.",
          ficha: [["Sale", "Medio kilo"], ["Ñora", "125 g, ya limpia y troceada"], ["Ajo", "250 g, pelado"], ["Aceite de oliva virgen extra", "250 ml"], ["Tomate natural triturado", "1 kg"], ["Fuego", "Tapada y al mínimo, al menos 3 horas"]],
          como: "Quita el pedúnculo y las pipas a las ñoras y córtalas en trozos muy pequeños. Dora los ajos en el aceite a fuego fuerte, sin parar de moverlos, 4 o 5 minutos, y sácalos. Dora la ñora en ese aceite unos segundos, removiendo, y apártala del fuego en cuanto perfume. Añade los ajos y el tomate y sube el fuego hasta que empiece a cocer. Remueve, tapa y cuece al mínimo al menos 3 horas, removiendo cada 10 o 15 minutos. Tritúrala en caliente hasta que quede una crema densa. Según el libro del senyoret, de quien es la receta, también se llama chamorreta; cada arroz gasta 20 g, y pasarse de cantidad amarga el plato.",
          fijate: ["Ñora rojiza y perfumada, no marrón", "Que cueza siempre tapada: si se seca, cuesta triturarla", "Crema fina y densa, sin puntos negros"],
          mal: ["Ñora demasiado dorada: amarga."],
          receta: null, tecnicas: ["sofrito"], coste: "€", seguridad: ""
        },
        {
          id: "ar-7-4", t: "Arroz del senyoret",
          que: "Hacer un arroz de mar con todos los tropezones pelados y limpios.",
          ficha: [["Arroz", "300 g, para 4"], ["Caldo de marisco", "1,1 l en la paella"], ["Azafrán", "12 hebras"], ["Aceite", "40 g"], ["Salmorreta", "20 g, de la práctica anterior"], ["Paella", "El libro no da el diámetro; su arroz a banda de 300 g va en una de 60 cm"], ["Marisco", "4 carabineros, 4 langostinos, 4 gambones, 4 cigalas, 4 navajas y 8 mejillones, todo pelado"]],
          como: "Pela el marisco y guarda cabezas y cáscaras. Abre los mejillones y las navajas aparte y sácalos de la concha. Cuece cabezas, cáscaras y conchas 20 minutos en 2 l de fondo de pescado, que son dos tandas, y cuela. Prueba la sal del caldo. Sofríe el arroz en el aceite, a fuego medio. Añade el azafrán y la salmorreta. Echa 1,1 l del caldo y sube el fuego, repartiendo el arroz. Cuece 5 minutos a fuego fuerte y 5 a fuego medio. Baja al mínimo y reparte el marisco pelado y sazonado. Deja que el caldo se consuma hasta que empiece el socarrat y apaga. En la paella de 40 cm, haz dos tercios de todo: 200 g de arroz y unos 730 ml de caldo, a escala. Según la receta tradicional de arroz a banda del libro base, que admite tropezones, la sepia o el calamar se sofríen antes que el arroz y las gambas peladas entran con el arroz ya cociendo.",
          fijate: ["Que la gamba quede jugosa, no seca", "Que todo se coma sin pelar ni cortar", "Diferencia de sabor con el arroz a banda"],
          receta: null, tecnicas: ["paella-socarrat", "limpiar-calamar"], coste: "€€€", seguridad: "Marisco pelado y crudo, en la nevera hasta el momento de echarlo. " + SEG_ARROZ
        }
      ],
      fuentes: [F.gvaNegro, PP + " (arroz del senyoret; chamorreta; arroz negro con chipirones; arroz a banda)", RODEN + " (arroz negro)", DAC + " (arròs a banda tradicional)", F.aesanCoccion]
    },
    {
      id: "ar-8", titulo: "La fideuà",
      objetivo: "Hacer una fideuà de Gandia en paella, con el fideo en su punto y el marisco encima.",
      txt: "La fideuà usa la paella y el fondo de las etapas anteriores, pero con fideo en lugar de arroz. Cambian los tiempos, porque el fideo tarda menos, y el grosor del fideo. Sobre su origen, el libro base recoge la leyenda de un barco de pesca al que le faltó el arroz y la descarta: la atribuye a un cocinero profesional de Gandia, en los años sesenta o setenta.",
      practicas: [
        {
          id: "ar-8-1", t: "Fideuà de Gandia",
          que: "Seguir la receta publicada de principio a fin.",
          ficha: [["Paella", "47 cm, para 6"], ["Fideo", "600 g del n.º 3"], ["Fondo de pescado", "Unos 2 l, bien caliente: dos tandas del de la etapa 6"], ["Pescado y marisco", "500 g de rape, 6 cigalas y 6 gambas rojas"], ["Sofrito", "200 g de tomate picado, 1 cebolla rallada y 1 ajo"], ["Pimentón dulce", "30 g"], ["Aceite", "150 ml"], ["Fuego", "10–12 min, los 5 primeros al máximo; 5 de reposo"]],
          como: "Sofríe las gambas y las cigalas y apártalas. Dora el ajo y la cebolla. Añade el pimentón y el tomate. Añade el rape y el azafrán. Sala el fondo, que viene sin sal de la etapa 6, y pruébalo (orientativo: unos 7 g por litro, como en el arroz seco base). Échalo, añade los fideos y rectifica la sal. Cuece 10–12 minutos, los 5 primeros a fuego máximo. En los 3 últimos, coloca gambas y cigalas por encima. Déjala reposar 5 minutos. Los 30 g de pimentón son los de la ficha oficial; un libro de cocina tradicional pone 1 cucharada para 400 g de fideo.",
          fijate: ["Fideo hecho y seco, sin caldo en el fondo", "Que el marisco no se pase", "Reparto parejo del fideo en la paella"],
          receta: null, tecnicas: ["sofrito"], coste: "€€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-8-2", t: "Fideo n.º 3 o n.º 4, tostado o no",
          que: "Comparar grosores de fideo y el tostado previo.",
          como: "Haz media receta (300 g de fideo y 1 l de fondo, salado) en la paella de 40 cm, con fideo n.º 3 echado sobre el fondo hirviendo. La segunda vez, hazla con el mismo fideo dorado unos minutos en la paella antes de echar el caldo. La tercera, con fideo n.º 4 sin tostar. Cronometra el tiempo real de cocción de cada uno. La Generalitat da las dos maneras: la receta escrita usa el n.º 3 sin tostar y el texto de su vídeo, el n.º 4 dorado.",
          fijate: ["Textura: el n.º 4 es más grueso y aguanta más", "Si el tostado le da sabor o lo endurece", "Tiempo de cocción real de cada uno"],
          receta: null, tecnicas: ["sofrito"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-8-3", t: "Sofrito de cebolla caramelizada",
          que: "Pochar la cebolla hasta caramelizar antes del ajo, el rape y el tomate.",
          como: "Aparta el marisco ya sofrito. Pocha 200 g de cebolla picada a fuego medio-bajo hasta que caramelice. Añade el ajo, el rape y el tomate rallado. Sigue como en la fideuà de Gandia. Compara con el sofrito rápido de la receta escrita, de cebolla rallada y dorada.",
          fijate: ["Color de la cebolla: dorado oscuro parejo, sin quemar", "Dulzor en la fideuà final", "Tiempo que añade a la receta"],
          receta: null, tecnicas: ["pochar-caramelizar", "sofrito"], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [F.gvaFideua, F.gvaFideuaVideo, RTVE + " (fideuá de pescado y marisco)", DAC + " (la cadena evolutiva)"]
    },
    {
      id: "ar-9", titulo: "El arroz al horno",
      objetivo: "Hacer un arròs al forn en cazuela de barro con caldo de cocido, seco y entero.",
      txt: "Va después porque cambia el recipiente y la fuente de calor: cazuela de barro y horno en lugar de paella y fuego. Es un plato antiguo: un recetario del siglo XVI ya trae un «arroz en cazuela al horno». Muchas veces se hace para aprovechar las sobras de un cocido. El libro base lo tiene por la técnica más difícil de controlar: cuando el caldo baja, los granos de arriba se quedan sin él y terminan de hacerse al vapor del caldo de abajo.",
      practicas: [
        {
          id: "ar-9-1", t: "El caldo de cocido",
          que: "Cocer los garbanzos con la carne para sacar el caldo que da sabor al arroz al horno.",
          como: "Pon en remojo la noche antes 250 g de garbanzos. Cuécelos con 500 g de cerdo (costilla, oreja, morro, pata, rabo o tocino) y una cabeza de ajos, cubiertos de agua, a fuego suave y espumando, hasta que estén tiernos: unas 2 horas, según otro libro. Tienen que quedar 800 ml de caldo: si hay más, redúcelo; si hay menos, completa con agua. Cuela y aparta los garbanzos, los ajos y la carne, deshuesada y troceada. El libro base, de quien son las cantidades, no da el agua ni el tiempo. La Generalitat hace su caldo de cocido con huesos de cerdo y de ternera, gallina, cebolla, zanahoria y apio, sin dar cantidades.",
          fijate: ["Caldo limpio y con cuerpo", "Sal moderada: luego se reduce en el horno", "Cantidad: 800 ml para los 400 g de arroz"],
          receta: null, tecnicas: ["fondo", "legumbres"], coste: "€€", seguridad: SEG_CALDO
        },
        {
          id: "ar-9-3", t: "La cazuela y la capa",
          que: "Elegir una cazuela ancha y baja para que el arroz quede fino.",
          como: "Elige una cazuela de barro ancha y baja: el libro base usa una de 32 cm para 200 g de arroz, y Roden, una fuente de unos 36 cm para 500 g. Monta dentro, en seco, los 400 g de arroz, los garbanzos y la carne y mide la altura. Si pasa de dos dedos, prueba con una cazuela más ancha o con menos arroz. Anota el diámetro de la cazuela que vale. Según el libro base, con una capa gruesa los granos de arriba se quedan pronto sin caldo: se secan con el calor del horno y terminan de hacerse al vapor, mientras los de abajo cuecen en caldo de principio a fin. También recomienda para este arroz variedades que absorben bien el sabor, como Sénia o Bahía, y Bomba si se prefiere asegurar el punto. Según Wikipaella, la capa debe ser de «dos dedos como máximo».",
          fijate: ["Grosor de la capa antes de hornear", "Si el arroz de arriba y el de abajo se hacen igual", "Si se forma costra en el fondo de la cazuela"],
          receta: null, tecnicas: [], coste: "€€", seguridad: "Cazuela de barro: no la pases de golpe de frío a caliente ni la apoyes caliente en superficie fría o mojada."
        },
        {
          id: "ar-9-2", t: "Arròs al forn para 4",
          que: "Montar la cazuela y cocer el arroz en el horno hasta que no quede caldo.",
          ficha: [["Arroz", "400 g"], ["Caldo", "800 ml, bien caliente: 2 ml por gramo de arroz"], ["Garbanzos", "250 g en seco, remojados y cocidos"], ["Cerdo", "500 g, cocido con los garbanzos, y 2 morcillas de cebolla"], ["Encima", "2 patatas medianas fritas en rodajas y 2 tomates en rodajas"], ["Para sofreír el arroz", "150 g de manteca de cerdo o de aceite y 1 cucharadita de pimentón"], ["Además", "Una cabeza de ajos, azafrán y sal"], ["Horno", "200 °C, 20–25 minutos"]],
          como: "Precalienta el horno a 200 °C. Fríe las patatas en rodajas y apártalas. Sofríe el arroz en la manteca o el aceite, añade el pimentón, dale un par de vueltas y pásalo a la cazuela de barro. Echa un pellizco de sal, unas hebras de azafrán y los 800 ml de caldo bien caliente, con la carne, los ajos y los garbanzos. Añade las morcillas en trozos y coloca encima las patatas y el tomate. Hornea 20 minutos, o 25 según otra página del mismo libro, hasta que quede completamente seco. Sírvelo enseguida: el barro guarda el calor y el arroz se pasa. La receta es la tradicional del libro base. La Generalitat, para 4, pone 320 g de arroz y «2 partes de caldo por 1 de arroz», sin decir si en peso o en volumen: en peso son 640 ml; en volumen, unos 800 ml con la regla de Roden, 250 ml por 100 g. La hornea a 250 °C, 20–30 minutos, con panceta y costilla sofritas, y pone los garbanzos solo remojados, que así no se hacen en ese tiempo. Otra tabla del libro base: 200 g de Sénia, 450 g de caldo y 150 g de tomates partidos en una cazuela de barro de 32 cm, 45 minutos.",
          fijate: ["Que no quede caldo y el grano esté hecho, igual arriba que abajo", "Superficie dorada y arroz completamente seco", "Que la morcilla no se rompa"],
          receta: null, tecnicas: ["sofrito", "legumbres"], coste: "€€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-9-4", t: "Las sobras del arroz",
          que: "Enfriar y guardar el arroz que sobra para comerlo sin riesgo.",
          como: "Reparte las sobras en recipientes bajos. Mételas en la nevera en cuanto dejen de humear, nunca más de 2 horas después de cocinar. No apiles los recipientes. Recalienta solo la ración que vas a comer, hasta 74 °C durante al menos 15 segundos. Según la AESAN, en la intoxicación emética por Bacillus cereus «los alimentos más frecuentemente implicados son platos a base de arroz y pasta».",
          fijate: ["Tiempo desde que se apaga el fuego hasta la nevera", "Recipientes poco hondos y sin apilar", "Recalentar solo la ración que vas a comer"],
          receta: null, tecnicas: [], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [DAC + " (al horno; arroz al horno tradicional; receta del siglo XVI)", F.gvaHorno, RODEN + " (capítulo del arroz; arroz al horno con pasas y garbanzos)", PP + " (arroz con costra de Elche; arroz al horno de pata y morro)", F.wpForn, F.aesan]
    },
    {
      id: "ar-10", titulo: "El arroz con costra",
      objetivo: "Hacer un arroz con costra de huevo en perol de barro, con el arroz a medio hacer y la costra cuajada en el horno.",
      txt: "Sigue al arroz al horno porque es su pariente. La idea es antigua: la receta del siglo XVI ya pone yemas de huevo sobre el arroz poco antes de terminar y, a falta de horno, cubre la cazuela con una tapa de hierro cargada de brasas.",
      practicas: [
        {
          id: "ar-10-1", t: "Arroz con costra para 4",
          que: "Seguir entera una receta publicada: caldo aparte, 10 minutos de arroz en el perol y la costra al horno.",
          ficha: [["Arroz", "300 g de Bomba, para 4"], ["Caldo de pollo", "3 l, que se quedan en 1,8 l como mínimo"], ["Garbanzos", "100 g, remojados"], ["Carne", "Medio conejo y medio pollo"], ["Embutido fresco", "1 longaniza roja, 1 longaniza blanca, 1 butifarra blanca y 1 butifarra negra"], ["Tomate", "3 tomates pera, rallados"], ["Aceite", "40 g"], ["Huevos", "8, con la ralladura de 1 limón"], ["Azafrán", "12 hebras"], ["Fuego y horno", "10 min a fuego medio-alto + 10 min a 190 °C; 2–3 de reposo"], ["Perol", "De barro, ancho: unos 30 cm (orientativo)"]],
          como: "Cuece los garbanzos, remojados la víspera, en el caldo de pollo, tapado y a fuego lento, unas 2 horas; cuela y apártalos. Dora en el aceite, a fuego fuerte, el conejo y el pollo troceados y salpimentados, y apártalos. Dora en la misma cacerola el embutido en rodajas gruesas, lo justo, y apártalo. Vuelve a poner la carne, añade el tomate y sofríelo hasta que casi no quede jugo. Echa el caldo con el azafrán, hiérvelo hasta que la carne esté tierna y rectifica la sal. Mide el caldo: tienen que quedar al menos 1,8 l. Precalienta el horno a 190 °C. Pon ese caldo y la carne en el perol de barro. Cuando hierva, añade los garbanzos y el arroz, remueve y cuece 10 minutos a fuego medio-alto. Bate los huevos con sal y la ralladura del limón. Con el caldo casi consumido, reparte el embutido, riega con el huevo y mételo enseguida en el horno, 10 minutos. Déjalo reposar 2 o 3 minutos. Según De la Calle, de quien es la receta, el embutido tiene que ser fresco. Las fuentes discrepan: la Generalitat mide a vasos, 2 de caldo por 1 de arroz, sin dar los gramos, en un perol de unos 25 cm; retira el arroz a los 8 minutos y da dos tiempos de horno a 180 °C, 10 minutos en un paso y 15–20 en otro. Un libro de cocina tradicional, con 500 g de arroz, 1,25 l de caldo y 10 huevos, lo tiene 7 minutos al fuego y 13 a 220 °C. El tamaño del perol es una cuenta propia: tiene que caber todo con dos dedos libres para el huevo.",
          fijate: ["Que la costra suba y se dore por igual", "El arroz bajo la costra, hecho y no pasado", "Cuánto caldo quedaba al echar el huevo: anótalo"],
          receta: null, tecnicas: ["sofrito", "fondo"], coste: "€€", seguridad: "Huevo: la costra, cuajada del todo; pincha en el centro y no debe salir huevo líquido. Sobras con huevo: a la nevera y 24 horas como máximo. Perol de barro apto para fuego, con difusor. " + SEG_ARROZ
        },
        {
          id: "ar-10-2", t: "Dos maneras de cuajar la costra",
          que: "Comparar la costra cuajada a 190 °C con la cuajada en un horno más fuerte.",
          como: "Repite la receta y cambia solo el horno. La primera vez, 10 minutos a 190 °C. La segunda, a 220 °C, la temperatura de otro libro: sácala cuando el huevo esté firme y anota el minuto. Compara la altura de la costra y prueba el arroz de debajo. La Generalitat la cuaja a 180 °C, hasta que sube el huevo; Roden, a 200 °C, 15 minutos. Otra receta oficial, la de Turespaña, cuece antes el arroz 15 minutos, hasta consumir el caldo, y dice «5 ó 6 minutos a fuego vivo, para que se forme la costra»; es para 8, con 9 huevos.",
          fijate: ["Altura y esponjosidad de la costra", "Si el arroz de abajo se seca con el horno fuerte", "Color: dorado, no tostado"],
          receta: null, tecnicas: [], coste: "€€", seguridad: "Huevo: la costra, cuajada del todo; pincha en el centro y no debe salir huevo líquido. " + SEG_ARROZ
        }
      ],
      fuentes: [PP + " (arroz con costra de Elche)", F.gvaCostra, RTVE + " (arroz con costra)", RODEN + " (arroz con costra)", F.spainCostra, DAC + " (receta del siglo XVI)"]
    },
    {
      id: "ar-11", titulo: "Arroz caldoso y arroz meloso",
      objetivo: "Hacer un arroz caldoso y uno meloso y saber en qué se diferencian del seco: variedad, líquido y recipiente.",
      txt: "Antes de empezar un arroz hay que decidir cuál se va a hacer, porque de eso dependen la variedad, la cantidad de caldo y el recipiente. El meloso es el punto intermedio entre el seco y el caldoso, y el caldoso, una sopa trabada con arroz. En los dos el arroz cuece cubierto de caldo de principio a fin, y por eso son más fáciles de igualar que el seco.",
      practicas: [
        {
          id: "ar-11-1", t: "Arroz caldoso",
          que: "Cocer el arroz con mucho caldo y servirlo enseguida, de cuchara.",
          ficha: [["Arroz", "100 g; la tabla dice Arborio y Sénia, y el texto recomienda Sénia o Bahía"], ["Caldo", "1.300 g"], ["Aceite", "10 g + 5 g al final"], ["Recipiente", "Cazo de cobre o de hierro colado, 24 cm"], ["Tiempo", "16 minutos"]],
          como: "Usa el fondo de pescado de la etapa 6 o un caldo de cocido como el de la etapa 9. Sala el caldo con moderación y pruébalo. Pon en el cazo 10 g de aceite y el caldo y llévalo a hervir. Añade el arroz y cuécelo 16 minutos, siempre cubierto de caldo. Añade 5 g de aceite al final. Pásalo enseguida a otro recipiente o a platos que no estén calientes. Sírvelo de inmediato: en pocos minutos se pasa. Según el libro base, el hierro colado guarda el calor y sigue cociendo el arroz fuera del fuego. También desaconseja la Bomba para el caldoso, porque absorbe menos sabor y traba poco el caldo. La tabla lleva 13 partes de caldo por 1 de arroz. La receta de caldoso del mismo libro usa 75 g de arroz y 350 g de caldo, 14 minutos; Roden, tres volúmenes de caldo por uno de arroz. En un quemador de cocina, empieza por la proporción de la receta, unos 470 g para 100 g a escala, y ten más caldo hirviendo al lado.",
          fijate: ["Que quede caldo en el plato, levemente trabado", "El grano entero, sin abrirse", "Que el arroz sepa a caldo por dentro"],
          mal: ["Dejarlo en la cazuela de hierro: se pasa.", "Hacer de más: no admite espera ni sobras."],
          receta: null, tecnicas: [], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-11-2", t: "Arroz meloso",
          que: "Conseguir un arroz cremoso por evaporación y por lo que suelta el grano, sin mantequilla ni queso.",
          ficha: [["Arroz", "200 g de Sénia"], ["Caldo", "1.200 g"], ["Aceite", "45 g + 15 g cuando falten 5 minutos"], ["Recipiente", "Paella de 45 cm"], ["Tiempo", "15 minutos al fuego + 5 de reposo en la paella"]],
          como: "Usa el mismo caldo que en el caldoso, salado con moderación. Pon en la paella 45 g de aceite y el caldo y llévalo a hervir. Añade el arroz y cuécelo 15 minutos. Cuando falten 5, añade los 15 g de aceite restantes. Déjalo reposar 5 minutos en la paella. Según el libro base, a diferencia del risotto, el líquido entra a la vez que el grano y la textura no viene de una grasa añadida. Otra tabla del mismo libro, en una sartén honda de 30 cm: 200 g de Bahía y 1.000 g de caldo, con el mismo aceite y los mismos tiempos; sin paella de 45 cm, sigue esta. Roden da 2,5 partes de caldo por 1 de arroz en volumen, en cacerola.",
          fijate: ["Textura de crema que se mueve en el plato, ni seca ni con caldo suelto", "Cómo espesa durante el reposo", "Que el grano siga entero"],
          receta: null, tecnicas: [], coste: "€", seguridad: SEG_ARROZ
        },
        {
          id: "ar-11-3", t: "Seco, meloso y caldoso, uno al lado del otro",
          que: "Hacer los tres con la misma variedad y el mismo caldo para ver qué cambia.",
          ficha: [["Seco", "200 g y 1.050 g en paella de 40 cm; 17 min"], ["Meloso", "200 g y 1.200 g en paella de 45 cm; 15 min + 5 de reposo"], ["Caldoso", "100 g y 1.300 g en cazo de 24 cm; 16 min"]],
          como: "Haz los tres arroces el mismo día, con Sénia y con el mismo caldo, 3.550 g en total; el caldoso, el último, porque no espera. Sigue en cada uno su tabla. Anota cuánto líquido queda en cada uno al servir. Prueba el grano de los tres. Según el libro base, a mayor diámetro del recipiente, mayor evaporación: la proporción de caldo sola no basta para compararlos.",
          fijate: ["El líquido que queda en el plato en cada uno", "Grano suelto en el seco, cremoso en el meloso, entero en el caldoso", "Cuál pide servirse antes"],
          receta: null, tecnicas: [], coste: "€", seguridad: SEG_ARROZ
        }
      ],
      fuentes: [DAC + " (caldoso; meloso; seco en paella)", RODEN + " (capítulo del arroz)"]
    }
  ]
};
