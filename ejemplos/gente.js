// Invitados y lo que no comen: cruza lo que no come cada persona con los ingredientes de un plato.
// Es una ayuda para no olvidarse, no una garantía: con alergias, hay que leer siempre las etiquetas.
// Las reglas pecan de avisar de más: ante la duda (una pasta de curry comprada, un caldo sin apellido), avisan.
import { sinTilde } from "./datos.js";
import { leerIng } from "./compra.js";

// Cada restricción: palabras (sin tildes; se aceptan sus plurales) y «fuera», lo que se parece pero no lo lleva.
const DEF = [
  { id: "lacteos", n: "Lácteos", alias: ["lactosa", "leche", "lacteo"],
    si: "leche|nata|mantequilla|queso|yogur|cheddar|parmesano|mascarpone|requeson|ghee|creme fraiche|buttermilk|kefir|mozzarella|ricotta|feta|burrata|manchego|gruyere|pecorino|stilton|crema agria|crema de leche|bechamel|cuajada|natilla|suero de leche|roquefort|emmental|gorgonzola|leche evaporada|leche condensada",
    fuera: "leche de (coco|almendras?|soja|soya|avena|arroz|tigre)|nata de coco|mantequilla de (cacahuete|cacahuate|almendras?|cacao)|crema de cacahuete" },
  { id: "gluten", n: "Gluten", alias: ["celiaco", "celiaca", "celiaquia", "sin gluten", "trigo"],
    si: "harina|trigo|pan|panecillo|espagueti|spaghetti|macarron|tallarin|pasta|fideo|udon|ramen|somen|soba|lasana|penne|linguine|noqui|wonton|gyoza|hojaldre|masa quebrada|pasta filo|galleta|espelta|avena|cebada|centeno|cerveza|vinagre de malta|salsa de soja|salsa de soya|soja clara|soja oscura|shoyu|maggi|worcestershire|salsa inglesa|salsa perrins|salsa de ostras|hoisin|teriyaki|tsuyu|mentsuyu|doubanjiang|gochujang|seitan|cuscus|bulgur|panko|pan rallado|shaoxing|salchicha|surimi|brioche|pita|picatoste|enharinad[oa]|rebozad[oa]|tempura|semola|miso|tao jiao|verdura encurtida de sichuan",
    fuera: "harina de (arroz|maiz|garbanzo|tapioca|yuca|almendra|trigo sarraceno|arroz glutinoso)|trigo sarraceno|masa harina|sin gluten|pasta de (curry|tamarindo|gambas|camarones|chiles?|sesamo|miso|soja)|para la pasta|fideos? (fino )?de arroz|fideos? de (soja|judia|boniato)|pan de gambas|tamari" },
  { id: "huevo", n: "Huevo", alias: ["huevos"], si: "huevo|yema|clara de huevo|claras|mayonesa|tortilla en tiras|tortilla francesa|tortilla de patata|alioli|merengue|fideos de huevo|pasta fresca", fuera: "" },
  { id: "pescado", n: "Pescado", alias: [],
    si: "pescado|salsa de pescado|nam pla|pla ra|katsuobushi|bonito|dashi|hondashi|anchoa|boqueron|bocarte|atun|caballa|palometa|merluza|lubina|dorada|sardina|salmon|bacalao|ventresca|worcestershire|salsa inglesa|salsa perrins|niboshi|prik nam pla|rodaballo|rape|lenguado|trucha|arenque|pez espada|emperador|pescadilla|anguila|jurel|salmonete|besugo|mero|cazon|raya|gallo|corvina|mojama|gula|fumet|hueva|ikura|tobiko|caviar|tsuyu|mentsuyu|furikake|pasta de curry|nam prik|kimchi|salsa cesar|surimi|jaew",
    fuera: "" },
  { id: "marisco", n: "Marisco", alias: ["crustaceo", "molusco", "mariscos"],
    si: "marisco|gamba|gambon|langostino|cigala|galera|berberecho|almeja|mejillon|calamar|chipiron|sepia|pulpo|ostra|salsa de ostras|kapi|pasta de gambas|pasta de camarones|camaron|nam poo|cangrejo|vieira|zamburina|navaja|bogavante|langosta|carabinero|necora|centollo|buey de mar|percebe|coquina|chirla|erizo|jaiba|ostion|caracol|salsa xo|belacan|sambal|pasta de curry|nam prik|kimchi|surimi",
    fuera: "seta de ostras?|champinon o seta de ostra" },
  { id: "cerdo", n: "Cerdo", alias: [],
    si: "cerdo|panceta|pancetta|bacon|beicon|jamon|chorizo|manteca|presa|secreto|tocino|papada|guanciale|morcilla|lacon|salchicha|salchichon|longaniza|butifarra|sobrasada|chistorra|fuet|salami|mortadela|prosciutto|torrezno|chicharron|carnitas|cochinita|cochinillo|lomo|codillo|oreja|manitas|lardo|chashu|tonkotsu|iberic[oa]|gelatina|aguja",
    fuera: "manteca de cacao|manteca vegetal|jamon de pato|lomos? de (bonito|atun|merluza|bacalao|salmon|palometa)|en lomos|cuatro lomos" },
  { id: "carne", n: "Carne", alias: ["vegetariano", "vegetariana"],
    si: "cerdo|panceta|pancetta|bacon|beicon|jamon|chorizo|manteca de cerdo|manteca|presa|secreto|tocino|papada|guanciale|morcilla|lacon|salchicha|salchichon|longaniza|butifarra|sobrasada|chistorra|fuet|salami|mortadela|prosciutto|torrezno|chicharron|carnitas|cochinita|cochinillo|codillo|oreja|manitas|lardo|chashu|tonkotsu|iberic[oa]|gelatina|ternera|vacuno|buey|vaca|anojo|pollo|picanton|contramuslo|muslo|pechuga|pato|magret|cordero|conejo|lengua|morcillo|molleja|higado|carne|costilla|caldo|grasa de pato|alita|carcasa|pavo|chuleta|solomillo|entrecot|rabo|carrillera|callos|codorniz|perdiz|jabali|liebre|foie|rinon|tuetano|hueso|cecina|hamburguesa|albondiga|sebo|redondo|babilla|aguja",
    fuera: "manteca de cacao|manteca vegetal|higado de (rape|bacalao)|buey de mar|caldo de (verduras?|pescado|marisco|gambas?|kombu)|sin hueso|aceitunas? verdes? sin hueso|caldo de cocer (las|los) (verduras|garbanzos|fabes)" },
  { id: "alcohol", n: "Alcohol", alias: [],
    si: "vino|cerveza|sake|mirin|shaoxing|brandy|conac|jerez|ron|whisky|licor|oporto|vermut|sidra|cava|champan|vodka|ginebra|tequila|mezcal|amaretto|marsala",
    fuera: "vinagre de (vino( blanco| tinto)?|jerez|sidra|arroz|malta)|levadura de vino|sin alcohol" },
  { id: "frutos-secos", n: "Frutos secos", alias: ["frutos de cascara", "fruto seco", "cacahuete", "cacahuetes"],
    si: "cacahuete|cacahuate|mani|almendra|nuez|nueces|avellana|anacardo|pistacho|pinon|pecana|macadamia|castana|praline|mazapan|turron|pesto|romesco|satay",
    fuera: "nuez moscada" },
  { id: "soja", n: "Soja", alias: ["soya"],
    si: "soja|soya|tofu|miso|edamame|tao jiao|thua nao|tamari|natto|tempeh|shoyu|tsuyu|ponzu|teriyaki|hoisin|doubanjiang|gochujang|judias negras fermentadas|kecap manis|yuba|aburaage|kinako|salsa de ostras|maggi", fuera: "" },
  { id: "sesamo", n: "Sésamo", alias: ["ajonjoli"], si: "sesamo|ajonjoli|tahini|tahina|gomasio|furikake", fuera: "" },
  { id: "picante", n: "Picante", alias: ["chile", "chiles"],
    si: "chile|guindilla|ojo de pajaro|prik|cayena|aji|serrano|jalapeno|habanero|chipotle|wasabi|pasta de curry|sichuan|gochujang|gochugaru|sriracha|nam prik|jaew|sambal|harissa|tabasco|mostaza",
    fuera: "jamon serrano" },
];
const plural = "(?:es|s)?";
const re = lista => new RegExp(`(?<![a-z])(?:${lista.split("|").map(w => w + plural).join("|")})(?![a-z])`);
export const GRUPOS = DEF.map(g => ({ id: g.id, n: g.n, alias: g.alias, re: re(g.si), fuera: g.fuera ? new RegExp(g.fuera, "g") : null }));
const G = id => GRUPOS.find(g => g.id === id);
const sing = t => t.replace(/(es|s)$/, "");
// una palabra de «no come» → las restricciones que significa (vegano y vegetariano son varias); [] si es un ingrediente suelto
export function gruposDe(palabra) { const t = sinTilde(palabra).trim();
  if (/^vegan[oa]s?$/.test(t)) return ["carne", "pescado", "marisco", "lacteos", "huevo"].map(G);
  if (/^vegetarian[oa]s?$/.test(t)) return ["carne", "pescado", "marisco"].map(G);
  if (/^halal$/.test(t)) return ["cerdo", "alcohol"].map(G);
  const g = GRUPOS.find(g => [sinTilde(g.n), g.id.replace("-", " "), ...g.alias].some(a => a === t || sing(a) === sing(t))); return g ? [g] : []; }
// «no come»: texto libre separado por comas → palabras
export const leerNo = txt => String(txt || "").split(/[,;]| y /).map(x => x.trim()).filter(Boolean);
const lleva = (g, n) => g.re.test(g.fuera ? n.replace(g.fuera, " ") : n);
// lo que choca en una receta para una persona: [{ no: "Lácteos", ing: "Queso cheddar curado" }]
export function choques(persona, receta) { const out = [];
  for (const no of leerNo(persona.no)) { const gs = gruposDe(no), s = sing(sinTilde(no));
    for (const i of receta.ing || []) { const n = sinTilde(i.txt || ""), nom = (leerIng(i).nombre || i.txt || "").split(/[,(—:]/)[0].trim();
      if (gs.length) { for (const g of gs) if (lleva(g, n)) out.push({ no: g.n, ing: nom }); }
      else if (s.length > 2 && new RegExp(`(?<![a-z])${s.replace(/[^a-z0-9 ]/g, "")}(?:es|s)?(?![a-z])`).test(n)) out.push({ no, ing: nom }); } }
  return out.filter((x, i, a) => a.findIndex(y => y.no === x.no && y.ing === x.ing) === i); }
