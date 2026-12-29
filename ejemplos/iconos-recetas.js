// Qué dibujo lleva cada receta en la sección «Recetas» del panel de iconos de Notas.
// Cada receta lleva su propio dibujo: no se comparten. La receta que no esté aquí sale con el
// dibujo de su tipo (POR_TIPO) y test/iconos.mjs avisa con «⚠» de que falta decidir el suyo.
export const DIBUJO = {
  // legumbres y tofu
  "agedashi-tofu": "m-r-agedashi", "fabes-con-verduras": "m-r-fabes", "garbanzos-cocidos": "m-garbanzos", "tofu-steak-tsuyu-ankake": "m-r-tofu-steak",
  // bases
  "ajo-frito": "m-r-ajo-frito", "arroz-glutinoso": "m-kratip", "khao-khua": "m-khao-khua", "arroz-jazmin": "m-arroz", "prik-pon": "m-chile-molido",
  "kapi-tostado": "m-kapi", "tamarindo": "m-tamarindo", "thua-nao-tostado": "m-thua-nao", "tortillas-maiz": "m-tortilla-maiz",
  // verduras
  "alboronia": "m-r-alboronia", "ensaladilla-elkano-txiki": "m-r-ensaladilla", "gazpacho-andaluz": "m-gazpacho", "judias-verdes-sichuan": "m-r-judias-wok",
  // conservas y curados
  "anchoas-salazon": "m-anchoa", "misozuke-pepino": "m-r-misozuke",
  // arroces
  "arroz-sushi": "m-r-shari", "oyakodon": "m-r-donburi",
  // Tailandia
  "khao-khluk-kapi": "m-r-arroz-kapi", "kor-moo-yang": "m-r-cerdo-brasa", "phak-bung": "m-r-phak-bung", "khai-dao": "l-egg-fried", "judias-mungo": "m-lentejas",
  "kaeng-som": "m-r-kaeng-som", "larb-khua": "m-r-larb-khua", "larb-nam-tok-pla-ra": "m-r-larb", "nam-tok-lengua": "m-lengua", "nam-tok-jugoso-neng": "m-r-nam-tok",
  "nam-tok-magret": "m-r-nam-tok-pato", "nam-ngiao": "m-r-nam-ngiao", "kai-yang": "m-r-kai-yang", "som-tum": "m-r-som-tum", "tom-yum-kung": "m-r-tom-yum",
  // pescados y mariscos
  "berberechos-al-vapor": "m-berberecho", "ceviche-peruano": "m-ceviche", "cigalas-a-la-plancha": "m-cigala", "cigalas-a-la-plancha:caparazon": "m-r-cigala-sal", "galeras-cocidas": "m-galera",
  "palometa-nigiri-aburi": "m-r-nigiri-aburi", "palometa-nigiri-kobujime": "m-r-nigiri-kobujime", "palometa-nigiri-natural": "m-r-nigiri-natural", "palometa-nigiri-yubiki": "m-r-nigiri-yubiki",
  "rodaballo-al-horno": "m-rodaballo",
  // bebidas
  "cafe-aeropress": "m-aeropress", "cafe-prensa-francesa": "m-prensa-francesa", "chupito-matcha": "m-matcha", "cold-brew-etiopia": "m-r-cold-brew",
  // carnes
  "carbonade-flamande-picada": "m-r-carbonade", "cottage-pie-ternera-deshilachada": "m-r-cottage-pie", "curry-verde-tailandes": "m-curry",
  "mollejas-pollo-sous-vide": "m-molleja", "picantones-rellenos": "m-pollo-asado", "salt-beef-brick-lane": "m-r-salt-beef", "tacos-lengua": "m-taco", "lengua-sous-vide-glaseada": "m-r-lengua-glaseada", "vitello-tonnato": "m-r-vitello",
  // salsas, cada una la suya
  "prik-nam-pla": "m-r-salsa-prik-nam-pla", "prik-nam-som": "m-r-salsa-vinagre", "jaew": "m-r-salsa-jaew", "nam-prik-kapi": "m-r-salsa-kapi", "nam-prik-nam-poo": "m-r-salsa-nam-poo",
  "nam-prik-noom": "m-r-salsa-noom", "nam-prik-ong": "m-r-salsa-ong", "nam-prik-thua-nao": "m-r-salsa-thua-nao", "ponzu-casera": "m-r-salsa-ponzu",
  "nam-jim-satay": "m-r-salsa-satay", "tzatziki": "m-r-salsa-clara", "nam-jim-khao-man-gai": "m-r-salsa-khao-man-gai", "nam-jim-kai": "m-r-salsa-agridulce",
  "salsa-macha": "m-r-salsa-macha", "salsa-gyudon": "m-r-salsa-gyudon", "salsa-verde-asada": "m-r-salsa-verde-asada", "salsa-verde-cruda": "m-r-salsa-verde-cruda",
  "nam-jim-seafood": "m-r-salsa-seafood", "tare-yakitori": "m-r-salsa-tare", "tsuyu-zaru-soba": "m-soba",
  // huevos
  "huevos-onsen": "m-r-onsen", "tortilla-bacalao": "m-r-tortilla-bacalao", "yemas-curadas-soja": "m-yema",
  // fermentos
  "nukadoko": "m-nukadoko", "shio-koji": "m-koji", "vinagre-frutas": "m-tarro-tela",
  // caldos y sopas
  "sopa-palometa": "m-r-ushiojiru", "arajiru-chicharro": "m-r-arajiru", "tororo-jiru": "m-nagaimo",
  // pastas
  "spaghetti-alle-vongole": "m-r-vongole",
  // clásicos de España y de Marruecos (28-dic-2026)
  "tortilla-de-patatas": "m-tortilla-patata", "paella-valenciana": "m-paella", "arroz-de-marisco": "m-r-arroz-marisco", "croquetas-de-jamon": "m-croquetas",
  "salmorejo": "m-r-salmorejo", "pisto-manchego": "m-r-pisto", "lentejas-estofadas": "m-r-lentejas", "cocido-madrileno": "m-r-cocido", "pulpo-a-feira": "m-r-pulpo-feira",
  "marmitako": "m-r-marmitako", "merluza-en-salsa-verde": "m-r-merluza-verde", "bacalao-al-pil-pil": "m-r-pil-pil", "pollo-al-ajillo": "m-r-pollo-ajillo",
  "fabada-asturiana": "m-r-fabada", "patatas-a-la-riojana": "m-r-riojana", "cuscus-siete-verduras": "m-cuscus", "harira": "m-r-harira", "tajin-pollo-limon": "m-r-tajin", "falafel": "m-r-falafel", "galette-de-patata": "m-r-galette",
};
export const POR_TIPO = { salsas: "m-r-salsa-roja", carnes: "l-beef", bases: "h-jar", bebidas: "l-glass-water", verduras: "m-zanahoria", "pescados-y-mariscos": "l-fish",
  "legumbres-y-tofu": "m-alubias", fermentos: "m-tarro-airlock", arroces: "m-arroz", huevos: "l-egg", "caldos-y-sopas": "m-caldo", pastas: "m-espagueti", "conservas-y-curados": "m-tarro-conserva" };
// una receta con varias maneras puede tener un dibujo por manera: «id:manera»
export const dibujoDeReceta = r => DIBUJO[r.id + ":" + r.manera] || DIBUJO[r.id] || POR_TIPO[r.tipo] || "h-plate";
// la lista para el panel: [[id del dibujo, título corto], …], por orden alfabético
export const iconosDeRecetas = recetas => recetas.map(r => [dibujoDeReceta(r), r.titulo.split(/ \(|: /)[0]]).sort((a, b) => a[1].localeCompare(b[1], "es"));
