// Datos comunes de los tres ejemplos: las recetas y utensilios reales (paginas-base.js) ya troceados,
// y unas pocas entradas DE EJEMPLO (intentos, quiero, notas) para que se vea cómo quedaría con uso.
import { BASE } from "../paginas-base.js";
import { LIMPIAS } from "./limpias.js"; // versión de recetario (sin restos de conversación) + historia, versión tradicional y explicación de salsas

export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, "$1<i>$2</i>");
export const sinTilde = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const PAIS = { tailandia: "Tailandia", "japón": "Japón", "españa": "España", italia: "Italia", "reino-unido": "Reino Unido", "bélgica": "Bélgica", china: "China", grecia: "Grecia", "perú": "Perú", "méxico": "México" };

function trocear(b) {
  const ls = b.texto.split("\n"), o = { id: b.id.replace(/^b-[rte]-/, ""), titulo: "", sub: "", intro: [], sale: "", ing: [], pasos: [], claves: [], uso: [], tags: [] };
  let sec = "intro";
  for (const l0 of ls) {
    const l = l0.trim(); if (!l) continue; let m;
    if (/^(#[\p{L}][\p{L}\p{N}_-]*\s*)+$/u.test(l)) { o.tags.push(...l.match(/#[\p{L}\p{N}_-]+/gu).map(t => t.slice(1))); continue; }
    if ((m = l.match(/^#\s+(.*)/))) { o.titulo = m[1]; continue; }
    if ((m = l.match(/^##\s+(.*)/))) { const h = sinTilde(m[1]); sec = h.startsWith("ingred") ? "ing" : h.startsWith("paso") ? "pasos" : h.startsWith("clave") ? "claves" : "uso"; continue; }
    if ((m = l.match(/^\*\*(Sale|Para):\*\*\s*(.*)/))) { o.sale = m[2]; continue; }
    if (sec === "intro") { if (!o.intro.length && !o.sub && /^\S*[^\x00-\x7F]/.test(l) && l.includes("*")) { o.sub = l; continue; } o.intro.push(l.replace(/^>\s?/, "")); continue; }
    const it = l.replace(/^[-*•]\s+|^\d+[.)]\s+/, "");
    if (sec === "ing") { const [txt, ...nota] = it.split(" — "), c = txt.match(/^((?:\d[\d.,]*\s*(?:kg|g|ml|l|cs|cc)\b)|(?:\d+\s*×))\s*(.*)/i); o.ing.push(c ? { cant: c[1], txt: c[2], nota: nota.join(" — ") } : { cant: "", txt, nota: nota.join(" — ") }); }
    else if (sec === "pasos") { const p = it.match(/^(.{2,60}?)(?:\s*\(([^)]*)\))?:\s+(.*)/); o.pasos.push(p ? { t: p[1], min: p[2] || "", txt: p[3] } : { t: "", min: "", txt: it }); }
    else (sec === "claves" ? o.claves : o.uso).push(it);
  }
  o.pais = o.tags.map(t => PAIS[t]).find(Boolean) || "";
  o.tipo = ["salsas", "carnes", "bases", "bebidas", "verduras", "pescados-y-mariscos", "legumbres-y-tofu", "fermentos", "arroces", "huevos", "caldos-y-sopas", "pastas", "conservas-y-curados"].find(t => o.tags.includes(t)) || "";
  return o;
}

const porTitulo = (a, b) => a.titulo.localeCompare(b.titulo, "es");
// Recetas que te propongo yo (no salen de tu cuaderno): llevan la etiqueta «propuesta» y se avisa en la ficha.
const PROPUESTAS = [{
  id: "tortillas-maiz", titulo: "Tortillas de maíz", sub: "", sale: "Unas 16 tortillas de 14 cm", pais: "México", tipo: "bases", tags: ["receta", "méxico", "bases", "propuesta"], uso: [],
  intro: ["Propuesta mía, sin probar todavía en tu cocina. Con harina de maíz nixtamalizado (tipo Maseca), no con harina de maíz normal: sin nixtamalizar la masa no liga."],
  ing: [{ cant: "250 g", txt: "harina de maíz nixtamalizado", nota: "" }, { cant: "330–360 g", txt: "agua tibia, añadida poco a poco", nota: "" }, { cant: "3 g", txt: "sal (opcional)", nota: "" }],
  pasos: [
    { t: "Masa", min: "2 min", txt: "Mezcla la harina con la sal y añade el agua poco a poco, amasando, hasta que quede como plastilina: suave, que no se pegue a las manos." },
    { t: "Reposo", min: "20–30 min", txt: "Tápala con un paño húmedo. Luego aplasta una bola: si los bordes se agrietan, le falta agua; añádela a cucharadas." },
    { t: "Bolas", min: "", txt: "Bolas de 30–35 g, siempre tapadas para que no se sequen." },
    { t: "Prensar", min: "", txt: "Entre dos plásticos (una bolsa de congelar abierta), con la prensa o el fondo de una sartén pesada, hasta unos 2 mm." },
    { t: "Comal", min: "1 min por tortilla", txt: "Comal o hierro a fuego medio-alto, sin grasa. Primera cara 15–20 s, hasta que se despegue sola. Vuelta: 30–45 s, hasta que salgan manchas tostadas. Vuelta otra vez y presiona suave con los dedos o un paño: ahí es cuando infla." },
    { t: "Guardar", min: "", txt: "Apiladas en un paño o tortillero: terminan de hacerse con su propio vapor." }
  ],
  claves: ["Si no infla, casi siempre es la masa seca (bordes agrietados) o el comal poco caliente.", "No le des la primera vuelta antes de que se despegue sola: se rompe.", "Una tortilla que se quema por fuera y queda cruda dentro pide bajar un poco el fuego."]
}, {
  id: "tacos-lengua", titulo: "Tacos de lengua (sous vide y plancha)", sub: "", sale: "4–5 raciones", pais: "México", tipo: "carnes", tags: ["receta", "méxico", "carnes", "propuesta"], uso: [],
  intro: ["Propuesta mía, sin probar todavía en tu cocina. Temperatura y tiempos de Amazing Food Made Easy (70 °C), limpieza abreviada de Rocook y alternativa de Anova, como en la ficha de lengua de Sous vide; el montaje es el de taquería: lengua en dados dorada, cebolla, cilantro, lima y salsa. Raciones estimadas: una lengua pierde cerca de la mitad entre cocción, piel y recortes, así que de 1–1,3 kg salen unos 450–700 g de carne, 4 tacos por persona para 4–5. Para más gente, otra lengua."],
  ing: [
    { cant: "1 ×", txt: "lengua de ternera, de 1–1,3 kg", nota: "" },
    { cant: "12 g", txt: "sal", nota: "en la bolsa, alrededor del 1 % del peso de la lengua" },
    { cant: "2 ×", txt: "dientes de ajo", nota: "opcional, en la bolsa" },
    { cant: "2 ×", txt: "hojas de laurel", nota: "opcional, en la bolsa" },
    { cant: "30 g", txt: "manteca de cerdo o aceite", nota: "para dorar, por tandas" },
    { cant: "18 ×", txt: "tortillas de maíz", nota: "hechas en casa (receta Tortillas de maíz) o compradas; el doble si son finas y las usas dobles" },
    { cant: "1 ×", txt: "cebolla blanca", nota: "picada muy fina" },
    { cant: "1 manojo", txt: "cilantro", nota: "picado" },
    { cant: "3 ×", txt: "limas", nota: "en cuartos" }
  ],
  pasos: [
    { t: "Limpiar", min: "3 h", txt: "Lava bien la lengua y déjala desangrar 3 horas en agua con hielo, en la nevera. Sécala. Es la versión corta de la limpieza de Rocook, que además la blanquea 3 veces y la tiene 2 h en salmuera fría; aquí la sal va en la bolsa." },
    { t: "Envasar", min: "", txt: "Sálala por todas partes y métela en la bolsa con el ajo y el laurel. Saca el aire y cierra." },
    { t: "Baño", min: "24–40 h", txt: "Con el baño ya a 70 °C, entre 24 y 40 horas: a las 24 h queda sabrosa pero algo firme; a las 40 h, muy tierna. La receta de Anova para tacos usa 76,7 °C, 24–48 h. Con tantas horas: bolsa gruesa o doble, baño tapado para que no se evapore, y vigila que siga sumergida." },
    { t: "Pelar", min: "", txt: "Nada más sacarla, ábrela y pélala en caliente, con guantes o un paño: la piel sale sola. Si la vas a guardar, enfríala sin abrir en agua con mitad de hielo, reponiendo hielo, al menos 2–3 horas, hasta que el centro esté frío (mejor con termómetro); luego a la nevera, a 3–4 °C. Para pelarla, templa la bolsa en agua caliente 20–30 minutos y pélala enseguida." },
    { t: "Cortar", min: "", txt: "Recorta la parte de la garganta si tiene grasa o cartílago y corta el resto en dados de 1 cm." },
    { t: "Dorar", min: "5–8 min por tanda", txt: "Hierro bien caliente con un poco de manteca y los dados en una sola capa, en 2–3 tandas, sin moverlos al principio, hasta que se doren por un par de caras. Sal al final si hace falta." },
    { t: "Montar", min: "", txt: "Tortillas calentadas en el comal y guardadas en un tortillero o un paño. Tortilla (doble si es fina), lengua, cebolla y cilantro, salsa y lima al lado. La salsa verde cruda es la que corta la grasa de la lengua (y de la macha); la asada es más dulce, casi a caramelo; la macha, de frutos secos tostados, pica y lleva vinagre." }
  ],
  claves: ["Puedes tenerla hecha uno o dos días antes, sin abrir la bolsa, siempre que la enfríes en agua con hielo nada más sacarla y la guardes a 3–4 °C: el día de la cena solo pelar, cortar y dorar.", "Lo que hace el taco es el dorado: hierro muy caliente y sin amontonar.", "Si se enfría sin pelar en la bolsa, la piel cuesta más: templarla antes ayuda."]
}, {
  id: "salsa-verde-asada", titulo: "Salsa verde asada (de tomatillo)", sub: "", sale: "unos 250 ml", pais: "México", tipo: "salsas", tags: ["receta", "méxico", "salsas", "propuesta"], uso: [],
  intro: ["Propuesta: es la «Roasted Salsa Verde» de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Él la prefiere a la cruda y a la hervida: asar los tomatillos los vuelve dulces, casi a caramelo."],
  ing: [
    { cant: "140 g", txt: "tomatillos", nota: "3–4 medianos, sin la cáscara de papel, lavados y secos" },
    { cant: "1 ×", txt: "diente de ajo", nota: "con piel" },
    { cant: "½ ×", txt: "cebolla blanca", nota: "en rodajas de unos 6 mm" },
    { cant: "2 ×", txt: "chiles serranos", nota: "" },
    { cant: "3 g", txt: "sal", nota: "1 cc de kosher Diamond Crystal, la del libro; de sal fina, ½ cc. Y más al gusto" },
    { cant: "1 cc", txt: "miel", nota: "" },
    { cant: "10 rama", txt: "cilantro", nota: "unas 40 hojas, picadas gruesas" }
  ],
  pasos: [
    { t: "Tomatillos", min: "14 min", txt: "Precalienta el gratinador del horno. Los tomatillos en una bandeja, debajo, hasta que se ennegrezcan a manchas: unos 7 minutos; dales la vuelta y otros 7. Deja que se enfríen." },
    { t: "Ajo, cebolla y chiles", min: "6 min", txt: "Hierro a fuego medio, 5 minutos para que se caliente. Asa el ajo, la cebolla y los chiles, girándolos de vez en cuando, hasta que se ablanden un poco y tengan manchas negras. Enfría, pela el ajo y quita el rabo a los chiles." },
    { t: "Molcajete", min: "", txt: "Machaca el ajo con la sal hasta hacer pasta. Añade la cebolla y los chiles picados gruesos y sigue hasta que quede basta; luego los tomatillos en dados, hasta que quede pulposa. (El libro no dice cuándo van los chiles: este orden es nuestro.)" },
    { t: "Terminar", min: "", txt: "Ajusta de sal, añade la miel y mezcla con una cuchara. Por último, el cilantro picado, removiendo; si la vas a guardar, todavía no (mira las claves)." }
  ],
  claves: ["Mejor el mismo día. Si la haces antes, echa el cilantro el día que la sirves: es lo primero que se estropea. Sin el cilantro aguanta hasta 3 días en la nevera: el libro lo dice para sus tres salsas verdes.", "Sin molcajete: todo menos el cilantro a la batidora, a golpes, y el cilantro después, removiendo.", "El libro no lo dice: en España los tomatillos frescos cuestan de encontrar; en lata vienen ya cocidos, así que no se asan igual."]
}, {
  id: "salsa-verde-cruda", titulo: "Salsa verde cruda (de tomatillo)", sub: "", sale: "unos 250 ml", pais: "México", tipo: "salsas", tags: ["receta", "méxico", "salsas", "propuesta"], uso: [],
  intro: ["Propuesta: es la «Raw Salsa Verde» de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Mismas proporciones que la asada, pero todo crudo: la acidez de manzana verde del tomatillo, el picor del chile sin tocar y el ajo por delante. Es la que mejor va con la lengua: el tomatillo crudo conserva toda su acidez, que limpia la boca después de un bocado tan meloso y graso, y el chile, la cebolla y el cilantro crudos le dan el frescor que le falta. También equilibra la macha, que es aceite y frutos secos tostados. Por eso en las taquerías la lengua va con salsa verde cruda, cebolla, cilantro y lima."],
  ing: [
    { cant: "1 ×", txt: "diente de ajo", nota: "picado grueso" },
    { cant: "3 g", txt: "sal", nota: "1 cc de kosher Diamond Crystal, la del libro; de sal fina, ½ cc (cuenta nuestra)" },
    { cant: "2 ×", txt: "chiles serranos", nota: "sin rabo, picados gruesos" },
    { cant: "½ ×", txt: "cebolla blanca", nota: "mediana, picada fina" },
    { cant: "140 g", txt: "tomatillos", nota: "3–4 medianos, sin la cáscara de papel, lavados, secos y en dados" },
    { cant: "1 cc", txt: "miel", nota: "" },
    { cant: "10 rama", txt: "cilantro", nota: "unas 40 hojas, picadas gruesas" }
  ],
  pasos: [
    { t: "Ajo", min: "", txt: "En el molcajete, machaca el ajo con la sal hasta hacer pasta." },
    { t: "Chiles y cebolla", min: "", txt: "Añade los chiles y la cebolla y machaca hasta que quede basta." },
    { t: "Tomatillos", min: "", txt: "Añade los tomatillos y sigue machacando hasta que quede pulposa." },
    { t: "Terminar", min: "", txt: "Sazona con la miel y mezcla con una cuchara. Por último, el cilantro picado, removiendo; si la vas a guardar, todavía no." },
    { t: "Guardar", min: "", txt: "A un recipiente tapado y a la nevera hasta usarla." }
  ],
  claves: ["Mejor el mismo día. Sin el cilantro aguanta hasta 3 días en la nevera: échalo el día que la sirves.", "Sin molcajete: todo menos el cilantro a la batidora, a golpes, y el cilantro después, removiendo.", "El libro no lo dice: aquí el tomatillo va crudo, así que lo suyo es fresco. Los de lata vienen cocidos y no dan la textura ni el golpe de crudo.", "Es una salsa cruda (no lo dice el libro): lava bien los chiles y el cilantro, tenla tapada en la nevera y no más de 2 horas fuera."]
}, {
  id: "salsa-macha", titulo: "Salsa macha", sub: "", sale: "unos 350 ml", pais: "México", tipo: "salsas", tags: ["receta", "méxico", "salsas", "propuesta"], uso: [],
  intro: ["Propuesta: la salsa macha de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Ojo: no es la tuya. La tuya es floral y herbal, con pepitas de calabaza, y salió de claude.ai; esta es una versión triturada y con vinagre, que Stupak conoció en Veracruz, y aguanta un mes en la nevera gracias al vinagre."],
  ing: [
    { cant: "12 ×", txt: "chiles de árbol secos", nota: "" },
    { cant: "120 ml", txt: "aceite vegetal", nota: "" },
    { cant: "70 g", txt: "cacahuetes crudos, pelados y sin sal", nota: "" },
    { cant: "18 g", txt: "sésamo pelado", nota: "2 cucharadas" },
    { cant: "3 ×", txt: "dientes de ajo", nota: "pelados" },
    { cant: "1 ×", txt: "chipotle en adobo", nota: "de lata" },
    { cant: "240 ml", txt: "vinagre de sidra", nota: "" },
    { cant: "9 g", txt: "sal", nota: "1 cs de kosher Diamond Crystal, la que usa el libro; de sal fina, unos 9 g pesados (½ cs)" },
    { cant: "1 cs", txt: "miel", nota: "unos 20 g" }
  ],
  pasos: [
    { t: "Chiles", min: "", txt: "Quita el rabo a los chiles de árbol y hazlos rodar entre los dedos para sacar las semillas. Tira las semillas." },
    { t: "Freír", min: "5 min", txt: "En un cazo que no sea de aluminio, a fuego medio: aceite, cacahuetes, sésamo y ajo. Remueve hasta que los cacahuetes y el sésamo estén dorados y el ajo empiece a tostarse." },
    { t: "Infusionar", min: "10 min", txt: "Fuera del fuego, añade los chiles de árbol y el chipotle y deja reposar 10 minutos." },
    { t: "Triturar", min: "", txt: "Todo a la batidora con el vinagre, la sal y la miel, a máxima potencia hasta que quede completamente fino. Pásala por un colador de malla media." },
    { t: "Guardar", min: "", txt: "Deja que se enfríe y a la nevera, en un tarro: aguanta hasta un mes." }
  ],
  claves: ["Stupak dice que sabe como un cruce entre el aceite de chile de Sichuan y una salsa picante de vinagre.", "Con chile piquín y almendras también sale, según él: hay muchísimas versiones.", "No le quites vinagre: es lo que la deja guardar un mes. Una macha solo de aceite con ajo no se guarda igual."]
}];
const limpiar = r => { const l = LIMPIAS[r.id]; if (!l) return r; if (l.titulo) r.titulo = l.titulo; for (const k of ["intro", "ing", "pasos", "claves", "uso"]) if (Array.isArray(l[k])) r[k] = l[k]; r.explica = l.explica || null; r.historia = l.historia || ""; r.tradicional = l.tradicional || null; return r; };
export const recetas = [...BASE.filter(b => b.id.startsWith("b-r-") || (b.id.startsWith("b-t-") && /#receta\b/.test(b.texto))).map(trocear), ...PROPUESTAS].map(limpiar).sort(porTitulo);
export const utensilios = BASE.filter(b => b.id.startsWith("b-e-")).map(trocear).sort(porTitulo);
export const receta = id => recetas.find(r => r.id === id);

// ── De ejemplo (no son tuyos: para ver cómo queda con uso) ──
export const aprender = [
  { id: "arroz-glutinoso", titulo: "Arroz glutinoso al vapor", receta: "arroz-glutinoso", meta: "Que salga suelto, tierno y sin centro duro",
    intentos: [
      { fecha: "22 nov", nota: 2, aj: ["− remojo"], texto: "Solo 4 h de remojo. Por fuera bien, pero el centro del grano duro." },
      { fecha: "29 nov", nota: 3, aj: ["+ remojo", "+ cocción"], texto: "Remojo de toda la noche. Mejor, pero se pegó al fondo del cono: no lo volteé." },
      { fecha: "6 dic", nota: 4, aj: ["+ reposo"], texto: "Volteado a mitad y 5 min tapado al final. Casi perfecto; un pelín blando." }
    ] },
  { id: "paella", titulo: "Socarrat de la paella", receta: "", meta: "Socarrat uniforme sin quemar el centro",
    intentos: [
      { fecha: "16 nov", nota: 3, aj: ["socarrat ✗", "+ fuego"], texto: "Mucho caldo para el tamaño de la paella; no llegó a secarse." },
      { fecha: "30 nov", nota: 4, aj: ["socarrat ✓", "− agua"], texto: "Con menos caldo y fuego fuerte el último minuto. Socarrat en los bordes, el centro casi." }
    ] },
  { id: "tortillas-maiz", titulo: "Tortillas de maíz", receta: "tortillas-maiz", meta: "Que inflen en el comal", intentos: [] }
];
export const quiero = [
  { t: "Cochinita pibil", hecho: false }, { t: "Mole poblano", hecho: false }, { t: "Tacos al pastor", hecho: false },
  { t: "Ramen tonkotsu", hecho: false }, { t: "Khao soi", hecho: false }, { t: "Agedashi tofu", hecho: true }
];
export const notas = [
  { fecha: "9 dic", t: "Cena mexicana del miércoles: salsa verde con tomatillo asado, no cocido. Comprar chiles secos (ancho, guajillo)." },
  { fecha: "4 dic", t: "El hierro grande pide secarlo al fuego justo después de lavar; si no, sale óxido en el borde." },
  { fecha: "27 nov", t: "Probar la tortilla con la cebolla más confitada y menos huevo batido." }
];
export const SECCIONES = [
  { id: "recetas", nombre: "Mis recetas" }, { id: "aprender", nombre: "Aprender a cocinar" }, { id: "quiero", nombre: "Quiero preparar" },
  { id: "notas", nombre: "Mis notas" }, { id: "utensilios", nombre: "Utensilios y técnica" }
];
