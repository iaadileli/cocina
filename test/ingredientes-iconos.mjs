// Qué dibujo del panel de iconos corresponde a cada ingrediente de las recetas.
// test/iconos.mjs (y test/recetas.mjs, que lo llama) falla si una receta trae un ingrediente que no cae en ninguna regla.
// Entonces: si ya hay un dibujo que es esa misma cosa, añade aquí una regla [/nombre/, "id-del-dibujo"].
// Si no lo hay, pon la regla hacia el dibujo más parecido con un tercer valor, [/nombre/, "id", "pendiente"]: la prueba pasa
// con un aviso «⚠» y queda apuntado que falta dibujarlo (los dibujos se hacen con las herramientas del Mac, que no están en el repo).
// Gana la regla que encaja más cerca del principio del nombre («Zumo de limón o vinagre» es limón); si empatan, la que va antes
// en la lista, así que las más concretas van primero. Se compara en minúsculas y sin tildes.
export const REGLAS = [
  // lo que no es un ingrediente que se dibuje
  [/papel de aluminio/, null], [/\(ver «/, null],   // lo segundo: líneas que remiten a otra receta
  // líquidos de base
  [/^(un chorrito de )?agua|^hielo y agua/, "l-glass-water"], [/^hielo/, "h-ice-cubes"], [/salmuera/, "l-glass-water"],
  [/caldo|dashi/, "m-caldo"],
  // aceites, vinagres y salsas de botella
  [/aceitunas?/, "m-aceituna"], [/aceite|aove/, "m-aceite"], [/vinagre|kurozu/, "m-vinagre"],
  [/salsa de ostra/, "m-salsa-ostras"], [/worcestershire|salsa inglesa|salsa perrins/, "m-worcestershire"], [/salsa de pescado|prik nam pla/, "m-salsa-pescado"], [/brotes? de soja/, "m-brotes-soja"], [/soja|maggi/, "m-salsa-soja"],
  [/mirin/, "m-mirin"], [/sake/, "m-sake"], [/vino/, "l-bottle-wine"], [/cerveza/, "l-beer"],
  [/leche de coco/, "h-milk-coconut"], [/^leche (entera|semi|desnatada)|^leche$/, "h-milk-bottle"], [/leche evaporada/, "l-can"],
  // sales, azúcares y polvos
  [/sal en escamas|escamas de sal/, "m-sal-escamas"], [/sal (gruesa|gorda|marina|de cura)/, "m-sal-gruesa"], [/^sal\b/, "t-salt"],
  [/azucar de palma/, "m-azucar-palma"], [/azucar|eritritol/, "m-azucar"], [/miel/, "h-honey-02"],
  [/katakuriko|fecula/, "m-fecula"], [/harina/, "m-harina"], [/levadura/, "m-levadura"], [/koji/, "m-koji"], [/salvado de arroz/, "m-nukadoko"],
  [/bicarbonato|acido citrico/, "h-jar"],
  // especias
  [/pimienta de sichuan/, "m-pimienta-sichuan"], [/pimienta/, "m-pimienta"], [/pimenton/, "m-pimenton"], [/comino/, "m-comino"], [/nuez moscada/, "m-nuez-moscada"],
  [/semillas? de cilantro/, "m-semillas-cilantro"], [/mostaza/, "m-mostaza"], [/^mayonesa|^mahonesa/, "m-mayonesa"], [/clavo/, "m-clavo"], [/canela/, "m-canela"],
  [/enebro/, "m-enebro"], [/azafran/, "m-azafran"], [/laurel/, "m-laurel"], [/tomillo/, "m-tomillo"],
  // pastas y fermentos
  [/pasta de tamarindo|tamarindo/, "m-tamarindo"], [/pasta de curry|nam prik pao/, "m-pasta-curry"], [/nam prik larb/, "m-chile-molido"],
  [/kapi/, "m-kapi"], [/pla ra/, "m-pla-ra"], [/nam poo/, "h-crab"], [/thua nao/, "m-thua-nao"], [/tao jiao/, "m-tao-jiao"], [/miso/, "m-miso"],
  [/verduras? encurtidas?/, "m-encurtidos"], [/\bgari\b/, "m-gari"],
  // chiles
  [/chiles? secos? molido|chiles? (seco )?en polvo|prik pon/, "m-chile-molido"], [/chiles? (de arbol )?secos?|guindillas? secas?|chipotle/, "m-chile-seco"],
  [/(chiles? )?ojo de pajaro/, "m-chile-pajaro"], [/chiles? (verdes?|serranos?)/, "m-chile-verde"], [/chile|\baji\b|guindilla/, "m-guindilla"],
  [/piparra/, "m-piparras"], [/pimientos? verdes? italianos?/, "m-pimiento-italiano"], [/pimiento/, "h-pepper"],
  // verduras
  [/dientes? de ajo|cabeza de ajo|^ajo/, "m-ajo"], [/chalota/, "m-chalota"], [/ajete|ajo tierno/, "m-ajetes"], [/cebolleta|negi/, "m-cebolleta"], [/cebollino/, "m-cebollino"], [/cebolla/, "m-cebolla"],
  [/raices? de cilantro/, "m-raiz-cilantro"], [/culantro/, "m-culantro"], [/cilantro/, "m-cilantro"],
  [/albahaca/, "m-albahaca"], [/menta/, "m-menta"], [/perejil/, "m-perejil"], [/eneldo/, "m-eneldo"], [/mitsuba/, "m-mitsuba"],
  [/hierba limon/, "m-hierba-limon"], [/lima kaffir/, "m-lima-kaffir"], [/galanga/, "m-galanga"], [/jengibre/, "m-jengibre"],
  [/yuzu/, "m-yuzu"], [/limon/, "t-lemon"], [/^limas?\b/, "m-lima"],
  [/tomates? secos?/, "m-tomate-seco"], [/tomates? cherry/, "m-tomate-cherry"], [/tomatillo/, "m-tomatillo"], [/tomate/, "m-tomate"],
  [/berenjenas? guisante/, "m-berenjena-guisante"], [/berenjenas? tailandesa/, "m-berenjena-thai"], [/berenjena/, "m-berenjena"],
  [/espinacas? de agua/, "m-espinaca-agua"], [/espinaca/, "m-espinacas"], [/acelga/, "h-leafy-green"], [/lechuga/, "m-lechuga"], [/\bcol\b/, "m-col"],
  [/calabacin/, "m-calabacin"], [/calabaza/, "m-calabaza"], [/pepino/, "m-pepino"], [/zanahoria/, "m-zanahoria"], [/daikon/, "m-daikon"],
  [/nagaimo/, "m-nagaimo"], [/camote|boniato/, "m-boniato"], [/patata/, "m-patata"], [/choclo|maiz/, "m-maiz"], [/judias? (verdes?|largas?)/, "m-judia-verde"], [/salsa de sazonar/, "m-salsa-soja"], [/guisante/, "m-guisantes"],
  [/bambu/, "m-bambu"], [/apio/, "m-apio"], [/puerro/, "m-puerro"], [/champinon/, "h-mushroom"], [/alcaparra/, "m-alcaparras"], [/wasabi/, "m-wasabi"],
  [/papaya/, "m-papaya"], [/mango/, "l-mango"], [/fruta/, "l-apple"], [/^verduras?\b/, "m-zanahoria"],
  // frutos secos y semillas
  [/cacahuete/, "m-cacahuete"], [/sesamo/, "m-sesamo"], [/cafe/, "h-coffee-beans"], [/matcha/, "m-matcha"],
  // clásicos de España y de Marruecos (28-dic-2026)
  [/jamon|lacon/, "l-ham"], [/chorizo/, "m-chorizo"], [/morcilla/, "m-morcilla"], [/cordero/, "m-cordero"], [/conejo/, "l-rabbit"], [/caracol/, "m-caracol"],
  [/huesos? de (cana|tuetano)/, "l-bone"], [/pulpo/, "h-octopus"], [/calamar/, "m-calamar"], [/mejillon/, "m-mejillon"], [/langostino/, "l-shrimp"], [/merluza/, "l-fish"],
  [/romero/, "m-romero"], [/garrofo/, "m-garrofo"], [/\bhabas?\b/, "m-habas"], [/\bnabos?\b/, "m-nabo"], [/datil/, "m-datil"], [/\bpasas\b/, "m-pasas"],
  [/cuscus/, "m-cuscus"], [/harissa/, "m-pasta-curry"], [/tahini/, "m-sesamo"], [/^encurtidos/, "m-encurtidos"], [/cabezas? de ajo/, "m-ajo"],
  // carne y aves
  [/^lengua/, "m-lengua"], [/higado/, "m-higado"], [/molleja/, "m-molleja"], [/alitas?/, "m-alitas"], [/cerdo picad|carne (de \w+ )?picada/, "m-carne-picada"],
  [/grasa de (oca|pato)/, "m-grasa-oca"], [/manteca/, "m-manteca"], [/costilla/, "m-costillas"], [/panceta/, "l-bacon"], [/magret/, "m-magret"],
  [/picanton/, "m-pollo-asado"], [/muslo|pollo/, "l-drumstick"],
  [/carne|vacuno|ternera|anojo|redondo|\bpresa\b/, "l-beef"],
  // pescado y marisco
  [/cigala/, "m-cigala"], [/galera/, "m-galera"], [/gambas? secas?/, "m-gamba-seca"], [/gamba/, "l-shrimp"], [/almeja/, "m-almeja"], [/berberecho/, "m-berberecho"],
  [/chicharro|jurel/, "m-chicharro"], [/caballa/, "m-caballa"], [/palometa/, "m-palometa"], [/rodaballo/, "m-rodaballo"], [/anchoa|bocarte|boqueron/, "m-anchoa"],
  [/(atun|bonito).*(aceite|conserva)/, "m-lata-pescado"], [/atun|bonito/, "m-atun"], [/bacalao/, "m-bacalao"], [/pescado/, "l-fish"],
  [/kombu/, "m-kombu"], [/\bnori\b/, "m-nori"], [/katsuobushi/, "m-katsuobushi"],
  // huevos y lácteos
  [/yema/, "m-yema"], [/huevo/, "l-egg"], [/mantequilla/, "m-mantequilla"], [/yogur/, "m-yogur"], [/queso de cabra/, "m-rulo-cabra"], [/queso/, "t-cheese"],
  // arroz, pasta, legumbres y pan
  [/khao khua/, "m-khao-khua"], [/arroz/, "m-arroz"], [/soba/, "m-soba"], [/fideo/, "h-noodles"], [/spaghetti|espagueti/, "m-espagueti"],
  [/garbanzo/, "m-garbanzos"], [/fabes?|alubia/, "m-alubias"], [/\bdal\b|lenteja/, "m-lentejas"], [/tofu/, "m-tofu"],
  [/tortilla/, "m-tortilla-maiz"], [/pan\b/, "h-bread-01"],
];
const sinT = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
// devuelve [id, pendiente]: id null si no hace falta dibujo; undefined si no hay regla
export function reglaDe(nombre) { const n = sinT(nombre); let mejor, pos = Infinity;
  for (const r of REGLAS) { const m = r[0].exec(n); if (m && m.index < pos) { pos = m.index; mejor = r; } }
  return mejor && [mejor[1], mejor[2] === "pendiente"]; }
export const iconoDe = nombre => reglaDe(nombre)?.[0];
