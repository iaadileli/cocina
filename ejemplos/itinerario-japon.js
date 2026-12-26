// Itinerario de aprendizaje: Sushi. Contrastado práctica por práctica con los libros (dos revisiones independientes); la seguridad sigue a la AESAN.
export const JAPON = {
  "id": "sushi",
  "nombre": "Sushi",
  "lema": "Nigiri, sashimi y maki: cuchillo, arroz, cortes y curados",
  "intro": "Un itinerario de sushi: sobre todo nigiri, y con él el sashimi, los rollos con alga y lo que acompaña en la barra (*gari*, wasabi, *nikiri*, *tamagoyaki*). Va de lo barato a lo caro y de lo básico a lo fino: primero el cuchillo, el arroz y los rollos, que no piden pescado crudo; luego sardina, boquerón, jurel y caballa, con los primeros curados; después dorada y lubina, con los cortes de sashimi y su *ken*; la piel y los curados suaves, que llevan a la palometa roja; el calamar, la sepia y el pulpo, y al final la maduración. Cada práctica es una prueba para una persona, que se repite hasta que sale y se vuelve a repetir con otro pescado. No se acaba nunca: cuando termina la última etapa, se vuelve a la primera con mejor mano.",
  "etapas": [
    {
      "id": "jp-1",
      "titulo": "El cuchillo y el afilado",
      "objetivo": "Afilar un cuchillo de un solo bisel hasta que corte una lámina de pescado de un tirón, sin serrar.",
      "txt": "Todo lo que viene después depende del filo: el pescado crudo se corta tirando en una sola pasada y un filo romo desgarra la carne y le quita brillo. Va primero porque se practica sin gastar en pescado y porque se vuelve a ello cada semana.",
      "practicas": [
        {
          "id": "jp-1-1",
          "t": "Aplanar las piedras",
          "que": "Dejar planas las piedras de agua antes de afilar.",
          "como": "Hacen falta al menos dos piedras de agua, una media y una fina. Moja la piedra, dibuja una cuadrícula a lápiz y frótala contra la placa de aplanar (o contra una piedra más dura) hasta que desaparezcan todas las líneas. Matiza las aristas con una pasada a 45°. Hazlo antes de cada sesión de afilado: poco y a menudo.",
          "fijate": [
            "Que la cuadrícula desaparezca a la vez en toda la superficie, no solo en el centro.",
            "Que las aristas no se desconchen."
          ],
          "receta": null,
          "tecnicas": [
            "aplanar-piedras"
          ],
          "coste": "€",
          "seguridad": ""
        },
        {
          "id": "jp-1-2",
          "t": "Afilar la deba y la yanagiba (bisel único)",
          "que": "Afilar por el bisel (*omote*) y quitar la rebaba por la cara cóncava (*ura*) sin crearle un segundo bisel.",
          "como": "Pon la piedra media, mojada, sobre un paño húmedo para que no resbale. Apoya el bisel entero plano, siguiendo su ángulo, y sujeta la hoja contra la piedra con los dedos de la otra mano. Empuja la hoja en arco de modo que todo el filo pase por la piedra en cada pasada, aflojando al final, y cuida que la piedra llegue hasta la punta. Afila con brazos, hombros y tronco, de pie con un pie adelantado, hasta notar rebaba en la *ura* en todo el largo. Repite el bisel en la piedra fina con menos presión, solo hasta borrar las rayas de la media. La *ura* va solo en la piedra fina: apóyala completamente plana y da unas pocas pasadas (*uraoshi*), las justas para quitar la rebaba. En la deba, respeta el filo abombado (*hamaguri*): afila de la mitad del bisel hacia el filo. En la yanagiba, cuida la punta, que es larga y fina. Lava y seca la hoja al terminar. Un cuchillo japonés, solo en piedra: ni chaira ni esmeriladora.",
          "fijate": [
            "Marca el bisel con rotulador: si se borra entero, estás apoyando bien.",
            "La rebaba se nota en todo el largo antes de cambiar de cara.",
            "La *ura* nunca se levanta de la piedra, y no toca la piedra media.",
            "La piedra no se mueve: paño húmedo debajo."
          ],
          "receta": null,
          "tecnicas": [
            "afilar-piedras",
            "afilar-bisel-unico",
            "rebaba-asentar"
          ],
          "coste": "€",
          "seguridad": "Si el cuchillo se te escapa, apártate y déjalo caer: no intentes cogerlo. No lo dejes bajo un paño ni dentro del fregadero.",
          "dibujo": "bisel"
        },
        {
          "id": "jp-1-3",
          "t": "Cortar tirando, con pepino",
          "que": "El corte de tirón (*hiki-giri*) de la yanagiba, practicado con verdura antes que con pescado.",
          "como": "Compra 2 pepinos (unos 600 g). Córtalos en bastones regulares y saca lonchas de unos 5 mm: con la punta levantada, apoya el talón de la hoja y tira hacia ti hasta la punta, en una sola pasada. Luego lonchas al bies, con la hoja inclinada. La mano libre sujeta con los dedos recogidos y los nudillos guían la hoja. Lo que sobra, a una ensalada.",
          "fijate": [
            "Una sola pasada por loncha, sin vaivén.",
            "Todas las lonchas del mismo grosor.",
            "La superficie cortada brilla, no está rasgada.",
            "Agarre de la yanagiba: el índice apoyado suave en la hoja y el resto sin apretar; corta el peso del cuchillo mientras se tira, y el brazo se mueve entero desde el hombro, no desde la muñeca.",
            "El filo no sube por encima de los nudillos de la mano que sujeta."
          ],
          "receta": null,
          "tecnicas": [
            "empujar-tirar"
          ],
          "coste": "€",
          "seguridad": "Dedos de la mano libre recogidos y pulgar detrás."
        },
        {
          "id": "jp-1-4",
          "t": "Cuidar el acero al carbono",
          "que": "Mantener la hoja sin óxido entre sesión y sesión.",
          "como": "Mientras trabajas, pasa un paño por la hoja a menudo: con 5 o 10 minutos mojada ya cambia de color. Al acabar, lávala y sécala enseguida, sobre todo después de ácidos. Deja que se forme pátina; si aparece óxido naranja, quítalo con goma de óxido. Para guardarla tiempo, una película de aceite de camelia. Guárdala donde el filo no se golpee: no suelta en un cajón.",
          "fijate": [
            "Pátina gris azulada pareja: bien.",
            "Puntos naranjas: óxido, hay que quitarlo."
          ],
          "receta": null,
          "tecnicas": [
            "acero-carbono"
          ],
          "coste": "€",
          "seguridad": ""
        }
      ],
      "fuentes": [
        "Japanese Cooking: A Simple Art, Shizuo Tsuji (capítulo de cuchillos: los tres cortes, agarre, seguridad, afilado en piedra, acero al carbono)",
        "A Dictionary of Japanese Food, Richard Hosking (entradas *toishi* y *hōchō*)",
        "Japanese in 7, Kimiko Barber (cuchillo de sashimi; acero al carbono e inoxidable)",
        "La buena cocina, Harold McGee (el acero al carbono y los ácidos)",
        "Every Grain of Rice, Fuchsia Dunlop (el acero al carbono se engrasa para que no se oxide)",
        "Ichimonji, «How to Sharpen a Japanese Yanagiba Knife» (rebaba; cara cóncava plana y solo en la piedra de acabado): https://global.ichimonji.co.jp/blogs/maintenance/yanagiba",
        "Ichimonji, «How to Sharpen a Japanese Deba Knife» (filo *hamaguri*): https://global.ichimonji.co.jp/blogs/maintenance/deba-knife-maintenance",
        "Técnicas de esta web: «Afilar con piedras de agua», «Afilar un cuchillo de un solo bisel», «Aplanar las piedras»."
      ]
    },
    {
      "id": "jp-2",
      "titulo": "El arroz de sushi y formar nigiris",
      "objetivo": "Hacer un arroz de sushi suelto y brillante y formar nigiris del mismo tamaño que no se deshacen ni están apretados.",
      "txt": "El arroz (*shari*) es la mitad del nigiri y se puede practicar sin pescado crudo. Formar bien es cuestión de repetición: conviene tener la mano hecha antes de gastar pescado bueno.",
      "practicas": [
        {
          "id": "jp-2-1",
          "t": "Arroz de sushi para una persona",
          "que": "Lavar, cocer y aliñar el arroz en caliente, mezclando con cortes.",
          "como": "Para 150 g de arroz japonés de grano corto, 190 ml de agua. El aliño se hace aparte, mejor la víspera: 60 ml de vinagre de arroz, 25 g de azúcar, 12 g de sal y un trozo pequeño de kombu, llevados justo a hervir y enfriados; se usan 30 ml y el resto aguanta 3 semanas en la nevera. Lava el arroz, removiéndolo suave con los dedos, hasta que el agua salga casi clara (unas cinco aguas) y escúrrelo 30 minutos en un colador. Ponlo con el agua en un cazo de fondo grueso con tapa que ajuste: fuego fuerte hasta que salga un hilo continuo de vapor, fuego mínimo 13 minutos y 5 de reposo, sin destapar. Vuelca en un recipiente ancho que no sea de metal, extiéndelo con la pala mojada, riega con el aliño mientras está caliente y mezcla con cortes de pala mientras abanicas. Tápalo con un paño húmedo. Salen unos 16 nigiris de 20 g. El aliño cambia de una casa a otra: hay quien cambia el azúcar por mirin (4 cucharadas de vinagre, 2 de mirin y 1 cucharadita de sal para 450 g de arroz) y quien lo hace mucho más ácido (120 ml de vinagre, 1 cucharada de azúcar y 2 cucharaditas de sal para 400 ml de arroz).",
          "fijate": [
            "El grano entero y suelto, sin pasta.",
            "Brillo en la superficie.",
            "Sabor equilibrado: ni ácido ni dulce de más.",
            "Si queda seco o pastoso, ajusta el agua la próxima vez: el arroz viejo pide algo más y el nuevo, menos.",
            "Mezclar y abanicar lleva unos 10 minutos.",
            "Cuánto enfriarlo, hay dos maneras: hasta la temperatura del cuerpo, para formar enseguida / hasta temperatura ambiente."
          ],
          "receta": "arroz-sushi",
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira."
        },
        {
          "id": "jp-2-2",
          "t": "Bolas de arroz al peso",
          "que": "Sacar porciones iguales de arroz sin báscula.",
          "como": "Con el arroz del día, a temperatura del cuerpo y tapado con un paño húmedo. Moja las manos en *tezu* (240 ml de agua con 2 cucharadas de vinagre de arroz): húmedas, no chorreando, porque con demasiada agua el arroz deja de pegarse. Coge unos 20 g, dales forma de huevo dentro de la palma, apretando sin aplastar, y pésalos. Repite hasta acertar sin mirar la báscula. Después dale forma de dedo, de unos 4 × 2 cm: sobre los dedos de la otra mano, hunde un poco el centro con el pulgar para meterle aire, dale la vuelta y aprieta a la vez por arriba y por un extremo; gíralo 180° y repite.",
          "fijate": [
            "Diez bolas seguidas con menos de 2 g de diferencia.",
            "El arroz no se pega a las manos.",
            "Las bolas hechas aguantan hasta una hora tapadas con film, fuera de la nevera."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": ""
        },
        {
          "id": "jp-2-3",
          "t": "Formar con gamba cocida",
          "que": "El gesto básico de formar (*kotegaeshi*) con un marisco cocido, sin riesgo.",
          "como": "Compra 8 langostinos crudos con cáscara, de unos 30 g sin cabeza. Quítales la cabeza y sácales la tripa con una brocheta, entre dos anillos de la cáscara. Estíralos y atraviesa cada uno a lo largo con un palillo, de la cabeza a la cola, para que no se curven. Cuécelos con la cáscara 1 minuto en 1 litro de agua hirviendo con 2 cucharadas de sal, déjalos 5 minutos en un colador y 2 en agua con hielo. Quita el palillo, pélalos dejando la cola y ábrelos por debajo hasta ¾ de su grosor, como un libro. Forma: el langostino sobre los dedos de una mano, con el corte hacia arriba y un punto de wasabi; la bola de arroz encima; hunde el centro del arroz con el pulgar para meterle aire; dale la vuelta, aprieta a la vez por arriba, con el índice y el corazón juntos, y por un extremo; gira 180° y repite. Hay dos maneras de cocerlos: 1 minuto a hervor fuerte y reposo, como aquí / unos 3 minutos a fuego medio en agua con sal, enfriados en agua.",
          "fijate": [
            "Presión ligera, sin estrujar, para que quede aire dentro.",
            "Forma de rectángulo redondeado, todas iguales.",
            "Al cogerlo con los palillos no se rompe; en la boca se deshace.",
            "El langostino tapa toda la parte de arriba del arroz, con el lomo hacia arriba."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": "El langostino cocido, en la nevera hasta el momento de formar.",
          "dibujo": "nigiri"
        },
        {
          "id": "jp-2-4",
          "t": "Tiempo y temperatura",
          "que": "Aprender cuánto aguanta el arroz y el nigiri formado.",
          "como": "Haz una tanda de 6 nigiris de gamba: come 2 recién formados, 2 a los 30 minutos y 2 a la hora, siempre tapados. El arroz no va a la nevera: se endurece. Mientras formas, tenlo tapado con un paño húmedo para que no se seque. Anota la diferencia: el nigiri está en su punto en los primeros 15 minutos.",
          "fijate": [
            "Arroz a temperatura de la piel, pescado frío.",
            "Cuándo empieza a secarse el arroz."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": "El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira."
        }
      ],
      "fuentes": [
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («Sushi Rice», «Sushi Vinegar», «Hand Water», «Sushi Rice Balls», «Nigiri-zushi», «Nigiri with Poached Shrimp»)",
        "Japanese Cooking: A Simple Art, Shizuo Tsuji («Sushi Rice», «Nigiri Sushi» y su variante de gamba)",
        "Japan: The Cookbook, Nancy Singleton Hachisu («Sushi Rice»)",
        "Simply Japanese, Maori Murota (arroz de sushi)",
        "AESAN, «Intoxicación y toxiinfección por Bacillus cereus» (arroz cocido; no más de 2 horas a temperatura ambiente): https://www.aesan.gob.es/dam/jcr:42f74eae-c50a-4b56-abca-22c0b76f7561/Intoxicaci%C3%B3n%20y%20toxiinfecci%C3%B3n%20por%20Bacillus%20cereus.pdf"
      ]
    },
    {
      "id": "jp-11",
      "titulo": "Rollos con alga y lo que completa la barra",
      "objetivo": "Hacer un *tamagoyaki*, encurtir *gari*, enrollar con alga nori y esterilla (*hosomaki*, *temaki*, *gunkan*, *futomaki*), rellenar *inari* y pintar con *nikiri*.",
      "txt": "Va justo después del arroz porque casi todo se hace sin pescado crudo: los rollos de pepino, *tamagoyaki* o gamba cocida, el *inari* y el *gari* se practican desde el principio y se repiten en cualquier momento. Los rollos y *gunkan* con pescado crudo se hacen cuando se llegue a las etapas de pescado, con los recortes de los bloques. Mientras se aprende, conviene no hacer más de uno o dos pescados de nigiri a la vez y completarlos con un rollo de verdura.",
      "practicas": [
        {
          "id": "jp-11-6",
          "t": "*Tamagoyaki*",
          "que": "La tortilla japonesa dulce, enrollada en capas finas.",
          "como": "4 huevos, 60 ml de dashi, 2 cucharaditas de soja clara, 2 cucharaditas de azúcar y aceite para engrasar. Mezcla todo con palillos, cortando y sin batir: no tiene que entrar aire, y da igual que quede algo de clara sin deshacer. Calienta la sartén de *tamagoyaki* a fuego medio-bajo y engrásala con un papel doblado y mojado en aceite. Echa una cuarta parte del huevo, remuévelo con los palillos como un revuelto muy blando y, cuando los bordes estén cuajados y el centro aún húmedo, enróllalo hacia ti. Empuja el rollo al fondo, engrasa y echa otra cuarta parte; levanta el rollo para que el huevo pase por debajo y, en cuanto cuaje lo justo, enrolla otra vez. Repite con el resto, en tres veces. Pásala a la esterilla, enróllala apretando suave para darle forma de ladrillo y déjala enfriar así, apoyada en el borde de un cuenco. Corta lonchas de 2 cm.",
          "fijate": [
            "Huevo mezclado sin espuma.",
            "Capas pegadas entre sí y la superficie dorada clara, no tostada.",
            "Al apretarla en la esterilla suelta un poco de líquido: si no suelta nada, está pasada.",
            "En la barra, el *tamago* va sin wasabi, y muchos terminan con él o con un rollo: no hay un orden fijo.",
            "Para nigiri, se sujeta al arroz con una tira fina de nori, con el cierre por debajo."
          ],
          "receta": null,
          "tecnicas": [
            "dashi"
          ],
          "coste": "€",
          "seguridad": "Hasta 2 horas fuera de la nevera; después, envuelta, en la nevera hasta 2 días."
        },
        {
          "id": "jp-11-10",
          "t": "*Gari*: jengibre en vinagre",
          "que": "El encurtido de jengibre que se come entre pieza y pieza para limpiar la boca.",
          "como": "Compra 450 g de jengibre joven. Pélalo con una cuchara y córtalo en láminas de unos 2 mm a favor de la fibra. Mézclalo con 1 cucharadita escasa de sal, espera 5 minutos, enjuágalo y escáldalo 1 minuto; escurre y deja enfriar. Calienta 360 ml de dashi de kombu, 240 ml de vinagre de arroz, 130 g de azúcar y 1 cucharadita de sal hasta disolver el azúcar, añade el jengibre y aparta del fuego. Está listo a las 2 horas y aguanta en la nevera hasta 1 mes. Se puede hacer la mitad: 225 g de jengibre, ½ cucharadita escasa de sal para salarlo, 180 ml de dashi de kombu, 120 ml de vinagre, 65 g de azúcar y ½ cucharadita de sal. Hay otra manera, lenta: el jengibre entero se sala y se deja un día, pasa 7 días en vinagre con agua y azúcar, y se lamina al servir. En una comida de sushi se calculan unas 2 cucharadas por persona.",
          "fijate": [
            "Láminas finas y parejas, cortadas a favor de la fibra.",
            "El color rosado sale de la punta roja del jengibre joven; en la manera lenta lo toma solo en el vinagre.",
            "Con jengibre maduro sale fibroso y picante."
          ],
          "receta": null,
          "tecnicas": [
            "encurtido-rapido",
            "dashi"
          ],
          "coste": "€",
          "seguridad": "En la nevera, en un tarro limpio, y sácalo siempre con un utensilio limpio."
        },
        {
          "id": "jp-11-1",
          "t": "*Hosomaki* de pepino",
          "que": "El rollo fino con media hoja de nori y la esterilla (*makisu*).",
          "como": "Compra: 2 hojas de alga nori y 1 pepino. Con una tanda de arroz de sushi (150 g en crudo) salen 4 rollos de 80 g. Tuesta el nori pasándolo dos o tres veces a unos 5 cm de la llama, sin que se ampolle ni se oscurezca, y corta cada hoja por la mitad, de un golpe seco o con tijeras. Corta el pepino en bastones de 1 cm de lado, del largo de la media hoja. Pon la esterilla, bien seca, con el lado liso hacia arriba y la media hoja encima, con la cara brillante hacia abajo y un lado largo hacia ti. Con los dedos mojados en *tezu*, extiende 80 g de arroz con las yemas, sin aplastarlo, por toda la hoja, dejando 1 cm sin cubrir al fondo; en el borde cercano, pellízcalo para levantar un caballón bajo. Pon detrás del caballón una línea fina de wasabi y un bastón de pepino, y enrolla alejando la esterilla hasta que el borde cercano toque el arroz del otro lado; aprieta, termina de enrollar y aprieta otra vez. Corta el rollo por la mitad y las dos mitades juntas en 3, con el cuchillo mojado en *tezu*. Hay dos maneras de tostar el nori: las dos caras, muy poco, como aquí / solo la cara brillante, a llama alta, hasta que pasa de negro parduzco a verde oscuro.",
          "fijate": [
            "El relleno queda en el centro del rollo.",
            "Si el alga no cierra o el rollo revienta, sobraba arroz.",
            "Cortes limpios: el cuchillo se limpia con el paño húmedo entre corte y corte.",
            "Sin tostar, el nori queda correoso y sin sabor.",
            "La esterilla, seca: si está húmeda, el alga se ablanda."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira.",
          "dibujo": "hosomaki"
        },
        {
          "id": "jp-11-2",
          "t": "*Temaki*: el cono de alga",
          "que": "Enrollar a mano media hoja de nori en cono, sin esterilla.",
          "como": "Con medias hojas de nori recién tostadas, arroz de sushi y rellenos ya preparados (pepino o *tamagoyaki*; más adelante, también *shime saba* (etapa «Caballa y *shime saba*») o láminas de pescado congelado y descongelado (etapa «Pescado blanco»)): sujeta media hoja en una mano, con la cara brillante hacia abajo. Con la otra, mojada en *tezu*, pon unos 40 g de arroz en la mitad izquierda, en una capa de ½ cm que no llegue a los bordes. Marca con el dedo una hendidura en diagonal, de la esquina de arriba a la izquierda al centro del lado de abajo; pon ahí un poco de wasabi y el relleno. Lleva la esquina de abajo a la izquierda hasta el centro de la hoja, de modo que el centro del lado de abajo sea la punta del cono, y sigue enrollando.",
          "fijate": [
            "El cono queda cerrado abajo y el relleno asoma por arriba.",
            "El arroz, solo en un lado de la hoja, y poco: si se carga, no cierra.",
            "Se come al momento y sin cortar.",
            "El nori no sale de su bolsa hasta el momento de enrollar."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "Si lleva pescado crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-11-3",
          "t": "*Gunkan*: el barquito de alga",
          "que": "Rodear una bola de arroz con una tira de nori para que sostenga un relleno suelto.",
          "como": "Tuesta una hoja de nori y córtale 4 tiras de 15 × 2,5 cm. Forma óvalos de 20 g de arroz de sushi con las manos mojadas en *tezu*. Rodea cada uno con una tira, con la cara rugosa hacia dentro, empezando por el centro de un lado largo, hasta que el final monte sobre el principio. Para que no se abra, apoya cada pieza contra la anterior, solape con solape, o pega el extremo con un grano de arroz. Rellena con cuchara: gamba cocida picada y pepino en dados; más adelante, también los recortes picados de los bloques de dorada o lubina (etapa «Pescado blanco»), congelados y descongelados. Se hacen los últimos: la humedad del arroz ablanda el alga.",
          "fijate": [
            "La tira sobresale por encima del arroz y hace de pared.",
            "El cierre no se abre al cogerlo.",
            "El alga sigue crujiente al morder."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "Si lleva pescado crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "gunkan"
        },
        {
          "id": "jp-11-8",
          "t": "*Futomaki*: el rollo grueso",
          "que": "Enrollar una hoja entera de nori con varios rellenos y conseguir que queden en el centro.",
          "como": "Compra: 2 hojas de nori, 1 pepino y 6 setas shiitake secas; el *tamagoyaki*, de la práctica *Tamagoyaki*. Para los 2 rollos hacen falta unas 4 tazas de arroz de sushi (unos 640 g: dos tandas). Remoja las shiitake de 3 a 5 horas en agua templada, quítales el pie, córtalas en láminas de ½ cm y cuécelas a fuego suave unos 15 minutos en ½ taza de dashi con 3 cucharadas de soja clara, 1 de azúcar y 1 de mirin, hasta que casi no quede líquido. Tuesta el nori, ponlo con la cara brillante hacia abajo sobre la esterilla y extiende con los dedos mojados en *tezu* una capa de 1 cm de arroz de sushi sobre los ¾ más cercanos (unas 2 tazas por hoja). Coloca los rellenos en línea, a lo ancho, en el centro del arroz: tiras de *tamagoyaki*, shiitake y bastones de pepino. Enrolla con la esterilla de una sola vez, sin dejar que los rellenos se muevan, hasta que el nori cierre sobre el final del arroz; luego mantén el rollo apretado dentro de la esterilla unos 30 segundos. Corta por la mitad y cada mitad en 4, con el cuchillo mojado y limpio entre corte y corte, sin serrar. Se sirve sin soja, con *gari*.",
          "fijate": [
            "Los rellenos, en el centro del rollo: es lo que más práctica pide.",
            "Hay otra manera de cargarlo: 1 cm libre en el borde cercano y 2 cm en el lejano, con tan poco arroz que se transparenta el alga, y el rollo 1 minuto en la esterilla.",
            "Las rodajas, con el corte hacia arriba para que se vea el centro."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi",
            "dashi",
            "nimono"
          ],
          "coste": "€",
          "seguridad": "El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira.",
          "dibujo": "hosomaki"
        },
        {
          "id": "jp-11-9",
          "t": "*Inari-zushi*",
          "que": "Rellenar con arroz de sushi bolsas de tofu frito cocidas en un caldo dulce.",
          "como": "Compra: 10 bolsas de tofu frito (*abura-age*), un trozo de jengibre, 20 hojas de shiso y sésamo tostado. Escalda las bolsas 1 minuto para quitarles aceite y cuécelas en 360 ml de dashi con 2 cucharadas de mirin, 2 de soja, 1 de azúcar y 1 de azúcar moreno: 7–8 minutos, se les da la vuelta y otros 7–8, hasta que casi no quede líquido. Si flotan, ponles encima un plato pequeño. Deja que se enfríen y ábreles un corte en un extremo; ya cocidas, aguantan 4–5 días en la nevera. Mezcla el arroz de sushi (el de 300 g de arroz crudo: dos tandas) con 2 cucharadas de jengibre picado, el shiso picado y unos 60 g de sésamo, y mete en cada bolsa unos 50 g, abriéndola con cuidado. Se puede hacer la mitad: 5 bolsas, 180 ml de dashi con 1 cucharada de mirin, 1 de soja, ½ de azúcar y ½ de azúcar moreno, y una tanda de arroz (150 g en crudo) con 1 cucharada de jengibre, 10 hojas de shiso y unos 30 g de sésamo.",
          "fijate": [
            "Las bolsas, abiertas sin romperse.",
            "Sin rellenar de más, o se rasgan.",
            "Van sin soja y sin wasabi: el sabor lo lleva la bolsa."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi",
            "dashi",
            "nimono"
          ],
          "coste": "€",
          "seguridad": "El *inari* ya relleno no se guarda. El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira."
        },
        {
          "id": "jp-11-5",
          "t": "*Nikiri*: la soja que se pinta",
          "que": "Hacer la soja hervida con sake y mirin que el cocinero pinta sobre el nigiri.",
          "como": "*Nikiri* es hervir el sake o el mirin para que se les vaya el alcohol. Proporción de partida: 10 partes de salsa de soja, 2 de dashi, 1 de mirin y 1 de sake; por ejemplo, 50 ml, 10 ml, 5 ml y 5 ml. Mézclalo todo, llévalo a hervor, deja que reduzca un poco y enfría. Un atajo: 4 partes de tamari y 1 de mirin. Cada casa tiene la suya, algunas con copos de bonito, así que anota la que uses. Píntala con un pincel sobre el pescado de los nigiris justo antes de servir, en lugar de mojarlos en soja. Si se moja en vez de pintar, la soja suele llevar un 20 % de mirin. Para lo cocido, como la gamba, hay otra más dulce y espesa, el *tsume*: dashi, soja, sake, mirin y azúcar, reducidos hasta que queden como un jarabe.",
          "fijate": [
            "Más suave que la soja cruda: baja el salado y realza el pescado.",
            "Una capa fina que brille.",
            "El nigiri pintado ya no se moja en soja."
          ],
          "receta": null,
          "tecnicas": [
            "reducir",
            "dashi"
          ],
          "coste": "€",
          "seguridad": ""
        }
      ],
      "fuentes": [
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («Dashi-flavored Rolled Omelet» y su nigiri, «Toast Nori», «Hand Water», «Hosomaki», «Hosomaki with Cucumber», «Temaki», «Gunkan-maki», «Sushi Rice Balls», «Inari-zushi», «Soy Glaze (Tsume)»)",
        "Japanese Cooking: A Simple Art, Shizuo Tsuji («Nori-Roll Sushi», «Cucumber Sushi Roll», «Hand-Rolled Sushi», «Vinegared Ginger», «Nigiri Sushi»; el capítulo de sushi: la soja de cada casa, el orden, el *tamago*; setas shiitake secas)",
        "Japanese Home Cooking, Sonoko Sakai («Amazu Shoga», «Inari Zushi», «Temaki Zushi»)",
        "Simply Japanese, Maori Murota (*futomaki*)",
        "Sauces Reconsidered: Après Escoffier, Gary Allen (*nikiri* y *nitsume*: proporciones)",
        "Yakiba: Grilling Techniques, Japanese Culinary Academy (glosario: *nikiri*)",
        "AESAN, «Intoxicación y toxiinfección por Bacillus cereus» (arroz cocido; no más de 2 horas a temperatura ambiente): https://www.aesan.gob.es/dam/jcr:42f74eae-c50a-4b56-abca-22c0b76f7561/Intoxicaci%C3%B3n%20y%20toxiinfecci%C3%B3n%20por%20Bacillus%20cereus.pdf",
        "AESAN, «Anisakis» (congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador): https://www.aesan.gob.es/AECOSAN/web/para_el_consumidor/ampliacion/anisakis.htm"
      ]
    },
    {
      "id": "jp-3",
      "titulo": "Pescado azul pequeño: sardina, boquerón y jurel",
      "objetivo": "Abrir y filetear pescado pequeño, curarlo con sal y vinagre y hacer nigiris de *hikarimono* (pescado de piel plateada).",
      "txt": "Es el pescado más barato y el que más se puede repetir: cada sardina es una práctica de cuchillo. Además, en el sushi este pescado se cura con sal y vinagre, así que aquí se aprende el primer curado. La sardina de temporada es barata y buena con jengibre rallado.",
      "practicas": [
        {
          "id": "jp-3-1",
          "t": "Abrir sardinas a mano",
          "que": "Abrir sardinas en libro y sacar la espina con los dedos (*tebiraki*).",
          "como": "Compra 6 sardinas (unos 500 g) muy frescas y tenlas sobre hielo mientras trabajas: un cuenco con hielo tapado con film. Escama bajo un hilo de agua fría, con el pulgar o con el lomo de un cuchillo pequeño, de la cola a la cabeza y sin apretar. Quita la cabeza, abre el vientre, saca las tripas y lava el interior. Mete el pulgar junto a la espina y deslízalo hasta la cola; rompe la espina justo antes de la cola y tira de ella con cuidado. Quita las espinas del vientre con el cuchillo plano, llevándote la menos carne posible. Seca los lomos entre papel. La piel se quita tirando desde la cabeza, a tramos cortos, con un dedo de la otra mano sujetando el lomo.",
          "fijate": [
            "Lomos enteros, sin desgarros junto a la espina.",
            "Sin restos de sangre en el centro.",
            "Las espinas finas salen pegadas a la espina central: por eso se abre a mano.",
            "Cada vez tardas menos por sardina.",
            "Al comprar: agallas rojas, ojos grandes y claros, escamas firmes, vientre duro y olor a mar."
          ],
          "receta": null,
          "tecnicas": [
            "abrir-boqueron",
            "escamar-eviscerar"
          ],
          "coste": "€",
          "seguridad": "Si es para crudo o curado: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-3-2",
          "t": "Nigiri de sardina curada",
          "que": "El curado de sal y vinagre de la sardina, del más corto al más largo, hecho nigiri. El largo es el del *Iwashi-zushi* de Mie (MAFF), que se prensa en un molde de madera, aunque cada vez se hace más en nigiri.",
          "como": "Con 4 sardinas abiertas y sin piel, siempre en la nevera. Hay tres curados, de menos a más. Corto: sal por las dos caras, 15–30 minutos, y secar con papel; sin vinagre. Medio: sal ligera y luego 2–3 horas en vinagre de arroz con un poco de mirin, sobre una lámina de kombu. Largo (ficha del MAFF): cubiertas de sal toda la noche, enjuagadas, secas y en vinagre; la ficha no fija el tiempo de vinagre, así que se anota. Empieza por el corto. Dos opciones para el anisakis: curarlas frescas y congelar después las sardinas ya curadas (−15 °C o menos, al menos 4 días, contando 5 desde que entra en el congelador), descongeladas en la nevera antes de formar; o partir de sardinas ya congeladas y descongeladas. Córtalas a la medida del arroz y forma 8 nigiris con una lámina fina de jengibre encima, en lugar de wasabi.",
          "fijate": [
            "Carne firme y sin sabor a crudo-lavado.",
            "Sal y vinagre que no tapan la sardina: anota tiempos y prueba otra vez.",
            "Que la lámina cubra el arroz sin colgar de más.",
            "Con más sal y más vinagre, la carne queda más firme y más blanca: compara el corto con el largo."
          ],
          "receta": null,
          "tecnicas": [
            "congelar-anisakis",
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-3-3",
          "t": "Boquerones en sal y vinagre",
          "que": "El mismo curado con un pescado más delicado.",
          "como": "Compra 250 g de boquerones y tenlos sobre hielo. Ábrelos a mano como las sardinas. El boquerón no tiene un curado japonés propio: se trata como la sardina. Hazle el curado medio de la práctica anterior (sal ligera y 2–3 horas de vinagre), siempre en la nevera, y anota los tiempos. Congela los boquerones ya curados (−15 °C o menos, al menos 4 días, contando 5 desde que entra en el congelador) y descongélalos en la nevera; la AESAN admite congelar antes o después de la elaboración, así que también vale congelarlos crudos y curarlos después. Haz 4 nigiris y compara con la sardina.",
          "fijate": [
            "Carne blanca y firme, no harinosa.",
            "La piel plateada intacta."
          ],
          "receta": null,
          "tecnicas": [
            "abrir-boqueron",
            "congelar-anisakis"
          ],
          "coste": "€",
          "seguridad": "Los boquerones en vinagre están en la lista de la AESAN de preparaciones que hay que congelar. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-3-4",
          "t": "Jurel en tres piezas",
          "que": "Primer *sanmai oroshi* (dos lomos y la espina) con un pescado pequeño, y quitar el *zeigo*: la fila de escamas duras del costado.",
          "como": "Compra 2 jureles (unos 500 g). Sobre la tabla humedecida, para que no coja olor ni se peguen las escamas, escama con trazos cortos de la cola a la cabeza, con cuidado junto a la cabeza y en el vientre, donde la carne se rompe; el *zeigo* se rebana con el cuchillo desde la cola. Corta la cabeza con el cuchillo inclinado, detrás de la aleta pectoral, y eviscera; frota la línea de sangre con un cepillo pequeño bajo el grifo y seca el pescado y la tabla. Sácale los dos lomos rozando la espina, de la cabeza a la cola. Quita las espinas del vientre con el cuchillo plano y las del centro con pinzas, empezando por el lado de la cabeza. Guarda los lomos con su piel, tapados, en la nevera: la piel protege la carne y se pela justo antes de cortar.",
          "fijate": [
            "La espina central sale limpia, casi sin carne: al cortar se nota la vibración del filo contra ella.",
            "Al pasar el dedo por el lomo no queda ninguna espina."
          ],
          "receta": null,
          "tecnicas": [
            "sanmai-oroshi",
            "desespinar-despellejar",
            "escamar-eviscerar"
          ],
          "coste": "€",
          "seguridad": "Si es para crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando.",
          "dibujo": "sanmai-oroshi"
        },
        {
          "id": "jp-3-5",
          "t": "Nigiri de jurel",
          "que": "Cortar lomos pequeños a la medida y formar con pescado crudo.",
          "como": "Con los lomos de un jurel congelado y descongelado: pela la piel justo ahora, desde la cabeza y a tramos cortos, sujetando el lomo con un dedo de la otra mano. Corta desde el extremo grueso, al bies y de una sola pasada, láminas de unos 7,5 × 2,5 cm y unos 6 mm de grueso, o lo que dé el lomo. Forma 6 nigiris con un punto de jengibre rallado, que al pescado de piel plateada le va mejor que el wasabi.",
          "fijate": [
            "Láminas de grosor parejo.",
            "El pescado cubre el arroz de punta a punta.",
            "La piel sale sin arrancar la capa plateada; de un tirón, el lomo se rompe."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri",
            "congelar-anisakis"
          ],
          "coste": "€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        }
      ],
      "fuentes": [
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («How to Break Down Sardines», «How to Break Down Small Fish», «How to Slice Small Fish Fillet for Nigiri», «Nigiri with Olive Oil-marinated Sardines»: sal 30 min)",
        "Simply Japanese, Maori Murota («Filleting Sardines»; *temari-zushi* de sardina: sal 15 min, jengibre)",
        "Japanese Cooking: A Simple Art, Shizuo Tsuji (elegir el pescado y escamar; «Sashimi»: sardina de temporada)",
        "Japan: The Cookbook, Nancy Singleton Hachisu («Horse Mackerel Sushi», con jurel o sardina: 2–3 h en vinagre con mirin sobre kombu; «Citrus- and Ume-Dressed Daikon and Sardines»; peso de las sardinas)",
        "Japanese Farm Food, Nancy Singleton Hachisu (sashimi: jengibre, no wasabi, con el pescado de piel plateada)",
        "Japanese in 7, Kimiko Barber («Salt-Grilled Horse Mackerel»: peso del jurel)",
        "MAFF (Ministerio de Agricultura de Japón), «Iwashi Sushi», Mie (sal toda la noche, vinagre sin tiempo fijo, lámina de jengibre): https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/4422/index.html",
        "AESAN, campaña «Anisakis» (en casa, −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; congelar «antes o después de su elaboración»; boquerones en vinagre, escabeches, marinados, sushi y pescados ligeramente salados): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "AESAN, «Intoxicación por histamina en los alimentos» (mantener por debajo de 4 °C; la histamina ya formada resiste la cocción y la congelación): https://www.aesan.gob.es/dam/jcr:cc7bfc22-0882-4155-a610-b7eda189f400/250917_Intoxicaci%C3%B3n%20por%20histamina%20en%20los%20alimentos.pdf"
      ]
    },
    {
      "id": "jp-4",
      "titulo": "Caballa y *shime saba*",
      "objetivo": "Filetear una caballa entera, hacer *shime saba* (caballa curada en sal y vinagre) para nigiri y montarla prensada (*battera*).",
      "txt": "La caballa es barata y es el curado clásico del sushi. Es más grande que el jurel, así que el fileteado en tres piezas se aprende de verdad, y su piel fina enseña a pelar sin romper la carne.",
      "practicas": [
        {
          "id": "jp-4-1",
          "t": "Limpiar y filetear la caballa",
          "que": "Limpiar, sacar dos piezas (*nimai oroshi*) y luego tres (*sanmai oroshi*).",
          "como": "Compra 1 caballa de unos 450 g, muy fresca. Escama con pasadas ligeras hacia la cabeza, corta la cabeza con un corte inclinado bajo la aleta pectoral, abre el vientre sin pinchar las tripas y raspa bien la sangre junto a la espina. Sácale un lomo cortando por el vientre y por el lomo con pasadas largas, rozando la espina; luego el otro. Quita las espinas del vientre pegado a ellas; si la caballa va a curarse, déjalas, con la piel, hasta después del vinagre. La caballa es buena para empezar con el *sanmai oroshi*: es alargada pero de lomos gruesos, que salen rápido y dejan poca carne en la espina. Está mejor en otoño, cuando tiene más grasa, y peor en febrero y marzo, cuando desova (hemisferio norte).",
          "fijate": [
            "Cortes largos, no picoteos.",
            "Casi nada de carne en la espina.",
            "La sangre de la espina, fuera del todo."
          ],
          "receta": null,
          "tecnicas": [
            "sanmai-oroshi",
            "escamar-eviscerar"
          ],
          "coste": "€",
          "seguridad": "Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-4-2",
          "t": "*Shime saba*",
          "que": "Curar los lomos en sal y luego en vinagre de arroz.",
          "como": "Con los dos lomos de una caballa muy fresca de unos 450 g, sin congelar, con la piel y las espinas del vientre. Sal: 1 cucharadita de sal gruesa por cada cara de cada lomo (4 en total, unos 15 g), bien repartida; tapados, 2 horas en la nevera. Mientras, lleva a ebullición 120 ml de vinagre de arroz con un trozo de kombu de 7,5 × 5 cm, 1 cucharada de mirin, 1 de azúcar, 2 cucharaditas de salsa de soja clara y 1 cucharadita de jengibre en tiras; apártalo, añade 3 rodajas finas de limón y enfríalo del todo. Enjuaga los lomos bajo el grifo, sécalos, ponlos en una bandeja justa, viérteles el vinagre frío por encima y déjalos 30 minutos en la nevera. Sécalos, quita las espinas del vientre con el cuchillo y las del centro con pinzas, y envuélvelos en film con la piel fina puesta. Después, congela el *shime saba* ya hecho (−15 °C o menos, al menos 4 días, contando 5 desde que entra en el congelador) y descongélalo en la nevera; la piel fina se pela justo antes de cortar, de la cabeza a la cola. No hay una sola receta: hay quien sala 3–4 horas y deja solo 10 minutos en vinagre rebajado con agua, bajo una lámina de kombu; quien sala 2–4 horas y deja en vinagre de 2 a 8; y quien cubre de sal, una costra de 2 mm, 30 minutos y da 20–30 de vinagre. Con más sal y más vinagre los lomos se blanquean y se ponen más firmes. Aquí, siempre en la nevera.",
          "fijate": [
            "Bien curada: el lomo está más firme, la carne tiene un velo blanquecino, como de escarcha, y al corte no queda rosa. Si sigue rosa, faltó sal: repite 15 minutos de sal y 15 de vinagre.",
            "La piel fina sale entera y deja el dibujo plateado.",
            "Anota sal y tiempos; cambia una sola cosa cada vez.",
            "Las espinas salen mejor después del curado, cuando se han ablandado. Unas 3 horas de reposo en la nevera antes de pelar conservan más dibujo plateado."
          ],
          "receta": null,
          "tecnicas": [
            "congelar-anisakis",
            "desespinar-despellejar"
          ],
          "coste": "€",
          "seguridad": "El curado se hace con caballa fresca, sin congelar; por eso se congela el *shime saba* ya hecho: la AESAN admite congelar «antes o después de su elaboración». Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-4-3",
          "t": "Nigiri de *shime saba*",
          "que": "Cortar en diagonal un lomo curado y formar.",
          "como": "Con un lomo de *shime saba* descongelado: pela la piel fina justo ahora. Con la hoja inclinada, corta de una pasada láminas de unos 7,5 × 2,5 cm y unos 6 mm de grueso. Forma 6 nigiris sin wasabi, con unas tiras de jengibre encurtido y cebollino picado encima; no necesitan salsa de soja.",
          "fijate": [
            "Piezas anchas y del mismo tamaño.",
            "La piel plateada hacia arriba, sin roturas."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri",
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-4-4",
          "t": "*Shime saba* con soplete (*aburi*)",
          "que": "Primer contacto con el soplete sobre una piel grasa.",
          "como": "Con 3 nigiris de *shime saba* sobre una bandeja de metal: pasa el soplete a unos centímetros de la piel, siempre en movimiento, hasta que tueste a manchas. Compara con los que no llevan soplete.",
          "fijate": [
            "La piel tostada a manchas, el arroz sin quemar.",
            "Por dentro sigue crudo; el pescado apenas se entibia."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": "El soplete solo dora la superficie. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-4-5",
          "t": "*Battera*: caballa prensada",
          "que": "El sushi prensado de Osaka (*oshizushi*) con *shime saba*: se monta en un molde y se corta en piezas.",
          "como": "Con 1 lomo de *shime saba* ya congelado y descongelado (práctica «*Shime saba*» de esta etapa) y unas 2 tazas de arroz de sushi sale un bloque de unos 15 × 5 × 4 cm. Molde: el de madera (*oshiwaku*), uno de base desmontable o un recipiente rectangular forrado de film, con una tapa o un cartón envuelto en film que entre justo. Corta el lomo en horizontal en láminas de grosor parejo y luego en tiras en diagonal de unos 4 cm. Forra el fondo del molde con papel encerado (lo tradicional es una hoja de aspidistra), coloca el pescado con la piel hacia abajo cubriendo todo el fondo y rellena los huecos con recortes. Unta una capa muy fina de wasabi, llena de arroz hasta que sobresalga unos ¾ cm y apriétalo con las manos mojadas en *tezu* para que no queden huecos. Moja la tapa, ponla y aprieta fuerte y parejo. Desmolda, da la vuelta y quita el papel. Opcional: cubre el bloque con *shiroita kombu* (lámina fina de kombu). Hay dos maneras: humedecido en vinagre, como en la ficha de *battera* de Osaka del MAFF, o cocido 20 minutos a fuego suave en agua y vinagre de arroz a partes iguales con un poco de soja clara, y enfriado en su líquido. Corta piezas de 2,5 cm con el cuchillo mojado.",
          "fijate": [
            "La capa de pescado, del mismo grosor en todo el bloque: será la cara de arriba.",
            "Sin huecos de aire en el arroz.",
            "Se corta justo antes de servir."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi",
            "curar-acido"
          ],
          "coste": "€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira. La *battera* se come en las 2 horas siguientes a montarla. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        }
      ],
      "fuentes": [
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («Vinegar-cured Mackerel (Shime Saba)»: receta base; «Nigiri with Vinegar-cured Mackerel»; «Bouzushi with Vinegar-cured Mackerel»: soplete; «How to Break Down Small Fish»)",
        "Japanese Cooking: A Simple Art, Shizuo Tsuji (filetear la caballa, *nimai* y *sanmai oroshi*; «Battera Sushi»)",
        "JapanEasy, Tim Anderson («Shimesaba Oshizushi»)",
        "Japan: The Cookbook, Nancy Singleton Hachisu («Shime Saba»: caballa fresca, sin congelar)",
        "Japanese Farm Food, Nancy Singleton Hachisu («Vinegared Mackerel (Shime Saba)»: costra de sal, aspecto de la carne curada)",
        "Robata, Silla Bjerrum («Japanese cured mackerel»: temporada, espinas y reposo antes de pelar)",
        "A Dictionary of Japanese Food, Richard Hosking (*saba*: mejor en otoño)",
        "Escuela Tsuji, «Mackerel – Cleaning»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/fish/mackerel/saba1.htm",
        "Escuela Tsuji, «Mackerel – Two Piece Filleting (Nimai-oroshi)»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/fish/mackerel/saba2.htm",
        "Escuela Tsuji, «Mackerel – Three Piece Filleting (Sanmai-oroshi) and Salting»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/fish/mackerel/saba3.htm",
        "MAFF (Ministerio de Agricultura de Japón), «Battera», Osaka (shiroita kombu humedecido en vinagre sobre la caballa): https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/1896/index.html",
        "AESAN, campaña «Anisakis» (en casa, −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; congelar «antes o después de su elaboración»; boquerones en vinagre, escabeches, marinados, sushi y pescados ligeramente salados): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "AESAN, «Intoxicación por histamina en los alimentos» (mantener por debajo de 4 °C; la histamina ya formada resiste la cocción y la congelación): https://www.aesan.gob.es/dam/jcr:cc7bfc22-0882-4155-a610-b7eda189f400/250917_Intoxicaci%C3%B3n%20por%20histamina%20en%20los%20alimentos.pdf",
        "AESAN: *Bacillus cereus* (arroz cocido, no más de 2 horas a temperatura ambiente)"
      ]
    },
    {
      "id": "jp-5",
      "titulo": "Pescado blanco: dorada y lubina",
      "objetivo": "Sacar lomos de una dorada o una lubina, convertirlos en bloques (*saku*) y cortarlos en *hira-zukuri*, *sogi-zukuri* y *usu-zukuri*.",
      "txt": "Es el primer pescado de ración, más caro, así que llega cuando el *sanmai oroshi* ya sale con jurel y caballa. Aquí aparecen el *sakudori* (preparar el bloque) y tres cortes de sashimi: los dos básicos (*hira-zukuri* y *sogi-zukuri*) y el *usu-zukuri*, el más fino.",
      "practicas": [
        {
          "id": "jp-5-1",
          "t": "Dorada en tres piezas",
          "que": "*Sanmai oroshi* de un pescado de ración con espinas más duras.",
          "como": "Compra 1 dorada de unos 400–500 g. Escama dentro de una bolsa o bajo el agua. Antes de cortar la cabeza, quita el hueso que sujeta cada opérculo: sin eso no se puede dividir después cada lomo en dos. Corta la cabeza y eviscera. Pegada a la espina queda una bolsa blanca, la vejiga natatoria: ábrela y raspa con una cucharilla la línea de sangre que hay detrás; lava una sola vez y seca. Sácale los dos lomos por el vientre y por el lomo rozando la espina: primero un corte superficial para notar las espinas bajo la hoja y luego a fondo, tirando de la hoja, sin serrar ni forzar. Quita las espinas del vientre y deja la piel puesta hasta el momento de cortar. La cabeza y la espina, para caldo: la espina se queda con algo de carne, porque para sashimi se usa solo lo mejor del lomo.",
          "fijate": [
            "La espina limpia: se oye el roce del filo contra ella.",
            "Los lomos sin escalones de cortes repetidos."
          ],
          "receta": null,
          "tecnicas": [
            "escamar-eviscerar",
            "sanmai-oroshi"
          ],
          "coste": "€€",
          "seguridad": "Si es para crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "sanmai-oroshi"
        },
        {
          "id": "jp-5-2",
          "t": "*Sakudori*: preparar los bloques",
          "que": "Convertir cada lomo en bloques rectangulares sin piel ni espinas: el de lomo alto (*se-saku*) y el de ventresca (*hara-saku*).",
          "como": "Con los dos lomos de la dorada: corta a lo largo por la línea central para separar el lomo alto de la ventresca, quitando la tira de espinas del centro. Quita la piel con el cuchillo casi plano y quieto, tirando de la piel. Recorta los bordes finos hasta tener bloques de grosor parejo; la falda, donde tenga menos de 3 mm. Los recortes, para un tartar o una sopa. Las espinas se buscan palpando el lomo y se quitan con una tira muy fina de carne; las del vientre, de una sola pasada por debajo. Al dividir por la línea central, donde el lomo se estrecha corta en ángulo para que las piezas tengan el mismo ancho. Para pelar (*soto-biki*): el lomo con la piel abajo sobre la tabla húmeda y la cola hacia ti; un corte junto a la cola hasta la piel y, sujetándola, tira de la piel hacia un lado mientras la hoja, un poco inclinada, avanza hacia el otro rozándola. En una dorada de ración los bloques salen pequeños; el gesto es el mismo que en un pescado grande. Se puede filetear unas horas antes y guardar envuelto en un paño en la nevera, pero se pela y se corta justo antes de servir.",
          "fijate": [
            "Bloques rectangulares, del mismo grosor de punta a punta.",
            "Sin espinas al pasar el dedo.",
            "Fíjate en la dirección de la fibra: la necesitas para cortar."
          ],
          "receta": null,
          "tecnicas": [
            "desespinar-despellejar"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "sakudori"
        },
        {
          "id": "jp-5-3",
          "t": "*Hira-zukuri* y *sogi-zukuri*",
          "que": "Los dos cortes básicos: lonchas rectas (*hira-zukuri*) y finas al bies (*sogi-zukuri*).",
          "como": "Con los bloques de la dorada, bien fríos, y el cuchillo de sashimi. *Hira-zukuri*: el bloque a lo largo, con el lado de la piel hacia arriba y la parte fina hacia ti; empieza por la derecha y corta cada loncha tirando del talón a la punta de una vez, sin apretar; deslízala con la punta y túmbala, hasta dejarlas en fila, como fichas de dominó caídas. El grosor normal es 1 cm: hasta ½ cm en pescado firme, como la dorada o la lubina, y hasta 1,5 cm en el blando. *Sogi-zukuri*: empieza por la izquierda, con la hoja muy tumbada, y saca lonchas al bies de unos ½ cm, a través de la fibra. De vez en cuando pasa un paño húmedo por la hoja. Prueba las dos y compara la textura.",
          "fijate": [
            "Cada loncha de una pasada; si sierras, se nota en el brillo.",
            "Grosor parejo en todas.",
            "En el pescado blanco, la loncha fina se mastica mejor que la gruesa."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri",
            "empujar-tirar"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "hira-sogi"
        },
        {
          "id": "jp-5-4",
          "t": "Nigiri de dorada y de lubina",
          "que": "Cortar láminas para nigiri y comparar dos pescados blancos.",
          "como": "Repite la etapa con 1 lubina de unos 400–500 g. Con un bloque de cada pescado, corta desde el extremo grueso, al bies y a través de la fibra, láminas de unos 7,5 × 2,5 cm y 5–6 mm de grueso; si el pescado resulta correoso, un poco más finas. Tenlas tapadas en la nevera hasta formar. Forma 4 nigiris de cada uno, con wasabi, y cómelos uno tras otro.",
          "fijate": [
            "Láminas del mismo tamaño, que cubren el arroz de punta a punta.",
            "La diferencia de textura y grasa entre los dos."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri",
            "arroz-sushi"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "nigiri"
        },
        {
          "id": "jp-5-5",
          "t": "*Usu-zukuri*: láminas transparentes",
          "que": "El corte más fino, para pescado blanco firme, servido en roseta con ponzu.",
          "como": "Con 150 g de bloque de dorada o lubina, congelado y descongelado, sin piel y muy frío. Para que corte mejor, envuélvelo en film y tenlo 10–15 minutos en el congelador: firme, sin llegar a helarse. El bloque con la parte gruesa lejos de ti; la hoja inclinada hasta quedar casi plana, con el filo muy tumbado; empieza por la izquierda del bloque y corta a través de la fibra láminas que no pasen de ¼ cm: cuanto más firme el pescado, más finas. Pasa cada lámina al plato frío según la cortas y ve montando la roseta: que cada una cubra un poco la anterior, y la punta de los dedos evita que se doble. Sírvelo con ponzu, cebolleta picada y daikon rallado con guindilla. El gesto se parece al revés en los deportes de raqueta. Unos 300 g dan para dos en una fuente de unos 25 cm.",
          "fijate": [
            "Se ve el plato a través de la lámina.",
            "Láminas enteras, sin dobleces.",
            "El mismo pescado sabe distinto en lámina fina que en loncha gruesa: compáralo con el *hira-zukuri*."
          ],
          "receta": "ponzu-casera",
          "tecnicas": [
            "sashimi-zukuri",
            "empujar-tirar"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-11-4",
          "t": "Wasabi fresco rallado (opcional: la raíz es cara)",
          "que": "Rallar la raíz de wasabi en el rallador de piel de tiburón.",
          "como": "Compra: 1 raíz de wasabi fresco y, si se puede, un rallador de piel de tiburón (*samekawa oroshi*); vale también uno fino de metal o de cerámica. Quita los nudos y pela solo el tramo que vayas a rallar, empezando por el extremo de las hojas. Ralla con suavidad, en círculos seguidos, sin tirones ni vaivén: sale una pasta fina, húmeda y cremosa. Ralla poco cada vez y úsalo enseguida, porque pierde el aroma muy rápido; compara, en los nigiris de dorada o lubina, con el wasabi de tubo. Lo que sobre de la raíz, envuelto en papel húmedo, en la nevera, hasta 1 semana. Es opcional: la raíz es cara.",
          "fijate": [
            "Textura de crema fina, sin hebras.",
            "El aroma del recién rallado frente al de tubo."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€€€",
          "seguridad": ""
        }
      ],
      "fuentes": [
        "Japanese Cooking: A Simple Art, Shizuo Tsuji (filetear la dorada; «Sea Bream Sashimi»: bloques, *soto-biki*, *hira-zukuri*, *usu-zukuri*, *sogi-zukuri*; «Nigiri Sushi»; ralladores y wasabi)",
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («How to Break Down Round Fish», «How to Slice Round Fish Fillet for Nigiri», «Nigiri with Sea Bass», «Nigiri with True Snapper»; wasabi fresco)",
        "Japanese in 7, Kimiko Barber («How to cut rectangular slices, hirazukuri»; «Paper-thin slices, usu-zukuri»: 10–15 min de congelador)",
        "Japanese Home Cooking, Sonoko Sakai («Slicing sashimi»; wasabi: conservación)",
        "A Dictionary of Japanese Food, Richard Hosking (*wasabi*)",
        "AESAN, campaña «Anisakis» (en casa, −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; congelar «antes o después de su elaboración»; boquerones en vinagre, escabeches, marinados, sushi y pescados ligeramente salados): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "Técnicas de esta web: «Filetear pescado redondo», «Desespinar y quitar la piel», «Cortes de sashimi»."
      ]
    },
    {
      "id": "jp-6",
      "titulo": "*Katsuramuki*, *ken* y *tsuma*",
      "objetivo": "Pelar daikon en una lámina continua y fina (*katsuramuki*) y cortarla en hilos (*ken*) para acompañar el sashimi.",
      "txt": "Es la prueba de cuchillo clásica de las escuelas japonesas y no gasta pescado: puede practicarse desde la primera etapa, a ratos. Va aquí porque es cuando hace falta: el *ken* es el *tsuma* (guarnición) del sashimi de la etapa anterior. Hay escuelas que juzgan la mano de los alumnos nuevos por cómo sacan esta lámina.",
      "practicas": [
        {
          "id": "jp-6-1",
          "t": "*Katsuramuki* con pepino",
          "que": "El gesto del *katsuramuki* con una verdura más corta y blanda.",
          "como": "Compra 2 pepinos (unos 600 g). Corta tramos de unos 8 cm. Sujeta el tramo con una mano y apoya la hoja; mueve el cuchillo arriba y abajo en pasadas cortas mientras la otra mano gira la pieza hacia el filo, con el pulgar sobre la lámina para controlar el grosor. Se trabaja en el aire, no sobre la tabla.",
          "fijate": [
            "Avanza la pieza girando, no empujando el cuchillo.",
            "Grosor parejo antes que finura.",
            "Lámina de un palmo sin romperse."
          ],
          "receta": null,
          "tecnicas": [
            "katsuramuki"
          ],
          "coste": "€",
          "seguridad": "El filo avanza hacia el pulgar que guía la lámina: es fácil cortarse. Cuchillo bien afilado, despacio y sin forzar; si la hoja se atasca, para y vuelve a empezar.",
          "dibujo": "katsuramuki"
        },
        {
          "id": "jp-6-2",
          "t": "*Katsuramuki* con daikon",
          "que": "La lámina continua y casi transparente.",
          "como": "Compra 1 daikon (unos 1.000 g) con la piel tersa. Corta un tramo de unos 10 cm, pélalo en redondo y saca la lámina con pasadas largas, el pulgar recto sobre ella. A mano, lo primero es que el grosor sea parejo; la finura llega después. Lo que no salga bien, a un guiso o a un encurtido. Se usa un cuchillo de verduras (mejor *usuba*), con el índice doblado sobre el lomo de la hoja y el pulgar junto al filo para guiar; se trabaja en el aire, no sobre la tabla, con un vaivén constante: se gira el daikon contra la hoja; no se empuja la hoja.",
          "fijate": [
            "Se ve la hoja del cuchillo a través de la lámina.",
            "Cada semana, la lámina un poco más larga sin romper."
          ],
          "receta": null,
          "tecnicas": [
            "katsuramuki"
          ],
          "coste": "€",
          "seguridad": "El filo avanza hacia el pulgar que guía la lámina: es fácil cortarse. Cuchillo bien afilado, despacio y sin forzar; si la hoja se atasca, para y vuelve a empezar.",
          "dibujo": "katsuramuki"
        },
        {
          "id": "jp-6-3",
          "t": "*Ken* de daikon",
          "que": "Cortar la lámina en hilos finísimos y dejarlos tersos.",
          "como": "Corta la lámina en tramos de 10 a 20 cm, apílalos y córtalos en hilos tan finos como puedas, como agujas. Pásalos a agua fría con unos cubitos para que queden tersos, coge una porción con los palillos y escúrrela muy bien con la mano. Atajo si la lámina aún no sale: hilos de mandolina, 20–30 minutos en agua helada, o juliana de 2 mm.",
          "fijate": [
            "Hilos sueltos, del mismo grosor.",
            "Bien escurridos: si no, mojan el pescado."
          ],
          "receta": null,
          "tecnicas": [
            "katsuramuki",
            "juliana"
          ],
          "coste": "€",
          "seguridad": ""
        },
        {
          "id": "jp-6-4",
          "t": "Plato de sashimi con *tsuma*",
          "que": "Montar un sashimi con su guarnición y espacio vacío.",
          "como": "Compra: 1 dorada de 400–500 g (o usa 150 g de bloque que quede de la etapa anterior). Sácale los lomos y los bloques como en la etapa «Pescado blanco»; con 150 g de bloque (congelado y descongelado) y el *ken*: monta una montañita de *ken* en un tercio del plato, apoya contra ella un número impar de lonchas de *hira-zukuri* y añade una hoja de shiso y wasabi. Lo habitual son cinco lonchas de 1 cm por ración, como fichas de dominó caídas contra el lecho de *ken*, con un cono de wasabi y brotes u hoja de shiso, en un plato ya frío. El sashimi se sirve al principio de la comida.",
          "fijate": [
            "Altura y espacio vacío alrededor.",
            "El *ken* limpia el paladar y quita olor al pescado; bien escurrido, no lo moja."
          ],
          "receta": null,
          "tecnicas": [
            "emplatado-japones",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        }
      ],
      "fuentes": [
        "Japanese Cooking: A Simple Art, Shizuo Tsuji (*katsura-muki* y daikon en hilos; «Sea Bream Sashimi»; guarniciones, *tsuma*)",
        "Japanese Home Cooking, Sonoko Sakai (*ken*, *tsuma* y *karami*; «Serving sashimi»: número impar)",
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani (sashimi: daikon en hilos, shiso y wasabi)",
        "Japanese in 7, Kimiko Barber («Yellowtail Sashimi»: daikon de mandolina en agua helada, cinco lonchas)",
        "Escuela Tsuji, «Cutting Daikon Radish – Katsuramuki Technique» (pasadas largas, pulgar recto): https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/vegetables/katsuramuki/katu.htm",
        "Escuela Tsuji, «Decorative Vegetables – Daikon Radish Shreds» (tramo y láminas de 10 cm; palillos y escurrir con la mano): https://tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/decorative/radish/tateken.htm",
        "Escuela Tsuji, «Julienne» (juliana de daikon de 2 mm): https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/vegetables/julienne/sen.htm",
        "AESAN, campaña «Anisakis» (en casa, −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; congelar «antes o después de su elaboración»; boquerones en vinagre, escabeches, marinados, sushi y pescados ligeramente salados): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "Técnica de esta web: «Katsuramuki»."
      ]
    },
    {
      "id": "jp-7",
      "titulo": "La piel: *yubiki* (*matsukawa*) y *aburi*",
      "objetivo": "Comer la piel del pescado blanco escaldándola (*yubiki*) o tostándola con soplete (*aburi*) sin cocer la carne.",
      "txt": "Cuando el pescado blanco ya se filetea y se corta bien, toca dejarle la piel. Se aprende primero con dorada, que es más barata, y luego con la palometa roja, el pescado caro del itinerario, que tiene la grasa bajo la piel.",
      "practicas": [
        {
          "id": "jp-7-1",
          "t": "Dorada *matsukawa*",
          "que": "Escaldar la piel con agua hirviendo y cortar en hielo para que se abra como la corteza del pino (*matsukawa-zukuri*).",
          "como": "Compra: 1 dorada de 400–500 g; escama bien, sácale los dos lomos y quítales las espinas, dejando la piel (un lomo para esta práctica y el otro para la siguiente); congélalos y descongélalos en la nevera. Con un lomo de dorada con piel y sin espinas: prepara antes un bol grande con agua y hielo. Pon el lomo con la piel hacia arriba en un colador, espolvorea la piel con un poco de sal y cúbrela con un paño fino. Vierte despacio unos 480 ml de agua hirviendo por toda la piel. Pasa enseguida el lomo al agua con hielo hasta que esté frío del todo y sécalo muy bien. Corta en *hira-zukuri* o en láminas para nigiri, igual que un lomo sin piel. Otra manera: en una tabla inclinada, sin sal y con una gasa doble sobre la piel; después, solo 30 segundos en agua fría. El agua fría no se salta: si no, la carne se cuece un poco.",
          "fijate": [
            "Piel encogida y tierna; la carne, cruda y fría.",
            "El hielo listo antes de empezar.",
            "Bien seco antes de cortar."
          ],
          "receta": null,
          "tecnicas": [
            "blanquear-choque",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "El agua hirviendo solo toca la piel. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-7-2",
          "t": "Dorada *aburi*",
          "que": "Tostar la piel con soplete sobre el nigiri ya formado.",
          "como": "Compra: nada, si queda el otro lomo de la práctica anterior; si no, 1 dorada de 400–500 g, escamada y en lomos con piel. Con el otro lomo de la dorada, con piel: corta láminas, forma 6 nigiris de unos 20 g de arroz con la piel hacia arriba y ponlos en una bandeja de metal. Justo antes de servir, soplete a unos 7,5 cm, barriendo sin pararte, hasta que la piel se dore a manchas. Unas escamas de sal y unas gotas de limón. Sin soplete: antes de cortar, unta la piel del lomo con un poco de aceite, pon un cuadrado de papel de horno en una sartén de hierro muy caliente y aprieta el lomo plano, piel hacia abajo, mientras cuentas hasta cinco.",
          "fijate": [
            "La piel tostada, el arroz sin quemar.",
            "Por dentro, crudo.",
            "El soplete, sobre metal; nunca sobre madera ni plástico."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "El soplete solo dora la superficie. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-7-3",
          "t": "Palometa roja *yubiki*",
          "que": "La misma técnica con un pescado graso de piel roja.",
          "como": "Sigue la receta «Nigiris de palometa en yubiki» a escala: medio lomo con piel (unos 150 g) da para 8–10 nigiris.",
          "fijate": [
            "La grasa bajo la piel queda brillante, no fundida.",
            "Compara con la dorada *matsukawa*."
          ],
          "receta": "palometa-nigiri-yubiki",
          "tecnicas": [
            "blanquear-choque",
            "sashimi-zukuri"
          ],
          "coste": "€€€",
          "seguridad": "El agua hirviendo solo toca la piel. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-7-4",
          "t": "Palometa roja *aburi*",
          "que": "El soplete con un pescado graso de piel roja.",
          "como": "Sigue la receta «Nigiris de palometa en aburi» a escala: unos 150 g de lomo con piel. Si te sobra pescado del *yubiki*, haz mitad y mitad y compáralos en el mismo plato.",
          "fijate": [
            "La grasa brilla y burbujea en la piel.",
            "Comerlo al momento, aún templado."
          ],
          "receta": "palometa-nigiri-aburi",
          "tecnicas": [
            "sashimi-zukuri"
          ],
          "coste": "€€€",
          "seguridad": "El soplete solo dora la superficie. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        }
      ],
      "fuentes": [
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («Nigiri with True Snapper (Madai)»: piel escaldada; «How to Make Seared Bonito (Katsuo no Tataki)» y «Bouzushi with Vinegar-cured Mackerel (Shime Saba)»: soplete; «How to Make Nigiri-zushi»: 20 g de arroz)",
        "Japanese Cooking: A Simple Art, Shizuo Tsuji (preparación del pescado y «Slicing and Serving Sashimi»: piel escaldada bajo una gasa, 30 segundos en agua fría)",
        "The Whole Fish Cookbook, Josh Niland («Raw Fish Essentials»: la piel a la sartén)",
        "Fichas de esta web: «Nigiris de palometa en yubiki» y «Nigiris de palometa en aburi».",
        "AESAN, campaña «Anisakis» (congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; cocinado: 60 °C al menos un minuto en toda la pieza; pescado y cefalópodos crudos, marinados o ligeramente salados): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis"
      ]
    },
    {
      "id": "jp-8",
      "titulo": "Curados suaves: sal, *kobujime* y *zuke*",
      "objetivo": "Salar con suavidad el pescado blanco para crudo y curarlo en alga kombu (*kobujime*) y en soja (*zuke*) controlando el tiempo.",
      "txt": "Tras la sal y el vinagre del pescado azul, estos curados son más suaves: dan sabor y firmeza al pescado blanco. Van después de la piel porque piden bloques bien preparados y saber cortar.",
      "practicas": [
        {
          "id": "jp-8-4",
          "t": "Salar para crudo: *kami-jio* y *tate-jio*",
          "que": "Dos salados suaves para el pescado blanco que se come crudo.",
          "como": "Con 2 bloques de lubina o dorada (unos 200 g), congelados y descongelados. *Kami-jio*, salado a través de papel: echa una capa normal de sal en la tabla, pon una hoja de papel absorbente, el bloque, otra hoja, y sala el papel de arriba; déjalo 40–60 minutos en la nevera. *Tate-jio*, en agua como la del mar (un 3,5 %: 2 cucharadas de sal por litro, con un trozo de kombu de 8 cm si se quiere): el pescado dentro 20–30 minutos como mucho, y luego bien seco. Corta los dos en *hira-zukuri* y compáralos con un bloque sin salar.",
          "fijate": [
            "A través del papel, el pescado toma solo un fondo de sal.",
            "El pescado de la salmuera, bien seco antes de cortarlo.",
            "La salmuera es para pescado delicado o cortado muy fino: en un bloque grueso se nota menos."
          ],
          "receta": null,
          "tecnicas": [
            "salar-antelacion",
            "salmuera",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-1",
          "t": "*Kobujime* de dorada: 3 horas u 8",
          "que": "Prensar el pescado entre láminas de kombu y ver cómo cambia con el tiempo.",
          "como": "Compra: 1 dorada de 400–500 g y kombu para cubrir el pescado por las dos caras. Sácale los lomos y los bloques como en la etapa «Pescado blanco», congélalos y descongélalos en la nevera. Con 2 bloques (unos 200 g): pasa por el kombu un paño limpio humedecido, tápalo con el paño y espera 20 minutos, hasta que se deje aplanar. Corta los bloques en láminas para nigiri, ponlas sobre una lámina de kombu sin montarlas, échales un poco de sal, tapa con la otra lámina, envuelve en film y a la nevera. Saca la mitad a las 3 horas (curado ligero) y la otra a las 8 (curado fuerte), y compáralas. Hay otras dos maneras. Una: el lomo entero, salado ligeramente, con el kombu ablandado en sake; va una noche, o al menos 4–6 horas, y se corta al sacarlo. Otra: salar las láminas con un 1,5 % de su peso 15 minutos sobre la tabla y secarlas, ablandar el kombu 1 hora en agua con vinagre, azúcar y sal, y dejar el pescado 3–4 horas.",
          "fijate": [
            "Con más tiempo, más sabor de kombu y carne más firme.",
            "Superficie algo pegajosa: es del kombu, normal.",
            "El kombu grueso tarda más en ablandarse.",
            "Fuera del kombu, se come ese día o el siguiente."
          ],
          "receta": null,
          "tecnicas": [
            "umami",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-2",
          "t": "Nigiri de palometa *kobujime*",
          "que": "El *kobujime* con un pescado graso.",
          "como": "Sigue la receta «Nigiris de palometa en kobujime» a escala: 150 g de lomo sin piel, salado ligeramente y unas 3 horas en kombu. Forma 8–10 nigiris y sírvelos con muy poca soja.",
          "fijate": [
            "La grasa de la palometa frente a la dorada.",
            "De 3 horas (ligero) a 8 (fuerte) o una noche: el tiempo cambia el sabor y la firmeza. Anota las horas."
          ],
          "receta": "palometa-nigiri-kobujime",
          "tecnicas": [
            "sashimi-zukuri",
            "arroz-sushi"
          ],
          "coste": "€€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-3",
          "t": "*Zuke* de lubina en soja",
          "que": "Sumergir el pescado en soja para que se impregne y se afirme un poco.",
          "como": "Con 150 g de bloque de lubina (congelado y descongelado): corta láminas finas para nigiri. Mezcla 4 cucharaditas de salsa de soja y 3 de mirin (y 1 de sésamo tostado, si quieres), sumerge las láminas y déjalas 15 minutos en la nevera; sácalas y sécalas con papel. Es la pauta para pescado blanco en láminas finas. Hay otras dos maneras, las dos para atún o bonito. Una, suave: soja y dashi a partes iguales, con la mitad de sake y la mitad de mirin, hervidos y fríos; láminas de 1 cm, solo 2–3 minutos. Otra, fuerte: 3 partes de soja y 2 de mirin; el pescado, en trozos de 5 mm, se sala 10 minutos y va 30 minutos a la marinada, en la nevera. Forma 6 nigiris sin soja aparte.",
          "fijate": [
            "El color de la soja solo en el borde o hasta el centro.",
            "Pasado de tiempo, demasiado salado."
          ],
          "receta": null,
          "tecnicas": [
            "zuke",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-5",
          "t": "*Kobujime* corto de lubina",
          "que": "Un *kobujime* de solo 3 horas, después de una salmuera breve.",
          "como": "Con 150 g de lomo de lubina con piel, congelado y descongelado, y un trozo de kombu. La receta es para *kisu*, y vale la lubina: 10 minutos en agua con sal (1 cucharadita por taza) y un cuadrado de kombu; luego, envuelto en kombu humedecido con agua, 3 horas en la nevera. Quita la piel y córtalo en *hira-zukuri* (etapa «Pescado blanco») o en hilos, con el corte de «Calamar en hilos (*ika sōmen*)» (etapa «Calamar, sepia y pulpo»). Se sirve en hilos, en un montoncito con tiras finas de pepino, cebolleta en diagonal y soja con wasabi.",
          "fijate": [
            "Compáralo con el *kobujime* de dorada de 8 horas: menos tiempo, menos sabor de kombu.",
            "Lomo bien seco al sacarlo de la salmuera, antes de envolverlo."
          ],
          "receta": null,
          "tecnicas": [
            "umami",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        }
      ],
      "fuentes": [
        "Japanese Cooking: A Simple Art, Shizuo Tsuji (preparación del pescado: *tate-jio* y *kami-jio*; «Kisu (Sillago) Sashimi (Kisu Konbujime)»)",
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («Nigiri with Kombu-cured Big Island Amberjack (Kanpachi no Kombu-jime)»; «Nigiri with Soy-marinated Tuna (Maguro no zuke)» y «Sushi Bowl with Soy-marinated Tuna (Maguro no Zuke Don)»)",
        "Japanese Farm Food, Nancy Singleton Hachisu («Kelp-Wicked Red Snapper (Madai no Kobujime)»)",
        "Japanese Home Cooking, Sonoko Sakai («Kombu-cured Thai Snapper Sashimi»)",
        "Japanese Home Cooking, Maori Murota («Donburi with marinated fish and raw egg yolk», *zuke-don*: soja y mirin 4:3, 15 minutos; con besugo o cualquier pescado para crudo)",
        "Simply Japanese, Maori Murota («Tegone-Zushi»: atún o bonito en soja y mirin, 30 minutos)",
        "Ficha de esta web: «Nigiris de palometa en kobujime».",
        "Técnica de esta web: «Curar en miso o en soja».",
        "AESAN, campaña «Anisakis» (congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; cocinado: 60 °C al menos un minuto en toda la pieza; pescado y cefalópodos crudos, marinados o ligeramente salados): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis"
      ]
    },
    {
      "id": "jp-9",
      "titulo": "Calamar, sepia y pulpo",
      "objetivo": "Limpiar calamar y sepia y cortarlos en hilos (*ito-zukuri*) o rayados en rombo (*kanoko-giri*) para sashimi, nigiri y *chirashi*, y cocer pulpo para nigiri.",
      "txt": "Calamar, sepia y pulpo son otra textura y otro cuchillo: no se cortan como el pescado, se cortan para ablandarlos. Van tarde porque piden mano fina, aunque no sean caros.",
      "practicas": [
        {
          "id": "jp-9-1",
          "t": "Limpiar un calamar",
          "que": "Dejar el tubo limpio, sin piel ni pluma.",
          "como": "Compra 1 calamar de unos 300 g, de piel brillante y ojos claros. Sujeta el cuerpo con una mano y los tentáculos con la otra y tira, girando un poco: la cabeza sale con las tripas. Saca la pluma con los dedos. Quita la piel frotando con un paño limpio o papel seco, de una punta a la otra; las aletas suelen salir con ella. Enjuaga el tubo por dentro, sacando con el dedo lo que quede, y sécalo. Ábrelo en una lámina y quita también la membrana fina de dentro.",
          "fijate": [
            "Sin restos de piel: la piel endurece el sashimi.",
            "La lámina blanca, entera.",
            "Si el cuerpo tira a rosado, no está bastante fresco para crudo."
          ],
          "receta": null,
          "tecnicas": [
            "limpiar-calamar"
          ],
          "coste": "€€",
          "seguridad": "Si es para crudo: Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralos ya congelados; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-9-2",
          "t": "Calamar en hilos (*ika sōmen*)",
          "que": "El corte en hilos (*ito-zukuri*) con la punta del cuchillo.",
          "como": "Con la lámina de calamar congelada y descongelada, seca con papel: córtala en láminas finas y luego en hilos finos, tirando de una vez con la punta. Sírvelos en un cuenco con jengibre rallado y soja. Como medida, hilos de unos 2 mm de ancho y 6,5 cm de largo, cortando en ángulo con la punta: es la del corte en hilos de los pescados de lomo muy fino, que aquí se toma para el calamar. Se sirven en un montoncito.",
          "fijate": [
            "Hilos iguales, que no se pegan entre sí.",
            "Prueba a cortar a lo largo y a lo ancho: cambia la masticación."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralos ya congelados; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-9-3",
          "t": "Nigiri de sepia con *kanoko-giri*",
          "que": "Rayar la superficie en rombos para romper la fibra dura.",
          "como": "Compra 1 sepia de unos 400 g. No se limpia como el calamar: corta los tentáculos por delante de los ojos y tira el pico; tira de la piel del cuerpo, ábrelo por el dorso y saca el hueso; quita la bolsa de tinta sin romperla, y después las tripas y la cabeza. Saca un bloque del manto, congélalo y descongélalo. Corta láminas para nigiri y ráyalas por la cara exterior, la lisa: cortes paralelos en diagonal y luego en la otra dirección, en rombo, de unos 2 mm de profundidad y cada 3–5 mm, con el cuchillo inclinado y no recto. Forma 6 nigiris de unos 20 g de arroz. La medida del rayado es la del calamar a la parrilla; aquí se toma para la sepia cruda.",
          "fijate": [
            "Cortes poco profundos y regulares, sin atravesar.",
            "Se muerde sin tirar: la fibra está cortada."
          ],
          "receta": null,
          "tecnicas": [
            "limpiar-calamar",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralos ya congelados; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-9-4",
          "t": "*Chirashi* de Tokio con sepia en piña",
          "que": "Arroz de sushi en un recipiente con el pescado y los acompañamientos esparcidos encima: no hay que formar.",
          "como": "La receta, para 4, lleva 5 tazas de arroz de sushi, 12 shiitake secas, 4 gambas, 4 trozos de calamar de 8 cm y 225 g de pescado crudo. Para una persona, la cuarta parte: 1¼ tazas de arroz de sushi, 3 shiitake, 1 gamba, 1 trozo de calamar (aquí, sepia) de 8 cm y unos 55 g de pescado crudo. Cuece las shiitake rehidratadas 15 minutos en dashi con soja, mirin y sake; pica algunas y mézclalas con el arroz frío. Reparte el arroz sin apretar en un recipiente bajo y cúbrelo con hilos de tortilla fina. Encima, esparce mitades de shiitake, gambas cocidas abiertas, tirabeques escaldados, láminas del pescado de las etapas anteriores (congelado y descongelado) y la sepia. Para la sepia (la receta es con calamar): raya la cara lisa en diagonal cada 3–5 mm, córtala en tiras de 4 cm y escáldala 10–30 segundos, según el grosor, para que se rice como una piña (*matsukasa*); luego, a agua fría. En una esquina, wasabi y jengibre en vinagre.",
          "fijate": [
            "Cada cosa a la vista, sin amontonar.",
            "La sepia, rizada pero tierna: cuanto más calor recibe, más gomosa queda.",
            "Otra manera para el pescado blanco: salarlo ligeramente 30–60 minutos en la nevera y secarlo antes de cortarlo."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi",
            "limpiar-calamar",
            "blanquear-choque",
            "dashi"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralos ya congelados; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis. El escaldado de 10–30 segundos no basta: la sepia tiene que haber estado congelada. El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira."
        },
        {
          "id": "jp-11-7",
          "t": "Pulpo: masajear con sal y cocer",
          "que": "Limpiar el pulpo con sal y cocerlo muy poco, para láminas de nigiri.",
          "como": "Compra: 1 pulpo de 1 kg, congelado. Descongélalo en la nevera. Enjuágalo unos minutos bajo el grifo, ponlo en un bol y cúbrelo con sal, un 3–5 % de su peso (30–50 g). Masajéalo con fuerza unos 15 minutos, hasta que suelte la baba, y limpia cada ventosa por dentro con un palillo o un cepillo pequeño. Da la vuelta a la cabeza, quita las tripas y lávalo otra vez por dentro y por fuera. Pon a hervir una olla muy grande de agua (11 litros), échale 3 cucharadas de té verde, que da color, baja el fuego y espera 3 minutos. Sujetando el pulpo por la cabeza, mete los tentáculos 5 segundos y sácalos; espera unos segundos y repite, hasta seis veces. Sumérgelo entero, apaga el fuego y déjalo 5 minutos en el agua. Pásalo a un bol grande de agua con hielo hasta que esté frío del todo, sécalo y a la nevera. Separa los tentáculos, tira el pico y córtalos al bies en láminas de unos 7,5 × 2,5 cm y ½ cm de grosor. Hay otra manera, para un pulpo de unos 675 g: amasarlo unos 5 minutos con daikon rallado (o con sal), meterlo dos o tres veces, colgado de la cabeza, en agua hirviendo con sal y 1 cucharada de soja, cocerlo 5–6 minutos a fuego medio y dejarlo enfriar colgado, despacio, para que quede tierno.",
          "fijate": [
            "Sin babas al tacto antes de cocerlo.",
            "Las puntas se enroscan un poco más cada vez que entran en el agua.",
            "Tierno al morder, no gomoso: anota tiempo y grosor.",
            "Si una lámina queda dura, márcala con unos golpecitos del talón del cuchillo."
          ],
          "receta": null,
          "tecnicas": [
            "hervir",
            "sashimi-zukuri",
            "congelar-anisakis"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): el pulpo también puede llevarlo. Este cocido es corto y no asegura 60 °C durante 1 minuto en toda la pieza, así que el pulpo tiene que haber estado congelado: a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o comprado ya congelado; descongela en la nevera."
        }
      ],
      "fuentes": [
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («How to Break Down Squid (Ika)»; «How to Break Down and Cook Octopus (Tako)», «How to Slice Octopus (Tako) for Nigiri» y «Nigiri with Octopus»; «How to Make Nigiri-zushi»: 20 g de arroz)",
        "Japanese Cooking: A Simple Art, Shizuo Tsuji («Slicing and Serving Sashimi»: corte *ito-zukuri*; «Grilled Squid with Sesame (Ika Goma-yaki)»: rayado; «Scattered Sushi, Tokyo Style (Chirashi-zushi)»; «Vinegared Octopus (Sudako)»)",
        "Fish: Recipes from the Sea, Phaidon (ficha de la sepia: cómo se limpia)",
        "Japanese Farm Food, Nancy Singleton Hachisu (sashimi: el calamar, con jengibre rallado)",
        "A Dictionary of Japanese Food, Richard Hosking (*kōika*: la sepia se trata como el calamar; *tako*: el pulpo se come siempre cocido)",
        "Simply Japanese, Maori Murota («Chirashi-Zushi»: salar el pescado blanco 30–60 minutos)",
        "AESAN, campaña «Anisakis» (congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; cocinado: 60 °C al menos un minuto en toda la pieza; pescado y cefalópodos crudos, marinados o ligeramente salados): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "AESAN, «Intoxicación y toxiinfección por *Bacillus cereus*» (alimentos cocinados: no más de 2 horas a temperatura ambiente; el arroz cocido): https://www.aesan.gob.es/dam/jcr:42f74eae-c50a-4b56-abca-22c0b76f7561/Intoxicaci%C3%B3n%20y%20toxiinfecci%C3%B3n%20por%20Bacillus%20cereus.pdf"
      ]
    },
    {
      "id": "jp-10",
      "titulo": "La maduración del pescado",
      "objetivo": "Entender qué cambia cuando el pescado reposa y probar, sin riesgos, el manejo en seco y la diferencia de unos días.",
      "txt": "Va al final porque solo tiene sentido con pescado bien fileteado y porque es la parte con menos guía para casa. La ciencia dice que el ácido inosínico, una de las sustancias del *umami*, llega al máximo a las 12–24 horas de la muerte y luego baja, pero que con más días aumentan otras sustancias de sabor y la carne se ablanda; los resultados cambian con cada especie (Universidad de Kindai). Las maduraciones largas que se ven en restaurantes se hacen en cámaras entre −2 y 2 °C, con la humedad controlada, que una nevera de casa no tiene.",
      "practicas": [
        {
          "id": "jp-10-1",
          "t": "Manejo en seco",
          "que": "Tratar el pescado sin agua desde la compra y guardarlo seco y muy frío.",
          "como": "Con 1 dorada de unos 400–500 g: pide que no la laven con la manguera y que te la envuelvan en papel, no en plástico. En casa, ese mismo día, eviscérala, quita la sangre de la espina y limpia la cavidad y la piel con papel en lugar de agua. Sácala del envoltorio y ponla sobre una rejilla con un plato debajo, en el cajón de las verduras, vacío y con la ventilación abierta: es la zona más fría. Si pasa allí más de un día, sécale cada día la humedad con papel. Déjala entera, con la espina, hasta filetearla.",
          "fijate": [
            "La piel y la cavidad secas al tacto.",
            "Sin charco debajo: el pescado no descansa en su jugo.",
            "La carne firme al filetear."
          ],
          "receta": null,
          "tecnicas": [
            "escamar-eviscerar"
          ],
          "coste": "€€",
          "seguridad": "Siempre por debajo de 4 °C. Eviscérala el mismo día (AESAN: lo antes posible). Si es para crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-10-2",
          "t": "Día de compra frente a dos días después",
          "que": "Comparar textura y sabor entre el día de compra y el plazo de nevera que se acepta para el pescado fresco. No es una maduración: son los 2 días que la FDA admite desde la compra.",
          "como": "Con 2 doradas iguales de la misma compra, las dos evisceradas ese mismo día y guardadas como en «Manejo en seco»: filetea una el mismo día y la otra, que espera entera, a los 2 días, sin pasar de ahí. La FDA (EE. UU.) dice que, si el pescado se va a usar en los 2 días siguientes a la compra, se guarde en una nevera limpia a 4 °C (40 °F) o menos; si no, que se congele. Y desde la captura no se sabe cuántos días lleva. Congela los bloques de cada una el día que la fileteas, descongélalas a la vez en la nevera y corta el mismo número de lonchas de cada una. Pruébalas a ciegas.",
          "fijate": [
            "Firmeza, jugosidad y sabor: anótalos.",
            "El olor no sirve como prueba de seguridad: la histamina no cambia ni el olor ni el aspecto (AESAN). Lo que protege es el frío continuo y no pasar de los 2 días."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri",
            "congelar-anisakis"
          ],
          "coste": "€€",
          "seguridad": "No hay una guía oficial para madurar pescado en casa: no se ha encontrado ni en la AESAN ni en otras fuentes serias. El límite de 2 días es el de la FDA para guardar pescado fresco en la nevera desde la compra; pasado ese plazo, se congela. Siempre a 4 °C o menos. Y aunque repose, hay que congelarlo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-10-3",
          "t": "Palometa roja natural",
          "que": "El nigiri más sencillo con el mejor pescado, para juzgar todo lo aprendido.",
          "como": "Sigue la receta «Nigiris de palometa» a escala: medio lomo sin piel (unos 150 g) da para 8–10 nigiris. Manéjala en seco desde la compra.",
          "fijate": [
            "Láminas de unos 7,5 × 2,5 cm y 6 mm de grosor y arroz de unos 20 g, todos iguales.",
            "El pescado manda: el arroz y la soja, discretos."
          ],
          "receta": "palometa-nigiri-natural",
          "tecnicas": [
            "sashimi-zukuri",
            "arroz-sushi"
          ],
          "coste": "€€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador) y compruébalo con un termómetro de congelador, o cómpralo ya congelado; descongela en la nevera. La sal, el vinagre, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-10-4",
          "t": "Leer antes de ir más lejos",
          "que": "Saber qué hacen los profesionales y por qué no se copia en casa.",
          "como": "Lee el informe de la Universidad de Kindai: lomos de dorada japonesa salados al 1 % 15 minutos, envueltos en papel que se cambia, envasados al vacío y en agua con hielo hasta 14 días; el *umami* máximo, a los 14 días en dorada y a los 7 en *buri* (seriola). Y cómo se hace en un restaurante: cámara entre −2 y 2 °C, sin ventilador, y el pescado entero, sin lavar y colgado; uno blanco, 4–5 días, y los grandes y grasos, semanas. Todo eso es con equipo y control; no es una receta para la nevera de casa.",
          "fijate": [
            "Cada especie tiene su tiempo: no hay una regla general.",
            "Las bacterias de la superficie crecen también en frío: por eso el control.",
            "Con ventilador y sin control, el pescado no madura: se seca."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": "El pescado azul (caballa, sardina, boquerón) no se madura: riesgo de histamina, que no se elimina cocinando ni congelando (AESAN)."
        }
      ],
      "fuentes": [
        "The Whole Fish Cookbook, Josh Niland («Dry handling», «Storage & Dry-ageing» y apéndice sobre la maduración en cámara: entre −2 y 2 °C, sin agua, en el cajón de las verduras con la ventilación abierta, cocinar en dos días)",
        "Take One Fish, Josh Niland («Need to Know: Buying and Storing», «Storage Essentials»: papel y no plástico, fuera del envoltorio y sobre rejilla, entero hasta usarlo)",
        "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani («How to Make Nigiri-zushi»: láminas de 7,5 × 2,5 cm y 6 mm, 20 g de arroz)",
        "Ficha de esta web: «Nigiris de palometa».",
        "Tsukamasa, Y. (Universidad de Kindai), informe KAKEN 21K05477, «Efecto y mecanismo de la maduración corta del pescado fresco» (2024): https://kaken.nii.ac.jp/en/file/KAKENHI-PROJECT-21K05477/21K05477seika.pdf",
        "FDA, «Selecting and Serving Fresh and Frozen Seafood Safely» («If seafood will be used within 2 days after purchase, store it in a clean refrigerator at a temperature of 40°F or below… Otherwise… store it in the freezer»): https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely",
        "AESAN, «Intoxicación por histamina en los alimentos» (por debajo de 4 °C; la histamina «no altera sus características organolépticas»): https://www.aesan.gob.es/dam/jcr:cc7bfc22-0882-4155-a610-b7eda189f400/250917_Intoxicaci%C3%B3n%20por%20histamina%20en%20los%20alimentos.pdf",
        "AESAN, campaña «Anisakis» (congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador; eviscerar lo antes posible; refrigerar por debajo de 4 °C): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis"
      ]
    }
  ]
};
