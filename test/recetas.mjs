// Prueba de las recetas SOLO con Node (sin navegador): sirve también en un ordenador sin Chromium.
// Uso: node test/recetas.mjs            → revisa todas las recetas y la sintaxis de la página
//      node test/recetas.mjs "<enlace>"  → además comprueba que los platos de un enlace #/nueva-cena?… existen
// Tiene que acabar en «Todo bien». Si no, NO se publica.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const mem = new Map(); globalThis.document = { addEventListener() {}, visibilityState: "hidden", body: { classList: { contains: () => false } } }; globalThis.localStorage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: k => mem.delete(k), key: () => null, length: 0 };
const { recetas, ALIAS } = await import("../ejemplos/datos.js");
const C = await import("../ejemplos/compra.js");
const { tiempoDe } = await import("../ejemplos/reloj.js");
const { ANTIGUAS } = await import("./recetas-antiguas.mjs");
const { TEC } = await import("../ejemplos/tecnicas.js"); const TECS = new Set(TEC.tecnicas.map(t => t.id));
// nombres que no pueden salir en el texto de una receta: blogs, webs de recetas y medios (la fuente va al pie, y son libros u organismos oficiales)
const BLOGS = /just one cookbook|serious eats|directo al paladar|recipetin|hot thai kitchen|rocook|bon app[ée]tit|el comidista|bbc good food|allrecipes|cookpad|recetas de rechupete|youtube|instagram|tiktok|wikipedia|\bblog\b/i;
let fallos = 0, avisos = 0; const mal = m => { console.log("  ✗ " + m); fallos++; }, ojo = m => { console.log("  ⚠ " + m); avisos++; };
const TIPOS = ["salsas", "carnes", "bases", "bebidas", "verduras", "pescados-y-mariscos", "legumbres-y-tofu", "fermentos", "arroces", "huevos", "caldos-y-sopas", "pastas", "conservas-y-curados", ""];

console.log(`Recetas: ${recetas.length}`);
const ids = new Set();
for (const r of recetas) {
  const d = `«${r.id}»`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id)) mal(`${d}: el id solo puede llevar minúsculas sin tildes, números y guiones`);
  if (ids.has(r.id)) mal(`${d}: id repetido`); ids.add(r.id);
  if (!r.titulo?.trim()) mal(`${d}: sin título`);
  if (!Array.isArray(r.intro)) mal(`${d}: intro tiene que ser una lista de párrafos`);
  // un paso puede enlazar a su ficha de técnica con «tec»: tiene que existir, y la ficha tiene que nombrar la receta en «practica»
  for (const p of [...(r.pasos || []), ...(r.variantes || []).flatMap(v => v.cambia?.pasos || [])]) if (p.tec != null) {
    if (!TECS.has(p.tec)) mal(`${d}: el paso «${p.t}» enlaza a la técnica «${p.tec}», que no existe en ejemplos/tecnicas.js`);
    else if (!TEC.tecnicas.find(t => t.id === p.tec).practica?.includes(r.id)) mal(`${d}: la técnica «${p.tec}» no lleva esta receta en «practica»`); }
  if (!TIPOS.includes(r.tipo ?? "")) mal(`${d}: tipo «${r.tipo}» no existe (usa uno de: ${TIPOS.filter(Boolean).join(", ")})`);
  if (!Array.isArray(r.tags) || !r.tags.includes("receta")) mal(`${d}: tags tiene que incluir "receta"`);
  if (!Array.isArray(r.ing) || !r.ing.length) mal(`${d}: sin ingredientes`);
  else r.ing.forEach((i, k) => { if (typeof i.txt !== "string" || !i.txt.trim() || typeof i.cant !== "string" || (i.nota != null && typeof i.nota !== "string")) mal(`${d}: ingrediente ${k + 1} mal formado (necesita {cant, txt, nota} como textos)`); });
  if (!Array.isArray(r.pasos) || !r.pasos.length) mal(`${d}: sin pasos`);
  else r.pasos.forEach((p, k) => { if (typeof p.txt !== "string" || !p.txt.trim()) mal(`${d}: paso ${k + 1} sin texto`);
    if (p.min && !tiempoDe(p.min)) ojo(`${d}: paso ${k + 1}: el tiempo «${p.min}» no se entiende (no sale botón de temporizador; si es un tiempo, escríbelo «10 min», «2–3 min», «1 h», «30 s»)`); });
  for (const k of ["claves", "uso"]) if (r[k] != null && !Array.isArray(r[k])) mal(`${d}: ${k} tiene que ser una lista`);
  const textos = [...(r.intro || []), ...(r.pasos || []).map(p => p.txt), ...(r.claves || []), ...(r.variantes || []).flatMap(v => [...(v.cambia?.intro || []), ...(v.cambia?.pasos || []).map(p => p.txt), ...(v.cambia?.claves || [])])].join(" ");
  const blog = textos.match(BLOGS) || (ANTIGUAS.has(r.id) ? null : [].concat(r.fuente || []).join(" ").match(/allrecipes|cookpad|wikipedia|tiktok|recetas de rechupete|directo al paladar|\bblog\b/i));
  if (blog) mal(`${d}: nombra «${blog[0]}». En el texto no van nombres de blogs, webs ni medios; y como fuente valen libros, organismos oficiales y webs de cocineros o de gente seria que hace pruebas, no blogs de recetas`);
  if (r.porContrastar != null && r.porContrastar !== true) mal(`${d}: porContrastar solo puede ser true (o no estar)`);
  if (!ANTIGUAS.has(r.id)) {   // lo que se exige a toda receta nueva
    if (!r.fuente?.length && !r.porContrastar) mal(`${d}: receta nueva sin fuente. Pon «fuente: ["Libro, autor (receta o capítulo)"]» o, si no tienes los libros a mano, «porContrastar: true»`);
    if (/[(:]/.test(r.titulo || "") || (r.titulo || "").length > 40) mal(`${d}: el título «${r.titulo}» es largo. Solo el nombre del plato, sin paréntesis ni dos puntos y con 40 letras como mucho; lo demás, a la intro`);
    if (!r.claves?.length) mal(`${d}: receta nueva sin claves`);
    if (/\b(tu despensa|lo que tienes|como te gusta|propuesta m[ií]a|sin probar)\b/i.test(textos)) mal(`${d}: el texto habla de quien la pide; tono objetivo, como un libro de cocina`);
  }
  if (r.fuente != null && !(Array.isArray(r.fuente) && r.fuente.every(f => typeof f === "string" && f.trim()))) mal(`${d}: fuente tiene que ser una lista de textos`);
  // maneras de la misma receta: la primera es la receta tal cual; las demás dicen qué cambia
  if (r.variantes != null) { if (!Array.isArray(r.variantes) || r.variantes.length < 2) mal(`${d}: variantes necesita al menos dos maneras`);
    else { if (r.variantes[0].cambia) mal(`${d}: la primera manera es la receta tal cual, no lleva «cambia»`);
      r.variantes.forEach((v, k) => { if (!/^[a-z0-9-]+$/.test(v.id || "") || !v.n?.trim()) mal(`${d}: la manera ${k + 1} necesita id y nombre (n)`);
        if (k && !v.cambia) mal(`${d}: la manera «${v.id}» no dice qué cambia`);
        for (const i of v.cambia?.ing || []) if (typeof i.txt !== "string" || !i.txt.trim() || typeof i.cant !== "string") mal(`${d}: manera «${v.id}»: ingrediente mal formado`);
        (v.cambia?.pasos || []).forEach((p, j) => { if (typeof p.txt !== "string" || !p.txt.trim()) mal(`${d}: manera «${v.id}»: paso ${j + 1} sin texto`); if (p.min && !tiempoDe(p.min)) ojo(`${d}: manera «${v.id}»: paso ${j + 1}: el tiempo «${p.min}» no se entiende`); }); }); } }
  try { const L = C.listaCompra({ comensales: 4, platos: [C.porRaciones(r) ? { id: r.id, parte: 1 } : { id: r.id, tandas: 1 }] }, id => recetas.find(x => x.id === id));
    if (!Array.isArray(L)) mal(`${d}: la lista de la compra no sale`); } catch (e) { mal(`${d}: la lista de la compra falla: ${e.message}`); }
}

console.log("Nada personal en lo público");
for (const f of ["ejemplos/datos.js", "ejemplos/limpias.js", "index.html"]) if (/\bAdil\b/.test(readFileSync(f, "utf8"))) mal(`${f} contiene un nombre propio que no debe salir en la web`);

console.log("Sintaxis de la página y de los módulos");
mkdirSync("test/salida", { recursive: true });
const html = readFileSync("index.html", "utf8"), js = html.match(/<script type="module">([\s\S]*?)<\/script>/)?.[1];
if (!js) mal("index.html: no encuentro el script principal"); else { writeFileSync("test/salida/.pagina.mjs", js);
  try { execFileSync(process.execPath, ["--check", "test/salida/.pagina.mjs"], { stdio: "pipe" }); } catch (e) { mal("index.html tiene un error de sintaxis: " + String(e.stderr).split("\n").slice(0, 5).join(" ")); } }
for (const f of ["ejemplos/datos.js", "ejemplos/limpias.js", "ejemplos/compra.js", "ejemplos/sousvide.js", "ejemplos/tecnicas.js"])
  try { execFileSync(process.execPath, ["--check", f], { stdio: "pipe" }); } catch (e) { mal(`${f}: error de sintaxis: ` + String(e.stderr).split("\n").slice(0, 5).join(" ")); }

console.log("Dibujo de cada ingrediente");
try { const { comprobarIconos } = await import("./iconos.mjs"); const r = comprobarIconos(); for (const m of r.mal) mal(m); for (const m of r.pend) ojo(m); if (!r.mal.length) console.log(`  ${r.n} ingredientes, todos con dibujo en el panel de iconos`); }
catch (e) { mal("no he podido comprobar los dibujos de los ingredientes: " + e.message); }

const enlace = process.argv[2];
if (enlace) { console.log("Enlace de la cena");
  const q = new URLSearchParams((enlace.split("#/nueva-cena?")[1] || ""));
  if (!enlace.includes("#/nueva-cena?")) mal("el enlace tiene que llevar #/nueva-cena?…");
  const ps = (q.get("p") || "").split(",").filter(Boolean); if (!ps.length) mal("el enlace no lleva platos (p=id1,id2)");
  for (const x of ps) { const [id, f] = x.split(":"); if (!ids.has(id) && !ALIAS[id]) mal(`el plato «${id}» del enlace no existe`);
    if (f != null && !/^(\d+(\.\d+)?|\d+\/\d+)$/.test(f)) mal(`«${x}»: la parte va como número o fracción («:1», «:0.5», «:1/4»)`); }
  if (q.get("f") && !/^\d{4}-\d\d-\d\d$/.test(q.get("f"))) mal("f (fecha) tiene que ser AAAA-MM-DD");
  if (q.get("h") && !/^\d\d:\d\d$/.test(q.get("h"))) mal("h (hora) tiene que ser HH:MM");
  if (!fallos) console.log("  enlace correcto: " + ps.join(", ")); }
console.log(fallos ? fallos + " FALLOS" : "Todo bien");
process.exit(fallos ? 1 : 0);
