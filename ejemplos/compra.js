// Lista de la compra: escalar recetas por comensales y sumar los ingredientes de varios platos («comidas»).
// Funciones puras (sin DOM), para poder probarlas aparte.
import { sinTilde } from "./datos.js";

// ── Raciones de la receta ──
// «4 raciones», «2», «2–3», «9 raciones · para 9 personas…» → número de raciones. Lo demás («un bote», «250 g de carne») es una tanda.
export function racionesBase(r) {
  const m = String(r.sale || "").match(/^(\d+)(?:\s*[–-]\s*(\d+))?(?:\s+raci[oó]n(?:es)?)?\s*(?:·|$)/i);
  return m ? (m[2] ? (+m[1] + +m[2]) / 2 : +m[1]) : 0;
}
export const porRaciones = r => racionesBase(r) > 0;

// ── Cantidades ──
const NUM = "\\d+(?:[.,]\\d+)?|½|¼|¾";
const MEDIDA = "cucharadas?|cucharaditas?|manojos?|puñados?|tazas?|latas?|ramas?|ramitas?|pizcas?|vasos?";
const MED = { cucharada: "cs", cucharadita: "cc", manojo: "manojo", puñado: "puñado", punado: "puñado", taza: "taza", lata: "lata", rama: "rama", ramita: "rama", pizca: "pizca", vaso: "vaso" };
const UNI = "kg|g|ml|l|cs|cc|×|manojo|puñado|taza|lata|rama|pizca|vaso";
const aNum = t => ({ "½": .5, "¼": .25, "¾": .75 }[t] ?? parseFloat(String(t).replace(",", ".")));
// «70 g», «330–360 g», «2 ×», «1,5 kg» → {a, b, u}; null si no es una cantidad
export function leerCant(c) {
  const m = String(c || "").trim().match(new RegExp(`^(${NUM})(?:\\s*[–-]\\s*(${NUM}))?\\s*(${UNI})?$`, "i"));
  if (!m) return null;
  let a = aNum(m[1]), b = m[2] ? aNum(m[2]) : a, u = (m[3] || "×").toLowerCase();
  if (u === "kg") { a *= 1000; b *= 1000; u = "g"; } else if (u === "l") { a *= 1000; b *= 1000; u = "ml"; }
  return { a, b, u };
}
// Un ingrediente de la receta → {cant: {a,b,u} | null, nombre, resto}
// Mira primero la columna de cantidad; si no hay, el número del principio del texto («2 dientes de ajo», «27–29 g café molido»).
// número (y medida) al principio de un texto: «2 dientes de ajo» → {cant, resto}
function delante(txt) {
  const m = txt.match(new RegExp(`^(${NUM})(?:\\s*[–-]\\s*(${NUM}))?\\s*(kg|g|ml|l|${MEDIDA})?\\s+(?:de\\s+)?(?=\\S)`, "i"));
  if (!m) return null;
  const u = m[3] ? (MED[sinTilde(m[3]).replace(/e?s$/, "")] || m[3]) : "×";
  let cant = leerCant(m[1] + (m[2] ? "–" + m[2] : "") + " " + u); txt = txt.slice(m[0].length);
  // «1 cucharada (unos 8 g) de khao khua»: si dice el peso, mejor el peso
  const g = txt.match(new RegExp(`^\\((?:unos |unas |aprox\\.? |≈ ?)?(${NUM})(?:\\s*[–-]\\s*(${NUM}))?\\s*(g|ml)\\)\\s*(?:de\\s+)?`, "i"));
  if (g) { cant = leerCant(g[1] + (g[2] ? "–" + g[2] : "") + " " + g[3]); txt = txt.slice(g[0].length); }
  return cant && { cant, txt };
}
export const varias = t => (String(t || "").match(/\d+(?:[.,]\d+)?\s*(?:kg|g|ml|l)\b/gi) || []).length > 1 && /^[^:\d]{2,40}:\s/.test(String(t));
export function leerIng(i) {
  let cant = leerCant(i.cant), txt = String(i.txt || "").replace(/\*+/g, "");
  if (!cant) { const d = delante(txt); if (d) ({ cant, txt } = d); }
  // «Salsa: 100 g de cacahuete, 50 ml de…»: varias cantidades en una línea sin cantidad propia → va entera, sin sumar ni escalar
  if (!leerCant(i.cant) && varias(i.txt)) return { cant: null, nombre: txt, resto: "", opcional: false, entera: true };
  const opcional = /^opcional\b|\(opcional\)/i.test(txt);
  txt = txt.replace(/^opcional:\s*/i, "");
  // «Sal: una pizca» → nombre «Sal», resto «una pizca»
  const dos = txt.match(/^([^:]{2,60}):\s*(.+)$/);
  // «Para servir: jaew, arroz…», «Majado: 3 dientes de ajo…»: son varias cosas en una línea; van enteras, sin sumar
  if (dos && /^(para|majado|marinada|ali[ñn]o|aderezo|guarnici)/i.test(dos[1])) return { cant, nombre: txt, resto: "", opcional, entera: true };
  let nombre = (dos ? dos[1] : txt).trim().replace(/^de\s+/i, ""); nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1);
  let resto = dos ? dos[2].trim() : "";
  // «Albahaca…: 1 manojo grande» → la cantidad va detrás
  if (!cant && resto) { const d = delante(resto); if (d) { cant = d.cant; resto = d.txt; } }
  return { cant, nombre, resto, opcional };
}

// Clave para sumar el mismo ingrediente de recetas distintas: sin tildes, sin lo que va tras coma o paréntesis,
// y sin la forma de cortarlo. Prudente a propósito: mejor dos líneas parecidas que juntar cosas distintas.
const CORTE = /\b(picad[oa]s?|en (?:rodajas|laminas|tiras|dados|juliana|cuartos|trozos)(?: finas?| grandes?| pequenos?)?|machacad[oa]s?|rallad[oa]s?|fresc[oa]s?|recien \w+|enter[oa]s?|limpi[oa]s?|pelad[oa]s?|troceado?s?|desgranad[oa]s?|escurrid[oa]s?|bien|muy)\b/g;
function clave0(nombre) {
  return sinTilde(nombre).replace(/^de /, "").replace(/\(.*?\)/g, " ").split(/[,;—]| o | u /)[0].replace(CORTE, " ").replace(/\s+/g, " ").trim().replace(/s$/, "")
    .replace(/^(\S{3,}?)s(?= |$)/, "$1"); // también la primera palabra: «dientes de ajo» = «diente de ajo»
}

// El mismo ingrediente escrito de varias maneras en recetas distintas: en la lista va en una sola línea.
// [clave común, nombre que se enseña, cómo sale la clave de cada variante]; `crudo` mira el nombre entero, antes de recortarlo.
const IGUAL = [
  ["salsa de soja usukuchi", "Salsa de soja clara japonesa (usukuchi)", null, /^salsa de soja clara\b.*usukuchi/],
  ["salsa de soja", "Salsa de soja", /^salsa de soja( japonesa)?$/],
  ["kombu", "Kombu", /^(alga )?kombu$/],
  ["katsuobushi", "Katsuobushi", /^katsuobushi( para rematar)?$/],
  ["katakuriko", "Katakuriko (fécula de patata)", /^katakuriko\b/],
  ["arroz jazmin", "Arroz jazmín", /^arroz jazmin\b/],
  ["arroz glutinoso", "Arroz glutinoso", /^arroz glutinoso\b/], // el khao khua ya hecho va aparte: es otro ingrediente
  ["pimenton dulce", "Pimentón dulce", /^pimenton dulce\b/],
  ["mirin tipo", "Mirin tipo mirin-fū", /^mirin tipo\b/],
  ["hoja de lima kaffir", "Hojas de lima kaffir", /^hoja de lima kaffir\b/],
  ["disco de thua nao", "Disco de thua nao", /^disco de thua nao\b/],
  ["cerdo picado", "Cerdo picado", /^(carne de )?cerdo$/],
  ["huevo", "Huevos", /^huevo( para cocer| para la mayonesa| a temperatura ambiente)?$/],
  ["pimienta negra", "Pimienta negra", /^pimienta( negra( molida)?)?$/],
  ["pimienta negra en grano", "Pimienta negra en grano", /^(grano de pimienta negra|pimienta negra en grano)$/],
  ["chile seco molido", "Chile seco molido (prik pon)", /^(prik pon|chile seco (molido|en polvo)|chile en polvo)$/],
  ["aceite de oliva virgen extra", "Aceite de oliva virgen extra", /^(aove|aceite de oliva virgen extra)( suave)?( para emulsionar)?$/],
  ["aceite de oliva", "Aceite de oliva suave", /^aceite de oliva( suave)?$/],
  ["aceite neutro", "Aceite neutro (girasol o parecido)", /^((mucho |un poco de )?aceite|aceite (neutro|vegetal|de girasol|para freir))$/],
  ["sal", "Sal", /^sal( fina)?$|^sal para (el caldo|el escaldado|el remojo|la coccion|el agua de cocer las patata)$/],
  ["sal gruesa", "Sal gruesa", /^sal (gruesa|gorda|marina gruesa)\b/],
  ["sal en escamas", "Sal en escamas", /^(sal en escama|escama de sal)$/], // las sales con nombre propio (escamas, de cura, sin refinar) no se juntan con la sal
  ["diente de ajo", "Dientes de ajo", /^(diente de ajo|ajo fino)\b/],
  ["cebolleta china", "Cebolleta china (o cebolleta tierna)", /^(cebolleta( china)?|cebolleta japonesa negi|cebollin)$/], // negi, ton hom, «cebollín»: la larga y fina; el cebollino es otra cosa
];
function igual(nombre, k) { const crudo = sinTilde(nombre); return IGUAL.find(([, , re, reCrudo]) => (reCrudo && reCrudo.test(crudo)) || (re && re.test(k))) || null; }
export function clave(nombre) { const k = clave0(nombre); return igual(nombre, k)?.[0] ?? k; }
// para la lista: líquidos siempre en ml (unas recetas los traen en gramos) y el ajo siempre en dientes
const DENS = [[/^(salsa de soja|soja oscura)/, 1.15], [/^mirin/, 1.2], [/^salsa de pescado$/, 1.2], [/^(aceite|aove)\b/, 0.92], [/^(sake|dashi|vinagre|vino |leche de coco|caldo)\b/, 1]];
function aMedida(k, c) {
  if (c.u !== "g") return c;
  if (k === "diente de ajo") return { a: c.a / 5, b: c.b / 5, u: "×" }; // unos 5 g por diente
  const d = DENS.find(([re]) => re.test(k)); return d ? { a: c.a / d[1], b: c.b / d[1], u: "ml" } : c;
}

// ── Pasillos, para ir ordenada por la tienda ──
// Se prueban en orden y gana la primera que encaja; lo que no encaja en ninguna va a Despensa.
const PASILLOS = [
  ["Despensa", /^(un chorrito de )?agua\b|^hielo|^salmuera/],
  ["Asiático", /\b(salsa de pescado|prik nam pla|soja|shoyu|tamari|miso|mirin|sake|dashi|kombu|katsuobushi|bonito seco|nori|wakame|kapi|pla ra|nam poo|tamarindo|azucar de palma|leche de coco|pasta de curry|salsa de ostras?|maggi|tao jiao|nam prik|koji|arroz glutinoso|arroz jazmin|arroz japon|salvado de arroz|vinagre de arroz|kurozu|fideos?|soba|udon|tofu|sesamo|gochugaru|sichuan|shaoxing|ponzu|yuzu|wasabi|gari|matcha|mitsuba|katakuriko|panko|harina de arroz|thua nao|khao khua|prik pon|chile seco|chiles secos|gamba seca)/],
  // secos, conservas y botes: van a la despensa aunque el nombre lleve una verdura, una carne o un pescado
  ["Despensa", /\b(pasas?|datil(?:es?)?|caldo|concentrado|harina|semillas? de|tortillas?|secos?|secas?|en conserva|en aceite|en adobo|laurel|aceitunas?|piparras?|alcaparras?|encurtid[oa]s?)\b/],
  ["Verdura, fruta y hierbas", /\b(cebolla|cebolleta|chalota|ajo|ajete|puerro|tomate|tomatillo|pimiento|chile|aji|guindilla|berenjena|calabac|calabaza|pepino|zanahoria|patata|boniato|camote|col|repollo|lechuga|espinaca|acelga|judia|brote|seta|champinon|shiitake|enoki|lima|limon|naranja|mango|papaya|pina|platano|manzana|pera|aguacate|fruta|verdura|cilantro|culantro|albahaca|menta|perejil|eneldo|tomillo|romero|hierba limon|galanga|jengibre|curcuma fresca|hoja de lima|kaffir|cebollino|rabano|daikon|nabo|apio|maiz|choclo|ñame|nagaimo|remolacha|alcachofa|esparrago|guisante)/],
  ["Pescado y marisco", /\b(caracol(?:es)?|pescado|chicharro|jurel|bonito|atun|rodaballo|palometa|anchoa|bocarte|boqueron|sardina|caballa|salmon|bacalao|merluza|lubina|dorada|rape|lenguado|corvina|gamba|langostino|carabinero|cigala|bogavante|langosta|almeja|berberecho|galera|mejillon|ostra|percebe|calamar|chipiron|sepia|pulpo|cangrejo|necora|centollo|vieira|navaja|ventresca)/],
  ["Carne", /\b(lacon|huesos? de (?:cana|tuetano)|carne|cerdo|panceta|presa|secreto|costilla|lomo|aguja|cabecero|solomillo|chuleta|entrecot|ternera|vacuno|anojo|buey|vaca|babilla|redondo|morcillo|falda|carrillera|rabo|lengua|higado|pollo|contramuslo|muslo|pechuga|alita|molleja|pato|magret|pavo|conejo|cordero|picanton|picada|chorizo|morcilla|jamon|tocino|manteca|grasa de oca)/],
  ["Huevos y lácteos", /\b(huevo|yema|clara|leche(?! de coco)|nata|mantequilla|yogur|queso|requeson)/],
];
export const sinPasillo = k => !PASILLOS.some(([, re]) => re.test(k));   // cae en Despensa solo porque ninguna regla lo conoce
export function pasillo(k) { for (const [n, re] of PASILLOS) if (re.test(k)) return n; return "Despensa"; }

// ── Formato ──
// nunca redondea a cero: de una pieza queda al menos ¼, y de un peso, 0,1
const redondo = (x, u) => { const r = u === "×" ? (x >= 3 ? Math.round(x) : x < .375 ? .25 : Math.round(x * 2) / 2) : x >= 100 ? Math.round(x / 5) * 5 : x >= 10 ? Math.round(x) : Math.round(x * 10) / 10; return r || (x > 0 ? (u === "×" ? .25 : .1) : 0); };
const num = x => String(x).replace(".", ",").replace(/^0,25$/, "¼").replace(/^0,5$/, "½").replace(/,5$/, "½");
export function fmt(c, f = 1, compra = false) {
  if (!c) return "";
  let a = c.a * f, b = c.b * f, u = c.u;
  if (compra && !["g", "ml", "cs", "cc"].includes(u)) { a = Math.ceil(a - 1e-9); b = Math.ceil(b - 1e-9); }
  if ((u === "g" || u === "ml") && b >= 1000) { const U = u === "g" ? "kg" : "l", r = x => Math.round(x / 10) / 100; return (a === b ? num(r(a)) : num(r(a)) + "–" + num(r(b))) + " " + U; }
  a = redondo(a, u); b = redondo(b, u);
  const n = a === b ? num(a) : num(a) + "–" + num(b);
  if (u === "×") return n + " ×";
  if (u === "cs") return n + (b > 1 ? " cucharadas" : " cucharada");
  if (u === "cc") return n + (b > 1 ? " cucharaditas" : " cucharadita");
  if (u === "g" || u === "ml") return n + " " + u;
  return n + " " + u + (b > 1 ? (/[aeiou]$/.test(u) ? "s" : "es") : "");
}

// ── Comidas ──
// Cada plato de una comida lleva cuánto come cada comensal de ese plato: 1 (ración entera), ½ o ⅓.
// Los que no van por raciones (salsas de bote, bases, fermentos) van por tandas.
export const PARTES = [[1, "Ración entera"], [1 / 2, "Media"], [1 / 3, "Un tercio"], [1 / 4, "Un cuarto"]];
// Propuesta al añadir: un solo plato fuerte → entero; con más platos para compartir, se reparten.
export function parteSugerida(platosPorRacion) { return platosPorRacion <= 1 ? 1 : platosPorRacion <= 3 ? 1 / 2 : platosPorRacion === 4 ? 1 / 3 : 1 / 4; }

// factor por el que se multiplica la receta en esta comida
export function factor(r, plato, comensales) {
  const base = racionesBase(r);
  return base ? comensales * (plato.parte ?? 1) / base : (plato.tandas ?? 1);
}

// Suma los ingredientes de todos los platos → {lineas: [{clave, nombre, pasillo, cant, de:[títulos]}], sueltos: [...]}
export function listaCompra(comida, buscar) {
  const por = new Map();
  for (const p of comida.platos) {
    if (p.otro || p.hecho) continue; // lo trae otra persona o ya lo tienes hecho: no se compra
    const r = buscar(p.id); if (!r) continue;
    const f = factor(r, p, comida.comensales);
    for (const i of r.ing) {
      const x = leerIng(i), k = x.entera ? sinTilde(x.nombre) : clave(x.nombre);
      if (!k || /^agua\b(?! de coco)/.test(k)) continue; // el agua del grifo no se compra
      const ig = x.entera ? null : igual(x.nombre, clave0(x.nombre)); if (x.cant && !x.entera) x.cant = aMedida(k, x.cant);
      const o = por.get(k) || { clave: k, nombre: ig ? ig[1] : x.nombre.split(/[,(—]/)[0].trim(), pasillo: x.entera ? "Despensa" : pasillo(k), cants: {}, notas: [], de: [], opcional: true };
      if (x.cant) { const c = o.cants[x.cant.u] ||= { a: 0, b: 0, u: x.cant.u }; c.a += x.cant.a * f; c.b += x.cant.b * f; }
      else if (x.resto && !o.notas.includes(x.resto)) o.notas.push(x.resto);
      if (!o.de.includes(r.titulo)) o.de.push(r.titulo);
      o.opcional &&= x.opcional; por.set(k, o);
    }
  }
  return [...por.values()].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}
// «70 ml + 27 g»
export const cantLinea = l => Object.values(l.cants).map(c => fmt(c, 1, true)).join(" + ");
