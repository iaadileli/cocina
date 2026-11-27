// Todo el contenido de la web. Cantidades para 2 personas salvo que se diga otra cosa; siempre en g y ml.
// origen: "chat" = receta que ya te dio la Claude del móvil (copiada tal cual, con fecha);
//         "nueva" = escrita para esta web, con dos revisiones independientes antes de publicarla.

export const REGIONES = [
  { id: "bases", nombre: "Bases", th: "พื้นฐาน", intro: "Lo que va debajo de todo: los dos arroces, el arroz tostado, el chile tostado, el tamarindo, el kapi y el equilibrio de sabores. Si esto sale bien, lo demás es combinarlo." },
  { id: "salsas", nombre: "Salsas", th: "น้ำจิ้ม · น้ำพริก", intro: "En Tailandia la salsa no es un acompañamiento: muchas comidas son una salsa (nam prik) con verdura, arroz y algo de proteína alrededor. Los nam jim son para mojar; los nam prik, pastas de chile que se comen como plato." },
  { id: "isan", nombre: "Isan", th: "อีสาน", intro: "Nordeste. Salado, ácido y picante, con el dulce casi sin notarse; pla ra, khao khua, brasa y arroz glutinoso. Tu plan en 6 pasos va aquí." },
  { id: "centro", nombre: "Centro y Bangkok", th: "ภาคกลาง", intro: "La cocina más conocida fuera: curris con leche de coco, salteados al wok, sopas como el tom yum y la herencia chino-tailandesa (khao man gai, moo krob). Más redonda y algo más dulce." },
  { id: "norte", nombre: "Norte", th: "ภาคเหนือ", intro: "Chiang Mai y Chiang Rai. Menos ácido y menos dulce; especias secas, amargor, thua nao, chiles asados y arroz glutinoso. El larb del norte no lleva lima." },
  { id: "sur", nombre: "Sur", th: "ภาคใต้", intro: "Andamán (Krabi, Phuket) y golfo (Surat Thani, Nakhon Si Thammarat). El más picante del país: cúrcuma, kapi, curris sin coco muy ácidos junto a otros con coco, y salteados secos de pasta de chile." }
];

// Orden propuesto para aprender (la Isan conserva tu plan de 6 pasos).
export const RUTA = [
  { paso: 1, titulo: "Bases", txt: "Los dos arroces, khao khua, prik pon, tamarindo, kapi tostado y el equilibrio de sabores.", region: "bases" },
  { paso: 2, titulo: "Salsas de mesa", txt: "Prik nam pla, jaew, nam jim seafood y nam jim kai: con cuatro salsas ya calibras salado, ácido, picante y dulce.", region: "salsas" },
  { paso: 3, titulo: "Isan", txt: "Tu plan: arroz glutinoso + khao khua + jaew → parrilla → nam tok y larb → som tum (Thai y luego Lao) → sopas → y el moo krob en paralelo.", region: "isan" },
  { paso: 4, titulo: "Centro y Bangkok", txt: "Tom yum, salteados al wok, curris de pasta, khao man gai y kai manao.", region: "centro" },
  { paso: 5, titulo: "Norte", txt: "Con lo que trajiste: nam prik noom y ong, larb khua, nam ngiao con thua nao, khao soi.", region: "norte" },
  { paso: 6, titulo: "Sur", txt: "Kaeng som (kaeng lueang), khua kling y phat sato: el picante del sur.", region: "sur" }
];

// Platos de cada región. receta = id de RECETAS; sin receta = pendiente de escribir.
export const PLATOS = {
  isan: [
    { th: "ข้าวเหนียว · ข้าวคั่ว · แจ่ว", rom: "khao niao · khao khua · jaew", es: "Paso 1: arroz glutinoso, arroz tostado y jaew", recetas: ["arroz-glutinoso", "khao-khua", "jaew"] },
    { th: "คอหมูย่าง", rom: "kor moo yang", es: "Paso 2: cuello de cerdo a la brasa (presa o aguja)", recetas: ["kor-moo-yang"] },
    { th: "ไก่ย่าง", rom: "kai yang", es: "Paso 2: pollo a la brasa", recetas: ["kai-yang"] },
    { th: "น้ำตก · ลาบ", rom: "nam tok · larb", es: "Paso 3: carne a la brasa o picada, aliñada", recetas: ["larb-nam-tok-pla-ra", "nam-tok-jugoso-neng", "nam-tok-magret", "nam-tok-lengua"] },
    { th: "ส้มตำไทย · ตำลาว", rom: "som tum Thai · tum Lao", es: "Paso 4: som tum, primero Thai y luego Lao", recetas: ["som-tum"] },
    { th: "ต้มแซ่บ · แกงอ่อม", rom: "tom saep · kaeng om", es: "Paso 5: sopas Isan" },
    { th: "เสือร้องไห้", rom: "suea rong hai", es: "«El tigre que llora»: falda a la brasa con jaew" },
    { th: "ไส้กรอกอีสาน", rom: "sai krok Isan", es: "Salchicha ácida fermentada de Isan" },
    { th: "ปลาเผา", rom: "pla phao", es: "Pescado a la sal a la brasa" },
    { th: "ซุปหน่อไม้", rom: "sup no mai", es: "Ensalada de brotes de bambú" },
    { th: "หมูกรอบ", rom: "moo krob", es: "En paralelo: panceta crujiente (chino-tailandesa, no Isan; base del nam tok moo krob de Neng)" }
  ],
  centro: [
    { th: "ต้มยำกุ้ง", rom: "tom yum kung", es: "Sopa ácida y picante de gambas", recetas: ["tom-yum-kung"] },
    { th: "ข้าวคลุกกะปิ", rom: "khao khluk kapi", es: "Arroz salteado con kapi y guarniciones", recetas: ["khao-khluk-kapi"] },
    { th: "ผัดผักบุ้งไฟแดง", rom: "phat phak bung fai daeng", es: "Espinaca de agua al wok", recetas: ["phak-bung"] },
    { th: "ไข่ดาว", rom: "khai dao", es: "Huevo frito crujiente con Maggi", recetas: ["khai-dao"] },
    { th: "ข้าวมันไก่", rom: "khao man gai", es: "Arroz con pollo (su salsa está en Salsas)", recetas: ["nam-jim-khao-man-gai"] },
    { th: "ไก่มะนาว", rom: "kai manao", es: "Pollo con salsa de lima, ajo y chile verde (el de Toh Kap Khao)" },
    { th: "ผัดกะเพรา", rom: "phat kaphrao", es: "Salteado de albahaca sagrada" },
    { th: "แกงเขียวหวาน", rom: "kaeng khiao wan", es: "Curry verde" },
    { th: "แกงเผ็ด", rom: "kaeng phet", es: "Curry rojo" },
    { th: "ต้มข่าไก่", rom: "tom kha kai", es: "Sopa de pollo con galanga y coco" },
    { th: "ผัดไทย", rom: "phat thai", es: "Fideos de arroz salteados" },
    { th: "ข้าวผัด", rom: "khao phat", es: "Arroz frito" },
    { th: "ไข่เจียว", rom: "khai jiao", es: "Tortilla tailandesa, hinchada y crujiente" },
    { th: "ยำวุ้นเส้น", rom: "yam wun sen", es: "Ensalada de fideos de soja (la familia de los yam)" },
    { th: "พะแนง", rom: "phanaeng", es: "Curry phanaeng, espeso" },
    { th: "น้ำพริกกะปิ · ปลาทู", rom: "nam prik kapi · pla thu", es: "Nam prik kapi con caballa (en Salsas)", recetas: ["nam-prik-kapi"] },
    { th: "แกงมัสมั่น", rom: "kaeng massaman", es: "Curry massaman (origen musulmán; también muy del sur)" },
    { th: "ข้าวเหนียวมะม่วง", rom: "khao niao mamuang", es: "Mango sticky rice (sus judías mungo, ya)", recetas: ["judias-mungo"] }
  ],
  norte: [
    { th: "น้ำพริกหนุ่ม · น้ำพริกอ่อง", rom: "nam prik noom · nam prik ong", es: "Las dos salsas que definen Chiang Mai (en Salsas)", recetas: ["nam-prik-noom", "nam-prik-ong"] },
    { th: "ลาบคั่ว", rom: "larb khua", es: "Larb del norte salteado, con nam prik larb", recetas: ["larb-khua"] },
    { th: "น้ำเงี้ยว", rom: "nam ngiao", es: "Sopa de fideos con tomate y thua nao", recetas: ["nam-ngiao"] },
    { th: "น้ำพริกถั่วเน่า", rom: "nam prik thua nao", es: "Pasta de chile asado con thua nao (en Salsas)", recetas: ["nam-prik-thua-nao"] },
    { th: "ข้าวซอย", rom: "khao soi", es: "Sopa de fideos al curry" },
    { th: "แกงฮังเล", rom: "kaeng hang lay", es: "Curry de cerdo de influencia birmana" },
    { th: "ไส้อั่ว", rom: "sai ua", es: "Salchicha del norte" },
    { th: "แกงแค", rom: "kaeng khae", es: "Curry de hojas y verduras del bosque, sin coco" },
    { th: "แกงโฮะ", rom: "kaeng ho", es: "Salteado de restos de curry con fideo de soja" },
    { th: "แคบหมู", rom: "khaep moo", es: "Chicharrón del norte" },
    { th: "แหนม · จิ๊นส้ม", rom: "naem · jin som", es: "Cerdo fermentado ácido" }
  ],
  sur: [
    { th: "แกงส้มกุ้ง", rom: "kaeng som kung", es: "Curry ácido de gambas, sin coco", recetas: ["kaeng-som"] },
    { th: "คั่วกลิ้ง", rom: "khua kling", es: "Carne picada salteada en seco con pasta de chile" },
    { th: "แกงไตปลา", rom: "kaeng tai pla", es: "Curry de vísceras de pescado fermentadas" },
    { th: "ข้าวยำ", rom: "khao yam", es: "Ensalada de arroz con hierbas" },
    { th: "หมูฮ้อง", rom: "moo hong", es: "Panceta guisada de Phuket" },
    { th: "ปลาทอดขมิ้น", rom: "pla thot khamin", es: "Pescado frito con cúrcuma y ajo" },
    { th: "ผัดสะตอ", rom: "phat sato", es: "Salteado de sato (judía apestosa) con kapi y gambas" },
    { th: "ขนมจีนน้ำยาปักษ์ใต้", rom: "khanom jeen nam ya pak tai", es: "Fideos de arroz frescos con curry de pescado del sur" },
    { th: "ข้าวหมกไก่", rom: "khao mok kai", es: "Arroz amarillo con pollo (cocina musulmana del sur)" }
  ]
};

export const RECETAS = [
  // ───────────── BASES ─────────────
  {
    id: "arroz-jazmin", region: "bases", origen: "nueva",
    th: "ข้าวสวย", rom: "khao suai", es: "Arroz jazmín",
    intro: "El arroz de diario del centro y el sur. Se cuece por absorción, sin sal.",
    para: "2–3",
    ing: ["300 g de arroz jazmín tailandés (ข้าวหอมมะลิ, hom mali)", "420 ml de agua (390 ml si es de cosecha nueva)"],
    pasos: [
      "Lava el arroz en agua fría 2–3 veces, frotando con suavidad, hasta que el agua salga casi clara. Escúrrelo bien.",
      "En una olla de fondo grueso, arroz y agua a fuego alto, sin tapa, hasta que hierva y el agua baje al nivel del arroz (3–4 min; salen agujeritos en la superficie).",
      "Tapa, baja al mínimo y deja 12 minutos sin destapar.",
      "Apaga y deja reposar tapado 10 minutos. Ahueca con una cuchara de abajo arriba."
    ],
    claves: ["Sin sal: el arroz acompaña a platos ya salados.", "El arroz de cosecha nueva absorbe menos agua: si te queda blando, baja 20–30 ml la próxima vez.", "Para arroz frito o khao khluk kapi, usa el del día anterior: enfriado y a la nevera en menos de 1–2 horas tras cocerlo (el arroz cocido a temperatura ambiente cría Bacillus cereus)."]
  },
  {
    id: "arroz-glutinoso", region: "bases", origen: "nueva",
    th: "ข้าวเหนียวนึ่ง", rom: "khao niao nueng", es: "Arroz glutinoso al vapor",
    intro: "El arroz del norte y de Isan. Se come con la mano, en bolitas, mojando. En el chat te lo dejaron claro: «el arroz es lo que más cuesta dominar: remojo de toda la noche, vapor en el huad y darle la vuelta a mitad».",
    para: "2",
    ing: ["300 g de arroz glutinoso tailandés (el Sky Swan Sanpatong que tienes vale)", "Agua fría para el remojo"],
    pasos: [
      "Lava el arroz 2–3 veces en agua fría y déjalo en remojo, cubierto de agua de sobra, entre 8 y 12 horas (mínimo 4).",
      "Escúrrelo bien.",
      "Pon 5–8 cm de agua a hervir en la olla del huad. Echa el arroz en el cono de bambú, que no toque el agua, y tápalo con una tapa o un paño húmedo.",
      "Vapor 12–15 minutos.",
      "Dale la vuelta al bloque entero (sacudiendo la cesta o con una espátula) y otros 10 minutos.",
      "Está hecho cuando el grano es translúcido, tierno y sin centro blanco. Vuélcalo en una bandeja, extiéndelo un momento para que suelte el vapor y pásalo al kratip, tapado."
    ],
    claves: ["Nunca hervido: sale una pasta.", "Si queda duro, rocía un poco de agua y 5 minutos más de vapor.", "En el kratip se mantiene caliente y tierno; en un bol abierto se seca enseguida."]
  },
  {
    id: "khao-khua", region: "bases", origen: "chat", fecha: "25-nov-2026",
    th: "ข้าวคั่ว", rom: "khao khua", es: "Arroz glutinoso tostado y molido",
    intro: "No es un plato: es el ingrediente que da el punto tostado y arenoso al nam tok, al larb y al jaew, y espesa un poco el jugo.",
    para: "para 2 platos",
    ing: ["30 g de arroz glutinoso crudo, tal cual sale del paquete"],
    pasos: [
      "Tuesta el arroz en sartén seca, a fuego medio-bajo, unos 8–10 minutos, removiendo, hasta que esté dorado y huela a palomitas.",
      "Muélelo grueso en el mortero o el almirez. Tiene que crujir, no ser harina."
    ],
    claves: ["Tiene que ser reciente: pierde el aroma en pocas semanas. Si no huele a palomitas tostadas, está viejo.", "Se mezcla después del aliño y se sirve enseguida: si el plato espera, el arroz se bebe el jugo.", "Nada de ácido en el almirez de bronce; para moler en seco sí vale."]
  },
  {
    id: "prik-pon", region: "bases", origen: "chat", fecha: "25/26-nov-2026",
    th: "พริกป่น", rom: "prik pon", es: "Chile seco tostado y molido",
    intro: "El chile del nam tok, del larb y del jaew. Lo que lo diferencia del chile de bolsa es el tostado previo.",
    para: "un bote pequeño",
    ing: ["Chiles secos pequeños y enteros: el Eaglobe 小辣椒干 (bolsa roja) es lo más parecido al prik kee nu haeng. Segunda opción: EMB «super picante»."],
    pasos: [
      "Tuesta los chiles enteros en sartén seca, a fuego bajo y removiendo, hasta que se oscurezcan y huelan a tostado, sin quemarlos.",
      "Deja la mitad gruesa, en el mortero.",
      "Muele la otra mitad muy fina, en molinillo de café o de especias, como harina."
    ],
    claves: ["El grueso da golpes de picante y sabor tostado; el fino tiñe de rojo y reparte el picante por igual.", "Para un nam tok de 2: ½ cucharadita de cada uno. Más fino si lo quieres más rojo y picante; más grueso si lo quieres más tostado.", "El fino también puede ser cayena molida pura (que solo ponga cayena o chile).", "No uses gochugaru (dulce, casi no pica) ni pimentón de la Vera (sabor ahumado español)."]
  },
  {
    id: "tamarindo", region: "bases", origen: "nueva",
    th: "น้ำมะขามเปียก", rom: "nam makham piak", es: "Pasta de tamarindo",
    intro: "El ácido redondo y afrutado del jaew, del kaeng som, del phat thai. El de bloque da un resultado más fiable que los concentrados de bote, que varían mucho de acidez.",
    para: "unos 150 ml",
    ing: ["50 g de tamarindo en bloque (makham piak)", "150 ml de agua caliente"],
    pasos: [
      "Pon el tamarindo en un bol con el agua caliente y déjalo 15 minutos.",
      "Estrújalo con los dedos hasta que la pulpa se suelte de fibras y semillas.",
      "Cuélalo apretando bien con una cuchara. Sale un líquido espeso, como un zumo con pulpa."
    ],
    claves: ["En la nevera, una semana. En cubitera y congelado, meses: un cubito ≈ 15 ml.", "Si usas concentrado de bote, empieza por la mitad y prueba."]
  },
  {
    id: "kapi-tostado", region: "bases", origen: "chat", fecha: "25-nov-2026",
    th: "กะปิ", rom: "kapi", es: "Kapi (pasta de gamba fermentada) tostado",
    intro: "Tienes dos de Laem Thong: el dulce (สูตรกะปิหวาน) para salsas de mojar y arroz salteado, y el de curry (สูตรกะปิแกง) para pastas de curry y sopas.",
    para: "lo que pida la receta",
    ing: ["1 cucharada de kapi (unos 15 g)", "Papel de aluminio"],
    pasos: [
      "Envuelve el kapi en papel de aluminio, en un paquetito plano.",
      "Pásalo 2–3 minutos por sartén seca, por los dos lados."
    ],
    claves: ["Regla fija: el kapi nunca se come crudo. Tostado gana mucho aroma y es más seguro.", "Se guarda en la nevera, dentro de una bolsa zip."]
  },
  {
    id: "thua-nao-tostado", region: "bases", origen: "chat", fecha: "25-nov-2026",
    th: "ถั่วเน่าแผ่น", rom: "thua nao phaen", es: "Thua nao (discos de soja fermentada) tostado",
    intro: "Umami de fondo del norte y de la cocina shan, como un miso seco. Así no se come: primero se tuesta y luego se machaca.",
    para: "1 disco por receta",
    ing: ["1 disco de thua nao"],
    pasos: [
      "Pásalo por la llama del fuego o por sartén seca, 20–30 segundos por lado, hasta que huela a tostado y se vuelva quebradizo. Sin quemarlo.",
      "Desmenúzalo y machácalo hasta hacerlo polvo."
    ],
    claves: ["Guárdalos al vacío en el congelador, en paquetes de 2–3, enteros y con el modo suave."]
  },
  {
    id: "ajo-frito", region: "bases", origen: "nueva",
    th: "กระเทียมเจียว · หอมเจียว", rom: "kratiam jiao · hom jiao", es: "Ajo frito y chalota frita",
    intro: "El crujiente por encima de sopas de fideos, arroces y del nam ngiao. El aceite que queda es aceite de ajo (o de chalota) para saltear.",
    para: "un bote pequeño",
    ing: ["30 g de ajo picado fino (unos 6 dientes) o 60 g de chalota en láminas finas e iguales", "100 ml de aceite neutro"],
    pasos: [
      "Ajo (o chalota) y aceite en un cazo pequeño, en frío. Fuego medio.",
      "Remueve sin parar. Cuando empiece a coger un dorado claro, cuela enseguida: sigue dorándose fuera del aceite.",
      "Extiéndelo sobre papel de cocina para que se enfríe y quede crujiente."
    ],
    claves: ["Si lo dejas llegar a marrón en el aceite, amarga.", "Bote hermético: el crujiente aguanta varios días. El aceite, en un frasco aparte y en la nevera; gástalo en una semana (aceite de ajo a temperatura ambiente = riesgo de botulismo)."]
  },
  {
    id: "equilibrio", region: "bases", origen: "nueva", tipo: "guia",
    th: "เปรี้ยว เค็ม หวาน เผ็ด", rom: "priao · khem · wan · phet", es: "El equilibrio de sabores",
    intro: "Ácido, salado, dulce y picante. No se trata de que estén iguales, sino de que cada plato tenga su orden. En el chat lo resumieron para Isan: «ácido y salado, picante, y el dulce casi sin notarse».",
    secciones: [
      { t: "De dónde sale cada sabor", l: ["Salado: salsa de pescado (la sal de la cocina tailandesa), kapi, pla ra, soja.", "Ácido: lima (fresco, punzante), tamarindo (redondo, afrutado), vinagre (en salsas de mesa como el prik nam som).", "Dulce: azúcar de palma (redondo, a caramelo), azúcar blanco (limpio).", "Picante: chile fresco (golpe vivo) y chile seco tostado (picante tostado y más largo)."] },
      { t: "Cómo cambia por región", l: ["Isan: salado, ácido y picante; dulce casi nada.", "Centro: más redondo, el dulce se nota más; coco en los curris.", "Norte: poco ácido y poco dulce; amargor, fermentados (thua nao, nam poo) y la mezcla de especias secas del nam prik larb.", "Sur: muy picante, cúrcuma y kapi; el ácido de los curris sin coco."] },
      { t: "Cómo ajustar", l: ["Aliña en un bol y prueba a cucharadas, solo, antes de echar la carne: tiene que estar intenso, porque la carne lo suaviza.", "Ajusta de 5 en 5 ml: primero el salado, luego el ácido, el dulce al final.", "La lima, siempre con el fuego apagado: hervida amarga.", "Si un aliño está pesado o graso, más lima y más hierba; si está plano, sal (salsa de pescado) antes que más chile."] }
    ]
  },

  // ───────────── SALSAS ─────────────
  {
    id: "prik-nam-pla", region: "salsas", origen: "chat", fecha: "25-nov-2026",
    th: "พริกน้ำปลา", rom: "prik nam pla", es: "Chile en salsa de pescado",
    intro: "El condimento que está en todas las mesas. Con él aliñas arroz, huevo frito o cualquier plato al que le falte sal.",
    para: "una mesa",
    ing: ["30 ml de salsa de pescado", "2–3 chiles ojo de pájaro en rodajas", "1 diente de ajo en láminas", "10 ml de lima"],
    pasos: ["Mézclalo todo."],
    claves: ["Aguanta una semana en la nevera."]
  },
  {
    id: "jaew", region: "salsas", origen: "nueva",
    th: "น้ำจิ้มแจ่ว", rom: "nam jim jaew", es: "Jaew, la salsa de la brasa Isan",
    intro: "La salsa oscura para el kor moo yang, el kai yang y la carne a la brasa: salada y ácida, con el tostado del chile y del arroz. Es el paso 1 de tu plan Isan.",
    para: "2",
    ing: ["30 ml de salsa de pescado", "20 ml de lima", "15 ml de pasta de tamarindo", "5 g de azúcar de palma (o moreno)", "1 cucharadita (unos 2 g) de prik pon", "1 cucharada (unos 8 g) de khao khua", "1 chalota en láminas finas", "Un poco de cilantro y cebolleta picados"],
    pasos: [
      "Disuelve el azúcar en la salsa de pescado, la lima y el tamarindo.",
      "Añade el chile y la chalota.",
      "Justo antes de servir, el khao khua y las hierbas."
    ],
    claves: ["Tiene que quedar salada y ácida primero, picante después, y el dulce apenas.", "Más Isan: añade 5 ml de pla ra.", "Más picante: sube el prik pon, no la lima."]
  },
  {
    id: "nam-jim-seafood", region: "salsas", origen: "nueva",
    th: "น้ำจิ้มซีฟู้ด", rom: "nam jim seafood", es: "Salsa verde para marisco y pescado",
    intro: "Verde, ácida y muy picante. La de las gambas a la brasa, el pescado a la sal y el calamar.",
    para: "2",
    ing: ["3 dientes de ajo", "4–6 chiles ojo de pájaro verdes", "2 raíces de cilantro (o un puñado de tallos)", "1 pizca de sal", "30 ml de lima", "25 ml de salsa de pescado", "10 g de azúcar"],
    pasos: [
      "Machaca en el mortero ajo, chile, raíz de cilantro y sal hasta una pasta gruesa.",
      "Añade la lima, la salsa de pescado y el azúcar, y remueve hasta disolverlo.",
      "Prueba: ácido y picante delante, salado detrás, dulce apenas."
    ],
    claves: ["Mejor recién hecha: el ajo y la lima se apagan en unas horas.", "Mortero de granito o molcajete; nada de bronce ni mármol con lima."]
  },
  {
    id: "nam-jim-kai", region: "salsas", origen: "nueva",
    th: "น้ำจิ้มไก่", rom: "nam jim kai", es: "Salsa dulce de chile (para el pollo)",
    intro: "La que pediste en Krabi para el kai yang, la suave. También para fritos.",
    para: "unos 150 ml",
    ing: ["100 ml de vinagre blanco", "100 g de azúcar", "50 ml de agua", "4 g de sal", "3 chiles rojos largos (o 1 largo + 2 ojo de pájaro), casi sin semillas", "3 dientes de ajo"],
    pasos: [
      "Tritura o machaca el chile con el ajo, grueso.",
      "Lleva a hervir el vinagre, el azúcar, el agua y la sal.",
      "Añade el chile y el ajo y deja a fuego suave 10–15 minutos, hasta un almíbar ligero.",
      "Enfría: espesa al enfriarse."
    ],
    claves: ["Si queda líquida en frío, 3–5 minutos más la próxima vez; si queda como caramelo, menos.", "En la nevera, en bote limpio, dura semanas."]
  },
  {
    id: "nam-jim-khao-man-gai", region: "salsas", origen: "chat", fecha: "26-nov-2026",
    th: "น้ำจิ้มข้าวมันไก่", rom: "nam jim khao man gai", es: "Salsa del khao man gai (tao jiao)",
    intro: "Tu salsa. La base es el tao jiao (soja amarilla fermentada) y el jengibre manda. Ya la has hecho: te salió algo aguada (se pasó de caldo) «pero muy rica».",
    para: "2–3",
    ing: ["45 g de tao jiao (3 cucharadas), con los granos un poco aplastados", "20 g de jengibre fresco, rallado o picado muy fino", "3 dientes de ajo picados muy finos", "3–5 chiles ojo de pájaro picados (o chile verde largo: con menos de la mitad picaba bastante)", "15 ml de vinagre blanco o de arroz", "15 ml de soja oscura dulce (Kikkoman Sweet Soy o Lee Kum Kee dark + 5 g más de azúcar)", "10–15 g de azúcar", "15 ml de caldo de cocer el pollo, o agua", "5–10 ml de lima, opcional"],
    pasos: [
      "Machaca ligeramente el ajo, el jengibre y el chile en el mortero, solo para que suelten jugo.",
      "En un bol, mezcla el tao jiao, el azúcar, el vinagre, la soja oscura y el caldo hasta que el azúcar se disuelva.",
      "Añade lo del mortero y mezcla.",
      "Reposo de 15 minutos.",
      "Prueba: salada y dulce a la vez, punto ácido, picor y el jengibre bien presente. Muy salada → caldo; plana → vinagre o jengibre."
    ],
    claves: ["Con Haday 黄豆酱 (la que encontraste): misma cantidad, 15–20 ml de caldo y empieza con 5 g de azúcar, que ya es dulce. Si la notas pesada, más vinagre y jengibre.", "Con miso el resultado no te convenció. Ya tienes la Healthy Boy: es la original, más clara, salada y líquida que la Haday; empieza con los 10 g de azúcar y la cantidad de caldo de la receta.", "Aguanta 3–4 días en la nevera, pero lo mejor es hacerla el mismo día."]
  },
  {
    id: "nam-prik-kapi", region: "salsas", origen: "chat", fecha: "25-nov-2026",
    th: "น้ำพริกกะปิ · ปลาทูทอด", rom: "nam prik kapi · pla thu thot", es: "Nam prik kapi con caballa frita",
    intro: "Un clásico del centro. Con kapi dulce y gamba seca «curry». En Tailandia, con pla thu; aquí la caballa o el jurel son casi lo mismo.",
    para: "2",
    ing: ["15 g de kapi dulce", "3 dientes de ajo", "5–8 chiles ojo de pájaro", "10 g de gamba seca «curry»", "30 ml de lima", "5 ml de salsa de pescado", "5 g de azúcar", "15 ml de agua", "Para acompañar: 2 caballas pequeñas enharinadas y fritas hasta que crujan; pepino, col y judía verde crudos o al vapor; una tortilla francesa; arroz jazmín"],
    pasos: [
      "Tuesta el kapi en papel de aluminio (ver «Kapi tostado»).",
      "Machaca el ajo, los chiles y la gamba seca.",
      "Añade el kapi, la lima, la salsa de pescado, el azúcar y el agua.",
      "Tiene que quedar una salsa espesa: salada y ácida, con el picante encima."
    ],
    claves: ["Es comida completa: salsa en el centro, todo lo demás alrededor para mojar."]
  },
  {
    id: "nam-prik-noom", region: "salsas", origen: "nueva",
    th: "น้ำพริกหนุ่ม", rom: "nam prik noom", es: "Nam prik noom (chile verde asado, Chiang Mai)",
    intro: "Tienes uno de tarro: este es para hacerlo en casa y comparar. Pasta de chiles verdes, chalota y ajo asados, en hebras, no en puré.",
    para: "2",
    ing: ["6–8 chiles verdes largos de tienda asiática (si pican poco, añade 1–2 ojo de pájaro)", "4 chalotas, con piel", "6 dientes de ajo, con piel", "10–15 ml de salsa de pescado (o sal al gusto)", "Cilantro picado, opcional"],
    pasos: [
      "Asa chiles, chalotas y ajos con piel —a la brasa, en sartén seca o bajo el grill— hasta que la piel tenga zonas negras y estén blandos (10–15 minutos, dándoles la vuelta).",
      "Pélalos.",
      "En el mortero, machaca primero ajo y chalota con una pizca de sal y después los chiles, solo hasta deshilacharlos.",
      "Ajusta con la salsa de pescado (la versión antigua va solo con sal) y prueba."
    ],
    claves: ["Tiene que quedar fibroso, ahumado y casi sin ácido.", "Se come con verdura cruda o al vapor, huevo cocido, chicharrón y arroz glutinoso.", "El de tarro, una vez abierto, 2–3 semanas en la nevera. El casero, 3–4 días."]
  },
  {
    id: "nam-prik-ong", region: "salsas", origen: "nueva",
    th: "น้ำพริกอ่อง", rom: "nam prik ong", es: "Nam prik ong (cerdo y tomate, Chiang Mai)",
    intro: "La otra salsa del norte: roja, de cerdo picado y tomate, menos picante que el noom. Usa tu thua nao y tu kapi de curry.",
    para: "2",
    ing: ["5–6 chiles secos largos, remojados en agua caliente y sin semillas", "3 chalotas", "4 dientes de ajo", "5 g de kapi de curry, tostado", "1 disco de thua nao tostado, opcional", "1 pizca de sal", "20 ml de aceite", "150 g de cerdo picado", "250 g de tomate cherry partido", "50 ml de agua", "Salsa de pescado o sal; azúcar solo si el tomate está muy ácido", "Cilantro y cebolleta"],
    pasos: [
      "Machaca en el mortero chile, sal, chalota, ajo, kapi y thua nao hasta una pasta.",
      "Sofríe la pasta en el aceite 2 minutos, hasta que huela.",
      "Añade el cerdo y cocina 3 minutos, deshaciéndolo.",
      "Añade el tomate y el agua y cocina 10–15 minutos a fuego suave, hasta una salsa espesa.",
      "Ajusta la sal (y el azúcar, si hace falta) y termina con las hierbas."
    ],
    claves: ["Se come templada, con pepino, judía larga, col, chicharrón y arroz glutinoso."]
  },
  {
    id: "nam-prik-thua-nao", region: "salsas", origen: "chat", fecha: "25-nov-2026",
    th: "น้ำพริกถั่วเน่า", rom: "nam prik thua nao", es: "Nam prik thua nao",
    intro: "Pasta de chile asado con thua nao, del norte.",
    para: "2",
    ing: ["4 chiles verdes largos", "3 chalotas", "4 dientes de ajo", "1 disco de thua nao tostado", "1 pizca de sal", "30–50 ml de agua caliente"],
    pasos: [
      "Asa en sartén seca los chiles, las chalotas y los ajos, con piel, hasta que se tuesten por fuera.",
      "Pélalos y machácalos con el thua nao tostado y la sal.",
      "Añade el agua caliente hasta que quede una pasta untable."
    ],
    claves: ["Se come con verdura cruda, chicharrón y arroz glutinoso."]
  },
  {
    id: "nam-prik-nam-poo", region: "salsas", origen: "nueva",
    th: "น้ำพริกน้ำปู", rom: "nam prik nam poo", es: "Nam prik nam poo (con tu pasta de cangrejo)",
    intro: "Para tus dos botes de nam poo, la pasta negra de cangrejo de arrozal del norte. Es intensa: poca cantidad.",
    para: "2",
    ing: ["3 chalotas, con piel", "3 dientes de ajo, con piel", "3–5 chiles ojo de pájaro (o secos)", "1–2 cucharadas de nam poo (15–25 g)", "15 ml de agua", "Hierba limón picada fina, opcional"],
    pasos: [
      "Asa chalotas, ajos y chiles en sartén seca hasta que se ablanden; pela.",
      "Machácalos en el mortero.",
      "En una sartén pequeña, calienta el nam poo con el agua 1–2 minutos, removiendo.",
      "Mezcla con lo del mortero. Prueba antes de añadir sal: el nam poo ya es salado."
    ],
    claves: ["Con verduras al vapor (col, judía larga, berenjena) y arroz glutinoso.", "El bote, en la nevera con la tapa reforzada (zip o al vacío con el bote dentro); uno se puede congelar.", "Otro uso: una cucharadita en un som tum al estilo del norte (tam nam poo)."]
  },
  {
    id: "nam-jim-satay", region: "salsas", origen: "nueva",
    th: "น้ำจิ้มสะเต๊ะ · อาจาด", rom: "nam jim sate · ajat", es: "Salsa de cacahuete y ajat (pepino)",
    intro: "El satay llegó del mundo malayo-indonesio y en Bangkok se sirve siempre con estas dos: la de cacahuete y el encurtido rápido de pepino que la corta.",
    para: "2",
    ing: ["Salsa: 100 g de cacahuete tostado molido grueso", "20 g de pasta de curry rojo", "200 ml de leche de coco", "20 g de azúcar de palma", "15 ml de pasta de tamarindo", "5 ml de salsa de pescado o una pizca de sal", "Ajat: 50 ml de vinagre blanco, 30 g de azúcar, 50 ml de agua, 2 g de sal", "½ pepino en cuartos de rodaja finos, 1 chalota en láminas, 1 chile rojo en rodajas"],
    pasos: [
      "Ajat: hierve vinagre, azúcar, agua y sal hasta disolver; enfría. Echa por encima del pepino, la chalota y el chile justo antes de servir.",
      "Salsa: fríe la pasta de curry en 50 ml de la leche de coco 2–4 minutos, hasta que suelte aceite.",
      "Añade el resto del coco, el cacahuete, el azúcar y el tamarindo y cocina 5–8 minutos a fuego suave, removiendo, hasta que espese.",
      "Ajusta la sal con la salsa de pescado."
    ],
    claves: ["Espesa al enfriar: aclárala con un poco de agua o coco.", "El ajat no se guarda: el pepino se ablanda en unas horas."]
  },
  {
    id: "prik-nam-som", region: "salsas", origen: "nueva",
    th: "พริกน้ำส้ม", rom: "prik nam som", es: "Chile en vinagre",
    intro: "El ácido de las sopas de fideos y los fideos salteados (phat see ew, rat na).",
    para: "una mesa",
    ing: ["50 ml de vinagre blanco", "2–3 chiles (rojo largo o verde) en rodajas"],
    pasos: ["Mézclalo y déjalo 30 minutos antes de usarlo."],
    claves: ["En la nevera aguanta semanas."]
  },
  {
    id: "khrueang-prung", region: "salsas", origen: "nueva", tipo: "guia",
    th: "เครื่องปรุง", rom: "khrueang prung", es: "Los cuatro botes de las sopas de fideos",
    intro: "En cualquier puesto de fideos hay cuatro botes para que cada uno termine su cuenco a su gusto.",
    secciones: [
      { t: "Qué hay en la bandeja", l: ["Prik pon: chile seco tostado (picante).", "Prik nam pla: chile en salsa de pescado (salado).", "Prik nam som: chile en vinagre (ácido).", "Azúcar blanco (dulce)."] },
      { t: "Cómo se usa", l: ["Primero se prueba el caldo tal cual.", "Luego se ajusta poco a poco: es el equilibrio de sabores hecho en la mesa.", "En casa: ten los tres preparados (prik pon, prik nam pla y prik nam som) y un azucarero cuando hagas nam ngiao o cualquier sopa de fideos."] }
    ]
  },

  // ───────────── ISAN (del chat) ─────────────
  {
    id: "som-tum", region: "isan", origen: "chat", fecha: "25-nov-2026",
    th: "ส้มตำไทย · ตำลาว", rom: "som tum Thai · tum Lao", es: "Som tum: el Thai y el de Isan",
    intro: "Todo som tum sale de dos bases: la Thai (dulce y ácida, con gamba seca) y la Lao/Isan (con pla ra, más funky). En el krok de madera.",
    para: "2",
    ing: ["150 g de papaya verde en tiras finas (si no hay: pepino o zanahoria)", "1 diente de ajo", "2–4 chiles ojo de pájaro", "1 cucharada (10 g) de gamba seca «papaya salad»", "2 judías verdes en trozos de 3 cm", "6 tomates cherry partidos", "20 ml de lima", "10–15 ml de salsa de pescado", "10 g de azúcar de palma o moreno"],
    pasos: [
      "Machaca el ajo y los chiles, sin hacerlos pasta.",
      "Añade la gamba y las judías y dales unos golpes.",
      "Añade el azúcar, la lima y la salsa de pescado, y mezcla hasta que se disuelva el azúcar.",
      "Echa los tomates y la papaya. Mezcla golpeando con el mazo y dando la vuelta con una cuchara: se magulla, no se tritura.",
      "Prueba: ácido, salado y picante a la vez, con el dulce por debajo."
    ],
    claves: ["Tum Lao (Isan): quita el azúcar y la gamba, baja la salsa de pescado a 5 ml y añade 20 ml de pla ra Megachef. Se come con arroz glutinoso.", "Término medio que te propusieron: gamba + 5 ml de pla ra.", "Para el tum Thai, la Claude del móvil también te dio esta otra versión, más cargada (dice «1 ración» con la misma papaya: tómala como la versión más dulce y con tamarindo y cacahuete): 1 ajo, 1–4 chiles, 20 g de azúcar de palma, 20 ml de salsa de pescado, 25 ml de lima, 10 g de tamarindo, 150 g de papaya, 20 g de judía, 60 g de cherry, 8 g de gamba seca y 20 g de cacahuete.", "Con nam poo: en el norte hacen som tum con nam poo (tam nam poo); prueba una cucharadita."]
  },
  {
    id: "kor-moo-yang", region: "isan", origen: "nueva",
    th: "คอหมูย่าง", rom: "kor moo yang", es: "Cuello de cerdo a la brasa",
    intro: "El cuello adobado, a la brasa, en láminas, para mojar en jaew. Es la carne del paso 2 y la que luego se aliña en el paso 3 (nam tok). Aquí, con presa, aguja o cabecero; el secreto también le va muy bien.",
    para: "2",
    ing: ["400 g de presa, aguja o cabecero ibérico, en filetes de unos 2 cm", "Majado: 3 dientes de ajo, 2 raíces de cilantro (o un puñado de tallos), ½ cucharadita de pimienta blanca en grano", "15 ml de salsa de ostras", "15 ml de salsa de soja clara", "10 ml de salsa de pescado", "10 g de azúcar de palma (o moreno)", "5 ml de soja oscura dulce, para el color (opcional)", "30 ml de leche de coco (opcional: más jugosa y dora mejor)", "Para servir: jaew, arroz glutinoso, col y judía larga crudas"],
    pasos: [
      "Machaca en el mortero la pimienta primero, luego la raíz de cilantro y al final el ajo, hasta una pasta.",
      "Mézclala con las salsas, el azúcar y, si la usas, la leche de coco, hasta disolver el azúcar.",
      "Unta bien la carne y déjala en la nevera de 2 a 4 horas (o toda la noche).",
      "Sácala 20 minutos antes. Brasa de calor medio: 8–12 minutos en total, dándole la vuelta cada 1–2 minutos, hasta 63–65 °C en el centro.",
      "Reposo de 5 minutos. Córtala en láminas finas, a contrafibra, y sírvela con el jaew."
    ],
    claves: ["El adobo lleva azúcar y se quema: brasa media, no fuerte, y muchas vueltas. Lo que buscas es caramelizado, no negro.", "Si la vas a usar para nam tok, puedes adobarla solo con ajo, pimienta, salsa de pescado y una pizca de azúcar: el aliño ya pone el resto.", "Sin brasa: plancha o sartén de hierro muy caliente; pierde el ahumado, pero el resto funciona.", "En los puestos suelen asar el cuello en pieza entera y laminarlo después: también vale (unos 15–20 minutos, con la misma temperatura final).", "El adobo que ha tocado la carne cruda no se usa como salsa."]
  },
  {
    id: "kai-yang", region: "isan", origen: "nueva",
    th: "ไก่ย่าง", rom: "kai yang", es: "Pollo a la brasa estilo Isan",
    intro: "Pollo adobado con ajo, raíz de cilantro, hierba limón y pimienta blanca, asado despacio. Con jaew y arroz glutinoso, junto a un som tum: la comida Isan de calle por excelencia.",
    para: "2",
    ing: ["2–3 contramuslos con hueso y piel (500–600 g); 4 si es plato único", "Majado: 4 dientes de ajo, 3 raíces de cilantro (o tallos), la parte tierna de 1 tallo de hierba limón picada fina, 1 cucharadita (3 g) de pimienta blanca en grano", "20 ml de salsa de pescado", "15 ml de salsa de soja clara", "15 ml de salsa de ostras", "10 g de azúcar de palma (o moreno)", "5 ml de soja oscura dulce, para el color (opcional)", "30 ml de leche de coco (opcional)", "Para servir: jaew (o nam jim kai, la dulce), arroz glutinoso, som tum"],
    pasos: [
      "Machaca en el mortero la pimienta, luego la hierba limón, la raíz de cilantro y el ajo, hasta una pasta.",
      "Mézclala con las salsas, el azúcar y, si la usas, la leche de coco.",
      "Haz 2–3 cortes en la parte gruesa de cada contramuslo, úntalos bien y a la nevera, mínimo 4 horas (mejor toda la noche).",
      "Brasa de calor medio-bajo, o a fuego indirecto: 25–35 minutos, dándoles la vuelta cada 5 minutos, hasta 75–80 °C junto al hueso.",
      "Al final, 1–2 minutos sobre la parte más caliente para dorar la piel.",
      "Reposo de 5 minutos y a trozos, con el hueso."
    ],
    claves: ["Despacio: con brasa fuerte el adobo se quema antes de que el pollo esté hecho.", "Con piel queda más jugoso y es lo típico. Sin piel (como te gusta el pollo del khao man gai) se seca antes: pincela con el adobo que sobre en las primeras vueltas y guíate por el termómetro, no por el reloj.", "El adobo crudo, nunca en los últimos 5 minutos de brasa.", "En Tailandia es un pollo entero abierto, o medio, sujeto entre cañas de bambú. Los contramuslos son la adaptación para casa.", "Sin brasa: horno a 200 °C, 30–35 minutos, hasta 75–80 °C junto al hueso, y 3–4 minutos de grill para dorar.", "El adobo que ha tocado el pollo crudo no se usa como salsa."]
  },
  {
    id: "larb-nam-tok-pla-ra", region: "isan", origen: "chat", fecha: "25-nov-2026",
    th: "น้ำตกหมู · ลาบหมู", rom: "nam tok moo · larb moo", es: "Nam tok o larb de cerdo con pla ra",
    intro: "Carne asada en tiras = nam tok. Carne picada salteada sin aceite = larb. El mismo aliño.",
    para: "2",
    ing: ["300 g de presa o aguja de cerdo", "30 g de arroz glutinoso crudo para el khao khua (usarás 15 g)", "25 ml de lima", "10 ml de salsa de pescado", "15 ml de pla ra Megachef", "1 cucharadita de chile seco en polvo", "2 chalotas en láminas", "Cebolleta, y un buen puñado de menta y cilantro", "Para acompañar: arroz glutinoso y col cruda"],
    pasos: [
      "Haz el khao khua (ver Bases).",
      "Asa la carne a la plancha o a la brasa, con el centro jugoso (62–65 °C). Reposa y corta en tiras finas a contrafibra.",
      "En un bol, mezcla la lima, la salsa de pescado, el pla ra y el chile; añade la carne tibia y después 15 g del arroz tostado.",
      "Al final, la chalota, la cebolleta y las hierbas."
    ],
    claves: ["No lleva mortero: se aliña en un bol.", "Orden: aliño primero en el bol, luego la carne templada, después el khao khua y al final las hierbas. A la mesa en cuanto esté mezclado.", "Cortes: presa (la mejor), pluma, cabecero o aguja. El secreto, mejor como kor moo yang con jaew."]
  },
  {
    id: "nam-tok-jugoso-neng", region: "isan", origen: "chat", fecha: "25-nov-2026",
    th: "น้ำตก", rom: "nam tok", es: "Nam tok con mucho jugo (como el de Neng)",
    intro: "En los vídeos de YouTube sale casi seco; en Neng tenía un fondo de jugo. Así se consigue. (La receta completa del nam tok moo krob de Neng te la dieron en tarjeta y llegó cortada: queda pendiente.)",
    para: "250 g de carne",
    ing: ["25–30 ml de salsa de pescado", "35 ml de lima", "40–60 ml de caldo de cerdo templado (caldo rápido de huesos, o el fondo desglasado de la bandeja del moo krob)", "3–5 g de azúcar", "5–10 ml de pla ra, opcional", "4–5 g de chile en polvo", "15 g de khao khua", "250 g de carne asada (presa, entrecot, o moo krob en dados de 2 cm)", "Cebolla morada en medias lunas, menta entera, judía larga"],
    pasos: [
      "Mezcla todo el aliño antes de echar la carne y pruébalo a cucharadas: tiene que estar sabroso e intenso por sí solo.",
      "Añade la carne y mezcla.",
      "El khao khua al final, y a la mesa enseguida."
    ],
    claves: ["Si añades caldo sin subir salsa de pescado y lima, queda insípido: hay que hacer más aliño, no solo aguarlo.", "Mucho khao khua (como en Neng) bebe jugo: necesitas más líquido.", "Prueba una vez solo con caldo y otra con caldo + pla ra, y quédate con el que más se parezca."]
  },
  {
    id: "nam-tok-magret", region: "isan", origen: "chat", fecha: "25-nov-2026",
    th: "น้ำตกเป็ด", rom: "nam tok pet", es: "Nam tok de magret de pato",
    intro: "El larb y el nam tok de pato existen en Isan. El magret tiene la grasa que hace el papel del cuello de cerdo; el atún, no.",
    para: "2",
    ing: ["1 magret de 350–400 g", "20 g de arroz glutinoso crudo, para el khao khua", "25 ml de lima", "10 ml de salsa de pescado", "10–15 ml de pla ra Megachef", "1 cucharadita de chile seco molido", "1 pizca de azúcar", "2 chalotas en láminas finas", "2 cebolletas picadas", "Un buen puñado de menta y otro de cilantro (y culantro si lo encuentras)"],
    pasos: [
      "Haz el khao khua.",
      "Cortes en rombo en la grasa, sin llegar a la carne; sala poco.",
      "Grasa hacia abajo en sartén fría, fuego medio, 8–10 minutos hasta que la piel esté dorada y crujiente. Retira la grasa que suelte. 2–3 minutos por el lado de la carne (si hay brasa, unos segundos para el ahumado).",
      "Reposa 5 minutos. Láminas de 5 mm al bies, punto rosado.",
      "En un bol: lima, salsa de pescado, pla ra, chile y azúcar. Echa la carne tibia con su jugo de la tabla. Mezcla, 1 cucharada de khao khua, la chalota, la cebolleta y las hierbas, y vuelve a mezclar con suavidad.",
      "Prueba: ácido, salado y picante, en ese orden."
    ],
    claves: ["El pato es más graso: un poco más de lima y de hierba.", "La grasa que sueltas es oro para un arroz frito.", "Pasado de punto, el magret se vuelve correoso."]
  },
  {
    id: "nam-tok-lengua", region: "isan", origen: "chat", fecha: "25-nov-2026",
    th: "น้ำตกลิ้นวัว", rom: "nam tok lin wua", es: "Lengua de ternera para nam tok",
    intro: "Estaba en las cartas de Somtum Der y Larb Lab Lab. La parte trasera, la ancha: más grasa infiltrada y más tierna. La punta, picada para un larb.",
    para: "una lengua",
    ing: ["1 lengua de ternera (parte trasera)", "Aliño del nam tok (ver «Nam tok con mucho jugo»)"],
    pasos: [
      "Al vacío a 70 °C durante 24 horas (o 68 °C 48 horas).",
      "Pélala en caliente y enfríala.",
      "Filetes de 1–1,5 cm, a la brasa fuerte 1–2 minutos por lado.",
      "Córtala en láminas y aliña como el nam tok."
    ],
    claves: ["El líquido de cocción sirve de caldo para el jugo."]
  },

  // ───────────── CENTRO (del chat) ─────────────
  {
    id: "tom-yum-kung", region: "centro", origen: "chat", fecha: "25-nov-2026",
    th: "ต้มยำกุ้ง", rom: "tom yum kung", es: "Tom yum de gambas con nam prik pao",
    intro: "Con tu único sobre de nam prik pao Maepranom (25 g): va entero aquí.",
    para: "2",
    ing: ["700 ml de agua o caldo de gamba (hecho con las cabezas)", "2 tallos de hierba limón aplastados", "4 láminas de galanga", "4 hojas de lima kaffir rotas", "3 chiles aplastados", "150 g de champiñón o seta de ostra", "300 g de gambas", "1 sobre de nam prik pao (25 g)", "30 ml de salsa de pescado", "40 ml de lima", "50 ml de leche evaporada o de coco, opcional"],
    pasos: [
      "Hierve el agua o el caldo con la hierba limón, la galanga, la lima kaffir y los chiles.",
      "A los 5 minutos, las setas y las gambas: 2 minutos.",
      "Apaga el fuego y añade el nam prik pao, la salsa de pescado y la lima.",
      "Versión cremosa (nam khon): añade la leche evaporada o de coco."
    ],
    claves: ["La lima, siempre con el fuego apagado: hervida amarga."]
  },
  {
    id: "khao-khluk-kapi", region: "centro", origen: "chat", fecha: "25-nov-2026",
    th: "ข้าวคลุกกะปิ", rom: "khao khluk kapi", es: "Arroz salteado con kapi",
    intro: "Plato de «montar»: el arroz en el centro y montoncitos alrededor. Con kapi dulce y gamba seca.",
    para: "2",
    ing: ["2 dientes de ajo picados", "15 ml de aceite", "20 g de kapi dulce", "400 g de arroz cocido del día anterior, frío", "15 g de gamba seca «curry», frita 1 minuto hasta crujiente", "Tortilla en tiras finas", "Chalota en láminas", "Mango verde en tiras (o manzana Granny Smith)", "Chile en rodajas", "Opcional: 200 g de panceta en dados, dorada y cocida con 30 g de azúcar y 15 ml de salsa de pescado hasta que espese"],
    pasos: [
      "Dora el ajo en el aceite.",
      "Añade el kapi y deshazlo 1 minuto.",
      "Echa el arroz y saltéalo hasta que quede de color uniforme.",
      "Sirve con los montoncitos alrededor."
    ],
    claves: []
  },
  {
    id: "phak-bung", region: "centro", origen: "chat", fecha: "26-nov-2026",
    th: "ผัดผักบุ้งไฟแดง", rom: "phat phak bung fai daeng", es: "Espinaca de agua al wok",
    intro: "«Fai daeng», fuego rojo: la llamarada del wok. Estaba en la carta de Neng, también con moo krob.",
    para: "2",
    ing: ["1 manojo de espinaca de agua (ผักบุ้ง)", "2 dientes de ajo machacados", "1–2 chiles", "1 cucharada de salsa de ostras", "1 cucharadita de tao jiao", "Un chorrito de agua", "Un poco de aceite"],
    pasos: [
      "Corta en trozos de unos 8 cm, separando tallos y hojas.",
      "En un bol, mezcla ajo, chile, salsa de ostras, tao jiao y el agua.",
      "Wok o sartén muy caliente con aceite: los tallos primero, después las hojas y la salsa, 1–2 minutos removiendo."
    ],
    claves: ["Tiene que quedar verde brillante y con el tallo crujiente."]
  },
  {
    id: "khai-dao", region: "centro", origen: "chat", fecha: "25-nov-2026",
    th: "ไข่ดาว", rom: "khai dao", es: "Huevo frito crujiente con Maggi",
    intro: "La cena de cinco minutos de media Tailandia.",
    para: "1",
    ing: ["1 huevo", "Mucho aceite", "Arroz jazmín", "½ sobre de Maggi", "Unas gotas de prik nam pla"],
    pasos: ["Fríe el huevo en mucho aceite caliente, con los bordes crujientes.", "Sobre el arroz, con el Maggi y el prik nam pla por encima."],
    claves: ["También va bien con un phat kaphrao o un arroz frito."]
  },
  {
    id: "judias-mungo", region: "centro", origen: "chat", fecha: "16-nov-2026",
    th: "ถั่วทองทอด", rom: "thua thong thot", es: "Judías mungo fritas (para el mango sticky rice)",
    intro: "El crujiente de encima del mango sticky rice. La pediste para guardarla. (La receta completa del mango sticky rice está pendiente.)",
    para: "un bote",
    ing: ["Moong dal amarilla (judía mungo pelada y partida), de tienda asiática o india", "Aceite para freír", "Sal"],
    pasos: [
      "Remójalas unas 2 horas.",
      "Escúrrelas y sécalas muy bien con un paño.",
      "Fríelas a fuego medio 4–5 minutos, hasta que estén doradas y crujientes.",
      "Escúrrelas sobre papel y sala un poco."
    ],
    claves: ["Aguantan crujientes varios días en bote hermético.", "Alternativa: tostarlas en sartén seca (quedan menos crujientes)."]
  },

  // ───────────── NORTE (del chat) ─────────────
  {
    id: "larb-khua", region: "norte", origen: "mixta", fecha: "25-nov-2026", nota: "Ingredientes del chat del 25-nov; los pasos se han escrito para esta web.",
    th: "ลาบคั่ว", rom: "larb khua", es: "Larb del norte salteado",
    intro: "La versión cocinada del larb del norte. La cruda con sangre (larb dip), con cerdo nunca: transmite Streptococcus suis y triquina; se come siempre hecho. No lleva lima ni khao khua: el sabor viene de las especias secas y el makhwaen del nam prik larb.",
    para: "2",
    ing: ["300 g de cerdo picado, con algo de grasa (aguja o un poco de panceta)", "1–2 cucharadas (10–20 g) de nam prik larb Mae Chan Nuan", "4 dientes de ajo y 2 chalotas: una parte frita aparte para coronar (ver «Ajo frito y chalota frita»), el resto crudo como guarnición", "Salsa de pescado o sal, para ajustar", "Cebolleta, cilantro y culantro", "Aceite o manteca de cerdo", "Recomendable: menta, phak paew si lo encuentras, 50 ml de caldo de cerdo", "Más auténtico, opcional: hígado, tripa o piel de cerdo cocidos y picados"],
    pasos: [
      "Fríe aparte parte del ajo y de la chalota hasta que estén crujientes; resérvalos.",
      "Mezcla el cerdo con el nam prik larb.",
      "Saltéalo en un poco de grasa con un chorrito de caldo hasta que esté hecho y casi seco.",
      "Ajusta con salsa de pescado o sal y termina con el ajo y la chalota fritos y las hierbas. El ajo y la chalota crudos, al lado."
    ],
    claves: ["Con arroz glutinoso, pepino, judía larga cruda y hojas frescas.", "Si el cerdo es muy magro, queda seco."]
  },
  {
    id: "nam-ngiao", region: "norte", origen: "chat", fecha: "25-nov-2026",
    th: "น้ำเงี้ยว", rom: "nam ngiao", es: "Nam ngiao (sin flor de ngiu ni sangre)",
    intro: "La sopa de fideos del norte, en versión de Madrid.",
    para: "2",
    ing: ["Pasta: 6 chiles secos remojados, 4 chalotas, 4 dientes de ajo, 1 tallo de hierba limón, 1 disco de thua nao tostado, 10 g de kapi de curry", "20 ml de aceite", "200 g de cerdo picado", "300 g de tomate cherry partido", "1 l de agua", "400 g de costilla de cerdo en trozos", "Salsa de pescado", "Fideo fino de arroz cocido", "Cilantro, cebolleta, ajo frito, brotes de soja y lima"],
    pasos: [
      "Machaca la pasta en el mortero.",
      "Sofríela en el aceite 2 minutos.",
      "Añade el cerdo picado y el tomate, 5 minutos.",
      "Echa el agua y la costilla y deja a fuego lento 40–60 minutos, hasta que la costilla esté tierna.",
      "Sazona con salsa de pescado.",
      "Sirve sobre el fideo, con las hierbas, el ajo frito, los brotes y la lima al lado."
    ],
    claves: ["En la mesa, los cuatro botes (ver «Los cuatro botes de las sopas de fideos»)."]
  },

  // ───────────── SUR (del chat) ─────────────
  {
    id: "kaeng-som", region: "sur", origen: "chat", fecha: "25-nov-2026",
    th: "แกงส้มกุ้ง", rom: "kaeng som kung", es: "Kaeng som de gambas",
    intro: "Curry ácido del sur, sin coco. Con kapi de curry y gamba seca. El que más se parece a lo que comiste en Krabi.",
    para: "2",
    ing: ["Pasta: 8 chiles secos remojados y sin semillas, 4 chalotas, 3 dientes de ajo, 20 g de cúrcuma fresca (o 1 cucharadita molida), 15 g de kapi de curry tostado, 10 g de gamba seca «curry»", "700 ml de agua", "300 g de verdura: papaya verde, col, judía, coliflor o calabacín", "300 g de gambas o pescado blanco en trozos", "30–40 ml de pasta de tamarindo", "20 ml de salsa de pescado", "5–10 g de azúcar"],
    pasos: [
      "Machaca la pasta en el mortero.",
      "Hierve el agua y disuelve la pasta.",
      "La verdura, 5 minutos.",
      "Las gambas o el pescado, 2–3 minutos.",
      "Ajusta con el tamarindo, la salsa de pescado y el azúcar."
    ],
    claves: ["Tiene que quedar ácido primero, luego salado y picante.", "Con cúrcuma ya es la versión amarilla, kaeng lueang."]
  }
];

// Lo que tienes. Solo lo confirmado; lo dudoso va marcado.
export const DESPENSA = [
  { grupo: "Traído de Tailandia (inventario de tus fotos, 25-nov-2026)", items: [
    { n: "Salsa de pescado MegaChef ×2", c: "Despensa; nevera tras abrir." },
    { n: "Pla ra MegaChef (rosa) y Zab Mike", c: "Ya cocidos y sazonados (en la etiqueta pone ต้มสุก o ปรุงสุก): se usan sin hervir. Un pla ra que no lo ponga, hervido antes (el crudo transmite un parásito del hígado). Megachef, más limpia: empieza por ella. Nevera tras abrir." },
    { n: "Kapi Laem Thong ×2: dulce (cad. 31/01/2027) y de curry (cad. 30/09/2027)", c: "Nevera, en bolsa zip. Siempre tostado." },
    { n: "Nam prik kung siap Phuket", c: "Listo para comer: sobre arroz jazmín, con huevo y pepino. Nevera tras abrir." },
    { n: "Nam prik noom (tarro)", c: "Listo. Abierto, 2–3 semanas en nevera." },
    { n: "Thua nao ×2 paquetes (discos)", c: "Al vacío y congelado, en paquetes de 2–3." },
    { n: "Pu ong 90 g (cad. 02/11/2027) y ong mun pu (cad. 17/10/2027)", c: "Conservas: cerradas, en el armario; abiertas, 5–7 días en nevera o en cubitos congelados. Abrir de una en una." },
    { n: "Gamba seca ×2: «Papaya salad» (som tum) y «Curry»", c: "Al vacío y congelada, en porciones de 50 g; se usa directamente." },
    { n: "Nam prik pao Maepranom, 1 sobre de 25 g", c: "Reservado para el tom yum." },
    { n: "Maggi, 7 sobres", c: "" },
    { n: "Nam poo ×2", c: "Nevera, con la tapa reforzada; uno se puede congelar." }
  ]},
  { grupo: "Comprado en Madrid", items: [
    { n: "Arroz glutinoso Sky Swan, variedad Sanpatong (Oriental Market)", c: "Vale para el vapor, el khao khua y el mango sticky rice." },
    { n: "Tao jiao Healthy Boy (เต้าเจี้ยว ตราเด็กสมบูรณ์)", c: "La de verdad para la salsa del khao man gai (encontrada el 27-nov-2026)." },
    { n: "Pasta de soja amarilla Haday 黄豆酱", c: "La alternativa china, para comparar.", duda: true },
    { n: "Chiles secos Eaglobe 小辣椒干", c: "Para el prik pon.", duda: true },
    { n: "Nam prik larb Mae Chan Nuan (sobres, del norte)", c: "Para el larb khua.", duda: true },
    { n: "Pasta de khao soi Mae Noi", c: "Para el khao soi.", duda: true }
  ]},
  { grupo: "Utensilios", items: [
    { n: "Krok de madera (traído de Tailandia)", c: "Para el som tum." },
    { n: "Morteros: granito, almirez de bronce, mármol y molcajete", c: "Bronce: solo especias secas. Nada ácido en bronce ni mármol. Molcajete: salsas ácidas." },
    { n: "Kratip ×2", c: "Para servir el arroz glutinoso.", duda: true },
    { n: "Huad (cono de bambú para el vapor)", c: "", duda: true },
    { n: "Envasadora al vacío y congelador", c: "El vacío no conserva por sí solo lo húmedo: siempre con frío." }
  ]},
  { grupo: "Para comprar en Madrid (Usera, Oriental Market)", items: [
    { n: "Hierbas: hierba limón, galanga (fresca si la hay; si no, congelada), lima kaffir, cilantro con raíz, menta, cebolleta, culantro, cúrcuma fresca", c: "" },
    { n: "Verdura: papaya verde, judía larga, tomate cherry, lima, chile ojo de pájaro, chiles verdes largos, chalota, espinaca de agua", c: "" },
    { n: "Despensa: arroz jazmín, fideo fino de arroz, tamarindo en bloque, azúcar de palma, soja oscura dulce, leche de coco Aroy-D o Chaokoh, moong dal, chiles secos largos (para pastas), pasta de curry rojo, vinagre blanco, cacahuete tostado, salsa de ostras", c: "" }
  ]}
];
