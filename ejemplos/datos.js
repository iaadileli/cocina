// Datos comunes de los tres ejemplos: las recetas y utensilios reales (paginas-base.js) ya troceados,
// y unas pocas entradas DE EJEMPLO (intentos, quiero, notas) para que se vea cómo quedaría con uso.
import { BASE } from "../paginas-base.js";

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
}];
export const recetas = [...BASE.filter(b => b.id.startsWith("b-r-") || (b.id.startsWith("b-t-") && /#receta\b/.test(b.texto))).map(trocear), ...PROPUESTAS].sort(porTitulo);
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
