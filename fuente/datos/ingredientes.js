// Propuesta (1-dic-2026, corregida con las revisiones A y B): fichas de ingredientes especiales; «recetas» = ids que lo usan en sus ingredientes o en sus claves (más la receta propia del ingrediente, si existe). Sale solo de chats, memoria y recetas de la web; lo que no consta, vacío.
export const INGREDIENTES = [
  {
    "id": "salsa-de-pescado",
    "nombre": "Salsa de pescado",
    "otros": [
      "nam pla",
      "น้ำปลา",
      "น้ำปลาแท้"
    ],
    "cocina": "Tailandia",
    "que": "La sal de la cocina tailandesa: va en casi todo y se usa directamente.",
    "uso": [
      "Al ajustar un aliño, el salado va primero: de 5 en 5 ml, luego el ácido y el dulce al final.",
      "Si un aliño está plano, más salsa de pescado antes que más chile.",
      "Prik nam pla: 30 ml con 2–3 chiles ojo de pájaro, 1 diente de ajo en láminas y 10 ml de lima; una semana en la nevera.",
      "Cerrada, en el armario. Abierta aguanta fuera, pero en la nevera se oscurece y se vuelve fuerte mucho más despacio."
    ],
    "tengo": "MegaChef, 2 botellas.",
    "comprar": "La premium es la de primera prensada (MegaChef o artesanales de Rayong y Koh Samui). Tiparos es buena y honesta.",
    "sustituto": "En algunas salsas, sal al gusto (nam prik noom, nam jim satay).",
    "recetas": [
      "prik-nam-pla",
      "jaew",
      "nam-jim-seafood",
      "nam-prik-kapi",
      "nam-prik-noom",
      "nam-prik-ong",
      "nam-jim-satay",
      "som-tum",
      "kor-moo-yang",
      "kai-yang",
      "larb-nam-tok-pla-ra",
      "nam-tok-jugoso-neng",
      "nam-tok-magret",
      "tom-yum-kung",
      "khao-khluk-kapi",
      "larb-khua",
      "nam-ngiao",
      "kaeng-som",
      "curry-verde-tailandes"
    ],
    "fuente": "Conversaciones de ago y nov-2026 · Guía «El equilibrio de sabores» (datos-tailandia.js) · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "pla-ra",
    "nombre": "Pla ra",
    "otros": [
      "ปลาร้า",
      "น้ำปลาร้า (nam pla ra)",
      "น้ำปลาร้าปรุงรส (sazonado; no quiere decir cocido)"
    ],
    "cocina": "Tailandia (Isan)",
    "que": "Pescado fermentado con mucha sal y salvado o arroz, del Isan. En la botella huele muy fuerte; en el plato se integra. Es lo que separa el som tum de Isan del turístico y la base del jaew y del larb.",
    "uso": [
      "Tum Lao (som tum de Isan): sin azúcar ni gamba, 5 ml de salsa de pescado y 20 ml de pla ra.",
      "Jaew más de Isan: 5 ml. Nam tok o larb: 10–15 ml en el aliño.",
      "ปรุงรส en la etiqueta solo quiere decir sazonado, no cocido. Sin hervir solo si pone cocido (ต้มสุก o ปรุงสุก); si no, hervirlo antes: el crudo transmite un parásito del hígado.",
      "Cerrado, en el armario; abierto, en la nevera y dentro de una bolsa zip, porque el olor sale por el tapón.",
      "Casero: 3 partes de pescado de agua dulce (tilapia o carpa), 1 de sal y 1 de salvado de arroz tostado, sumergido, de 3 a 6 meses o más a 18–25 °C. No bajar la sal (botulismo) y hervirlo siempre 10 minutos antes de comer."
    ],
    "tengo": "MegaChef (botella rosa) y Zab Mike, sazonados (ปรุงรส). Por confirmar en la etiqueta si están cocidos (ต้มสุก / ปรุงสุก); mientras, hervirlos. MegaChef es más limpia y suave; Zab Mike, más potente.",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "larb-nam-tok-pla-ra",
      "nam-tok-jugoso-neng",
      "nam-tok-magret",
      "som-tum",
      "jaew"
    ],
    "fuente": "Conversaciones de oct y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "kapi",
    "nombre": "Kapi (pasta de gamba fermentada)",
    "otros": [
      "กะปิ",
      "สูตรกะปิหวาน (dulce)",
      "สูตรกะปิแกง (de curry)"
    ],
    "cocina": "Tailandia",
    "que": "Pasta de gamba fermentada, en bloque marrón oscuro que huele fortísimo. Aquí se tuesta siempre antes de usarla en crudo: gana aroma y es más prudente (en Tailandia también se maja sin tostar).",
    "uso": [
      "Tostado: en un paquetito plano de papel de aluminio, 2–3 minutos por sartén seca, por los dos lados.",
      "El dulce, para salsas de mojar y arroz salteado; el de curry, para pastas de curry y sopas.",
      "No se añade al curry verde: ya va dentro de la pasta (salvo en pastas occidentales sin kapi).",
      "En la nevera, cada bote dentro de una bolsa zip o un táper (el olor se pega a todo). Cuchara limpia y seca."
    ],
    "tengo": "Laem Thong, 2 botes: dulce (cad. 31/01/2027) y de curry (cad. 30/09/2027).",
    "comprar": "Tiene fama el de Klong Yai y el de Rayong.",
    "sustituto": "",
    "recetas": [
      "kapi-tostado",
      "nam-prik-kapi",
      "nam-prik-ong",
      "khao-khluk-kapi",
      "nam-ngiao",
      "kaeng-som"
    ],
    "fuente": "Conversaciones de ago, oct y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "tao-jiao",
    "nombre": "Tao jiao (soja amarilla fermentada)",
    "otros": [
      "เต้าเจี้ยว",
      "yellow bean sauce",
      "soybean paste"
    ],
    "cocina": "Tailandia",
    "que": "Granos de soja amarilla enteros en salmuera: salado, algo dulce, limpio y bastante suave. Es la base de la salsa del khao man gai.",
    "uso": [
      "Salsa del khao man gai: 45 g con los granos un poco aplastados; el jengibre es lo que manda.",
      "En salteados: una cucharadita en la espinaca de agua al wok."
    ],
    "tengo": "Healthy Boy (เต้าเจี้ยว ตราเด็กสมบูรณ์). La pasta de soja amarilla Haday 黄豆酱, por confirmar.",
    "comprar": "Healthy Boy Yellow Bean Sauce, bote de tapa amarilla con un niño dibujado: en casi todas las tiendas asiáticas de Usera y en Oriental Market.",
    "sustituto": "Haday 黄豆酱 (pasta china, pariente directa; más oscura, espesa y dulce, con harina de trigo): misma cantidad, 15–20 ml de caldo y empezar con 5–10 g de azúcar. Miso claro (shiro o awase): sale más lisa y suave. Doenjang: más pesada y coreana; con más jengibre.",
    "recetas": [
      "nam-jim-khao-man-gai",
      "phak-bung"
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "soja-oscura-dulce",
    "nombre": "Soja oscura dulce",
    "otros": [
      "ซีอิ๊วดำหวาน"
    ],
    "cocina": "Tailandia",
    "que": "Soja negra dulce, casi melaza: da color, brillo y un dulzor acaramelado.",
    "uso": [
      "Unos mililitros para el color en la salsa del khao man gai y en los adobos del kor moo yang y el kai yang."
    ],
    "tengo": "",
    "comprar": "Kikkoman «Sweet Soy Sauce» (tapón naranja), lo más parecido. Lee Kum Kee soja oscura (dark), menos dulce.",
    "sustituto": "Lee Kum Kee dark con 5 g más de azúcar; sin ninguna, subir un poco el azúcar.",
    "recetas": [
      "nam-jim-khao-man-gai",
      "kor-moo-yang",
      "kai-yang"
    ],
    "fuente": "Conversaciones de ago y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "azucar-de-palma",
    "nombre": "Azúcar de palma",
    "otros": [
      "น้ำตาลปี๊บ (nam tan pip)",
      "น้ำตาลมะพร้าว (nam tan maphrao)",
      "gula melaka (nombre malayo)"
    ],
    "cocina": "Tailandia",
    "que": "Azúcar de palma (tradicionalmente de palmira; hoy casi siempre de coco) en pasta: blanda, cremosa y pegajosa, con sabor a caramelo y un punto ahumado. Da un dulzor redondo que el azúcar blanco no da.",
    "uso": [
      "Rallado en los curris (curry verde: 30 g para 4 raciones).",
      "El dulce del som tum, del jaew, de la salsa de cacahuete y de los adobos de la brasa."
    ],
    "tengo": "",
    "comprar": "En tarrinas o en bloques envueltos en film, junto a las pastas de curry o refrigerada. Lo bueno pone 100 % coco (มะพร้าวแท้ 100%); muchas marcas lo mezclan con caña y pierde el aroma.",
    "sustituto": "Azúcar moreno.",
    "recetas": [
      "jaew",
      "nam-jim-satay",
      "som-tum",
      "kor-moo-yang",
      "kai-yang",
      "curry-verde-tailandes"
    ],
    "fuente": "Conversaciones de ago, oct y nov-2026 · Guía «El equilibrio de sabores» (datos-tailandia.js)"
  },
  {
    "id": "tamarindo",
    "nombre": "Tamarindo",
    "otros": [
      "มะขามเปียก (makham piak)",
      "น้ำมะขามเปียก (agua de tamarindo)"
    ],
    "cocina": "Tailandia",
    "que": "El ácido redondo y afrutado del jaew, del kaeng som y del phat thai.",
    "uso": [
      "Pasta: 50 g del bloque en 150 ml de agua caliente 15 minutos, estrujar y colar.",
      "No va en el curry verde: no es un curry ácido y le oscurece la salsa.",
      "En la nevera, una semana; en cubitera y congelado, meses (un cubito ≈ 15 ml)."
    ],
    "tengo": "",
    "comprar": "En bloque: da un resultado más fiable que los concentrados de bote, que varían mucho de acidez.",
    "sustituto": "Concentrado de bote: empezar por la mitad y probar.",
    "recetas": [
      "tamarindo",
      "jaew",
      "nam-jim-satay",
      "kaeng-som",
      "som-tum"
    ],
    "fuente": "Receta «Pasta de tamarindo» (datos-tailandia.js) · Conversación de oct-2026 · Guía «El equilibrio de sabores» (datos-tailandia.js)"
  },
  {
    "id": "khao-khua",
    "nombre": "Khao khua (arroz tostado molido)",
    "otros": [
      "ข้าวคั่ว"
    ],
    "cocina": "Tailandia (Isan)",
    "que": "Arroz glutinoso crudo, tostado en sartén seca hasta dorado oscuro y molido grueso. Da el aroma tostado (palomitas, frutos secos), un punto arenoso y espesa un poco el jugo para que se pegue a la carne.",
    "uso": [
      "Tostar el grano seco, sin cocer ni remojar, a fuego medio-bajo y removiendo, 8–12 minutos; moler grueso, no en polvo.",
      "Se mezcla después del aliño y se sirve enseguida: si el plato espera, el arroz se bebe el jugo.",
      "Algunas cocineras tuestan el arroz con hierba limón, hoja de lima makrut o galanga."
    ],
    "tengo": "Se hace en casa con el arroz glutinoso.",
    "comprar": "Mejor hacerlo: pierde el aroma en pocas semanas (si no huele a palomitas tostadas, está viejo).",
    "sustituto": "",
    "recetas": [
      "khao-khua",
      "jaew",
      "larb-nam-tok-pla-ra",
      "nam-tok-jugoso-neng",
      "nam-tok-magret"
    ],
    "fuente": "Conversaciones de oct y nov-2026 · Receta «Arroz glutinoso tostado y molido» (datos-tailandia.js)"
  },
  {
    "id": "arroz-glutinoso",
    "nombre": "Arroz glutinoso",
    "otros": [
      "ข้าวเหนียว (khao niao)",
      "glutinous rice",
      "sweet rice",
      "sticky rice"
    ],
    "cocina": "Tailandia (norte e Isan)",
    "que": "El arroz del norte y de Isan. Se cuece al vapor tras un remojo largo, nunca hervido (sale una pasta), y se come con la mano.",
    "uso": [
      "Remojo de 8 a 12 horas, vapor en el huad 12–15 minutos, darle la vuelta al bloque y 10 más.",
      "Crudo, tal cual sale del paquete, para el khao khua."
    ],
    "tengo": "Sky Swan, variedad Sanpatong (Oriental Market): vale para el vapor, el khao khua y el mango sticky rice.",
    "comprar": "El de grano largo de Tailandia o Laos. Para mango sticky rice: las variedades Sanpatong, kiew ngu o RD6, o la marca Better.",
    "sustituto": "Para el khao khua, el glutinoso japonés (mochigome) vale, con un aroma más suave. La harina de arroz glutinoso, el jazmín o el arroz normal, no.",
    "recetas": [
      "arroz-glutinoso",
      "khao-khua",
      "kor-moo-yang",
      "kai-yang",
      "larb-nam-tok-pla-ra",
      "nam-tok-magret"
    ],
    "fuente": "Conversaciones de oct y nov-2026 · Receta «Arroz glutinoso al vapor» (datos-tailandia.js) · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "arroz-jazmin",
    "nombre": "Arroz jazmín",
    "otros": [
      "ข้าวหอมมะลิ (khao hom mali)"
    ],
    "cocina": "Tailandia",
    "que": "El arroz de diario del centro y del sur. Se cuece por absorción, sin sal: acompaña a platos ya salados.",
    "uso": [
      "300 g con 420 ml de agua; 390 ml si es de cosecha nueva, que absorbe menos.",
      "Para arroz frito o khao khluk kapi, el del día anterior, enfriado y a la nevera en menos de 1–2 horas."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "arroz-jazmin",
      "nam-prik-kapi",
      "khai-dao",
      "curry-verde-tailandes"
    ],
    "fuente": "Receta «Arroz jazmín» (datos-tailandia.js)"
  },
  {
    "id": "prik-pon",
    "nombre": "Prik pon (chile seco tostado y molido)",
    "otros": [
      "พริกป่น",
      "พริกป่นละเอียด (prik pon la-iat, el fino)"
    ],
    "cocina": "Tailandia",
    "que": "Chile seco tostado en sartén seca antes de molerlo. Ese tostado le da el sabor ahumado del nam tok, del larb y del jaew; el chile chino de bolsa suele ir molido sin tostar y sabe plano.",
    "uso": [
      "Del mismo chile salen dos: la mitad gruesa en el mortero (golpes de picante y tostado) y la otra muy fina en molinillo (tiñe y reparte el picante).",
      "Para un nam tok de 2: ½ cucharadita de cada uno.",
      "Tostar y moler poco cada vez: el polvo pierde aroma en pocas semanas."
    ],
    "tengo": "Se hace en casa con chiles secos pequeños (Eaglobe, por confirmar).",
    "comprar": "",
    "sustituto": "El fino puede ser cayena molida pura (que solo ponga cayena o chile). No sirven el gochugaru (dulce y de picante suave) ni el pimentón de la Vera.",
    "recetas": [
      "prik-pon",
      "jaew",
      "larb-nam-tok-pla-ra",
      "nam-tok-jugoso-neng",
      "nam-tok-magret"
    ],
    "fuente": "Conversación de nov-2026 · Receta «Chile seco tostado y molido» (datos-tailandia.js)"
  },
  {
    "id": "chiles-secos",
    "nombre": "Chiles secos",
    "otros": [
      "พริกแห้ง (prik haeng)",
      "prik kee noo haeng (ojo de pájaro seco)",
      "小辣椒干"
    ],
    "cocina": "Tailandia · China",
    "que": "Pequeños y enteros, para el prik pon (lo más parecido al ojo de pájaro seco tailandés); largos y más suaves, remojados y sin semillas, para las pastas.",
    "uso": [
      "Tostar enteros en sartén seca, a fuego bajo y removiendo, hasta que oscurezcan y huelan a tostado, sin quemarlos.",
      "Para pastas (nam prik ong, nam ngiao, kaeng som): remojados en agua caliente y sin semillas.",
      "Enteros, en bote hermético y a oscuras; al vacío y congelados aguantan aún más."
    ],
    "tengo": "Eaglobe 小辣椒干 (bolsa roja), pequeños y enteros: por confirmar.",
    "comprar": "Eaglobe, la mejor opción para el polvo; segunda, EMB «super picante». Fishwell (largos y suaves) no sirve para el polvo, sí para pastas. El 辣椒面 de bolsa suele ir molido sin tostar: mejor tostar y moler los enteros.",
    "sustituto": "",
    "recetas": [
      "prik-pon",
      "nam-prik-ong",
      "nam-ngiao",
      "kaeng-som",
      "judias-verdes-sichuan"
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "chile-ojo-de-pajaro",
    "nombre": "Chile ojo de pájaro",
    "otros": [
      "พริกขี้หนู (prik kee noo)"
    ],
    "cocina": "Tailandia",
    "que": "Chile pequeño y muy picante; el tailandés típico mide 2–3 cm. En el som tum se usa verde o rojo indistintamente.",
    "uso": [
      "Probar un trocito de la punta antes: si pica menos de lo esperado, uno o dos más.",
      "Se congela entero en bolsa y se usa directamente congelado."
    ],
    "tengo": "",
    "comprar": "En Madrid hay chiles de cultivo español etiquetados «mini pimiento chili», algo más largos (4–6 cm): no es seguro que sean ojo de pájaro, así que probar el picante. Valen para som tum, kai manao y salteados. También congelado, que funciona bien.",
    "sustituto": "",
    "recetas": [
      "prik-nam-pla",
      "nam-jim-seafood",
      "nam-jim-kai",
      "nam-jim-khao-man-gai",
      "nam-prik-kapi",
      "nam-prik-noom",
      "nam-prik-nam-poo",
      "som-tum"
    ],
    "fuente": "Conversaciones de oct y nov-2026"
  },
  {
    "id": "lima-kaffir",
    "nombre": "Hoja de lima makrut (kaffir)",
    "otros": [
      "ใบมะกรูด (bai makrut)"
    ],
    "cocina": "Tailandia",
    "que": "Hoja aromática: el cítrico del curry verde viene de ella, en aroma, no en acidez.",
    "uso": [
      "Rasgada con la mano a los lados del nervio central, no a cuchillo, para que suelte el aceite.",
      "Tom yum: 4 hojas rotas en el caldo. Curry verde: 8–10 para 4 raciones."
    ],
    "tengo": "Congelada.",
    "comprar": "Fresca o congelada, en tiendas asiáticas de Usera.",
    "sustituto": "La seca no sirve para el curry verde.",
    "recetas": [
      "tom-yum-kung",
      "curry-verde-tailandes"
    ],
    "fuente": "Conversaciones de ago y oct-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "galanga",
    "nombre": "Galanga",
    "otros": [
      "ข่า (kha)"
    ],
    "cocina": "Tailandia",
    "que": "No es jengibre: es más resinosa y pinosa. Imprescindible en el tom kha.",
    "uso": [
      "Tom yum: 4 láminas en el caldo."
    ],
    "tengo": "",
    "comprar": "Fresca si la hay; si no, congelada (Usera). En Tailandia se vende también en rodajas deshidratadas.",
    "sustituto": "",
    "recetas": [
      "tom-yum-kung"
    ],
    "fuente": "Conversación de ago-2026 · DESPENSA (datos-tailandia.js) · Memoria (viaje y cocina de Tailandia)"
  },
  {
    "id": "hierba-limon",
    "nombre": "Hierba limón",
    "otros": [
      "ตะไคร้ (takhrai)",
      "citronela (la culinaria, Cymbopogon citratus)",
      "limoncillo"
    ],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "En caldo, los tallos aplastados (tom yum).",
      "En majados y adobos, solo la parte tierna, picada fina (kai yang, nam ngiao)."
    ],
    "tengo": "",
    "comprar": "Fresca, en tiendas asiáticas de Usera.",
    "sustituto": "",
    "recetas": [
      "nam-prik-nam-poo",
      "kai-yang",
      "tom-yum-kung",
      "nam-ngiao"
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "raiz-de-cilantro",
    "nombre": "Raíz de cilantro",
    "otros": [],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "En los majados de los adobos (kor moo yang, kai yang) y en la salsa verde para marisco."
    ],
    "tengo": "",
    "comprar": "Cilantro con raíz, en tiendas asiáticas.",
    "sustituto": "Un puñado de tallos de cilantro.",
    "recetas": [
      "nam-jim-seafood",
      "kor-moo-yang",
      "kai-yang"
    ],
    "fuente": "Recetas de datos-tailandia.js · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "culantro",
    "nombre": "Culantro",
    "otros": [
      "ผักชีฝรั่ง (phak chi farang)",
      "recao"
    ],
    "cocina": "Tailandia",
    "que": "Hoja larga y dentada (Eryngium foetidum), de aroma a cilantro más intenso: es la hierba que da el sabor de calle al nam tok. No es el cilantro, aunque en Perú y otros países llaman «culantro» al cilantro.",
    "uso": [
      "Con la menta y el cilantro, en el larb y el nam tok."
    ],
    "tengo": "",
    "comprar": "Tiendas asiáticas de Usera, o tiendas latinas como culantro o recao.",
    "sustituto": "Cilantro.",
    "recetas": [
      "nam-tok-magret",
      "larb-khua"
    ],
    "fuente": "Recetas de datos-tailandia.js · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "pimienta-blanca",
    "nombre": "Pimienta blanca",
    "otros": [],
    "cocina": "Tailandia",
    "que": "La tailandesa es muy aromática.",
    "uso": [
      "En grano, en el majado de los adobos del kor moo yang y el kai yang."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "kor-moo-yang",
      "kai-yang"
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "curcuma-fresca",
    "nombre": "Cúrcuma fresca",
    "otros": [],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "Kaeng som: 20 g en la pasta; con cúrcuma ya es la versión amarilla, kaeng lueang."
    ],
    "tengo": "",
    "comprar": "Tiendas asiáticas de Usera.",
    "sustituto": "1 cucharadita de cúrcuma molida por 20 g de fresca.",
    "recetas": [
      "kaeng-som"
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "gamba-seca",
    "nombre": "Gamba seca",
    "otros": [
      "กุ้งแห้ง (kung haeng)"
    ],
    "cocina": "Tailandia",
    "que": "Gamba secada; la calidad varía mucho.",
    "uso": [
      "La pequeña, «papaya salad», para machacar en el som tum; la más grande, «curry», para salsas, curris y para freír (1 minuto en aceite, hasta que cruja).",
      "Al vacío y en el congelador, en porciones de 50 g: se usa directamente congelada. Fuera del frío se enrancia y coge olor en semanas; congelada aguanta un año."
    ],
    "tengo": "2 bolsas, «Papaya salad» y «Curry» (por confirmar si ya están al vacío y congeladas).",
    "comprar": "Que el color sea natural, naranja pálido: el rojo intenso delata colorante. Las buenas son enteras y flexibles. En Madrid, en Usera y en Oriental Market (PSP de Tailandia, congelada, calidad media).",
    "sustituto": "",
    "recetas": [
      "nam-prik-kapi",
      "som-tum",
      "khao-khluk-kapi",
      "kaeng-som"
    ],
    "fuente": "Conversaciones de oct y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "thua-nao",
    "nombre": "Thua nao (discos de soja fermentada)",
    "otros": [
      "ถั่วเน่าแผ่น (thua nao phaen)",
      "ถั่วเน่าป่น (molido)"
    ],
    "cocina": "Tailandia (norte, cocina shan)",
    "que": "Discos de soja fermentada y secada al sol, de la cocina shan y del norte. Hacen de umami de fondo, como un miso seco.",
    "uso": [
      "No se come así: un disco por la llama o por sartén seca, 20–30 segundos por lado, hasta que huela a tostado y quiebre; luego se machaca.",
      "Se tuesta directamente congelado. No tostarlo ni molerlo antes de guardarlo: en polvo pierde el aroma enseguida.",
      "Al vacío y en el congelador, en paquetes de 2–3 discos y con el modo suave (son frágiles): más de un año."
    ],
    "tengo": "2 paquetes de discos (por confirmar si ya están al vacío y congelados).",
    "comprar": "Solo en el norte de Tailandia (mercado matinal de Chiang Rai). Los discos aguantan mejor que el molido.",
    "sustituto": "",
    "recetas": [
      "thua-nao-tostado",
      "nam-prik-ong",
      "nam-prik-thua-nao",
      "nam-ngiao"
    ],
    "fuente": "Conversaciones de oct y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "nam-poo",
    "nombre": "Nam poo (pasta negra de cangrejo)",
    "otros": [
      "น้ำปู",
      "น้ำปู๋ (nam pu)"
    ],
    "cocina": "Tailandia (norte)",
    "que": "Cangrejo de arrozal machacado entero, colado y cocido durante horas hasta una pasta negra y espesa, como melaza. Terroso, amargo y fermentado; se usa en muy poca cantidad.",
    "uso": [
      "Nam prik nam poo: 1 cucharada (15 g) con chiles, ajo, chalota y hierba limón asados con piel y machacados.",
      "En el som tum de Isan, cambiar la mitad del pla ra por una cucharadita, disuelta antes en la lima.",
      "Media cucharadita en el caldo del nam ngiao, junto al thua nao.",
      "En la nevera aguanta varios meses. Las tapas de rosca no cierran del todo: pasarlo a un tarro hermético, o el bote dentro de una bolsa zip o envasado al vacío. Uno se puede congelar y rascar con una cucharilla.",
      "Sacarlo siempre con cuchara limpia y seca; si hay moho o huele agrio, fuera."
    ],
    "tengo": "2 botes de tapa roja con un cangrejo dibujado.",
    "comprar": "Norte de Tailandia. No confundir con la grasa de cangrejo (mun poo), que es naranja.",
    "sustituto": "",
    "recetas": [
      "nam-prik-nam-poo"
    ],
    "fuente": "Conversaciones de ago y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "grasa-de-cangrejo",
    "nombre": "Grasa de cangrejo (pu ong, ong mun pu)",
    "otros": [
      "ปูอ่อง",
      "อ่องมันปู",
      "มันปู (mun poo)",
      "crab paste with bean oil"
    ],
    "cocina": "Tailandia (norte)",
    "que": "Grasa y coral de cangrejo cocinados, del norte; naranja. Da una profundidad marina a curris y arroces.",
    "uso": [
      "Calentar 2–3 cucharadas hasta que burbujee y comer con arroz glutinoso y verdura cruda.",
      "Arroz frito: ajo dorado, 2 cucharadas, arroz frío y un huevo.",
      "Cerrado, en un armario fresco y oscuro hasta la fecha. Al abrir: tapa sin abombar, sin gas y olor a mar. Abierto, 5–7 días en la nevera, o en cubitos congelados y al vacío (2–3 meses); no recongelar."
    ],
    "tengo": "Pu ong 90 g (cad. 02/11/2027) y ong mun pu (cad. 17/10/2027), en conserva.",
    "comprar": "La de exportación, «crab paste with bean oil» (Por Kwan), va diluida en aceite de soja. En el estante: si el aceite va primero o segundo en los ingredientes, es la diluida; si va primero el cangrejo, la buena.",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversaciones de ago y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "nam-prik-pao",
    "nombre": "Nam prik pao",
    "otros": [
      "น้ำพริกเผา"
    ],
    "cocina": "Tailandia",
    "que": "Chile tostado en aceite con tamarindo y azúcar de palma: una mermelada de chile, dulce y ahumada. La base del tom yum bueno.",
    "uso": [
      "Tom yum: el sobre entero (25 g), con el fuego apagado, junto a la salsa de pescado y la lima."
    ],
    "tengo": "Maepranom, 1 sobre de 25 g (reservado para el tom yum).",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "tom-yum-kung"
    ],
    "fuente": "Conversaciones de ago y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "nam-prik-noom-tarro",
    "nombre": "Nam prik noom (de tarro)",
    "otros": [
      "น้ำพริกหนุ่ม"
    ],
    "cocina": "Tailandia (Chiang Mai)",
    "que": "Pasta de chiles verdes asados con chalota y ajo, de Chiang Mai: fibrosa, ahumada y casi sin ácido. La de tarro viene lista para comer.",
    "uso": [
      "Tal cual, con verdura cruda o al vapor, huevo cocido, chicharrón y bolas de arroz glutinoso.",
      "Con salchicha a la brasa: lo más parecido al sai ua.",
      "Abierto, 2–3 semanas en la nevera. Se puede congelar en porciones (pierde algo de textura)."
    ],
    "tengo": "Un tarro.",
    "comprar": "En tarro o sobre sellado: la fresca de mercado no viaja.",
    "sustituto": "La casera (receta «Nam prik noom»).",
    "recetas": [
      "nam-prik-noom"
    ],
    "fuente": "Conversaciones de ago y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "nam-prik-kung-siap",
    "nombre": "Nam prik kung siap",
    "otros": [
      "น้ำพริกกุ้งเสียบ"
    ],
    "cocina": "Tailandia (Phuket)",
    "que": "Sofrito de gamba ahumada del sur, dulce y picante. Viene listo para comer.",
    "uso": [
      "Una cucharada sobre arroz jazmín recién hecho, con huevo duro (mejor salado) y pepino, o con tortilla.",
      "Abierto, en la nevera, 2–3 semanas; congela perfecto en porciones."
    ],
    "tengo": "Nam prik kung siap Phuket, un tarro.",
    "comprar": "",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "nam-prik-larb",
    "nombre": "Nam prik larb (especias del larb del norte)",
    "otros": [
      "พริกลาบ (phrik larb)"
    ],
    "cocina": "Tailandia (norte)",
    "que": "Mezcla de especias secas del larb del norte: chile, makhwaen, pimienta larga, comino, anís estrellado… El larb khua no lleva lima ni khao khua: su sabor viene de esta mezcla.",
    "uso": [
      "Larb khua: 10–20 g para 300 g de cerdo picado."
    ],
    "tengo": "Mae Chan Nuan, en sobres (por confirmar).",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "larb-khua"
    ],
    "fuente": "Conversación de nov-2026 · Receta «Larb del norte salteado» (datos-tailandia.js) · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "pasta-khao-soi",
    "nombre": "Pasta de khao soi",
    "otros": [],
    "cocina": "Tailandia (norte)",
    "que": "Pasta de curry del norte para el khao soi, con curry en polvo.",
    "uso": [],
    "tengo": "Mae Noi (por confirmar).",
    "comprar": "",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversación de ago-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "pasta-curry-verde",
    "nombre": "Pasta de curry verde",
    "otros": [
      "khiao wan"
    ],
    "cocina": "Tailandia",
    "que": "Ya lleva el kapi dentro (salvo las marcas occidentales).",
    "uso": [
      "Se fríe en la nata del coco ya separada, 2–3 minutos, hasta que deje de oler a crudo y huela a tostado.",
      "No se le añade tamarindo, kapi ni lima encurtida; tampoco cebolla, ajo ni jengibre extra."
    ],
    "tengo": "",
    "comprar": "Maesri y Mae Ploy pican de verdad: para 4 raciones, empezar con 50 g y subir. Las occidentales son flojas: casi el doble. De mercado y por peso son más intensas que las de bote.",
    "sustituto": "",
    "recetas": [
      "curry-verde-tailandes"
    ],
    "fuente": "Conversaciones de ago y oct-2026"
  },
  {
    "id": "pasta-curry-rojo",
    "nombre": "Pasta de curry rojo",
    "otros": [
      "phrik gaeng ped"
    ],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "20 g en la salsa de cacahuete del satay."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "nam-jim-satay"
    ],
    "fuente": "Conversación de ago-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "leche-de-coco",
    "nombre": "Leche de coco",
    "otros": [],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "Abrir la lata sin agitar, freír sola la nata espesa de arriba hasta que se separe el aceite y meter ahí la pasta de curry.",
      "Una vez montado el curry, burbujeo suave: a borbotones se corta en grumos."
    ],
    "tengo": "",
    "comprar": "Que en la etiqueta solo ponga coco y agua, sin goma guar ni emulgentes, para que separe la nata. Chaokoh y Aroy-D suelen cumplirlo, pero depende del país de envasado: comprobarlo.",
    "sustituto": "Si no se separa a los 8 minutos, freír la pasta en una cucharada de aceite neutro.",
    "recetas": [
      "nam-jim-satay",
      "kor-moo-yang",
      "kai-yang",
      "curry-verde-tailandes",
      "tom-yum-kung"
    ],
    "fuente": "Conversación de oct-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "albahaca-tailandesa",
    "nombre": "Albahaca tailandesa",
    "otros": [
      "horapha"
    ],
    "cocina": "Tailandia",
    "que": "Albahaca de perfil anisado.",
    "uso": [
      "Fuera del fuego, en el último segundo: pierde el anís en treinta segundos de cocción."
    ],
    "tengo": "",
    "comprar": "Tienda asiática.",
    "sustituto": "La genovesa no la sustituye: mejor no poner nada.",
    "recetas": [
      "curry-verde-tailandes"
    ],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "berenjenas-tailandesas",
    "nombre": "Berenjenas tailandesas",
    "otros": [
      "makhuea proh",
      "makhuea puang (berenjena guisante)"
    ],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "En el curry verde: la tailandesa en cuartos y la guisante desgranada."
    ],
    "tengo": "",
    "comprar": "Tienda asiática.",
    "sustituto": "Berenjena pequeña normal en cuartos. Guisantes o brócoli, no.",
    "recetas": [
      "curry-verde-tailandes"
    ],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "brotes-de-bambu",
    "nombre": "Brotes de bambú",
    "otros": [
      "手剥笋 (shǒu bō sǔn, snack pelado a mano)"
    ],
    "cocina": "Tailandia · China",
    "que": "En el curry verde, en tiras, de lata. El snack chino «pelado a mano» ya viene cocido y sazonado: se come del paquete.",
    "uso": [
      "Curry verde: una lata de 225 g, escurridos y enjuagados.",
      "El snack, como menma en el ramen, en arroz frito o en ensalada fría china; siempre al final, porque ya lleva sal. Abierto, 4–5 días en la nevera."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "curry-verde-tailandes"
    ],
    "fuente": "Conversaciones de ago y oct-2026"
  },
  {
    "id": "espinaca-de-agua",
    "nombre": "Espinaca de agua",
    "otros": [
      "ผักบุ้ง (phak bung)"
    ],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "Al wok, a fuego muy fuerte: tiene que quedar verde brillante y con el tallo crujiente."
    ],
    "tengo": "",
    "comprar": "Tiendas asiáticas de Usera.",
    "sustituto": "",
    "recetas": [
      "phak-bung"
    ],
    "fuente": "Receta «Espinaca de agua al wok» (datos-tailandia.js) · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "papaya-verde",
    "nombre": "Papaya verde",
    "otros": [],
    "cocina": "Tailandia",
    "que": "",
    "uso": [
      "En tiras finas, magullada en el mortero, no triturada."
    ],
    "tengo": "",
    "comprar": "Tiendas asiáticas de Usera.",
    "sustituto": "Pepino o zanahoria.",
    "recetas": [
      "som-tum",
      "kaeng-som"
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "moong-dal",
    "nombre": "Judía mungo pelada (moong dal)",
    "otros": [
      "thua thong"
    ],
    "cocina": "Tailandia",
    "que": "Judía mungo pelada y partida, amarilla.",
    "uso": [
      "Remojo de 2 horas, secar muy bien y freír 4–5 minutos a fuego medio: el crujiente del mango sticky rice. Aguanta crujiente varios días en bote hermético."
    ],
    "tengo": "",
    "comprar": "Tienda asiática o india.",
    "sustituto": "",
    "recetas": [
      "judias-mungo"
    ],
    "fuente": "Conversaciones de oct y nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "maggi",
    "nombre": "Maggi",
    "otros": [],
    "cocina": "Tailandia",
    "que": "Sazonador líquido; en Tailandia, en sobres de 5 ml.",
    "uso": [
      "Unas gotas sobre huevo frito y arroz (khai dao), o en salteados."
    ],
    "tengo": "7 sobres.",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "khai-dao"
    ],
    "fuente": "Conversación de nov-2026 · DESPENSA (datos-tailandia.js)"
  },
  {
    "id": "lima-encurtida",
    "nombre": "Lima encurtida tailandesa",
    "otros": [
      "manao dong"
    ],
    "cocina": "Tailandia",
    "que": "Aporta salado y amargo, no una acidez limpia.",
    "uso": [
      "Sopas tipo tom saap, pescado al vapor y alguna bebida. No va en el curry verde."
    ],
    "tengo": "Lima encurtida tailandesa.",
    "comprar": "",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "makhwaen",
    "nombre": "Makhwaen (pimienta del norte)",
    "otros": [
      "มะแขว่น"
    ],
    "cocina": "Tailandia (norte)",
    "que": "Pimienta silvestre del norte, prima de la de Sichuan: aromática, cítrica y con cosquilleo anestésico. Es lo que hace inconfundible el sai ua y va en la mezcla del larb del norte.",
    "uso": [],
    "tengo": "",
    "comprar": "Fuera del norte es difícil de encontrar; en España, prácticamente imposible. Seca y en grano, no molida.",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversaciones de ago, oct y nov-2026"
  },
  {
    "id": "dok-ngiew",
    "nombre": "Dok ngiew (flor de ceiba seca)",
    "otros": [
      "ดอกงิ้ว"
    ],
    "cocina": "Tailandia (norte)",
    "que": "Flores secas de ceiba: aportan textura gelatinosa, no sabor. Son la flor del nam ngiao de Chiang Mai.",
    "uso": [
      "La receta de nam ngiao de la web va sin ellas."
    ],
    "tengo": "",
    "comprar": "En el norte de Tailandia; en Bangkok es más difícil.",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversaciones de ago, oct y nov-2026"
  },
  {
    "id": "krachai",
    "nombre": "Krachai (jengibre-dedo)",
    "otros": [],
    "cocina": "Tailandia",
    "que": "Raíces finas como dedos, de sabor terroso y medicinal; imprescindible en los curris de pescado.",
    "uso": [],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "pandan",
    "nombre": "Hoja de pandan",
    "otros": [
      "bai toey"
    ],
    "cocina": "Tailandia",
    "que": "Verde, con aroma a vainilla y a arroz recién hecho. Se ata en un nudo y se cuece con el arroz o la leche de coco: es el olor de los postres tailandeses.",
    "uso": [],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "mirin",
    "nombre": "Mirin",
    "otros": [
      "みりん",
      "本みりん (hon mirin)",
      "みりん風調味料 (mirin-fū chōmiryō)"
    ],
    "cocina": "Japón",
    "que": "Condimento dulce de arroz. El hon mirin lleva arroz glutinoso, koji y alcohol (12–14 %). El de tipo mirin (mirin-fū) es un jarabe de azúcares de arroz con menos del 1 % de alcohol: más dulce y más plano. El aji-mirin (el de Kikkoman, por ejemplo) es otro tipo: un condimento fermentado con sal añadida y algo de alcohol; mirar la etiqueta, porque sala la receta.",
    "uso": [
      "Hon mirin: hervirlo de 30 segundos a 1 minuto para evaporar el alcohol (tsuyu, ponzu).",
      "Mirin-fū: va directo y en algo menos de cantidad; en el misozuke no hace falta azúcar.",
      "Para pesar: ≈ 1,2 g/ml."
    ],
    "tengo": "Hinode, de tipo mirin-fū.",
    "comprar": "Que ponga 本みりん y 12–14 % de alcohol: Takara (13,6 %) o Hakutsuru (14 %); el artesanal de verdad, Mikawa Mirin (Sumiya Bunjiro). En Madrid: Tokyo-Ya (hon mirin de 1 l, al lado del mirin-fū, de envase muy parecido) y Oriental Market (Hakutsuru, 500 ml). Si pone jarabe de glucosa arriba del todo y poco alcohol, no.",
    "sustituto": "",
    "recetas": [
      "salsa-gyudon",
      "oyakodon",
      "agedashi-tofu",
      "tofu-steak-tsuyu-ankake",
      "tsuyu-zaru-soba",
      "ponzu-casera",
      "huevos-onsen",
      "tare-yakitori",
      "yemas-curadas-soja",
      "misozuke-pepino"
    ],
    "fuente": "Conversaciones de sep y oct-2026"
  },
  {
    "id": "sake",
    "nombre": "Sake (para cocinar)",
    "otros": [],
    "cocina": "Japón",
    "que": "Vino de arroz japonés. En cocina aporta aroma y redondea; en salsas se hierve un par de minutos para evaporar el alcohol. Si es sake de cocina (ryōrishu, 料理酒), suele llevar sal: mirar la etiqueta.",
    "uso": [
      "Para pesar: ≈ 1 g/ml."
    ],
    "tengo": "Sake.",
    "comprar": "",
    "sustituto": "En la salsa de gyudon: 58 g más de mirin, u omitirlo (queda algo más intensa y dulce).",
    "recetas": [
      "salsa-gyudon",
      "oyakodon",
      "tare-yakitori",
      "yemas-curadas-soja"
    ],
    "fuente": "Receta «Salsa para gyudon» (recetas-tanda1.js) · Conversación de jul-2026"
  },
  {
    "id": "dashi",
    "nombre": "Dashi",
    "otros": [
      "出汁",
      "ichiban dashi"
    ],
    "cocina": "Japón",
    "que": "Caldo de kombu y katsuobushi.",
    "uso": [
      "Kombu en agua fría, 30 minutos de remojo; calentar a fuego suave y sacarlo justo antes de que hierva. Fuera del fuego, el katsuobushi de golpe, reposar sin remover y colar sin apretar.",
      "Para mezclar con tororo, frío: el dashi caliente lo corta.",
      "Con dashi instantáneo, bajar la soja de la receta: los granulados ya vienen salados."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "Dashi en polvo (Hondashi suele indicar 1 cucharadita, ~3 g, por 300 ml de agua; mirar el bote).",
    "recetas": [
      "salsa-gyudon",
      "oyakodon",
      "agedashi-tofu",
      "tofu-steak-tsuyu-ankake",
      "tororo-jiru",
      "huevos-onsen",
      "yemas-curadas-soja"
    ],
    "fuente": "Recetas «Tororo-jiru», «Agedashi tofu» y «Tsuyu para zaru soba» (recetas-tanda1.js y sus conversaciones)"
  },
  {
    "id": "kombu",
    "nombre": "Kombu",
    "otros": [
      "alga kombu"
    ],
    "cocina": "Japón",
    "que": "Alga del dashi. El polvillo blanco es manitol y glutamato: es sabor, no suciedad; no se lava ni se quita.",
    "uso": [
      "Si hierve, amarga y suelta viscosidad.",
      "También en las legumbres (fabes) y en la ponzu en reposo: 5 g con 5 g de katsuobushi, 24 horas en la nevera, y colar."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "salsa-gyudon",
      "tsuyu-zaru-soba",
      "ponzu-casera",
      "fabes-con-verduras",
      "tororo-jiru",
      "nukadoko"
    ],
    "fuente": "Receta «Tororo-jiru» (conversación de ago-2026) · Conversaciones de sep-2026"
  },
  {
    "id": "katsuobushi",
    "nombre": "Katsuobushi",
    "otros": [
      "virutas de bonito seco"
    ],
    "cocina": "Japón",
    "que": "Virutas de bonito seco.",
    "uso": [
      "En caldo, fuera del fuego unos minutos y colar sin apretar.",
      "En una crema o un guiso, dentro de una bolsita de infusión o un filtro, 5 minutos al final con el fuego apagado, y sacarlo entero.",
      "Por encima, para rematar el agedashi y el tofu steak."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "salsa-gyudon",
      "agedashi-tofu",
      "tofu-steak-tsuyu-ankake",
      "tsuyu-zaru-soba",
      "ponzu-casera",
      "tororo-jiru"
    ],
    "fuente": "Conversación de sep-2026 · Recetas de recetas-tanda1.js"
  },
  {
    "id": "salsa-de-soja-japonesa",
    "nombre": "Salsa de soja japonesa",
    "otros": [
      "shoyu",
      "usukuchi (clara)",
      "marudaizu (de soja entera)"
    ],
    "cocina": "Japón",
    "que": "Usukuchi: clara de color pero más salada que la normal (koikuchi); para caldos (tsuyu, tororo-jiru), y no se cambia 1:1 por la normal. Marudaizu: hecha con soja entera (no desgrasada), más redonda.",
    "uso": [
      "Para pesar: ≈ 1,15 g/ml.",
      "En la ponzu, toda la sal la pone la soja."
    ],
    "tengo": "Marudaizu de Fukuoka, algo dulce, como las de Kyushu.",
    "comprar": "Para el tare de yakitori, Kikkoman vale de sobra.",
    "sustituto": "",
    "recetas": [
      "salsa-gyudon",
      "oyakodon",
      "agedashi-tofu",
      "tofu-steak-tsuyu-ankake",
      "tsuyu-zaru-soba",
      "ponzu-casera",
      "tororo-jiru",
      "huevos-onsen",
      "tare-yakitori",
      "yemas-curadas-soja"
    ],
    "fuente": "Conversación de sep-2026 · Recetas de recetas-tanda1.js"
  },
  {
    "id": "miso",
    "nombre": "Miso",
    "otros": [
      "味噌",
      "白味噌 (shiro, blanco)",
      "赤味噌 (aka, rojo)",
      "合わせ (awase, mezcla)"
    ],
    "cocina": "Japón",
    "que": "Pasta de soja fermentada. El blanco (shiro) es de color crema o beige claro, dulce y suave; el rojo (aka) lleva más fermentación, menos koji y más sal: más intenso y algo amargo. El awase es mezcla.",
    "uso": [
      "Misozuke de pepino: shiro. El rojo o el awase salan más: bajar el azúcar y acortar tiempos.",
      "El rojo, para sopas, guisos, glaseados de pescado azul o berenjena dengaku.",
      "Un miso bueno luce donde va casi solo (dengaku), no en cocciones largas.",
      "Abierto, en la nevera con film pegado a la superficie: sigue madurando y oscureciendo sin estropearse. Cerrado, en la nevera, años."
    ],
    "tengo": "Shiro y aka artesanales de Ohnoya Takeda (Hida Takayama).",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "tororo-jiru",
      "misozuke-pepino"
    ],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "koji",
    "nombre": "Koji de arroz",
    "otros": [
      "麹",
      "koji seco"
    ],
    "cocina": "Japón",
    "que": "Arroz inoculado con el hongo Aspergillus oryzae. Sus enzimas rompen el almidón en azúcares y las proteínas en aminoácidos: dulzor y mucho umami. Es la base del miso, del amazake, del shio koji y de la amino sauce.",
    "uso": [
      "Shio koji: 200 g de koji, 60 g de sal y 250–300 ml de agua, 7–10 días removiendo a diario; luego en la nevera, meses.",
      "Marinar con shio koji ≈ 10 % del peso; quitar el exceso antes de cocinar y fuego medio, porque los azúcares se queman.",
      "Amazake: con arroz cocido, entre 55 y 60 °C, 6–10 horas (por encima de ~65 °C mueren las enzimas).",
      "Abierto, en la nevera o en el congelador, para que no pierda actividad."
    ],
    "tengo": "Koji de arroz seco Miyako.",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "shio-koji"
    ],
    "fuente": "Conversación de sep-2026"
  },
  {
    "id": "tane-koji",
    "nombre": "Tane-koji",
    "otros": [],
    "cocina": "Japón",
    "que": "Cultivo iniciador (esporas) para hacer koji desde cero: con 1 g se inocula 1 kg de arroz.",
    "uso": [
      "Arroz al vapor, no hervido; unas 48 horas controlando temperatura (unos 30 °C) y humedad, removiendo cada pocas horas.",
      "Está listo cuando lo cubre una pelusa blanca y huele dulce, a castaña o a champiñón. Secarlo o enfriarlo entonces: si sigue en caliente, esporula, se pone verdoso o amarillento y amarga.",
      "Si sale moho de otro color (negro, rosa, naranja), huele a amoniaco o está baboso, se tira el lote."
    ],
    "tengo": "",
    "comprar": "Online, en España, y barato.",
    "sustituto": "El koji seco comercial no sirve como «madre»: lleva pocas esporas viables y la cepa degenera.",
    "recetas": [],
    "fuente": "Conversaciones de sep y oct-2026"
  },
  {
    "id": "salvado-de-arroz",
    "nombre": "Salvado de arroz",
    "otros": [
      "nuka (糠)",
      "nama nuka (crudo)",
      "iri nuka (tostado)"
    ],
    "cocina": "Japón · Tailandia",
    "que": "La capa exterior del grano de arroz. Para el nukadoko, integral y sin desgrasar, crudo o tostado (si es crudo, tostarlo a fuego lento lo protege de enranciarse y le da aroma); el pla ra lleva salvado tostado.",
    "uso": [
      "Nukadoko: 1 kg de salvado, 1 l de agua sin cloro y 130 g de sal (13 %; no bajar de 12 %), con kombu, guindillas y ajo; de 2 a 4 semanas de arranque.",
      "Pla ra casero: tostado en sartén seca, 1 parte por cada 3 de pescado."
    ],
    "tengo": "",
    "comprar": "El de herbolario suele estar desgrasado o estabilizado y fermenta fatal. Opciones: Kenshô (nuka ecológica, con germen y sin pasteurizar), Kioko en París (Kokujo, 800 g, pensado como recarga) o un molino arrocero (Valencia, Delta del Ebro, Calasparra). Debe oler dulzón, a cereal; rancio huele a pintura vieja. Se enrancia en semanas: congelar lo que no se use.",
    "sustituto": "En el pla ra, arroz glutinoso tostado y molido grueso (khao khua): sale algo menos complejo.",
    "recetas": [
      "nukadoko"
    ],
    "fuente": "Conversaciones de sep y oct-2026"
  },
  {
    "id": "katakuriko",
    "nombre": "Katakuriko (fécula de patata)",
    "otros": [],
    "cocina": "Japón",
    "que": "Fécula de patata: da una costra más fina y cristalina, que se rompe limpia.",
    "uso": [
      "Rebozar justo antes de freír, con una capa finísima; si se reboza con antelación, se hidrata y queda gomosa.",
      "Para ligar un caldo (ankake): 10 g disueltos en 30 ml de agua fría, en hilo y removiendo."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "Maicena: queda más opaca y harinosa; freír medio minuto menos.",
    "recetas": [
      "agedashi-tofu",
      "tofu-steak-tsuyu-ankake"
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "kurozu",
    "nombre": "Kurozu (vinagre negro de arroz)",
    "otros": [],
    "cocina": "Japón",
    "que": "Vinagre negro de arroz envejecido: menos punzante y más redondo que el blanco, con notas maltosas y algo de umami. Oscurece un poco y, si se pasa uno, tapa al yuzu.",
    "uso": [
      "En la ponzu, con mesura (8 %)."
    ],
    "tengo": "Rinkōzan de Uchibori.",
    "comprar": "",
    "sustituto": "Vinagre de arroz blanco, la misma cantidad.",
    "recetas": [
      "ponzu-casera"
    ],
    "fuente": "Conversación de sep-2026"
  },
  {
    "id": "yuzu",
    "nombre": "Zumo de yuzu",
    "otros": [],
    "cocina": "Japón",
    "que": "",
    "uso": [
      "Es el protagonista de la ponzu: si queda dulce o pesada, más yuzu, no más vinagre."
    ],
    "tengo": "Zumo 100 % de Kamikatsu (Tokushima), sin sal añadida.",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "ponzu-casera"
    ],
    "fuente": "Conversación de sep-2026"
  },
  {
    "id": "nagaimo",
    "nombre": "Nagaimo (ñame japonés)",
    "otros": [
      "shan yao",
      "huai shan"
    ],
    "cocina": "Japón",
    "que": "Ñame japonés: crudo es acuoso y viscoso (suelta mucílago). No vale el ñame africano ni el caribeño, que son harinosos.",
    "uso": [
      "Rallar en rallador de cerámica con movimientos circulares y luego majar en suribachi.",
      "Mojarse las manos con vinagre de arroz diluido para evitar el picor, y pasarlo por agua avinagrada para que no se oxide.",
      "Con tendencia a cálculos renales de oxalato, no es para comer crudo a diario."
    ],
    "tengo": "",
    "comprar": "Supermercados chinos de Usera, a veces etiquetado como shan yao o huai shan.",
    "sustituto": "Si hay que elegir, yamaimo.",
    "recetas": [
      "tororo-jiru"
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "tofu",
    "nombre": "Tofu",
    "otros": [
      "kinugoshi (sedoso)",
      "momen (firme japonés)"
    ],
    "cocina": "Japón · China",
    "que": "Kinugoshi: sedoso. Tofu chino tradicional: firme, coagulado con cloruro y sulfato cálcico (E-509 y E-516).",
    "uso": [
      "Escurrir y secar bien por todas las caras antes de rebozar: la humedad apelmaza la fécula y hace saltar el aceite."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "agedashi-tofu",
      "tofu-steak-tsuyu-ankake"
    ],
    "fuente": "Conversación de ago-2026"
  },
  {
    "id": "matcha",
    "nombre": "Matcha",
    "otros": [],
    "cocina": "Japón",
    "que": "",
    "uso": [
      "Tamizar y batir con agua a 75–80 °C, nunca hirviendo: amarga."
    ],
    "tengo": "",
    "comprar": "Mejor de Uji. Vale uno de grado culinario bueno; el ceremonial no hace falta.",
    "sustituto": "",
    "recetas": [
      "chupito-matcha"
    ],
    "fuente": "Receta «Chupito de matcha con limón» (recetas.js)"
  },
  {
    "id": "juwari-soba",
    "nombre": "Soba 100 % trigo sarraceno (juwari)",
    "otros": [],
    "cocina": "Japón",
    "que": "Más delicada que la soba normal: no lleva harina de trigo que la ligue.",
    "uso": [],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "tsuyu-zaru-soba"
    ],
    "fuente": "Conversación de may-2026"
  },
  {
    "id": "pimienta-de-sichuan",
    "nombre": "Pimienta de Sichuan",
    "otros": [],
    "cocina": "China",
    "que": "Da el hormigueo que adormece un poco la lengua, el «ma». Sin ella, estas judías pierden el carácter de Sichuan.",
    "uso": [
      "En grano, salteada un minuto con el ajo, el jengibre y los chiles secos."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "",
    "recetas": [
      "judias-verdes-sichuan"
    ],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "verdura-encurtida-sichuan",
    "nombre": "Verdura encurtida de Sichuan (ya cai)",
    "otros": [
      "ya cai (芽菜)"
    ],
    "cocina": "China",
    "que": "Mostaza encurtida, dulce y salada, picada fina, de Yibin: es la de las judías verdes secas de Sichuan. Aporta profundidad; es opcional si no se encuentra.",
    "uso": [],
    "tengo": "",
    "comprar": "",
    "sustituto": "Zha cai (榨菜), el tubérculo de mostaza encurtido, picado fino: no es lo mismo (más ácido y crujiente), pero sirve de apaño.",
    "recetas": [
      "judias-verdes-sichuan"
    ],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "aji-limo",
    "nombre": "Ají limo",
    "otros": [],
    "cocina": "Perú",
    "que": "El picante tradicional del ceviche: afrutado y bastante fuerte.",
    "uso": [
      "Picado fino; sin semillas ni venas si se quiere más suave."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "Ají amarillo; o rocoto o un habanero, con mucha moderación. El jalapeño se queda corto de aroma.",
    "recetas": [
      "ceviche-peruano"
    ],
    "fuente": "Conversación de oct-2026 · Receta «Ceviche peruano tradicional»"
  },
  {
    "id": "limon-sutil",
    "nombre": "Limón sutil",
    "otros": [],
    "cocina": "Perú",
    "que": "El «limón» del ceviche en Perú: una lima ácida, más pequeña y aromática que el limón español. Nunca limón amarillo.",
    "uso": [
      "Exprimir a mano y con suavidad, sin apurar: la piel blanca amarga el zumo."
    ],
    "tengo": "",
    "comprar": "",
    "sustituto": "Lima corriente (persa).",
    "recetas": [
      "ceviche-peruano"
    ],
    "fuente": "Conversación de oct-2026 · Receta «Ceviche peruano tradicional»"
  },
  {
    "id": "choclo",
    "nombre": "Choclo",
    "otros": [],
    "cocina": "Perú",
    "que": "Maíz peruano de grano gordo.",
    "uso": [
      "Cocido, para acompañar el ceviche."
    ],
    "tengo": "",
    "comprar": "Congelado, en tiendas latinas.",
    "sustituto": "La mazorca normal, como apaño.",
    "recetas": [
      "ceviche-peruano"
    ],
    "fuente": "Conversación de oct-2026"
  },
  {
    "id": "sal-de-cura-1",
    "nombre": "Sal de cura #1",
    "otros": [
      "Prague Powder #1",
      "Cure #1",
      "sel nitrité (en francés; ojo: suele ser la nitrificada, mirar el %)"
    ],
    "cocina": "Reino Unido · curados",
    "que": "Sal con un 6,25 % de nitrito sódico, teñida de rosa para distinguirla de la sal común. Da el color rosa y el sabor del curado. Es tóxica en cantidades pequeñas. No es la sal rosa del Himalaya, que no lleva nitrito y no cura: el color no sirve para reconocerla, solo la etiqueta.",
    "uso": [
      "Pesarla siempre; nunca a cucharadas ni a ojo. Dosis de referencia (salt beef): 30 g en 4 l de salmuera, y solo con la #1 al 6,25 %.",
      "La sal nitrificada europea (sal nitrificante, Pökelsalz, sel nitrité) lleva solo un 0,4–0,9 % de nitrito: es otro producto, se dosifica a otra escala y no se intercambia con la #1 en la misma cantidad. Mirar siempre el porcentaje en la etiqueta.",
      "La #2 (Prague Powder #2) lleva además nitrato y es para curados largos en crudo; no es la de esta salmuera.",
      "Añadirla con la salmuera ya fría (por debajo de 5 °C) y meter la carne solo entonces.",
      "Guardarla en su bote, etiquetada, separada de la sal de cocina y fuera del alcance de niños."
    ],
    "tengo": "",
    "comprar": "No está en el súper: tiendas de despiece y charcutería casera, y online. Comprobar que la etiqueta pone 6,25 % de nitrito (Prague Powder #1 o Cure #1).",
    "sustituto": "No tiene: sin ella sale carne cocida gris, buena pero otra cosa. Nunca sustituirla por más sal común.",
    "recetas": [
      "salt-beef-brick-lane"
    ],
    "fuente": "Conversación de ago-2026"
  }
];
