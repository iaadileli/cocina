// Propuesta (1-dic-2026, corregida con las revisiones A y B): equipo de cocina que hay en casa. Sale solo de chats, memoria y recetas de la web; lo que no consta, vacío.
export const EQUIPO = [
  {
    "id": "usuba",
    "nombre": "Usuba",
    "tipo": "cuchillos",
    "detalle": "Cuchillo japonés de verdura, de bisel único y hoja alta de canto recto. Acero al carbono.",
    "uso": [
      "Afilar hasta 3000–6000: necesita un filo muy agudo pero con algo de mordiente para que la verdura no resbale (cortes verticales, katsuramuki).",
      "Señal de buen afilado: el shinogi recto y paralelo al filo.",
      "Bisel único: la cara plana (ura) solo se asienta, unas 3 pasadas por cada 20 del bisel, sin levantar el mango; si se levanta, se redondea el borde de apoyo (uraoshi) y el daño no tiene arreglo sin reperfilar el cuchillo."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "yanagiba",
    "nombre": "Cuchillo de sashimi de 27 cm (yanagiba)",
    "tipo": "cuchillos",
    "detalle": "Hoja larga para pescado crudo, de unos 27 cm. Por la forma parece un yanagiba (bisel único), pero no está confirmado que no sea un sujihiki (doble bisel), y se afilan distinto. Acero al carbono.",
    "uso": [
      "Es el único de la colección en el que tiene sentido llegar a 6000 y hasta 10000: el corte de sashimi es un empuje único, y cuanto más pulido el filo, menos daña la fibra.",
      "El filo no toca la tabla: entra en el pescado y sale por abajo.",
      "Si es de bisel único: la cara plana (ura) solo se asienta, unas 3 pasadas por cada 20 del bisel, sin levantar el mango; si se levanta, se redondea el borde de apoyo (uraoshi) y el daño no tiene arreglo sin reperfilar el cuchillo."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "deba-bisel-unico",
    "nombre": "Deba pequeño (bisel único)",
    "tipo": "cuchillos",
    "detalle": "Deba pequeño de un solo bisel. Acero al carbono.",
    "uso": [
      "Parar en 1000–3000: trabaja contra hueso y espina, y un filo demasiado pulido se astilla al primer contacto.",
      "Bisel único: la cara plana (ura) solo se asienta, unas 3 pasadas por cada 20 del bisel, sin levantar el mango; si se levanta, se redondea el borde de apoyo (uraoshi) y el daño no tiene arreglo sin reperfilar el cuchillo."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "deba-doble-bisel",
    "nombre": "Deba grande de doble bisel (ryoba deba)",
    "tipo": "cuchillos",
    "detalle": "Deba grande kurouchi, de doble bisel; comprado en Japón. Acero al carbono.",
    "uso": [
      "1000–3000; para cortes brutos, incluso 1000.",
      "Es más tolerante que el de bisel único y da otra sensación de corte."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "honesuki",
    "nombre": "Cuchillo de deshuesar aves (honesuki)",
    "tipo": "cuchillos",
    "detalle": "Cuchillo japonés triangular para deshuesar pollo, comprado en Japón; identificado como honesuki (o garasuki si es más ancho y grueso). Acero al carbono.",
    "uso": [
      "1000–3000: trabaja articulaciones y cartílago; filo resistente antes que pulido."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "petty",
    "nombre": "Petty (dos)",
    "tipo": "cuchillos",
    "detalle": "Dos cuchillos pequeños de uso general, uno de ellos con acabado kasumi. Acero al carbono.",
    "uso": [
      "Es el cuchillo de todo: 3000, como mucho 6000.",
      "Al afilar, la etiqueta del mango se protege con film y cinta de carrocero."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "chukabocho",
    "nombre": "Chukabocho",
    "tipo": "cuchillos",
    "detalle": "Cuchillo chino de hoja ancha, kurouchi (costra de forja negra). Acero al carbono.",
    "uso": [
      "1000–3000: cortes largos y repetitivos; el carbono toma filo rápido, se reafila y listo."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "utset-52100",
    "nombre": "Cuchillo Utset, acero 52100",
    "tipo": "cuchillos",
    "detalle": "Cuchillo occidental de doble bisel, de acero 52100 (acero de rodamientos, alto en carbono, no inoxidable), con pátina negra. Tiene saya.",
    "uso": [
      "Tope de afilado: 3000; 6000 si se va a usar para pescado crudo.",
      "El afilado le quita la pátina negra en la zona del filo: se regenera sola con el uso.",
      "En doble bisel, más que el grano final importa el desbarbado: pasadas finales muy ligeras, alternando caras.",
      "No guardarlo húmedo en la saya: la madera retiene el agua y oxida el 52100."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "barra-magnetica",
    "nombre": "Barra magnética y saya",
    "tipo": "cuchillos",
    "detalle": "Los cuchillos están en una barra magnética, a la vista; el Utset, en su saya de madera.",
    "uso": [
      "Acero al carbono: secarlo en cuanto se termina de usar. Lo que decide si sale óxido es que se guarde completamente seco; no dejarlo mojado ni con restos ácidos o salados, y nada de lavavajillas.",
      "Con humedad en la cocina, vigilar la diferencia entre pátina estable y óxido activo.",
      "Para guardarlos en un cajón: saya individual o listones de madera sin tratar, mejor que goma EVA, que atrapa la humedad (un cuchillo bien seco aguanta en cualquiera; uno húmedo se oxida incluso en madera)."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "tijeras-silky",
    "nombre": "Tijeras Silky RUS-165",
    "tipo": "cuchillos",
    "detalle": "Tijeras multiuso japonesas (banno-basami) de Marushō, en Seki (Gifu). Hoja de 6A inoxidable con microdentado, eje remachado y mango de elastómero.",
    "uso": [
      "Secarlas siempre después de usarlas (marisco y sal); ni lavavajillas ni secadora.",
      "De precisión: desespinar, abrir marisco, hierbas. No para piezas grandes, cartón ni blísteres.",
      "Se puede retocar con piedra la cara externa de la hoja lisa, respetando su ángulo obtuso, y quitar la rebaba por la cara interna plana con muy poca presión. La hoja microdentada no se toca."
    ],
    "fuente": "Conversación de jun-2026"
  },
  {
    "id": "piedras-afilar",
    "nombre": "Piedras de afilar Naniwa Pro y Shapton Rockstar",
    "tipo": "afilado",
    "detalle": "Unas ocho piedras de agua, de grano 400 a 10000: seguro 1000, 2000, 3000, 6000 y 10000, y probablemente 400 y 500. La Naniwa Pro es #1000.",
    "uso": [
      "Naniwa Pro y Shapton Rockstar: basta con mojar la superficie; no se dejan en remojo.",
      "3000 de referencia general, 6000 para apurar y 10000 solo para el cuchillo de sashimi.",
      "Pastas de afilar y cuero no hacen falta con piedras hasta 10000.",
      "Las de 6000 y 10000 se glasean (el cuchillo patina): un nagura las reaviva; la DMT es demasiado agresiva para una 10000."
    ],
    "fuente": "Conversaciones de jun y ago-2026"
  },
  {
    "id": "naniwa-1500",
    "nombre": "Piedra de viaje Naniwa Lobster New Deluxe #1500",
    "tipo": "afilado",
    "detalle": "Naniwa «Lobster New Deluxe» (ロブスター), #1500 JIS, 207 × 66 × 34 mm, vitrificada; cerca de un kilo.",
    "uso": [
      "Remojo de unos 3 minutos y trapo húmedo debajo.",
      "Es frágil: envolverla en un trapo o llevarla en su caja.",
      "Después, lavar el barrillo y secarla a la sombra; no dejarla sumergida.",
      "Sola no basta para un cuchillo romo: hace falta empezar por 400–600."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "placa-diamante-600",
    "nombre": "Placa de diamante #600",
    "tipo": "afilado",
    "detalle": "Placa fina de diamante, de unos 200 g, para desbaste de viaje.",
    "uso": [
      "Su #600 no es JIS: es más basta de lo que parece (25–30 micras).",
      "Suelta diamante los primeros usos: estrenarla con algo que no importe y no presionar."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "dmt",
    "nombre": "DMT para aplanar",
    "tipo": "afilado",
    "detalle": "Placa DMT para aplanar las piedras.",
    "uso": [
      "Aplanar las piedras de grano bajo y medio después de usarlas; las finas (6000 y 10000), poco, y reavivarlas con un nagura."
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "soporte-piedras",
    "nombre": "Soporte de goma y puente de fregadero",
    "tipo": "afilado",
    "detalle": "Soporte de goma y puente para apoyar la piedra sobre el fregadero.",
    "uso": [],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "krok-madera",
    "nombre": "Krok de madera (mortero de som tum)",
    "tipo": "morteros",
    "detalle": "Mortero de madera tailandés con su mazo, de unos 23 cm de boca (marca «9», en pulgadas), traído de Bangkok; por la madera, probablemente de tamarindo. Interior sin pintar.",
    "uso": [
      "Para el som tum: se magulla, no se tritura.",
      "Lavar solo con agua y cepillo, sin jabón; secar bien y dejar boca abajo para que no se agriete.",
      "La primera vez, majar ajo y chile y tirarlo.",
      "Vigilar el nudo del fondo: que no tenga grietas."
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "mortero-granito",
    "nombre": "Mortero de granito",
    "tipo": "morteros",
    "detalle": "Granito, de España.",
    "uso": [
      "Vale para lo ácido: salsas con lima, como la salsa verde para marisco."
    ],
    "fuente": "DESPENSA (datos-tailandia.js) · Conversación de ago-2026"
  },
  {
    "id": "almirez",
    "nombre": "Almirez marroquí",
    "tipo": "morteros",
    "detalle": "Almirez metálico marroquí (bronce o cobre).",
    "uso": [
      "Solo especias secas: nada ácido."
    ],
    "fuente": "DESPENSA (datos-tailandia.js) · Conversación de ago-2026"
  },
  {
    "id": "mortero-marmol",
    "nombre": "Mortero de mármol",
    "tipo": "morteros",
    "detalle": "Mármol, tailandés.",
    "uso": [
      "Nada ácido."
    ],
    "fuente": "DESPENSA (datos-tailandia.js) · Conversación de ago-2026"
  },
  {
    "id": "molcajete",
    "nombre": "Molcajete",
    "tipo": "morteros",
    "detalle": "Mexicano, de piedra porosa.",
    "uso": [
      "Salsas ácidas. El basalto tritura más que magulla: para el som tum, mejor el krok."
    ],
    "fuente": "DESPENSA (datos-tailandia.js) · Conversación de ago-2026"
  },
  {
    "id": "mortero-acero",
    "nombre": "Mortero de acero para especias",
    "tipo": "morteros",
    "detalle": "De acero.",
    "uso": [],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "suribachi",
    "nombre": "Suribachi",
    "tipo": "morteros",
    "detalle": "Mortero japonés estriado, con su mazo de madera (surikogi).",
    "uso": [
      "Moler pipas tostadas hasta arena gruesa: controla el grano mejor que la batidora.",
      "Majar el ñame rallado para el tororo."
    ],
    "fuente": "Conversaciones de ago y oct-2026"
  },
  {
    "id": "sartenes-hierro",
    "nombre": "Sartenes de hierro",
    "tipo": "coccion",
    "detalle": "Sartenes de hierro, sobre placa vitrocerámica.",
    "uso": [
      "Piel de pollo crujiente: sartén fría, piel abajo, fuego medio y luego medio-bajo, con peso encima; 15–20 minutos sin tocarla y 3–5 por el otro lado.",
      "En vitro, el hierro tiene mucha inercia: si se pasa, levantar la sartén 30 segundos en vez de tocar el mando.",
      "Curado: capa finísima de aceite, frotar hasta que parezca que no queda y a fuego fuerte hasta que deje de humear; repetir.",
      "Si es de hierro colado (como las planchas), es frágil: no enfriarla de golpe con agua fría."
    ],
    "fuente": "Conversaciones de ago y sep-2026 · Memoria"
  },
  {
    "id": "cocotte",
    "nombre": "Cocotte de hierro",
    "tipo": "coccion",
    "detalle": "Olla de hierro fundido.",
    "uso": [
      "Guisos largos, como la carbonade: horas al fuego y final en el horno."
    ],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "cazos-cobre",
    "nombre": "Cazos de cobre estañado",
    "tipo": "coccion",
    "detalle": "Cazos de cobre con interior estañado. El estaño está gastado y por dentro asoma cardenillo en algunos puntos, justo donde toca la comida. Mangos de latón remachados.",
    "uso": [
      "No cocinar en ellos hasta quitar el cardenillo del interior y reestañarlos.",
      "No calentarlos nunca vacíos: el estaño funde hacia los 230 °C.",
      "Nada ácido (tomate, vino, limón, vinagre) en los que tengan el cobre a la vista.",
      "Exterior: limón partido y sal gorda, o vinagre, sal y harina; aclarar, secar al momento y, si se quiere, una capa finísima de cera o aceite mineral. Nada de estropajo de acero.",
      "Reestañado: mejor un calderero. Antes, medir el grosor del borde: de 1,5–2,5 mm merecen la pena; de menos de 1 mm son decorativos."
    ],
    "fuente": "Conversación de sep-2026"
  },
  {
    "id": "sous-vide",
    "nombre": "Sous vide (baja temperatura)",
    "tipo": "coccion",
    "detalle": "Aparato de cocción a baja temperatura; no consta la marca.",
    "uso": [
      "Huevos onsen: 68 °C, 35 minutos, y baño de hielo; pasados ~30 minutos el resultado es repetible.",
      "Yemas curadas: 63 °C, 45 minutos. Alitas: 64–65 °C, 1,5–2 horas, y remate fuerte a la brasa.",
      "Lengua: 70 °C, 24 horas (o 65 °C, 30 horas, para textura más firme).",
      "Amazake: 58–60 °C; por encima de ~65 °C mueren las enzimas del koji."
    ],
    "fuente": "Conversaciones de may, jul y sep-2026 · Memoria"
  },
  {
    "id": "arrocera",
    "nombre": "Arrocera",
    "tipo": "coccion",
    "detalle": "Arrocera eléctrica; no consta la marca.",
    "uso": [
      "Arroz roto, con remojo previo: 350 g de arroz con 370 g de agua. Sin remojo, unos 400 ml."
    ],
    "fuente": "Conversación de nov-2026"
  },
  {
    "id": "freidora-aire",
    "nombre": "Freidora de aire Ninja",
    "tipo": "coccion",
    "detalle": "Ninja, hasta 240 °C.",
    "uso": [
      "Sepionet: 200 °C, 6–8 minutos."
    ],
    "fuente": "Conversación de jun-2026"
  },
  {
    "id": "huad",
    "nombre": "Huad (cono de bambú para el arroz glutinoso)",
    "tipo": "coccion",
    "detalle": "Cono de bambú tailandés, comprado en Bangkok.",
    "uso": [
      "5–8 cm de agua hirviendo en la olla; el arroz en el cono, sin tocar el agua, tapado con tapa o paño húmedo.",
      "Vapor 12–15 minutos, darle la vuelta al bloque entero y otros 10."
    ],
    "fuente": "Conversación de nov-2026 · Receta «Arroz glutinoso al vapor» (datos-tailandia.js)"
  },
  {
    "id": "kratip",
    "nombre": "Kratip (2)",
    "tipo": "coccion",
    "detalle": "Cestas de bambú para el arroz glutinoso.",
    "uso": [
      "Para servirlo y mantenerlo caliente y tierno; en un bol abierto se seca enseguida."
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "parrilla-carbon",
    "nombre": "Parrilla pequeña de carbón",
    "tipo": "coccion",
    "detalle": "Parrilla pequeña, con encendedor de carbón.",
    "uso": [
      "Adobos con azúcar (kor moo yang, kai yang): brasa media, no fuerte, y muchas vueltas.",
      "El adobo que ha tocado la carne cruda no se usa como salsa."
    ],
    "fuente": "Conversación de oct-2026 · Recetas de datos-tailandia.js"
  },
  {
    "id": "tetera-marroqui",
    "nombre": "Tetera marroquí de acero (300 ml) y taza de cristal",
    "tipo": "te-cafe",
    "detalle": "Tetera de acero de té marroquí, de 300 ml, y taza de cristal. No hay gaiwan.",
    "uso": [
      "Calentarla antes con un chorro de agua hirviendo: fría, le quita varios grados al agua.",
      "Oolong en bolitas (gui hua): 5 g y solo hasta la mitad, unos 150 ml; enjuague de 5 segundos e infusiones cortas repetidas.",
      "Jungle oolong: 4 g en 200 ml a 90 °C, 3 minutos (a 95 °C si queda suave). Té negro de hoja rota: 2,5 g en 200 ml a 95 °C, 3 minutos."
    ],
    "fuente": "Conversación de nov-2026 · Memoria"
  },
  {
    "id": "hervidor",
    "nombre": "Hervidor sin control de temperatura",
    "tipo": "te-cafe",
    "detalle": "Hervidor normal: no marca la temperatura.",
    "uso": [
      "Para unos 90 °C (té): cuando hierva, dejarlo 1–2 minutos con la tapa abierta.",
      "Para AeroPress (85–90 °C): hervir y dejar reposar un minuto o algo más."
    ],
    "fuente": "Conversación de nov-2026 · Receta «Café en Aeropress»"
  },
  {
    "id": "prensa-francesa",
    "nombre": "Cafetera de émbolo (prensa francesa) de 350 ml",
    "tipo": "te-cafe",
    "detalle": "Prensa francesa de 350 ml.",
    "uso": [
      "Fuerte: 27–29 g de café molido grueso, agua a 92–96 °C, 4 minutos.",
      "A los 4 minutos, romper la costra, quitar la espuma y bajar el émbolo despacio.",
      "Más fuerte = más gramos, no más tiempo; y servirla entera, sin dejar el café dentro."
    ],
    "fuente": "Conversación de jun-2026"
  },
  {
    "id": "aeropress-go",
    "nombre": "AeroPress Go",
    "tipo": "te-cafe",
    "detalle": "AeroPress Go.",
    "uso": [
      "16 g de café, 1–2 minutos de infusión y presionar 20–30 segundos; parar al oír el siseo.",
      "Más intensidad: 17–18 g, o hacerlo concentrado (16 g con 120–130 ml) y diluir en la taza.",
      "Con café molido para émbolo (más grueso), alargar a 2 minutos."
    ],
    "fuente": "Conversaciones de jul y sep-2026"
  },
  {
    "id": "envasadora-vacio",
    "nombre": "Envasadora al vacío y congelador",
    "tipo": "conservacion",
    "detalle": "Envasadora al vacío y congelador.",
    "uso": [
      "El vacío no conserva por sí solo nada húmedo: siempre con nevera o congelador (sin aire y fuera del frío es donde crece el botulismo).",
      "Pastas y salsas húmedas: congelarlas antes en cubitera o en bolitas y envasar los cubitos ya duros; si no, la máquina chupa el líquido y no sella.",
      "Lo frágil (discos de thua nao), con el modo suave o pulsado.",
      "Gamba seca y thua nao: al vacío y congelados."
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "bascula",
    "nombre": "Báscula de cocina",
    "tipo": "otros",
    "detalle": "Báscula digital.",
    "uso": [
      "Todo se pesa, también los líquidos."
    ],
    "fuente": "Conversación de oct-2026 · PLAN.md de la web"
  }
];
