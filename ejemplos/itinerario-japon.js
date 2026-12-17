// Itinerario de aprendizaje: Sushi (antes «Japón»). Dos revisiones independientes antes de publicarlo; contrastado con siete libros de cocina japonesa.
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
          "como": "Moja la piedra, dibuja una cuadrícula a lápiz y frótala contra la placa de aplanar hasta que desaparezcan todas las líneas. Matiza las aristas con una pasada a 45°. Hazlo antes de cada sesión de afilado: poco y a menudo.",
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
          "como": "Apoya el bisel entero plano en la piedra media, siguiendo su ángulo, y afila por tramos (punta, centro, talón) hasta notar rebaba en la *ura* en todo el largo. Da la vuelta, apoya la *ura* completamente plana y da unas pocas pasadas (*uraoshi*) solo para quitar la rebaba. Repite en la piedra fina con menos presión. En la deba, respeta el filo abombado (*hamaguri*); en la yanagiba, cuida la punta, que es larga y fina. Tsuji (*Japanese Cooking: A Simple Art*) pone la piedra sobre un paño húmedo para que no resbale, empuja la hoja en arco de modo que todo el filo pase por la piedra en cada pasada, aflojando al final, y afila con brazos, hombros y tronco, de pie con un pie adelantado. Un cuchillo japonés, solo en piedra: ni chaira ni esmeriladora.",
          "fijate": [
            "Marca el bisel con rotulador: si se borra entero, estás apoyando bien.",
            "La rebaba se nota en todo el largo antes de cambiar de cara.",
            "La *ura* nunca se levanta de la piedra.",
            "La piedra no se mueve: paño húmedo debajo (Tsuji)."
          ],
          "receta": null,
          "tecnicas": [
            "afilar-piedras",
            "afilar-bisel-unico",
            "rebaba-asentar"
          ],
          "coste": "€",
          "seguridad": "",
          "dibujo": "bisel"
        },
        {
          "id": "jp-1-3",
          "t": "Cortar tirando, con pepino",
          "que": "El corte de tirón (*hiki-giri*) de la yanagiba, practicado con verdura antes que con pescado.",
          "como": "Compra 2 pepinos (unos 600 g). Córtalos en bastones regulares y saca lonchas de unos 5 mm apoyando el talón de la hoja y tirando hacia ti hasta la punta, en una sola pasada. Luego lonchas al bies, con la hoja inclinada. Lo que sobra, a una ensalada.",
          "fijate": [
            "Una sola pasada por loncha, sin vaivén.",
            "Todas las lonchas del mismo grosor.",
            "La superficie cortada brilla, no está rasgada.",
            "Agarre de Tsuji (*Japanese Cooking: A Simple Art*) para la yanagiba: el índice apoyado suave en la hoja y el resto sin apretar; corta el peso del cuchillo mientras se tira, y el brazo se mueve entero desde el hombro, no desde la muñeca."
          ],
          "receta": null,
          "tecnicas": [
            "empujar-tirar"
          ],
          "coste": "€",
          "seguridad": ""
        },
        {
          "id": "jp-1-4",
          "t": "Cuidar el acero al carbono",
          "que": "Mantener la hoja sin óxido entre sesión y sesión.",
          "como": "Después de cada uso, lava y seca la hoja enseguida, sobre todo después de ácidos. Deja que se forme pátina; si aparece óxido naranja, quítalo con goma de óxido. Para guardarla tiempo, una película de aceite de camelia.",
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
        "Ichimonji, «How to Sharpen a Japanese Yanagiba Knife»: https://global.ichimonji.co.jp/blogs/maintenance/yanagiba",
        "Ichimonji, «How to Sharpen a Japanese Deba Knife» (filo hamaguri): https://global.ichimonji.co.jp/blogs/maintenance/deba-knife-maintenance",
        "Japan Handbook, «How to Sharpen a Single-Bevel Japanese Knife» (uraoshi): https://japanhandbook.com/how-to-sharpen-a-single-bevel-japanese-knife/",
        "Técnicas de esta web: «Afilar con piedras de agua», «Afilar un cuchillo de un solo bisel», «Aplanar las piedras».",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)"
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
          "como": "Proporciones de Kikkoman (360 g de arroz, 340 ml de agua, en arrocera) a escala: 150 g de arroz japonés de grano corto y 140 ml de agua; el aliño, 25 ml de vinagre de arroz, 2½ cucharaditas de azúcar y algo menos de ½ cucharadita de sal. Lava hasta que el agua salga casi clara, escurre en un colador 30–60 minutos, cuece y reposa tapado. Vuelca en un recipiente ancho, riega con el aliño y mezcla con cortes de pala mientras abanicas. Salen unos 16 nigiris de 20 g. Otras proporciones de los libros, para comparar: Tsuji (*Japanese Cooking: A Simple Art*) cuece 3⅓ tazas de arroz con 4 de agua y un cuadrado de kombu que saca cuando empieza a hervir; el aliño, 5 cucharadas y 1 cucharadita de vinagre, 5 cucharadas de azúcar y 4 cucharaditas de sal, disueltos a fuego suave y enfriados antes de usarlos; avisa de que puede sobrar aliño y pone algo más de vinagre en verano. Hachisu (*Japan: The Cookbook*) cambia el azúcar por mirin: 4 cucharadas de vinagre, 2 de mirin y 1 cucharadita de sal para 450 g de arroz. Murota (*Simply Japanese*) lo hace mucho más ácido: 120 ml de vinagre, 1 cucharada de azúcar y 2 cucharaditas de sal para 400 ml de arroz.",
          "fijate": [
            "El grano entero y suelto, sin pasta.",
            "Brillo en la superficie.",
            "Sabor equilibrado: ni ácido ni dulce de más.",
            "Mezclar y abanicar lleva unos 10 minutos, en un recipiente ancho que no sea de metal (Tsuji).",
            "Cuánto enfriarlo: Tsuji, hasta temperatura ambiente; Hachisu, hasta que apenas esté tibio."
          ],
          "receta": "arroz-sushi",
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": ""
        },
        {
          "id": "jp-2-2",
          "t": "Bolas de arroz al peso",
          "que": "Sacar porciones iguales de arroz sin báscula.",
          "como": "Con el arroz del día, moja las manos en agua con un chorrito de vinagre (*tezu*): húmedas, no chorreando. Saca bolitas y pésalas: RecipeTin Japan habla de unos 15 g, el tamaño estándar en Japón; la receta de esta web usa 20 g. Elige un peso y repite hasta acertar sin mirar la báscula. Tsuji (*Japanese Cooking: A Simple Art*) coge cerca de 1½ cucharadas de arroz por pieza y le da forma de dedo de unos 4 × 2 cm; su *tezu* lleva 2 cucharaditas de vinagre por 6 cucharadas de agua.",
          "fijate": [
            "Diez bolas seguidas con menos de 2 g de diferencia.",
            "El arroz no se pega a las manos."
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
          "que": "El gesto básico de formar (*kotegaeshi*) con un pescado cocido, sin riesgo.",
          "como": "Compra 8 gambas (unos 200 g). Hazles unos cortes poco profundos por la parte de abajo y estíralas para que no se curven, cuécelas hasta que estén opacas, enfríalas, pélalas y ábrelas en mariposa. Forma: la gamba en los dedos de una mano, la bola de arroz encima, un hueco con el índice, presiona suave, gira 180° y repite; aprieta los lados con el pulgar y el índice. Tsuji (*Japanese Cooking: A Simple Art*), en lugar de los cortes, atraviesa cada gamba a lo largo con un palillo para que no se curve, la cuece unos 3 minutos en agua con sal a fuego medio, la enfría en agua, la pela dejando la cola, la abre por debajo hasta ¾ de su grosor y la aplana con el plano del cuchillo. Su secuencia para formar: un punto de wasabi en el centro de la lámina, el arroz encima apretado con el índice y el corazón, se da la vuelta para que el pescado quede arriba, se aprieta, se gira y se aprieta otra vez.",
          "fijate": [
            "Presión ligera, sin estrujar, para que quede aire dentro («keep air inside», Sushi University).",
            "Forma de rectángulo redondeado, todas iguales.",
            "Al cogerlo con los palillos no se rompe; en la boca se deshace.",
            "El pescado tapa toda la parte de arriba del arroz (Tsuji)."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": "",
          "dibujo": "nigiri"
        },
        {
          "id": "jp-2-4",
          "t": "Tiempo y temperatura",
          "que": "Aprender cuánto aguanta el arroz y el nigiri formado.",
          "como": "Haz una tanda de 6 nigiris de gamba: come 2 recién formados, 2 a los 30 minutos y 2 a la hora, siempre tapados. El arroz no va a la nevera: se endurece. Anota la diferencia. Tsuji (*Japanese Cooking: A Simple Art*) tapa el arroz con un paño húmedo para que no se seque y también lo deja fuera de la nevera.",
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
        "Kikkoman, «Sushi rice – how to prepare»: https://www.kikkoman.com/en/cookbook/basic/rice/sushimeshi.html",
        "RecipeTin Japan (Yumiko), «Seared Salmon Nigiri (Aburi Salmon)» (15 g de arroz por pieza, formado paso a paso, soplete): https://japan.recipetineats.com/seared-salmon-nigiri-aburi-salmon/",
        "Sushi University, «How to make nigiri sushi: four essential sushi hand techniques» (kotegaeshi): https://sushiuniversity.jp/basicknowledge/how-to-make-nigiri-sushi-four-essential-sushi-hand-techniques",
        "Masaharu Morimoto, citado en Tasting Table, «The Best Method For Making Nigiri»: https://www.tastingtable.com/1638000/best-method-making-nigiri/",
        "Kikkoman, «Shrimp/prawns – how to prepare» (cortes para que no se curven): https://www.kikkoman.com/en/cookbook/basic/seafood/prawns.html",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)",
        "Nancy Singleton Hachisu, Japan: The Cookbook (Phaidon)",
        "Maori Murota, Simply Japanese"
      ]
    },
    {
      "id": "jp-11",
      "titulo": "Rollos con alga y lo que completa la barra",
      "objetivo": "Enrollar con alga nori y esterilla (*hosomaki*, *futomaki*, *temaki*, *gunkan*), rellenar *inari*, encurtir *gari*, pintar con *nikiri* y hacer un *tamagoyaki*.",
      "txt": "Va justo después del arroz porque casi todo se hace sin pescado crudo: los rollos de pepino, *tamagoyaki* o gamba cocida, el *inari* y el *gari* se practican desde el principio y se repiten en cualquier momento. Los rollos y *gunkan* con pescado crudo se hacen cuando se llegue a las etapas de pescado, con los recortes de los bloques. Tsuji (*Japanese Cooking: A Simple Art*) aconseja, mientras se aprende, no hacer más de uno o dos pescados de nigiri a la vez y completarlos con un rollo de verdura.",
      "practicas": [
        {
          "id": "jp-11-1",
          "t": "*Hosomaki* de pepino",
          "que": "El rollo fino con media hoja de nori y la esterilla (*makisu*).",
          "como": "Compra: 3 hojas de alga nori y 1 pepino. Con unos 500 g de arroz de sushi aliñado (para 6 rollos, como en RecipeTin Japan): corta cada hoja por la mitad, en paralelo al lado corto. Pon la esterilla con el lado liso hacia arriba y la media hoja a 1–2 cm del borde, con la cara brillante hacia abajo. Extiende un sexto del arroz por toda la hoja, dejando 1 cm sin cubrir al fondo. Pon en el centro bastones de pepino y enrolla alejando la esterilla, presionando con suavidad pero firme. Corta el rollo por la mitad y cada mitad en 3 piezas, con el cuchillo pasado por un paño húmedo. Tsuji (*Japanese Cooking: A Simple Art*) tuesta antes el nori pasando solo la cara brillante por la llama, hasta que pasa de negro parduzco a verde oscuro. Cubre de arroz solo los ¾ de la media hoja más cercanos, en una capa de ½–¾ cm, y pone una línea fina de wasabi bajo el pepino. Corta rodajas de unos 2,5 cm: hacia abajo y luego tirando del cuchillo.",
          "fijate": [
            "El relleno queda en el centro del rollo.",
            "Si el alga no cierra o el rollo revienta, sobraba arroz (RecipeTin Japan).",
            "Cortes limpios: el cuchillo se limpia con el paño húmedo entre corte y corte.",
            "Sin tostar, el nori queda correoso y sin sabor (Tsuji)."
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
          "como": "Con medias hojas de nori, arroz de sushi y rellenos ya preparados (pepino o *tamagoyaki*; más adelante, también *shime saba* (etapa «Caballa y *shime saba*») o láminas de pescado congelado y descongelado (etapa «Pescado blanco»)): sujeta media hoja en una mano y extiende unas 3 cucharadas de arroz en un lado, en forma de triángulo inclinado (Kikkoman Food Forum). Pon el relleno encima y enrolla desde un borde en forma de cono (Kikkoman, «Temaki Sushi – Salmon and Avocado»).",
          "fijate": [
            "El cono queda cerrado abajo y el relleno asoma por arriba.",
            "El arroz, solo en un lado de la hoja.",
            "Se come al momento y sin cortar (Tsuji, *Japanese Cooking: A Simple Art*)."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "Si lleva pescado crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-11-3",
          "t": "*Gunkan*: el barquito de alga",
          "que": "Rodear una bola de arroz con una tira de nori para que sostenga un relleno suelto.",
          "como": "Corta tiras de nori de unos 3 × 15 cm. Forma óvalos de 20 g de arroz de sushi con los dedos mojados, rodea cada uno con una tira y pega el extremo con unos granos de arroz, apretando para que aguante (Kikkoman, «Gunkan Maki Sushi with Prawn & Cucumber»). Rellena con cuchara: la receta de Kikkoman usa gamba cocida picada y pepino en dados; más adelante, también los recortes picados de los bloques de dorada o lubina (etapa «Pescado blanco»), congelados y descongelados.",
          "fijate": [
            "La tira sobresale por encima del arroz y hace de pared.",
            "El cierre no se abre al cogerlo."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "Si lleva pescado crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "gunkan"
        },
        {
          "id": "jp-11-5",
          "t": "*Nikiri*: la soja que se pinta",
          "que": "Hacer la soja hervida con sake y mirin que el cocinero pinta sobre el nigiri.",
          "como": "Mezcla salsa de soja con sake y mirin y llévala a hervor para que se vaya el alcohol; deja enfriar. Sushi Walker («Nikiri Shoyu») explica que la proporción cambia en cada casa y que algunas le añaden dashi: no hay una cifra única, así que se anota la que se use. Píntala con un pincel sobre el pescado de los nigiris justo antes de servir, en lugar de mojarlos en soja. Tsuji (*Japanese Cooking: A Simple Art*) cuenta que cada casa de sushi tiene su soja, reducida (o hecha con tamari) con sake, mirin y copos de bonito, y que para mojar el nigiri sirve soja con un 20 % de mirin.",
          "fijate": [
            "Más suave que la soja cruda: baja el salado y realza el pescado.",
            "Una capa fina que brille."
          ],
          "receta": null,
          "tecnicas": [
            "reducir"
          ],
          "coste": "€",
          "seguridad": ""
        },
        {
          "id": "jp-11-6",
          "t": "*Tamagoyaki*",
          "que": "La tortilla japonesa dulce, enrollada en capas finas.",
          "como": "Receta de Kikkoman («Tamagoyaki», Washoku Lesson): 3 huevos, 2 cucharadas de agua, 1 cucharadita de salsa de soja, 1 cucharada de azúcar y 1 cucharadita de aceite. Bate los huevos con palillos largos sin hacer espuma y mézclalos con el agua, la soja y el azúcar. Engrasa la sartén de *tamagoyaki* con papel y aceite, a fuego medio, y echa un tercio del huevo; cuando esté medio cuajado y no corra al inclinar la sartén, enróllalo del fondo hacia ti. Empuja el rollo al fondo, engrasa, echa la mitad de lo que queda, levanta el rollo para que el huevo pase por debajo y enrolla otra vez. Repite con el resto. Dale forma con la esterilla, deja enfriar unos 3 minutos y corta.",
          "fijate": [
            "Huevo batido sin espuma.",
            "Capas pegadas entre sí y la superficie dorada clara, no tostada.",
            "En la barra, el *tamago* lleva azúcar y mirin, va sin wasabi, y muchos terminan con él o con un rollo (Tsuji, *Japanese Cooking: A Simple Art*: no hay un orden fijo)."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": ""
        },
        {
          "id": "jp-11-8",
          "t": "*Futomaki*: el rollo grueso",
          "que": "Enrollar una hoja entera de nori con varios rellenos y conseguir que queden en el centro.",
          "como": "Compra: 2 hojas de nori, 1 pepino y 4 setas shiitake secas; el *tamagoyaki*, de la práctica *Tamagoyaki*. Rehidrata las shiitake, córtalas en láminas de ½ cm y cuécelas a fuego suave unos 15 minutos en ½ taza de dashi con 3 cucharadas de soja clara, 1 de azúcar y 1 de mirin, hasta que casi no quede líquido, como hace Tsuji (*Japanese Cooking: A Simple Art*). Tuesta el nori, ponlo con la cara brillante hacia abajo sobre la esterilla y extiende con los dedos mojados en *tezu* una capa de 1 cm de arroz de sushi sobre los ¾ más cercanos (Tsuji usa unas 2 tazas de arroz por hoja). Coloca los rellenos en línea, a lo ancho, en el centro del arroz: tiras de *tamagoyaki*, shiitake y bastones de pepino. Enrolla con la esterilla de una sola vez, sin dejar que los rellenos se muevan, hasta que el nori cierre sobre el final del arroz; luego mantén el rollo apretado dentro de la esterilla unos 30 segundos. Corta por la mitad y cada mitad en 4, con el cuchillo mojado y limpio entre corte y corte, sin serrar.",
          "fijate": [
            "Los rellenos, en el centro del rollo: es lo que más práctica pide (Tsuji).",
            "Murota (*Simply Japanese*) deja 1 cm libre en el borde cercano y 2 cm en el lejano, con tan poco arroz que se transparenta el alga, y deja el rollo 1 minuto en la esterilla.",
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
          "como": "Compra: 10 bolsas de tofu frito (*abura-age*), un trozo de jengibre, 20 hojas de shiso y sésamo tostado. Receta de Sakai (*Japanese Home Cooking*): escalda las bolsas 1 minuto para quitarles aceite y cuécelas en 360 ml de dashi con 2 cucharadas de mirin, 2 de soja, 1 de azúcar y 1 de azúcar moreno: 7–8 minutos, se les da la vuelta y otros 7–8, hasta que casi no quede líquido. Deja que se enfríen y ábreles un corte en un extremo; ya cocidas, Sakai las guarda 4–5 días en la nevera. Mezcla el arroz de sushi (para 300 g de arroz crudo) con 2 cucharadas de jengibre picado, el shiso picado y unos 60 g de sésamo, y mete en cada bolsa unos 50 g, abriéndola con cuidado. Se puede hacer la mitad: 5 bolsas, 180 ml de dashi con 1 cucharada de mirin, 1 de soja, ½ de azúcar y ½ de azúcar moreno, y arroz de 150 g de arroz crudo con 1 cucharada de jengibre, 10 hojas de shiso y unos 30 g de sésamo. Tsuji (*Japanese Cooking: A Simple Art*) lo nombra entre los sushis de arroz mezclado (*maze-zushi*).",
          "fijate": [
            "Las bolsas, abiertas sin romperse.",
            "Sin rellenar de más, o se rasgan (Sakai)."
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
          "id": "jp-11-10",
          "t": "*Gari*: jengibre en vinagre",
          "que": "El encurtido de jengibre que se come entre pieza y pieza para limpiar la boca.",
          "como": "Compra 450 g de jengibre joven. Receta de Sakai (*Japanese Home Cooking*): pélalo con una cuchara y córtalo en láminas de unos 2 mm a favor de la fibra. Mézclalo con 1 cucharadita escasa de sal, espera 5 minutos, enjuágalo y escáldalo 1 minuto; escurre y deja enfriar. Calienta 360 ml de dashi de kombu, 240 ml de vinagre de arroz, 130 g de azúcar y 1 cucharadita de sal hasta disolver el azúcar, añade el jengibre y aparta del fuego. Está listo a las 2 horas y Sakai lo guarda en la nevera hasta 1 mes. Se puede hacer la mitad: 225 g de jengibre, ½ cucharadita escasa de sal para salarlo, 180 ml de dashi de kombu, 120 ml de vinagre, 65 g de azúcar y ½ cucharadita de sal. Tsuji (*Japanese Cooking: A Simple Art*) lo hace despacio: sala el jengibre y lo deja un día, lo tiene 7 días en vinagre con agua y azúcar, y lo lamina al servir; calcula unas 2 cucharadas por persona en una comida de sushi.",
          "fijate": [
            "Láminas finas y parejas, cortadas a favor de la fibra.",
            "El color rosado: Sakai lo saca de la punta roja del jengibre joven; Tsuji dice que lo toma solo en el vinagre."
          ],
          "receta": null,
          "tecnicas": [
            "encurtido-rapido",
            "dashi"
          ],
          "coste": "€",
          "seguridad": "En la nevera, en un tarro limpio, y sácalo siempre con un utensilio limpio."
        }
      ],
      "fuentes": [
        "RecipeTin Japan (Yumiko), «Sushi Rolls (Norimaki)» (media hoja, lado brillante abajo, 1 cm libre, 6 piezas, cuchillo húmedo): https://japan.recipetineats.com/sushi-rolls-norimaki/",
        "Kikkoman Food Forum, «Temaki-zushi Hand Rolled Sushi» (3 cucharadas de arroz en triángulo inclinado): https://www.kikkoman.com/en/culture/foodforum/recipe/traditional-38-1.html",
        "Kikkoman, «Temaki Sushi – Salmon and Avocado» (enrollar en cono): https://www.kikkoman.com/en/cookbook/recipe/00007165.html",
        "Kikkoman, «Gunkan Maki Sushi with Prawn & Cucumber» (tiras de 3 × 15 cm, 20 g de arroz): https://www.kikkoman.co.uk/recipes/detail/gunkan-maki-sushi-with-prawn-cucumber-recipe",
        "Sushi Walker, diccionario: «Nikiri Shoyu»: https://sushiwalker.com/en/dictionary/90481/",
        "Kikkoman, «Tamagoyaki (Japanese Sweet Rolled Omelette)», Washoku Lesson: https://www.kikkoman.com/en/cookbook/recipe/00056425.html",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)",
        "Sonoko Sakai, Japanese Home Cooking (Roost Books)",
        "Maori Murota, Simply Japanese"
      ]
    },
    {
      "id": "jp-3",
      "titulo": "Pescado azul pequeño: sardina, boquerón y jurel",
      "objetivo": "Abrir y filetear pescado pequeño, curarlo con sal y vinagre y hacer nigiris de *hikarimono* (pescado de piel plateada).",
      "txt": "Es el pescado más barato y el que más se puede repetir: cada sardina es una práctica de cuchillo. Además, en el sushi este pescado se cura con sal y vinagre, así que aquí se aprende el primer curado. Tsuji (*Japanese Cooking: A Simple Art*) defiende la sardina de temporada: barata y buena con jengibre rallado.",
      "practicas": [
        {
          "id": "jp-3-1",
          "t": "Abrir sardinas a mano",
          "que": "Abrir sardinas en libro y sacar la espina con los dedos (*tebiraki*).",
          "como": "Compra 6 sardinas (unos 400 g) muy frescas. Escama con la punta del cuchillo de la cola a la cabeza, quita la cabeza, abre el vientre y saca las tripas. Mete el pulgar junto a la espina y deslízalo hasta la cola; dobla la espina por la cola y tira de ella. Quita las espinas del vientre con el cuchillo plano. Murota (*Simply Japanese*) escama las sardinas con el pulgar bajo el agua fría y les quita la piel tirando desde la cabeza.",
          "fijate": [
            "Lomos enteros, sin desgarros junto a la espina.",
            "Sin restos de sangre en el centro.",
            "Cada vez tardas menos por sardina.",
            "Al comprar, Tsuji (*Japanese Cooking: A Simple Art*) mira que las agallas estén rojas, los ojos grandes y claros, las escamas firmes y el vientre duro, y que huela a mar."
          ],
          "receta": null,
          "tecnicas": [
            "abrir-boqueron",
            "escamar-eviscerar"
          ],
          "coste": "€",
          "seguridad": "Si es para crudo o curado: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-3-2",
          "t": "Nigiri de sardina curada",
          "que": "El curado largo de sal y vinagre del *Iwashi-zushi* de Mie (MAFF), adaptado a nigiri: la ficha lo prensa en un molde de madera, aunque dice que cada vez se hace más en nigiri.",
          "como": "Con 4 sardinas abiertas: cúbrelas de sal por las dos caras y déjalas en la nevera toda la noche. Enjuágalas en agua fría, sécalas y ponlas en vinagre; la ficha del MAFF no fija el tiempo de vinagre, así que se prueban tiempos distintos y se anotan. Dos opciones para el anisakis: curarlas frescas y congelar después las sardinas ya curadas (−15 °C o menos, al menos 4 días, contando 5 desde que entra en el congelador), descongeladas en la nevera antes de formar; o partir de sardinas ya congeladas y descongeladas. Córtalas a la medida del arroz y forma 8 nigiris con una lámina fina de jengibre encima, como en la ficha, en lugar de wasabi.",
          "fijate": [
            "Carne firme y sin sabor a crudo-lavado.",
            "Sal y vinagre que no tapan la sardina: anota tiempos y prueba otra vez.",
            "Que la lámina cubra el arroz sin colgar de más."
          ],
          "receta": null,
          "tecnicas": [
            "congelar-anisakis",
            "arroz-sushi"
          ],
          "coste": "€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-3-3",
          "t": "Boquerones en sal y vinagre",
          "que": "El mismo curado con un pescado más delicado.",
          "como": "Compra 250 g de boquerones. Ábrelos a mano como las sardinas. Sálalos, enjuágalos y cúbrelos de vinagre; prueba a distintos tiempos y anótalos. Congela los boquerones ya curados (−15 °C o menos, al menos 4 días, contando 5 desde que entra en el congelador) y descongélalos en la nevera; la AESAN admite congelar antes o después de la elaboración, así que también vale congelarlos crudos y curarlos después. Haz 4 nigiris y compara con la sardina.",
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
          "seguridad": "Los boquerones en vinagre están en la lista de la AESAN de preparaciones que hay que congelar antes. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-3-4",
          "t": "Jurel en tres piezas",
          "que": "Primer *sanmai oroshi* (dos lomos y la espina) con un pescado pequeño, y quitar el *zeigo*: la fila de escamas duras del costado.",
          "como": "Compra 2 jureles (unos 500 g). Escama, quita el *zeigo* con la punta del cuchillo desde la cola, corta la cabeza detrás de la aleta pectoral y eviscera. Sácale los dos lomos rozando la espina, quita las espinas del vientre con el cuchillo plano y las del centro con pinzas, de la cola a la cabeza. Pela la piel de la cabeza a la cola. Tsuji (*Japanese Cooking: A Simple Art*) trabaja sobre la tabla humedecida, para que no coja olor ni se peguen las escamas, y escama con trazos cortos de la cola a la cabeza, con cuidado junto a la cabeza y en el vientre, donde la carne se rompe.",
          "fijate": [
            "La espina central sale limpia, casi sin carne.",
            "Al pasar el dedo por el lomo no queda ninguna espina.",
            "La piel sale sin arrancar la capa plateada."
          ],
          "receta": null,
          "tecnicas": [
            "sanmai-oroshi",
            "desespinar-despellejar",
            "escamar-eviscerar"
          ],
          "coste": "€",
          "seguridad": "Si es para crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "sanmai-oroshi"
        },
        {
          "id": "jp-3-5",
          "t": "Nigiri de jurel",
          "que": "Cortar lomos pequeños a la medida y formar con pescado crudo.",
          "como": "Con los lomos de un jurel congelado y descongelado, sin piel: córtalos al bies, a la medida del arroz. Forma 6 nigiris con un punto de wasabi o de jengibre rallado.",
          "fijate": [
            "Láminas de grosor parejo.",
            "El pescado cubre el arroz de punta a punta.",
            "Tsuji (*Japanese Cooking: A Simple Art*) corta las láminas de nigiri de unos ½ cm, con la hoja un poco inclinada."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri",
            "congelar-anisakis"
          ],
          "coste": "€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        }
      ],
      "fuentes": [
        "Kikkoman, «Sardine – butterflying»: https://www.kikkoman.com/en/cookbook/basic/seafood/sardine.html",
        "Kikkoman, «Horse mackerel – filleting» (escamas, zeigo, tres piezas, espinas): https://www.kikkoman.com/en/cookbook/basic/seafood/aji.html",
        "Nippon.com, «Japanese Seafood Culture: How to Fillet a Horse Mackerel» (Nippon Sabakeru Project): https://www.nippon.com/en/guide-to-japan/gu021001/japanese-seafood-culture-how-to-fillet-a-horse-mackerel.html",
        "MAFF (Ministerio de Agricultura de Japón), «Iwashi Sushi», Mie: https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/4422/index.html",
        "Sushi Walker, «Sushi Basics Part 3 — Hikarimono (Silver-Skinned Fish)» (sal, reposo y luego vinagre): https://sushiwalker.com/en/feature/7696",
        "AESAN, campaña «Anisakis» (preparaciones que hay que congelar: boquerones en vinagre, marinados, salazones, cefalópodos): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "AESAN, «Intoxicación por histamina en los alimentos» (mantener por debajo de 4 °C): https://www.aesan.gob.es/dam/jcr:cc7bfc22-0882-4155-a610-b7eda189f400/250917_Intoxicaci%C3%B3n%20por%20histamina%20en%20los%20alimentos.pdf",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)",
        "Maori Murota, Simply Japanese"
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
          "como": "Compra 1 caballa de unos 400 g. Escama con pasadas ligeras hacia la cabeza, corta la cabeza con un corte inclinado bajo la aleta pectoral, abre el vientre sin pinchar las tripas y raspa bien la sangre junto a la espina. Sácale un lomo cortando por el vientre y por el lomo con pasadas largas, rozando la espina; luego el otro. Quita las espinas del vientre pegado a ellas. Tsuji (*Japanese Cooking: A Simple Art*) recomienda la caballa para empezar con el *sanmai oroshi*: es alargada pero de lomos gruesos, que salen rápido y dejan poca carne en la espina. Bjerrum (*Robata*) la prefiere en septiembre y octubre y la evita en febrero y marzo, cuando desova (hemisferio norte).",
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
          "como": "Con los dos lomos frescos, sin congelar (unos 180 g): cúbrelos de sal por las dos caras, una capa generosa (RecipeTin Japan usó unos 19 g para 180 g), sobre una rejilla y 1 hora a la nevera. Enjuágalos rápido, sécalos y cúbrelos de vinagre de arroz (unos 250 ml) en la nevera: RecipeTin Japan los deja 2 horas; el mínimo que encontró son 15 minutos y algunas recetas llegan a 3 horas. Con más tiempo se blanquean y se ponen más firmes. Saca las espinas del centro con pinzas y pela la piel fina de la cabeza a la cola. Después, congela el *shime saba* ya hecho (−15 °C o menos, al menos 4 días, contando 5 desde que entra en el congelador) y descongélalo en la nevera antes de cortarlo. Otros tiempos de los libros: Tsuji (*Japanese Cooking: A Simple Art*) sala 3–4 horas y la deja solo 10 minutos en vinagre con algo de agua, azúcar y soja clara, tapada con kombu; Anderson (*JapanEasy*) sala 2–4 horas y deja en vinagre de 2 a 8; Hachisu (*Japan: The Cookbook*) usa menos sal y 12 horas de vinagre con mirin; Bjerrum (*Robata*), 20 minutos de sal y, de vinagre, 20 min a temperatura ambiente o 30 en la nevera según Bjerrum; aquí, siempre en la nevera.",
          "fijate": [
            "Corte transversal: borde blanco y centro rosado; cuánto blanco, según el tiempo de vinagre.",
            "La piel fina sale entera y deja el dibujo plateado.",
            "Anota sal y tiempos; cambia una sola cosa cada vez.",
            "Bjerrum saca las espinas después del curado, cuando se han ablandado, y deja reposar los lomos 3 horas, en la nevera, por debajo de 4 °C, antes de pelarlos para conservar más dibujo plateado; pela desde la parte más ancha, de un tirón."
          ],
          "receta": null,
          "tecnicas": [
            "congelar-anisakis",
            "desespinar-despellejar"
          ],
          "coste": "€",
          "seguridad": "RecipeTin Japan dice que no se use caballa descongelada, pero que vale curarla fresca y congelarla después; la AESAN admite congelar «antes o después de su elaboración». Por eso se congela el *shime saba* ya curado. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        },
        {
          "id": "jp-4-3",
          "t": "Nigiri de *shime saba*",
          "que": "Cortar en diagonal un lomo curado y formar.",
          "como": "Corta el lomo curado con la hoja inclinada 45° o más para sacar piezas anchas, de unos 3 cm. Forma 6 nigiris.",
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
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-4-4",
          "t": "*Shime saba* con soplete (*aburi*)",
          "que": "Primer contacto con el soplete sobre una piel grasa.",
          "como": "Con 3 nigiris de *shime saba* sobre una bandeja de metal: pasa el soplete a unos centímetros de la piel, siempre en movimiento, hasta que tueste a manchas. Compara con los que no llevan soplete.",
          "fijate": [
            "La piel tostada a manchas, el arroz sin quemar.",
            "Por dentro sigue crudo y frío."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": "El soplete solo dora la superficie. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-4-5",
          "t": "*Battera*: caballa prensada",
          "que": "El sushi prensado de Osaka (*oshizushi*) con *shime saba*: se monta en un molde y se corta en piezas.",
          "como": "Con 1 lomo de *shime saba* ya congelado y descongelado (práctica «*Shime saba*» de esta etapa). Para un bloque de unos 15 × 5 × 4 cm, Tsuji (*Japanese Cooking: A Simple Art*) usa un lomo de caballa y unas 2 tazas de arroz de sushi. Molde: el de madera (*oshiwaku*) o, como propone Tsuji, uno de base desmontable; Anderson (*JapanEasy*) usa un recipiente rectangular forrado de film y una tapa o un cartón envuelto en film que entre justo. Corta el lomo en horizontal en láminas de grosor parejo y luego en tiras en diagonal de unos 4 cm. Forra el fondo del molde con papel (Tsuji usa hoja de aspidistra o papel encerado), coloca el pescado con la piel hacia abajo cubriendo todo el fondo y rellena los huecos con recortes. Unta una capa muy fina de wasabi, llena de arroz hasta que sobresalga unos ¾ cm y apriétalo con las manos mojadas en *tezu* para que no queden huecos. Moja la tapa, ponla y aprieta fuerte y parejo. Desmolda, da la vuelta y quita el papel. Opcional, como en la ficha de *battera* de Osaka del MAFF: cubre el bloque con *shiroita kombu* (lámina fina de kombu) humedecido en vinagre. Corta piezas de 2,5 cm con el cuchillo mojado.",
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
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira. La *battera* se come en las 2 horas siguientes a montarla. Histamina (AESAN): el pescado azul (sardina, boquerón, caballa) tiene que estar siempre por debajo de 4 °C desde la compra; la histamina ya formada no se elimina ni cocinando ni congelando."
        }
      ],
      "fuentes": [
        "Escuela Tsuji, «Mackerel – Cleaning»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/fish/mackerel/saba1.htm",
        "Escuela Tsuji, «Mackerel – Two Piece Filleting (Nimai-oroshi)»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/fish/mackerel/saba2.htm",
        "Escuela Tsuji, «Mackerel – Three Piece Filleting (Sanmai-oroshi) and Salting»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/fish/mackerel/saba3.htm",
        "RecipeTin Japan (Yumiko), «Shime Saba (Cured Mackerel)» (sal 1 h, vinagre 2 h; 19 g de sal para 180 g; en los comentarios: no usar caballa descongelada, sí congelar el shime saba ya hecho): https://japan.recipetineats.com/shime-saba-cured-mackerel/",
        "AESAN, campaña «Anisakis» (congelar «antes o después de su elaboración»): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "RecipeTin Japan (Yumiko), «Seared Salmon Nigiri (Aburi Salmon)» (15 g de arroz por pieza, formado paso a paso, soplete): https://japan.recipetineats.com/seared-salmon-nigiri-aburi-salmon/",
        "AESAN, «Anisakiasis» (sept. 2025; congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador): https://www.aesan.gob.es/dam/jcr:109a8d44-7248-4c62-837f-5b99b798b751/250917_Anisakiasis.pdf",
        "AESAN, «Intoxicación por histamina en los alimentos» (mantener por debajo de 4 °C): https://www.aesan.gob.es/dam/jcr:cc7bfc22-0882-4155-a610-b7eda189f400/250917_Intoxicaci%C3%B3n%20por%20histamina%20en%20los%20alimentos.pdf",
        "MAFF (Ministerio de Agricultura de Japón), «Battera», Osaka (shiroita kombu humedecido en vinagre sobre la caballa): https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/1896/index.html",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)",
        "Tim Anderson, JapanEasy (Hardie Grant)",
        "Nancy Singleton Hachisu, Japan: The Cookbook (Phaidon)",
        "Silla Bjerrum, Robata"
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
          "como": "Compra 1 dorada de unos 400–500 g. Escama dentro de una bolsa o bajo el agua, eviscera, raspa la sangre de la espina, lava una sola vez y seca. Corta la cabeza, sácale los dos lomos por el vientre y por el lomo rozando la espina. Quita las espinas del vientre. La cabeza y la espina, para caldo. Tsuji (*Japanese Cooking: A Simple Art*), antes de cortar la cabeza, quita el hueso que sujeta cada opérculo, para poder dividir después cada lomo en dos; corta tirando de la hoja, sin serrar ni forzar, y deja la espina con algo de carne: para sashimi se usa solo lo mejor del lomo.",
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
          "seguridad": "Si es para crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "sanmai-oroshi"
        },
        {
          "id": "jp-5-2",
          "t": "*Sakudori*: preparar los bloques",
          "que": "Convertir cada lomo en bloques rectangulares sin piel ni espinas: el de lomo alto (*se-saku*) y el de ventresca (*hara-saku*).",
          "como": "Con los dos lomos de la dorada: corta a lo largo por la línea central para separar el lomo alto de la ventresca, quitando la tira de espinas del centro. Quita la piel con el cuchillo casi plano y quieto, tirando de la piel. Recorta los bordes finos hasta tener bloques de grosor parejo. Los recortes, para un tartar o una sopa. Tsuji (*Japanese Cooking: A Simple Art*) palpa el lomo para encontrar las espinas y quita con ellas una tira muy fina; las del vientre, de una sola pasada por debajo. Al dividir por la línea central, donde el lomo se estrecha corta en ángulo para que las piezas tengan el mismo ancho. Para pelar (*soto-biki*): el lomo con la piel abajo sobre la tabla húmeda y la cola hacia ti; un corte junto a la cola hasta la piel y, sujetándola, tira de la piel hacia un lado mientras la hoja, un poco inclinada, avanza hacia el otro rozándola. Se puede filetear unas horas antes y guardar envuelto en un paño en la nevera, pero se pela y se corta justo antes de servir.",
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
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "sakudori"
        },
        {
          "id": "jp-5-3",
          "t": "*Hira-zukuri* y *sogi-zukuri*",
          "que": "Los dos cortes básicos: lonchas rectas (*hira-zukuri*) y finas al bies (*sogi-zukuri*).",
          "como": "Con los bloques de la dorada, bien fríos: haz unas lonchas rectas (*hira-zukuri*) tirando del talón a la punta de una vez. RecipeTin Japan da 7–10 mm para el atún y el pescado blando; para el pescado blanco y firme, como la dorada, recomienda cortar más fino, en *sogi-zukuri*. Así que, luego, con la hoja inclinada, lonchas más finas al bies. Prueba las dos y compara la textura. Tsuji (*Japanese Cooking: A Simple Art*) da 1 cm como grosor normal del *hira-zukuri*: hasta ½ cm en pescado firme y hasta 1,5 cm en el blando. Pone el lomo con la parte fina hacia sí, empieza a cortar por la derecha y desliza cada loncha con la punta para dejarlas en fila, como fichas de dominó caídas; de vez en cuando pasa un paño húmedo por la hoja.",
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
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "hira-sogi"
        },
        {
          "id": "jp-5-4",
          "t": "Nigiri de dorada y de lubina",
          "que": "Cortar láminas para nigiri y comparar dos pescados blancos.",
          "como": "Repite la etapa con 1 lubina de unos 400–500 g. Con un bloque de cada pescado, corta láminas al bies de unos 5 mm y 12–15 g y forma 4 nigiris de cada uno. Cómelos uno tras otro. Tsuji (*Japanese Cooking: A Simple Art*) corta las láminas de nigiri de unos ½ cm (¾ cm en el atún).",
          "fijate": [
            "Láminas de 12–15 g que cubren el arroz.",
            "La diferencia de textura y grasa entre los dos."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri",
            "arroz-sushi"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis.",
          "dibujo": "nigiri"
        },
        {
          "id": "jp-5-5",
          "t": "*Usu-zukuri*: láminas transparentes",
          "que": "El corte más fino, para pescado blanco firme, servido en roseta con ponzu.",
          "como": "Con 150 g de bloque de dorada o lubina, congelado y descongelado, sin piel y muy frío. Según Tsuji (*Japanese Cooking: A Simple Art*): el bloque con la parte gruesa lejos de ti; la hoja inclinada hasta quedar casi plana, con el filo muy tumbado; empieza por la izquierda del bloque y corta a través de la fibra láminas que no pasen de ¼ cm: cuanto más firme el pescado, más finas. Pasa cada lámina al plato frío según la cortas y ve montando la roseta: que cada una cubra un poco la anterior, y la punta de los dedos evita que se doble. Sírvelo con ponzu, cebolleta picada y daikon rallado con guindilla. Tsuji lo compara con el revés en los deportes de raqueta y calcula unos 300 g para dos en una fuente de 20–25 cm.",
          "fijate": [
            "Se ve el plato a través de la lámina.",
            "Láminas enteras, sin dobleces.",
            "El mismo pescado sabe distinto en lámina fina que en loncha gruesa (Tsuji): compáralo con el *hira-zukuri*."
          ],
          "receta": "ponzu-casera",
          "tecnicas": [
            "sashimi-zukuri",
            "empujar-tirar"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-11-4",
          "t": "Wasabi fresco rallado (opcional: la raíz es cara)",
          "que": "Rallar la raíz de wasabi en el rallador de piel de tiburón.",
          "como": "Compra: 1 raíz de wasabi fresco y, si se puede, un rallador de piel de tiburón (*samekawa oroshi*). Ralla la raíz despacio, con suavidad y en círculos: así sale fina, aromática y cremosa (Kikkoman Food Forum, «Grating»). Ralla poco cada vez y compara, en los nigiris de dorada o lubina, con el wasabi de tubo. Es opcional: la raíz es cara.",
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
        "RecipeTin Japan (Yumiko), «Sashimi» (hirazukuri 7–10 mm, sogigiri a 45°, usuzukuri, tsuma de daikon): https://japan.recipetineats.com/sashimi-sliced-raw-fish/",
        "Sushi Walker, diccionario: *saku* y *sakudori*: https://sushiwalker.com/en/dictionary/91010/",
        "Escuela Tsuji, «Mackerel – Three Piece Filleting (Sanmai-oroshi) and Salting»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/fish/mackerel/saba3.htm",
        "AESAN, «Anisakiasis» (sept. 2025; congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador): https://www.aesan.gob.es/dam/jcr:109a8d44-7248-4c62-837f-5b99b798b751/250917_Anisakiasis.pdf",
        "Kikkoman Food Forum, «Fundamentals 101: Grating» (wasabi en piel de tiburón, en círculos): https://www.kikkoman.com/en/culture/foodforum/fundamentals-101/38-2_grating.html",
        "Técnicas de esta web: «Filetear pescado redondo», «Desespinar y quitar la piel», «Cortes de sashimi».",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)"
      ]
    },
    {
      "id": "jp-6",
      "titulo": "*Katsuramuki*, *ken* y *tsuma*",
      "objetivo": "Pelar daikon en una lámina continua y fina (*katsuramuki*) y cortarla en hilos (*ken*) para acompañar el sashimi.",
      "txt": "Es la prueba de cuchillo clásica de las escuelas japonesas y no gasta pescado: puede practicarse desde la primera etapa, a ratos. Va aquí porque es cuando hace falta: el *ken* es el *tsuma* (guarnición) del sashimi de la etapa anterior. Tsuji (*Japanese Cooking: A Simple Art*) cuenta que en su escuela se juzga la mano de los alumnos nuevos por cómo sacan esta lámina.",
      "practicas": [
        {
          "id": "jp-6-1",
          "t": "*Katsuramuki* con pepino",
          "que": "El gesto del *katsuramuki* con una verdura más corta y blanda.",
          "como": "Compra 2 pepinos (unos 600 g). Corta tramos de unos 8 cm. Sujeta el tramo con una mano y apoya la hoja; mueve el cuchillo arriba y abajo en pasadas cortas mientras la otra mano gira la pieza hacia el filo, con el pulgar sobre la lámina para controlar el grosor.",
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
          "seguridad": "",
          "dibujo": "katsuramuki"
        },
        {
          "id": "jp-6-2",
          "t": "*Katsuramuki* con daikon",
          "que": "La lámina continua y casi transparente.",
          "como": "Compra 1 daikon (unos 1.000 g) con la piel tersa. Corta un tramo de unos 10 cm, pélalo en redondo y saca la lámina con pasadas largas, el pulgar recto sobre ella. Como referencia de grosor, la máquina de *katsuramuki* Peel S de Chiba saca láminas de 0,5 mm (ficha de Korin); a mano, lo primero es que el grosor sea parejo. Lo que no salga bien, a un guiso o a un encurtido. Tsuji (*Japanese Cooking: A Simple Art*) usa un cuchillo de verduras (mejor *usuba*), con el índice doblado sobre el lomo de la hoja y el pulgar junto al filo para guiar; se trabaja en el aire, no sobre la tabla, con un vaivén constante: se gira el daikon contra la hoja; no se empuja la hoja.",
          "fijate": [
            "Se ve la hoja del cuchillo a través de la lámina.",
            "Cada semana, la lámina un poco más larga sin romper."
          ],
          "receta": null,
          "tecnicas": [
            "katsuramuki"
          ],
          "coste": "€",
          "seguridad": "",
          "dibujo": "katsuramuki"
        },
        {
          "id": "jp-6-3",
          "t": "*Ken* de daikon",
          "que": "Cortar la lámina en hilos finísimos y dejarlos tersos.",
          "como": "Corta la lámina en tramos de 10 cm, apílalos y córtalos en hilos tan finos como puedas: RecipeTin Japan da unos 0,5 mm como grosor típico del *ken* y 1–2 mm para casa. Pásalos a agua helada unos minutos, coge una porción con los palillos y escúrrela muy bien con la mano. Tsuji (*Japanese Cooking: A Simple Art*) corta la lámina en tramos de unos 20 cm antes de apilarla y refresca los hilos en agua fría con unos cubitos.",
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
          "como": "Compra: 1 dorada de 400–500 g (o usa 150 g de bloque que quede de la etapa anterior). Sácale los lomos y los bloques como en la etapa «Pescado blanco»; con 150 g de bloque (congelado y descongelado) y el *ken*: monta una montañita de *ken* en un tercio del plato, apoya contra ella un número impar de lonchas de *hira-zukuri* y añade una hoja de shiso y wasabi. Tsuji (*Japanese Cooking: A Simple Art*) pone cinco o seis lonchas de 1 cm por ración, como fichas de dominó caídas contra el lecho de *ken*, con un cono de wasabi y brotes u hoja de shiso, en un plato ya frío, y sirve el sashimi al principio de la comida.",
          "fijate": [
            "Altura y espacio vacío alrededor.",
            "El *ken* recoge la humedad: el pescado sigue seco y frío."
          ],
          "receta": null,
          "tecnicas": [
            "emplatado-japones",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        }
      ],
      "fuentes": [
        "Escuela Tsuji, «Cutting Daikon Radish – Katsuramuki Technique»: https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/vegetables/katsuramuki/katu.htm",
        "Escuela Tsuji, «Decorative Vegetables – Daikon Radish Shreds» (ken a partir de la lámina): https://tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/decorative/radish/tateken.htm",
        "Escuela Tsuji, «Julienne» (sengiri de daikon): https://www.tsuji.ac.jp/hp/gihou/Basic_Techniques/japan/vegetables/julienne/sen.htm",
        "RecipeTin Japan (Yumiko), «Sashimi» (hirazukuri 7–10 mm, sogigiri a 45°, usuzukuri, tsuma de daikon de unos 0,5 mm y 1–2 mm en casa): https://japan.recipetineats.com/sashimi-sliced-raw-fish/",
        "Korin, «Chiba Peel S Turning Slicer» (láminas de 0,5 mm): https://www.korin.com/Peel-S-Turning-Slicer-Cuts-Thin-Sheets-6-case-11-L-x-9-5-W-x-6-5-H-Made-in-Japan",
        "Técnica de esta web: «Katsuramuki».",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)"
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
          "como": "Compra: 1 dorada de 400–500 g; escama bien, sácale los dos lomos y quítales las espinas, dejando la piel (un lomo para esta práctica y el otro para la siguiente); congélalos y descongélalos en la nevera. Con un lomo de dorada con piel y sin espinas: prepara antes un bol con agua y hielo. Pon el lomo con la piel hacia arriba en una tabla inclinada, cúbrelo con un paño o papel y vierte agua hirviendo por toda la piel hasta que se encoja. Enseguida al agua con hielo hasta enfriar y sécalo muy bien. Corta en *hira-zukuri* o en láminas para nigiri. Tsuji (*Japanese Cooking: A Simple Art*) cubre la piel con una gasa doble, vierte el agua hirviendo, quita la gasa y mete el lomo 30 segundos en agua fría moviéndolo suave; insiste en no saltarse el agua fría, porque si no la carne se cuece un poco.",
          "fijate": [
            "Piel encogida y tierna; la carne, cruda y fría.",
            "El hielo listo antes de empezar.",
            "No lo dejes de más en el agua: la piel se empapa."
          ],
          "receta": null,
          "tecnicas": [
            "blanquear-choque",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "El agua hirviendo solo toca la piel. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-7-2",
          "t": "Dorada *aburi*",
          "que": "Tostar la piel con soplete sobre el nigiri ya formado.",
          "como": "Compra: nada, si queda el otro lomo de la práctica anterior; si no, 1 dorada de 400–500 g, escamada y en lomos con piel. Con el otro lomo de la dorada, con piel: corta láminas, forma 6 nigiris con la piel hacia arriba y ponlos en una bandeja de metal. Soplete a unos centímetros, siempre en movimiento, hasta que la piel tueste a manchas. Unas escamas de sal y unas gotas de limón.",
          "fijate": [
            "La piel tostada, el arroz sin quemar.",
            "Por dentro, crudo."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "El soplete solo dora la superficie. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-7-3",
          "t": "Palometa roja *yubiki*",
          "que": "La misma técnica con un pescado graso de piel roja.",
          "como": "Sigue la receta «Nigiris de palometa roja, yubiki» a escala: medio lomo con piel (unos 150 g) da para 8–10 nigiris.",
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
          "seguridad": "El agua hirviendo solo toca la piel. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-7-4",
          "t": "Palometa roja *aburi*",
          "que": "El soplete con el pescado para el que más se usa.",
          "como": "Sigue la receta «Nigiris de palometa roja, aburi» a escala: unos 150 g de lomo con piel. Si te sobra pescado del *yubiki*, haz mitad y mitad y compáralos en el mismo plato.",
          "fijate": [
            "La grasa brilla y burbujea en la piel.",
            "Comerlo al momento, aún templado."
          ],
          "receta": "palometa-nigiri-aburi",
          "tecnicas": [
            "sashimi-zukuri"
          ],
          "coste": "€€€",
          "seguridad": "El soplete solo dora la superficie. Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        }
      ],
      "fuentes": [
        "Sushi Walker, diccionario: *matsukawa-zukuri*: https://sushiwalker.com/en/dictionary/90478/",
        "Sushi Walker, diccionario: *kawashimo-zukuri*: https://sushiwalker.com/en/dictionary/90596/",
        "Kikkoman Food Forum, «Fundamentals 101: Shimofuri» (escaldar la piel del kinmedai y cortar en hielo): https://www.kikkoman.com/en/culture/foodforum/fundamentals-101/36-4.html",
        "RecipeTin Japan (Yumiko), «Seared Salmon Nigiri (Aburi Salmon)» (15 g de arroz por pieza, formado paso a paso, soplete): https://japan.recipetineats.com/seared-salmon-nigiri-aburi-salmon/",
        "AESAN, «Anisakiasis» (sept. 2025; congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador): https://www.aesan.gob.es/dam/jcr:109a8d44-7248-4c62-837f-5b99b798b751/250917_Anisakiasis.pdf",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)"
      ]
    },
    {
      "id": "jp-8",
      "titulo": "Curados suaves: sal, *kobujime* y *zuke*",
      "objetivo": "Salar con suavidad el pescado blanco para crudo y curarlo en alga kombu (*kobujime*) y en soja (*zuke*) controlando el tiempo.",
      "txt": "Tras la sal y el vinagre del pescado azul, estos curados son más suaves: dan sabor y firmeza al pescado blanco. Van después de la piel porque piden bloques bien preparados y saber cortar.",
      "practicas": [
        {
          "id": "jp-8-1",
          "t": "*Kobujime* de dorada: unas horas o una noche",
          "que": "Prensar el pescado entre láminas de kombu y ver cómo cambia con el tiempo.",
          "como": "Compra: 1 dorada de 400–500 g y 20 g de kombu. Sácale los lomos y los bloques como en la etapa «Pescado blanco», congélalos y descongélalos en la nevera. Con 2 bloques (unos 200 g): córtalos en láminas finas y échales un poco de sal, como en el *sawara no kobujime* de Ishikawa (MAFF). Pasa por una cara del kombu un paño humedecido en vinagre (la ficha de Toyama del MAFF usa vinagre; la de Ishikawa, sake y vinagre), pon el pescado entre las láminas, envuelve apretado en film y a la nevera con un poco de peso. El MAFF lo deja una noche y dice que, si la pieza es fina, está en 2–3 horas: saca la mitad a las 2–3 horas y la otra a la mañana siguiente, y compáralas. Sakai (*Japanese Home Cooking*) lo hace de otra manera: sala las láminas con un 1,5 % de su peso 15 minutos sobre la tabla y las seca; ablanda antes el kombu 1 hora en agua con vinagre, azúcar y sal, y deja el pescado 3–4 horas.",
          "fijate": [
            "Con más tiempo, más sabor de kombu y carne más firme.",
            "Superficie algo pegajosa: es del kombu, normal."
          ],
          "receta": null,
          "tecnicas": [
            "umami",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-2",
          "t": "Nigiri de palometa *kobujime*",
          "que": "El *kobujime* con un pescado graso.",
          "como": "Sigue la receta «Nigiris de palometa roja, kobujime» a escala: 150 g de lomo sin piel, salado ligeramente y unas 3 horas en kombu. Forma 8–10 nigiris y sírvelos con muy poca soja.",
          "fijate": [
            "La grasa de la palometa frente a la dorada.",
            "El MAFF (Toyama) lo deja una noche y avisa de que el tiempo cambia el sabor y la firmeza: anota las horas."
          ],
          "receta": "palometa-nigiri-kobujime",
          "tecnicas": [
            "sashimi-zukuri",
            "arroz-sushi"
          ],
          "coste": "€€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-3",
          "t": "*Zuke* de lubina en soja",
          "que": "Sumergir el pescado en soja para que se impregne y se afirme un poco.",
          "como": "Con 150 g de bloque de lubina (congelado y descongelado): corta las láminas para nigiri. Marinada de RecipeTin Japan (*maguro no zuke-don*): 3 cucharadas de salsa de soja, 2 de sake y 1 de mirin. Sumerge las láminas en la nevera. RecipeTin Japan, con atún en láminas, pide un mínimo de 10–15 minutos y no más de 30, porque se sala de más; con lubina, empieza por los 10 minutos y anota los minutos de cada prueba. Forma 6 nigiris sin soja aparte.",
          "fijate": [
            "El color de la soja solo en el borde o hasta el centro.",
            "Pasado de tiempo, demasiado salado (RecipeTin Japan)."
          ],
          "receta": null,
          "tecnicas": [
            "zuke",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu, la soja y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-4",
          "t": "Salar para crudo: *kami-jio* y *tate-jio*",
          "que": "Dos salados suaves de Tsuji para el pescado blanco que se come crudo.",
          "como": "Con 2 bloques de lubina o dorada (unos 200 g), congelados y descongelados. *Kami-jio*, salado a través de papel: echa una capa normal de sal en la tabla, pon una hoja de papel absorbente, el bloque, otra hoja, y sala el papel de arriba; déjalo 40–60 minutos en la nevera. *Tate-jio*, en agua como la del mar (Tsuji, en *Japanese Cooking: A Simple Art*, da un 3,5 %: 2 cucharadas de sal por litro, con un trozo de kombu de 8 cm si se quiere): el pescado dentro 20–30 minutos como mucho, y luego bien seco. Corta los dos en *hira-zukuri* y compáralos con un bloque sin salar.",
          "fijate": [
            "A través del papel, el pescado toma solo un fondo de sal.",
            "El pescado de la salmuera, bien seco antes de cortarlo."
          ],
          "receta": null,
          "tecnicas": [
            "salar-antelacion",
            "salmuera",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-8-5",
          "t": "*Kobujime* corto de lubina",
          "que": "Un *kobujime* de solo 3 horas, después de una salmuera breve, como lo hace Tsuji.",
          "como": "Con 150 g de lomo de lubina con piel, congelado y descongelado, y un trozo de kombu. Tsuji (*Japanese Cooking: A Simple Art*), con *kisu* (y dice que vale la lubina): 10 minutos en agua con sal (1 cucharadita por taza) y un cuadrado de kombu; luego, envuelto en kombu humedecido como en «*Kobujime* de dorada», 3 horas en la nevera. Quita la piel y córtalo en *hira-zukuri* (etapa «Pescado blanco») o en hilos, con el corte de «Calamar en hilos (*ika sōmen*)» (etapa «Calamar, sepia y pulpo»). Tsuji lo sirve en hilos, en un montoncito con tiras finas de pepino, cebolleta en diagonal y soja con wasabi.",
          "fijate": [
            "Compáralo con el *kobujime* de dorada de una noche: menos tiempo, menos sabor de kombu.",
            "Lomo bien seco al sacarlo de la salmuera, antes de envolverlo."
          ],
          "receta": null,
          "tecnicas": [
            "umami",
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        }
      ],
      "fuentes": [
        "MAFF, «Kobujime», Traditional Foods in Japan (Toyama: kombu untado con vinagre, una noche): https://www.maff.go.jp/e/policies/market/dento_syoku/menu/kobu_zime.html",
        "MAFF, «Kobujime», Our Regional Cuisines (Toyama: paño con agua y vinagre, una noche; «if it is thin, it will be ready in 2 to 3 hours»): https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/3639/index.html",
        "MAFF, «Sawara no kobujime», Our Regional Cuisines (Ishikawa: láminas finas con un poco de sal; kombu con sake y vinagre): https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/953/index.html",
        "RecipeTin Japan (Yumiko), «Maguro no Zuke-don (Marinated Tuna on Rice)» (soja, sake y mirin; 10–15 min, no más de 30): https://japan.recipetineats.com/maguro-no-zuke-don-marinated-tuna-on-rice/",
        "Ficha de esta web: «Nigiris de palometa roja, kobujime» (MAFF y Cooking with Dog).",
        "Técnica de esta web: «Curar en miso o en soja».",
        "AESAN, «Anisakiasis» (sept. 2025; congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador): https://www.aesan.gob.es/dam/jcr:109a8d44-7248-4c62-837f-5b99b798b751/250917_Anisakiasis.pdf",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)",
        "Sonoko Sakai, Japanese Home Cooking (Roost Books)"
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
          "como": "Compra 1 calamar de unos 300 g. Tira de la cabeza sin romper las tripas, saca la pluma, quita las aletas y pela la piel de lado, no a lo largo, con papel seco para que no resbale. Quita también la membrana fina de dentro. Ábrelo en una lámina.",
          "fijate": [
            "Sin restos de piel: la piel endurece el sashimi.",
            "La lámina blanca, entera."
          ],
          "receta": null,
          "tecnicas": [
            "limpiar-calamar"
          ],
          "coste": "€€",
          "seguridad": "Si es para crudo: Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralos ya congelados; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-9-2",
          "t": "Calamar en hilos (*ika sōmen*)",
          "que": "El corte en hilos (*ito-zukuri*) con la punta del cuchillo.",
          "como": "Con la lámina de calamar congelada y descongelada, seca con papel: córtala en láminas finas y luego en hilos finos, tirando de una vez con la punta. Sírvelos en un cuenco con jengibre rallado y soja. Tsuji (*Japanese Cooking: A Simple Art*) da como medida unos ¼ cm de ancho y 6–7 cm de largo, cortando en ángulo con la punta, y sirve los hilos en un montoncito.",
          "fijate": [
            "Hilos iguales, que no se pegan entre sí.",
            "Prueba a cortar a lo largo y a lo ancho: cambia la masticación."
          ],
          "receta": null,
          "tecnicas": [
            "sashimi-zukuri"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralos ya congelados; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-9-3",
          "t": "Nigiri de sepia con *kanoko-giri*",
          "que": "Rayar la superficie en rombos para romper la fibra dura.",
          "como": "Compra 1 sepia de unos 400 g, límpiala como el calamar y saca un bloque del manto. Tras congelarlo y descongelarlo, corta láminas para nigiri y haz cortes paralelos poco profundos en diagonal y luego en la otra dirección, en rombo. Forma 6 nigiris. En su receta de calamar a la parrilla, Tsuji (*Japanese Cooking: A Simple Art*) raya la cara exterior, la lisa, a ¼ cm de profundidad y cada ½ cm, con los cortes inclinados y no rectos; aquí se toma esa medida para la sepia.",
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
          "seguridad": "Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralos ya congelados; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-9-4",
          "t": "*Chirashi* de Tokio con sepia en piña",
          "que": "Arroz de sushi en un recipiente con el pescado y los acompañamientos esparcidos encima: no hay que formar.",
          "como": "Receta de Tsuji (*Japanese Cooking: A Simple Art*); para 4 usa 5 tazas de arroz de sushi, 12 shiitake secas, 4 gambas, 4 trozos de calamar de 8 cm y 225 g de pescado crudo. Para una persona, la cuarta parte: 1¼ tazas de arroz de sushi, 3 shiitake, 1 gamba, 1 trozo de calamar (aquí, sepia) de 8 cm y unos 55 g de pescado crudo. Cuece las shiitake rehidratadas 15 minutos en dashi con soja, mirin y sake; pica algunas y mézclalas con el arroz frío. Reparte el arroz sin apretar en un recipiente bajo y cúbrelo con hilos de tortilla fina. Encima, esparce mitades de shiitake, gambas cocidas abiertas, tirabeques escaldados, láminas del pescado de las etapas anteriores (congelado y descongelado) y la sepia. Para la sepia (Tsuji usa calamar): raya la cara lisa en diagonal cada ½ cm, córtala en tiras de 4 cm y escáldala 10–30 segundos, según el grosor, para que se rice como una piña (*matsukasa*); luego, a agua fría. En una esquina, wasabi y jengibre en vinagre.",
          "fijate": [
            "Cada cosa a la vista, sin amontonar.",
            "La sepia, rizada pero tierna: Tsuji avisa de que, cuanto más calor recibe, más gomosa queda.",
            "Murota (*Simply Japanese*) sala ligeramente el pescado blanco 30–60 minutos en la nevera y lo seca antes de cortarlo."
          ],
          "receta": null,
          "tecnicas": [
            "arroz-sushi",
            "limpiar-calamar",
            "blanquear-choque",
            "dashi"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): el calamar y la sepia también pueden llevarlo. Para comerlos crudos, en casa, congélalos a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralos ya congelados; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis. El escaldado de 10–30 segundos no basta: la sepia tiene que haber estado congelada. El arroz de sushi, como mucho 2 horas a temperatura ambiente (AESAN, *Bacillus cereus*); lo que sobre, se tira."
        },
        {
          "id": "jp-11-7",
          "t": "Pulpo: masajear con sal y cocer",
          "que": "Limpiar el pulpo con sal y cocerlo poco, para láminas de nigiri.",
          "como": "Compra: 1 pulpo de 1 kg, congelado. Descongélalo en la nevera. Separa los tentáculos de la cabeza, vacía la cabeza, quita los ojos y el pico. Masajéalo con unos 45 g de sal, también por dentro de las ventosas, hasta que la piel deje de estar viscosa, y enjuágalo bien. Golpea los tentáculos con un rodillo para ablandarlos. En agua hirviendo con un par de pizcas de sal, mete primero las puntas unos 30 segundos y luego todo, alrededor de 1 minuto (RecipeTin Japan, para tentáculos de unos 2,5 cm de grosor). Cuélgalo para que enfríe y córtalo en láminas finas para nigiri. Tsuji (*Japanese Cooking: A Simple Art*) usa otro método, para un pulpo de unos 675 g: lo amasa unos 5 minutos con daikon rallado (o con sal), lo mete colgado de la cabeza en agua hirviendo con sal y 1 cucharada de soja para que los tentáculos se enrosquen, lo cuece 5–6 minutos a fuego medio y lo deja enfriar colgado, porque enfriarlo despacio lo deja tierno.",
          "fijate": [
            "Sin babas al tacto antes de cocerlo.",
            "Las puntas se enroscan al entrar en el agua.",
            "Tierno al morder, no gomoso: anota tiempo y grosor."
          ],
          "receta": null,
          "tecnicas": [
            "hervir",
            "sashimi-zukuri",
            "congelar-anisakis"
          ],
          "coste": "€€",
          "seguridad": "Anisakis (AESAN): el pulpo también puede llevarlo. Este cocido es corto y no asegura 60 °C durante 1 minuto en toda la pieza, así que el pulpo tiene que haber estado congelado: a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o comprado ya congelado; descongela en la nevera."
        }
      ],
      "fuentes": [
        "Kikkoman, «Squid – how to prepare»: https://www.kikkoman.com/en/cookbook/basic/seafood/squid.html",
        "Wikipedia, «Ika sōmen» (corte *ito-zukuri*): https://en.wikipedia.org/wiki/Ika_s%C5%8Dmen",
        "Sushi Walker, diccionario: *kanoko-giri* (rayado en rombos para calamar y sepia): https://sushiwalker.com/en/dictionary/90541/",
        "Sushi Walker, diccionario: *shin-ika* (sepia joven): https://sushiwalker.com/en/dictionary/91235/",
        "AESAN, campaña «Anisakis» (preparaciones que hay que congelar: boquerones en vinagre, marinados, salazones, cefalópodos): https://www.aesan.gob.es/es/actualidad/campanyas-seguridad-alimentaria/anisakis",
        "RecipeTin Japan (Yumiko), «Octopus Carpaccio» (limpiar con 45 g de sal por kg y cocer): https://japan.recipetineats.com/octopus-carpaccio/",
        "Shizuo Tsuji, Japanese Cooking: A Simple Art (Kodansha)",
        "Maori Murota, Simply Japanese"
      ]
    },
    {
      "id": "jp-10",
      "titulo": "La maduración del pescado",
      "objetivo": "Entender qué cambia cuando el pescado reposa y probar, sin riesgos, el manejo en seco y la diferencia de unos días.",
      "txt": "Va al final porque solo tiene sentido con pescado bien fileteado y porque es la parte con menos guía para casa. La ciencia dice que el ácido inosínico, una de las sustancias del *umami*, llega al máximo a las 12–24 horas de la muerte y luego baja, pero que con más días aumentan otras sustancias de sabor y la carne se ablanda; los resultados cambian con cada especie (Universidad de Kindai). Las maduraciones largas que se ven en restaurantes se hacen con cámaras a 0–2 °C y controles que una nevera de casa no tiene.",
      "practicas": [
        {
          "id": "jp-10-1",
          "t": "Manejo en seco",
          "que": "Tratar el pescado sin agua después de limpiarlo, como hace Josh Niland.",
          "como": "Con 1 dorada de unos 400–500 g: pide que no la laven con la manguera; en casa, eviscérala, quita la sangre de la espina y limpia la cavidad con papel en lugar de agua. Guárdala envuelta en papel en la zona más fría de la nevera hasta filetearla.",
          "fijate": [
            "La piel y la cavidad secas al tacto.",
            "La carne firme al filetear."
          ],
          "receta": null,
          "tecnicas": [
            "escamar-eviscerar"
          ],
          "coste": "€€",
          "seguridad": "Siempre por debajo de 4 °C. Si es para crudo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-10-2",
          "t": "Día de compra frente a dos días después",
          "que": "Comparar textura y sabor entre el día de compra y el plazo de nevera que se acepta para el pescado fresco. No es una maduración: son los 2 días que la FDA admite desde la compra.",
          "como": "Con 2 doradas iguales de la misma compra, manejadas en seco: filetea una el mismo día y la otra a los 2 días, sin pasar de ahí. La FDA (EE. UU.) dice que, si el pescado se va a usar en los 2 días siguientes a la compra, se guarde en una nevera limpia a 4 °C (40 °F) o menos; si no, que se congele. Y desde la captura no se sabe cuántos días lleva. Congela los bloques de las dos el día que las fileteas, descongélalas a la vez y corta el mismo número de lonchas de cada una. Pruébalas a ciegas.",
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
          "seguridad": "No hay una guía oficial para madurar pescado en casa: no se ha encontrado ni en la AESAN ni en otras fuentes serias. El límite de 2 días es el de la FDA para guardar pescado fresco en la nevera desde la compra; pasado ese plazo, se congela. Siempre a 4 °C o menos. Y aunque repose, hay que congelarlo: Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-10-3",
          "t": "Palometa roja natural",
          "que": "El nigiri más sencillo con el mejor pescado, para juzgar todo lo aprendido.",
          "como": "Sigue la receta «Nigiris de palometa roja, natural» a escala: medio lomo sin piel (unos 150 g) da para 8–10 nigiris. Manéjala en seco desde la compra.",
          "fijate": [
            "Láminas de 12–15 g y arroz de 15–20 g, todos iguales.",
            "El pescado manda: el arroz y la soja, discretos."
          ],
          "receta": "palometa-nigiri-natural",
          "tecnicas": [
            "sashimi-zukuri",
            "arroz-sushi"
          ],
          "coste": "€€€",
          "seguridad": "Anisakis (AESAN): es pescado crudo. En casa, congélalo a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), o cómpralo ya congelado; descongela en la nevera. El vinagre, la sal, el kombu y el soplete NO eliminan el anisakis."
        },
        {
          "id": "jp-10-4",
          "t": "Leer antes de ir más lejos",
          "que": "Saber qué hacen los profesionales y por qué no se copia en casa.",
          "como": "Lee el informe de la Universidad de Kindai: lomos de dorada salados al 1 % 15 minutos, envueltos en papel que se cambia, envasados al vacío y en agua con hielo hasta 14 días; el *umami* máximo, a los 14 días en dorada y a los 7 en *buri* (seriola). Y lo que cuenta Niland: cámara a 0–1 °C, pescado colgado sin lavar. Todo eso es con equipo y control; no es una receta para la nevera de casa.",
          "fijate": [
            "Cada especie tiene su tiempo: no hay una regla general.",
            "Las bacterias de la superficie crecen también en frío: por eso el control."
          ],
          "receta": null,
          "tecnicas": [],
          "coste": "€",
          "seguridad": "El pescado azul (caballa, sardina, boquerón) no se madura: riesgo de histamina, que no se elimina cocinando ni congelando (AESAN)."
        }
      ],
      "fuentes": [
        "Besha Rodell, «Rethink Your Whole-Fish Strategy», TASTE (resume a Josh Niland, «The Whole Fish Cookbook», Hardie Grant, 2019: manejo en seco, 0–1 °C, colgar el pescado): https://tastecooking.com/rethink-whole-fish-strategy/",
        "Tsukamasa, Y. (Universidad de Kindai), informe KAKEN 21K05477, «Efecto y mecanismo de la maduración corta del pescado fresco» (2024): https://kaken.nii.ac.jp/en/file/KAKENHI-PROJECT-21K05477/21K05477seika.pdf",
        "FDA, «Selecting and Serving Fresh and Frozen Seafood Safely» («If seafood will be used within 2 days after purchase, store it in a clean refrigerator at a temperature of 40°F or below… Otherwise… store it in the freezer»): https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely",
        "AESAN, «Intoxicación por histamina en los alimentos» (por debajo de 4 °C; la histamina «no altera sus características organolépticas»): https://www.aesan.gob.es/dam/jcr:cc7bfc22-0882-4155-a610-b7eda189f400/250917_Intoxicaci%C3%B3n%20por%20histamina%20en%20los%20alimentos.pdf",
        "AESAN, «Anisakiasis» (sept. 2025; congelación en casa: −15 °C o menos al menos 4 días, contando 5 desde que entra en el congelador): https://www.aesan.gob.es/dam/jcr:109a8d44-7248-4c62-837f-5b99b798b751/250917_Anisakiasis.pdf",
        "Comunidad de Madrid, «Anisakiasis, una zoonosis fácil de prevenir»: https://www.comunidad.madrid/salud/anisakiasis-zoonosis-facil-prevenir"
      ]
    }
  ]
};
