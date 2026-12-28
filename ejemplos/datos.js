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
    if (/^>?\s*De:\s/.test(l)) continue; // de dónde salió la ficha: apunte interno, no se pinta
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
  intro: ["Con harina de maíz nixtamalizado (tipo Maseca), no con harina de maíz normal: sin nixtamalizar la masa no liga."],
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
  intro: ["Lengua de ternera hecha sous vide a 70 °C, pelada, cortada en dados y dorada a la plancha; el montaje es el de taquería: cebolla, cilantro, lima y salsa. Raciones estimadas: una lengua pierde cerca de la mitad entre cocción, piel y recortes, así que de 1–1,3 kg salen unos 450–700 g de carne, 4 tacos por persona para 4–5. Para más gente, otra lengua."],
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
    { t: "Limpiar", min: "3 h", txt: "Lava bien la lengua y déjala desangrar 3 horas en agua con hielo, en la nevera. Sécala. Es una limpieza corta: la completa la blanquea además 3 veces y la tiene 2 h en salmuera fría; aquí la sal va en la bolsa." },
    { t: "Envasar", min: "", txt: "Sálala por todas partes y métela en la bolsa con el ajo y el laurel. Saca el aire y cierra." },
    { t: "Baño", min: "24–40 h", txt: "Con el baño ya a 70 °C, entre 24 y 40 horas: a las 24 h queda sabrosa pero algo firme; a las 40 h, muy tierna. Con tantas horas: bolsa gruesa o doble, baño tapado para que no se evapore, y vigila que siga sumergida." },
    { t: "Pelar", min: "", txt: "Nada más sacarla, ábrela y pélala en caliente, con guantes o un paño: la piel sale sola. Si la vas a guardar, enfríala sin abrir en agua con mitad de hielo, reponiendo hielo, al menos 2–3 horas, hasta que el centro esté frío (mejor con termómetro); luego a la nevera, a 3–4 °C. Para pelarla, templa la bolsa en agua caliente 20–30 minutos y pélala enseguida." },
    { t: "Cortar", min: "", txt: "Recorta la parte de la garganta si tiene grasa o cartílago y corta el resto en dados de 1 cm." },
    { t: "Dorar", min: "5–8 min por tanda", txt: "Hierro bien caliente con un poco de manteca y los dados en una sola capa, en 2–3 tandas, sin moverlos al principio, hasta que se doren por un par de caras. Sal al final si hace falta." },
    { t: "Montar", min: "", txt: "Tortillas calentadas en el comal y guardadas en un tortillero o un paño. Tortilla (doble si es fina), lengua, cebolla y cilantro, salsa y lima al lado. La salsa verde cruda es la que corta la grasa de la lengua (y de la macha); la asada es más dulce, casi a caramelo; la macha, de frutos secos tostados, pica y lleva vinagre." }
  ],
  claves: ["Puedes tenerla hecha uno o dos días antes, sin abrir la bolsa, siempre que la enfríes en agua con hielo nada más sacarla y la guardes a 3–4 °C: el día de la cena solo pelar, cortar y dorar.", "Lo que hace el taco es el dorado: hierro muy caliente y sin amontonar.", "Si se enfría sin pelar en la bolsa, la piel cuesta más: templarla antes ayuda."],
  fuente: ["Baño a 70 °C: receta «Sous Vide Beef Tongue Tacos» de Anova (36 h); los puntos de 24 y 40 h, de Amazing Food Made Easy.", "Limpieza: versión corta de la de Rocook.", "Enfriado y conservación: Douglas Baldwin, «A Practical Guide to Sous Vide Cooking»."]
}, {
  id: "salsa-verde-asada", titulo: "Salsa verde asada (de tomatillo)", sub: "", sale: "unos 250 ml", pais: "México", tipo: "salsas", tags: ["receta", "méxico", "salsas", "propuesta"], uso: [],
  intro: ["Es la «Roasted Salsa Verde» de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Él la prefiere a la cruda y a la hervida: asar los tomatillos los vuelve dulces, casi a caramelo."],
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
  intro: ["Es la «Raw Salsa Verde» de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Mismas proporciones que la asada, pero todo crudo: la acidez de manzana verde del tomatillo, el picor del chile sin tocar y el ajo por delante. Es la que mejor va con la lengua: el tomatillo crudo conserva toda su acidez, que limpia la boca después de un bocado tan meloso y graso, y el chile, la cebolla y el cilantro crudos le dan el frescor que le falta. También equilibra la macha, que es aceite y frutos secos tostados. Por eso en las taquerías la lengua va con salsa verde cruda, cebolla, cilantro y lima."],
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
  intro: ["La salsa macha de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Es una versión triturada y con vinagre, distinta de las machas de aceite con trozos, que Stupak conoció en Veracruz, y aguanta un mes en la nevera gracias al vinagre."],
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
}, {
  "id": "arroz-sushi", "titulo": "Arroz de sushi", "sub": "", "sale": "4 raciones", "pais": "Japón", "tipo": "arroces", "tags": ["receta", "japón", "arroces", "propuesta"], "uso": ["Para los nigiris de palometa (natural, aburi, yubiki o kobujime) y cualquier otro sushi."], "intro": ["El *shari*: arroz de grano corto cocido y aliñado con vinagre, azúcar y sal. Salen unos 880 g de arroz aliñado: unos 40–44 nigiris de 20 g, 10 por persona."], "ing": [{"cant": "400 g", "txt": "arroz japonés de grano corto", "nota": "para sushi"}, {"cant": "510 ml", "txt": "agua", "nota": "para cocer el arroz"}, {"cant": "80 ml", "txt": "vinagre de arroz", "nota": "para el aliño"}, {"cant": "33 g", "txt": "azúcar", "nota": ""}, {"cant": "17 g", "txt": "sal fina", "nota": ""}, {"cant": "1 ×", "txt": "kombu", "nota": "un trozo de unos 3 cm de lado"}], "pasos": [{"t": "Lavar el arroz", "min": "30 min", "txt": "Lava el arroz en un bol con agua fría, removiéndolo suave con los dedos y cambiando el agua hasta que salga casi clara (unas cinco aguas). Déjalo escurrir 30 minutos en un colador. Mientras, lleva justo a hervir el vinagre con el azúcar, la sal y el kombu, removiendo, y déjalo enfriar; saca el kombu."}, {"t": "Cocer", "min": "13 min", "txt": "Pon el arroz y los 510 ml de agua en un cazo de fondo grueso con tapa que ajuste. Fuego fuerte hasta que salga un hilo continuo de vapor por debajo de la tapa; entonces, fuego mínimo 13 minutos, sin destapar. (Con arrocera, usa su marca de sushi.)"}, {"t": "Reposar", "min": "5 min", "txt": "Fuera del fuego, tapado, 5 minutos."}, {"t": "Aliñar", "min": "10 min", "txt": "Pasa el arroz a un bol ancho (mejor de madera o, si no, de cristal), extiéndelo con una espátula mojada, riégalo con 80 ml del aliño mientras está caliente y mezcla con cortes, sin aplastar. Abanícalo mientras mezclas para que brille y baje a temperatura de la piel. Tápalo con un paño húmedo."}], "claves": ["No lo metas en la nevera: se endurece. Tápalo con un paño húmedo y úsalo enseguida: según la AESAN, el arroz cocido no debe pasar más de 2 horas a temperatura ambiente; lo que sobre, se tira.", "Mezcla con cortes, sin remover ni aplastar: el grano tiene que quedar entero y suelto.", "El aliño mejora hecho la víspera y aguanta 3 semanas en la nevera."], "fuente": ["A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani (How to Make Sushi Rice; How to Make Sushi Vinegar)", "AESAN: Intoxicación y toxiinfección por Bacillus cereus"]
},
{
  "id": "palometa-nigiri-natural", "fuente": ["A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani (How to Slice Round Fish Fillet for Nigiri; How to Make Nigiri-zushi; Nigiri with True Snapper)", "AESAN: campaña «Anisakis»"], "titulo": "Nigiris de palometa", "sub": "", "sale": "4 raciones", "pais": "Japón", "tipo": "pescados-y-mariscos", "tags": ["receta", "japón", "pescados-y-mariscos", "propuesta"], "uso": [], "intro": ["La palometa roja (Beryx decadactylus, según la lista oficial de nombres comerciales del Ministerio de Agricultura) es prima hermana del kinmedai japonés (Beryx splendens, el alfonsiño): mismo género, piel roja y carne grasa, y se trabaja igual. Nigiri de toda la vida, sin piel. Seguridad: AESAN (anisakis) y Reglamento (CE) 853/2004.", "Cuentas: de una palometa de 1–1,5 kg salen unos 600 g de lomos con piel (dos filetes partidos en lomo alto y ventresca: cuatro lomos de unos 150 g). Con las mermas, unos 32–40 nigiris, 8–10 por persona. El arroz va aparte, en «Arroz de sushi» (para 4); la cabeza y las espinas, en «Sopa de palometa»."], "ing": [{"cant": "1 ×", "txt": "palometa roja", "nota": "entera, de 1–1,5 kg; escamada y en cuatro lomos sin espinas (la cabeza y las espinas, para la sopa). Congelada antes: mira las claves"}, {"cant": "", "txt": "wasabi", "nota": ""}, {"cant": "60 ml", "txt": "salsa de soja", "nota": "para mojar"}, {"cant": "", "txt": "gari (jengibre encurtido)", "nota": ""}], "pasos": [{"t": "Congelar (días antes)", "min": "", "txt": "Si la palometa es fresca, hay que congelarla antes de comerla cruda: en casa, a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), ya en lomos, bien envueltos en film y en una bolsa. Si no te da tiempo, pide en la pescadería que te la congelen en su abatidor para consumo en crudo, o cómprala ya congelada. Descongélala en la nevera, sin sacarla de la bolsa, unas 24 horas antes."}, {"t": "Preparar los lomos", "min": "", "txt": "Seca los cuatro lomos con papel. Quita con unas pinzas las espinas que queden en la línea central. Quítales la piel deslizando el cuchillo entre la piel y la carne, con el cuchillo casi plano. A la nevera, tapados, hasta cortarlos."}, {"t": "Cortar", "min": "", "txt": "Con un cuchillo largo y bien afilado, corta cada lomo en láminas al bies de unos 7,5 × 2,5 cm y 6 mm de grosor, de un solo tirón, sin serrar."}, {"t": "Formar los nigiris", "min": "30 min", "txt": "Con el «Arroz de sushi» ya aliñado y a temperatura de la piel. Moja las manos en agua con un chorrito de vinagre. Bolitas de unos 20 g de arroz, alargadas y sin apretar. Una lámina de pescado en la palma, un punto de wasabi, el arroz encima y aprieta suave con dos dedos para que se pegue; dale la vuelta y dale forma."}, {"t": "Servir", "min": "", "txt": "En una tabla, con soja, gari y wasabi aparte. Moja el pescado, no el arroz, en la soja."}], "claves": ["Anisakis: es pescado crudo. Congélalo antes: en casa, −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), como recomienda la AESAN (compruébalo en aesan.gob.es); en una pescadería o restaurante, −20 °C 24 h o −35 °C 15 h.", "Si lo congelas en casa, cuenta los 5 días hacia atrás desde la víspera: para una cena en sábado, congelado como tarde el domingo anterior. Descongela en la nevera, nunca a temperatura ambiente ni en agua caliente, y una vez descongelado cómelo ese día o el siguiente.", "Arroz a temperatura ambiente, pescado frío: forma los nigiris lo más tarde posible y cómelos en menos de 1 hora; lo que sobre, no se guarda.", "El cuchillo, afilado y mojado: el pescado se corta de un tirón largo; si se sierra, se rompe."]
},
{
  "id": "palometa-nigiri-aburi", "porContrastar": true, "titulo": "Nigiris de palometa en aburi", "sub": "", "sale": "4 raciones", "pais": "Japón", "tipo": "pescados-y-mariscos", "tags": ["receta", "japón", "pescados-y-mariscos", "propuesta"], "uso": [], "intro": ["La palometa roja (Beryx decadactylus, según la lista oficial de nombres comerciales del Ministerio de Agricultura) es prima hermana del kinmedai japonés (Beryx splendens, el alfonsiño): mismo género, piel roja y carne grasa, y se trabaja igual. En aburi, la piel se tuesta con soplete y la grasa se funde. Técnica de sushi de toda la vida. Seguridad: AESAN (anisakis) y Reglamento (CE) 853/2004.", "Cuentas: de una palometa de 1–1,5 kg salen unos 600 g de lomos con piel (dos filetes partidos en lomo alto y ventresca: cuatro lomos de unos 150 g). Con las mermas, unos 32–40 nigiris, 8–10 por persona. El arroz va aparte, en «Arroz de sushi» (para 4); la cabeza y las espinas, en «Sopa de palometa»."], "ing": [{"cant": "1 ×", "txt": "palometa roja", "nota": "entera, de 1–1,5 kg; escamada y en cuatro lomos sin espinas (la cabeza y las espinas, para la sopa). Congelada antes: mira las claves"}, {"cant": "", "txt": "sal en escamas", "nota": ""}, {"cant": "1 ×", "txt": "limón o lima", "nota": "unas gotas y ralladura"}, {"cant": "", "txt": "wasabi", "nota": ""}, {"cant": "60 ml", "txt": "salsa de soja", "nota": "para mojar"}, {"cant": "", "txt": "gari (jengibre encurtido)", "nota": ""}], "pasos": [{"t": "Congelar (días antes)", "min": "", "txt": "Si la palometa es fresca, hay que congelarla antes de comerla cruda: en casa, a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), ya en lomos, bien envueltos en film y en una bolsa. Si no te da tiempo, pide en la pescadería que te la congelen en su abatidor para consumo en crudo, o cómprala ya congelada. Descongélala en la nevera, sin sacarla de la bolsa, unas 24 horas antes."}, {"t": "Preparar los lomos", "min": "", "txt": "Seca los cuatro lomos con papel. Quita con unas pinzas las espinas que queden en la línea central. Déjales la piel: es lo que hace este nigiri. A la nevera, tapados, hasta cortarlos."}, {"t": "Cortar", "min": "", "txt": "Con un cuchillo largo y bien afilado, corta cada lomo en láminas al bies de unos 7,5 × 2,5 cm y 6 mm de grosor, de un solo tirón, sin serrar."}, {"t": "Formar los nigiris", "min": "30 min", "txt": "Con el «Arroz de sushi» ya aliñado y a temperatura de la piel. Moja las manos en agua con un chorrito de vinagre. Bolitas de unos 20 g de arroz, alargadas y sin apretar. Una lámina de pescado en la palma, un punto de wasabi, el arroz encima y aprieta suave con dos dedos para que se pegue; dale la vuelta y dale forma. La piel, hacia arriba."}, {"t": "Aburi", "min": "", "txt": "Justo antes de servir, los nigiris sobre una bandeja de metal: soplete a unos centímetros de la piel, en movimiento, hasta que la piel haga burbujas y tueste a manchas y la grasa brille, pocos segundos por pieza. Unas escamas de sal y unas gotas de limón o un poco de ralladura. Solo se dora la superficie: por dentro sigue crudo."}, {"t": "Servir", "min": "", "txt": "Al momento, aún templados. Con la sal y el limón no hace falta soja."}], "claves": ["Anisakis: es pescado crudo o casi crudo. Congélalo antes: en casa, −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), como recomienda la AESAN (compruébalo en aesan.gob.es); en una pescadería o restaurante, −20 °C 24 h o −35 °C 15 h. El soplete solo tuesta la superficie: no basta: hace falta 60 °C en el centro durante 1 minuto.", "Si lo congelas en casa, cuenta los 5 días hacia atrás desde la víspera: para una cena en sábado, congelado como tarde el domingo anterior. Descongela en la nevera, nunca a temperatura ambiente ni en agua caliente, y una vez descongelado cómelo ese día o el siguiente.", "Arroz a temperatura ambiente, pescado frío: forma los nigiris lo más tarde posible y cómelos en menos de 1 hora; lo que sobre, no se guarda.", "El soplete siempre en movimiento y sobre metal o piedra, nunca sobre la tabla de madera."]
},
{
  "id": "palometa-nigiri-yubiki", "fuente": ["A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani (Nigiri with True Snapper, variante con piel; How to Make Nigiri-zushi)", "Japanese Cooking: A Simple Art, Shizuo Tsuji (la piel escaldada)", "AESAN: campaña «Anisakis»"], "titulo": "Nigiris de palometa en yubiki", "sub": "", "sale": "4 raciones", "pais": "Japón", "tipo": "pescados-y-mariscos", "tags": ["receta", "japón", "pescados-y-mariscos", "propuesta"], "uso": [], "intro": ["La palometa roja (Beryx decadactylus, según la lista oficial de nombres comerciales del Ministerio de Agricultura) es prima hermana del kinmedai japonés (Beryx splendens, el alfonsiño): mismo género, piel roja y carne grasa, y se trabaja igual. Yubiki o shimofuri: se escalda la piel con agua hirviendo y se corta en hielo, para que quede tierna y la carne siga cruda (el «matsukawa-zukuri», la piel que se abre como la corteza del pino). Técnica de sushi de toda la vida. Seguridad: AESAN (anisakis) y Reglamento (CE) 853/2004.", "Cuentas: de una palometa de 1–1,5 kg salen unos 600 g de lomos con piel (dos filetes partidos en lomo alto y ventresca: cuatro lomos de unos 150 g). Con las mermas, unos 32–40 nigiris, 8–10 por persona. El arroz va aparte, en «Arroz de sushi» (para 4); la cabeza y las espinas, en «Sopa de palometa»."], "ing": [{"cant": "1 ×", "txt": "palometa roja", "nota": "entera, de 1–1,5 kg; escamada y en cuatro lomos sin espinas (la cabeza y las espinas, para la sopa). Congelada antes: mira las claves"}, {"cant": "", "txt": "hielo", "nota": "un bol grande con agua y hielo"}, {"cant": "", "txt": "wasabi", "nota": ""}, {"cant": "60 ml", "txt": "salsa de soja", "nota": "para mojar"}, {"cant": "", "txt": "gari (jengibre encurtido)", "nota": ""}], "pasos": [{"t": "Congelar (días antes)", "min": "", "txt": "Si la palometa es fresca, hay que congelarla antes de comerla cruda: en casa, a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), ya en lomos, bien envueltos en film y en una bolsa. Si no te da tiempo, pide en la pescadería que te la congelen en su abatidor para consumo en crudo, o cómprala ya congelada. Descongélala en la nevera, sin sacarla de la bolsa, unas 24 horas antes."}, {"t": "Preparar los lomos", "min": "", "txt": "Seca los cuatro lomos con papel. Quita con unas pinzas las espinas que queden en la línea central. Déjales la piel: es lo que hace este nigiri. A la nevera, tapados, hasta cortarlos."}, {"t": "Yubiki", "min": "", "txt": "Lomo a lomo: sobre una tabla inclinada en el fregadero o en un colador, piel hacia arriba. Espolvorea la piel con un poco de sal y cúbrela con un paño fino. Echa despacio unos 480 ml de agua hirviendo por toda la piel, hasta que se encoja. Quita el paño y enseguida al bol de agua con hielo, hasta que esté frío del todo. Sécalo muy bien y a la nevera hasta cortarlo."}, {"t": "Cortar", "min": "", "txt": "Con un cuchillo largo y bien afilado, corta cada lomo en láminas al bies de unos 7,5 × 2,5 cm y 6 mm de grosor, de un solo tirón, sin serrar."}, {"t": "Formar los nigiris", "min": "30 min", "txt": "Con el «Arroz de sushi» ya aliñado y a temperatura de la piel. Moja las manos en agua con un chorrito de vinagre. Bolitas de unos 20 g de arroz, alargadas y sin apretar. Una lámina de pescado en la palma, un punto de wasabi, el arroz encima y aprieta suave con dos dedos para que se pegue; dale la vuelta y dale forma. La piel, hacia arriba."}, {"t": "Servir", "min": "", "txt": "En una tabla, con soja, gari y wasabi aparte."}], "claves": ["Anisakis: es pescado crudo o casi crudo. Congélalo antes: en casa, −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), como recomienda la AESAN (compruébalo en aesan.gob.es); en una pescadería o restaurante, −20 °C 24 h o −35 °C 15 h. El agua hirviendo solo toca la piel: no basta: hace falta 60 °C en el centro durante 1 minuto.", "Si lo congelas en casa, cuenta los 5 días hacia atrás desde la víspera: para una cena en sábado, congelado como tarde el domingo anterior. Descongela en la nevera, nunca a temperatura ambiente ni en agua caliente, y una vez descongelado cómelo ese día o el siguiente.", "Arroz a temperatura ambiente, pescado frío: forma los nigiris lo más tarde posible y cómelos en menos de 1 hora; lo que sobre, no se guarda.", "Agua hirviendo de verdad y el hielo preparado antes de empezar: el corte en frío es lo que deja la carne cruda."]
},
{
  "id": "palometa-nigiri-kobujime", "fuente": ["Japanese Farm Food, Nancy Singleton Hachisu (Kelp-Wicked Red Snapper, Madai no Kobujime)", "A Visual Guide to Sushi-Making at Home, Hiro Sone y Lissa Doumani (Nigiri with Kombu-cured Amberjack; How to Make Nigiri-zushi)", "MAFF, Our Regional Cuisines: Kobujime (Toyama)", "AESAN: campaña «Anisakis»"], "titulo": "Nigiris de palometa en kobujime", "sub": "", "sale": "4 raciones", "pais": "Japón", "tipo": "pescados-y-mariscos", "tags": ["receta", "japón", "pescados-y-mariscos", "propuesta"], "uso": [], "intro": ["La palometa roja (Beryx decadactylus, según la lista oficial de nombres comerciales del Ministerio de Agricultura) es prima hermana del kinmedai japonés (Beryx splendens, el alfonsiño): mismo género, piel roja y carne grasa, y se trabaja igual. Kobujime: el pescado, ligeramente salado, se envuelve en kombu unas horas y coge sabor y textura; es típico de Toyama. Seguridad: AESAN (anisakis) y Reglamento (CE) 853/2004.", "Cuentas: de una palometa de 1–1,5 kg salen unos 600 g de lomos con piel (dos filetes partidos en lomo alto y ventresca: cuatro lomos de unos 150 g). Con las mermas, unos 32–40 nigiris, 8–10 por persona. El arroz va aparte, en «Arroz de sushi» (para 4); la cabeza y las espinas, en «Sopa de palometa»."], "ing": [{"cant": "1 ×", "txt": "palometa roja", "nota": "entera, de 1–1,5 kg; escamada y en cuatro lomos sin espinas (la cabeza y las espinas, para la sopa). Congelada antes: mira las claves"}, {"cant": "40 g", "txt": "kombu", "nota": "dos láminas grandes, o lo que cubra los cuatro lomos por las dos caras"}, {"cant": "60 ml", "txt": "sake", "nota": "para ablandar el kombu"}, {"cant": "3 g", "txt": "sal fina", "nota": "media cucharadita, para salar los lomos"}, {"cant": "", "txt": "wasabi", "nota": ""}, {"cant": "60 ml", "txt": "salsa de soja", "nota": "para mojar"}, {"cant": "", "txt": "gari (jengibre encurtido)", "nota": ""}], "pasos": [{"t": "Congelar (días antes)", "min": "", "txt": "Si la palometa es fresca, hay que congelarla antes de comerla cruda: en casa, a −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), ya en lomos, bien envueltos en film y en una bolsa. Si no te da tiempo, pide en la pescadería que te la congelen en su abatidor para consumo en crudo, o cómprala ya congelada. Descongélala en la nevera, sin sacarla de la bolsa, unas 24 horas antes."}, {"t": "Preparar los lomos", "min": "", "txt": "Seca los cuatro lomos con papel. Quita con unas pinzas las espinas que queden en la línea central. Quítales la piel deslizando el cuchillo entre la piel y la carne, con el cuchillo casi plano. A la nevera, tapados, hasta cortarlos."}, {"t": "Salar", "min": "", "txt": "La víspera, o al menos 6 horas antes de comer. Sala muy ligeramente los lomos, dejando caer la sal desde alto para que se reparta por igual."}, {"t": "Kobujime", "min": "6 h", "txt": "Pon el sake en un plato y ablanda en él las láminas de kombu (no las laves). Cubre los lomos con el kombu, sin montarlos, envuélvelos en papel de cocina y después apretados en film, y a la nevera toda la noche, o al menos 4–6 horas: el kombu y el papel sacan agua y la carne queda más firme."}, {"t": "Cortar", "min": "", "txt": "Saca los lomos del kombu (los hilillos pegajosos que deja no hacen daño) y córtalos en láminas al bies de unos 7,5 × 2,5 cm y 6 mm de grosor, de un solo tirón, sin serrar."}, {"t": "Formar los nigiris", "min": "30 min", "txt": "Con el «Arroz de sushi» ya aliñado y a temperatura de la piel. Moja las manos en agua con un chorrito de vinagre. Bolitas de unos 20 g de arroz, alargadas y sin apretar. Una lámina de pescado en la palma, un punto de wasabi, el arroz encima y aprieta suave con dos dedos para que se pegue; dale la vuelta y dale forma."}, {"t": "Servir", "min": "", "txt": "En una tabla, con muy poca soja: ya va salado y con sabor del kombu."}], "claves": ["Anisakis: es pescado crudo o casi crudo. Congélalo antes: en casa, −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador), como recomienda la AESAN (compruébalo en aesan.gob.es); en una pescadería o restaurante, −20 °C 24 h o −35 °C 15 h. El kobujime es un curado suave que da sabor y textura, pero no basta: hace falta 60 °C en el centro durante 1 minuto.", "Si lo congelas en casa, cuenta los 5 días hacia atrás desde la víspera: para una cena en sábado, congelado como tarde el domingo anterior. Descongela en la nevera, nunca a temperatura ambiente ni en agua caliente, y una vez descongelado cómelo ese día o el siguiente.", "Arroz a temperatura ambiente, pescado frío: forma los nigiris lo más tarde posible y cómelos en menos de 1 hora; lo que sobre, no se guarda.", "Con el lomo entero, 4–6 horas como mínimo; con láminas ya cortadas bastan unas 3 horas."]
}, {
  id: "sopa-palometa", fuente: ["Japanese Home Cooking, Sonoko Sakai (Ushio Jiru, Fish Bone Soup)", "Japanese Cooking: A Simple Art, Shizuo Tsuji (shimofuri: escaldar el pescado)"], titulo: "Sopa de palometa", sub: "", sale: "4 raciones", pais: "Japón", tipo: "caldos-y-sopas", tags: ["receta", "japón", "caldos-y-sopas", "propuesta"], uso: [],
  intro: ["Es un ushiojiru, la sopa clara de cabeza y espinas de pescado blanco: se sala el pescado, se escalda para quitar sangre y olor, y se cuece suave con kombu en agua, sin dashi aparte, para que sepa solo a pescado. Es la técnica clásica de la cocina japonesa para cabezas de pescado blanco (salar y shimofuri); el aliño final es sal y unas gotas de usukuchi, y el caldo es solo agua, kombu y sake, para que sepa a pescado. Aquí va con la cabeza y las espinas de la palometa de los nigiris."],
  ing: [
    { cant: "", txt: "cabeza y espinas de palometa roja", nota: "salen de la palometa del sushi, no se compran aparte (si haces la sopa sola: las de una pieza de 1–1,5 kg); sin agallas, la cabeza partida en dos por la mitad y las espinas en trozos" },
    { cant: "10 g", txt: "sal gruesa", nota: "para salar el pescado antes" },
    { cant: "1200 ml", txt: "agua", nota: "fría" },
    { cant: "10 g", txt: "kombu", nota: "una lámina de unos 10 × 10 cm" },
    { cant: "15 ml", txt: "sake", nota: "" },
    { cant: "", txt: "sal fina", nota: "para ajustar al final" },
    { cant: "5 ml", txt: "salsa de soja clara (usukuchi)", nota: "opcional, unas gotas; o soja normal" },
    { cant: "10 g", txt: "jengibre fresco", nota: "en tiras muy finas" },
    { cant: "", txt: "cebollino o mitsuba", nota: "picado o en ramitas" },
    { cant: "", txt: "piel de limón o yuzu", nota: "unas tiras finas, opcional" }
  ],
  pasos: [
    { t: "Salar", min: "15 min", txt: "Lava la cabeza y las espinas, quita restos de sangre (sobre todo junto a la espina central) y de agallas. Échales la sal gruesa por todas partes y déjalas en un colador, en la nevera." },
    { t: "Escaldar", min: "1 min", txt: "Pásalas a un bol, cúbrelas con agua hirviendo hasta que la superficie se ponga blanca y enseguida a agua fría. Lávalas con los dedos: fuera escamas, sangre y telillas. Es el shimofuri, lo que deja el caldo limpio." },
    { t: "Kombu", min: "", txt: "En una olla limpia, el pescado, el agua fría y el kombu." },
    { t: "Calentar", min: "15 min", txt: "A fuego medio, despacio. Saca el kombu justo antes de que hierva. Retira la espuma con cuidado." },
    { t: "Cocer suave", min: "15 min", txt: "Cuece a fuego muy suave, con burbuja pequeña, sin que llegue a hervir fuerte: si borbotea, el caldo se enturbia. Sigue espumando hasta que deje de salir espuma, unos 15 minutos." },
    { t: "Ajustar", min: "", txt: "Añade el sake. Prueba y ajusta con sal fina poco a poco (el pescado ya trae sal) y, si quieres, unas gotas de usukuchi. Tiene que saber a mar suave, no a salado." },
    { t: "Servir", min: "", txt: "En cuencos, un trozo de cabeza o de espina en cada uno, el caldo caliente por encima, y el jengibre, el cebollino y la piel de limón." }
  ],
  claves: ["Lo que hace la sopa es salar y escaldar antes: sin eso sabe a sangre y sale turbia.", "Nunca a hervor fuerte: fuego suave de principio a fin.", "La cabeza y las espinas se cuecen, así que no hace falta congelarlas: tenlas en la nevera, a 0–4 °C, y hazla el mismo día o al día siguiente de comprar el pescado. Si compras con varios días de antelación, congélalas el mismo día de la compra y descongélalas en la nevera la víspera.", "Se puede tener hecha unas horas antes y calentarla suave justo antes de servir."]
}, {
  id: "cottage-pie-ternera-deshilachada", titulo: "Cottage pie de ternera deshilachada", sub: "Plato principal · dificultad media · unas 6 h (1 h 30 min de trabajo)", sale: "6 raciones", pais: "Reino Unido", tipo: "carnes", tags: ["receta", "reino unido", "carnes", "propuesta"], uso: [],
  intro: ["Pastel de carne y puré al estilo británico e irlandés. Lleva ternera en pieza braseada al horno y deshilachada, en lugar de carne picada: hebra larga en vez de grano, y mucha más untuosidad. Con cordero se llamaría shepherd's pie; con ternera, cottage pie.", "Tiempos: 1 h 30 min de trabajo, 3–4 horas de braseado y 45–55 minutos de horno más el reposo; unas 6 horas en total, sin contar el enfriado. Receta de casa, no sacada de un libro; lo de enfriar, guardar y recalentar sigue las recomendaciones de la FSA británica y la AESAN. Se puede adelantar: el relleno se hace el día anterior y se guarda en la nevera; de hecho, el montaje sale mejor con el relleno frío."],
  ing: [
    { cant: "1200 g", txt: "morcillo de ternera deshuesado", nota: "en una pieza" },
    { cant: "40 g", txt: "manteca de cerdo", nota: "o otra grasa para sellar" },
    { cant: "300 g", txt: "cebolla", nota: "picada fina" },
    { cant: "200 g", txt: "zanahoria", nota: "picada fina" },
    { cant: "100 g", txt: "apio", nota: "picado fino" },
    { cant: "3 ×", txt: "dientes de ajo", nota: "picados" },
    { cant: "1200 g", txt: "patata harinosa", nota: "Agria, Kennebec o Monalisa; nunca nueva ni cerosa" },
    { cant: "4 rama", txt: "tomillo fresco", nota: "" },
    { cant: "150 g", txt: "guisantes", nota: "pueden ser congelados" },
    { cant: "100 g", txt: "mantequilla", nota: "para el puré" },
    { cant: "150 ml", txt: "leche entera", nota: "o nata; templada" },
    { cant: "2 ×", txt: "yemas de huevo", nota: "" },
    { cant: "100 g", txt: "queso cheddar curado (opcional)", nota: "rallado" },
    { cant: "60 g", txt: "concentrado de tomate", nota: "" },
    { cant: "30 g", txt: "harina de trigo", nota: "" },
    { cant: "400 ml", txt: "caldo de carne", nota: "casero o bajo en sal: se concentra al reducir" },
    { cant: "15 ml", txt: "salsa Worcestershire", nota: "" },
    { cant: "5 ml", txt: "salsa de soja", nota: "o Marmite" },
    { cant: "2 ×", txt: "hojas de laurel", nota: "" },
    { cant: "5 ×", txt: "granos de pimienta negra", nota: "" },
    { cant: "1 pizca", txt: "nuez moscada", nota: "" },
    { cant: "", txt: "sal fina", nota: "al gusto" },
    { cant: "", txt: "pimienta negra molida", nota: "al gusto" },
    { cant: "150 ml", txt: "vino tinto", nota: "" }
  ],
  pasos: [
    { t: "Sellar la carne", min: "10 min", txt: "Seca bien el morcillo y sálalo. En una cazuela de fondo grueso, funde la manteca a fuego fuerte y sella la pieza entera por todas las caras hasta que tenga costra oscura. Sácala y resérvala. Ese dorado da buena parte del sabor del plato." },
    { t: "Sofrito", min: "15–20 min", txt: "En la misma grasa, a fuego suave, pocha la cebolla, la zanahoria y el apio picados finos hasta que estén blandos y dulces pero no dorados: aquí se busca dulzor, no tostado, y sin que se quemen. Añade el ajo picado los últimos 2 minutos." },
    { t: "Concentrado y harina", min: "5 min", txt: "Haz un hueco en el centro, echa ahí el concentrado de tomate y fríelo en la grasa 2–3 minutos, removiendo solo esa zona, hasta que oscurezca y huela a tomate tostado y no a lata. Espolvorea la harina sobre todo el conjunto y cocínala 2 minutos más para que pierda el sabor a crudo." },
    { t: "Desglasar", min: "5 min", txt: "Añade el vino tinto y raspa el fondo de la cazuela con una cuchara de madera hasta despegar todo lo tostado. Deja reducir a la mitad, hasta que deje de oler a alcohol." },
    { t: "Braseado al horno", min: "3–4 h", txt: "Incorpora el caldo, la salsa Worcestershire, la soja, el laurel, la pimienta en grano y el tomillo. Devuelve la carne a la cazuela, que tiene que ser justa para la pieza: el líquido debe llegar al menos a media altura de la carne; si no llega, añade caldo o agua. Lleva a hervor suave, tapa y mete al horno a 150 °C, con calor arriba y abajo, sin ventilador, de 3 a 4 horas, hasta que una brocheta entre y salga sin resistencia por el centro. A mitad de tiempo, dale la vuelta a la pieza y mira el nivel del líquido." },
    { t: "Deshilachar y reducir", min: "15 min", txt: "Saca la carne y deshiláchala con dos tenedores. Retira el laurel, el tomillo y los granos de pimienta. Quita con un cucharón la grasa que flota (guarda un poco). Si la salsa ha quedado suelta, redúcela en el fuego hasta que espese de verdad: pasa la cuchara por el fondo y el surco debe tardar en cerrarse. Devuelve la carne, añade los guisantes y rectifica de sal y pimienta. Opcional: dora la mitad de la hebra en una sartén muy caliente, con un poco de la grasa que retiraste, por tandas y sin amontonar, antes de incorporarla; mezclada con la otra mitad sin dorar, da dos texturas dentro del relleno." },
    { t: "Enfriar el relleno", min: "", txt: "Deja templar o enfriar el relleno antes de montar: con el relleno caliente, el puré se hunde dentro en lugar de quedarse encima. Si montas el mismo día, como mucho 1–2 horas fuera de la nevera, extendido en la fuente. Si lo adelantas, repártelo en recipientes bajos (menos de 5 cm), deja que deje de humear destapado y a la nevera tapado, en menos de 2 horas (mira las claves)." },
    { t: "El puré", min: "45 min", txt: "Enciende ya el horno a 200 °C. Cuece las patatas enteras y con piel en agua con sal (unos 10 g por litro), de 30 a 40 minutos según el tamaño, hasta que entre un cuchillo sin resistencia: enteras y con piel no se encharcan por fuera ni se deshacen, y se cuecen más parejas. Pélalas en caliente y pásalas por pasapurés o prensador, nunca por batidora ni robot: la cuchilla revienta las células de la patata, suelta el almidón y queda una pasta elástica sin arreglo. Devuelve el puré a la cazuela un minuto a fuego bajo para secarlo. Incorpora primero la mantequilla y después la leche templada (con nata, pon algo menos): así queda menos gomoso. Fuera del fuego, las yemas, la nuez moscada y sal generosa." },
    { t: "Montaje", min: "10 min", txt: "Horno ya a 200 °C. Extiende el relleno en una fuente de unos 30 × 20 cm y al menos 7 cm de alto (unos 3 litros), aplastándolo para que no queden huecos de aire. Pon el puré a cucharadas, empezando por los bordes y hacia el centro, y alísalo. Séllalo bien contra las paredes de la fuente, que es por donde sube el jugo y desborda. Raya la superficie con un tenedor: esos surcos multiplican la superficie y son donde se forma el dorado. Si usas cheddar, espolvoréalo ahora." },
    { t: "Horno", min: "45–55 min", txt: "A 200 °C, con una bandeja debajo por si desborda, hasta que burbujee por los bordes y la superficie esté bien tostada. Con el relleno frío de la nevera, 45–55 minutos; si está templado, bastan 30–40. Si se dora antes de tiempo, tápalo con papel de aluminio. Antes de sacarlo, el centro tiene que estar muy caliente (75 °C con termómetro). Si queda pálida, 2 minutos de grill, vigilando." },
    { t: "Reposo", min: "10–15 min", txt: "Reposa antes de cortar: recién salido está líquido por dentro y la ración se deshace." }
  ],
  claves: ["La carne: tiene que ser morcillo o un corte equivalente con mucho colágeno. El magro queda seco y fibroso en un braseado largo.", "La patata: harinosa obligatoriamente. La cerosa o nueva libera almidón pegajoso al machacarla y da una cubierta gomosa.", "Las yemas: ayudan a que la cubierta aguante el surco del tenedor y se dore más. Sin ellas queda más blanda y pálida.", "El punto crítico: el relleno tiene que quedar espeso. La carne deshilachada absorbe menos salsa que la picada, así que hay que reducir más de lo que parece. Si queda líquido suelto, empuja el puré hacia arriba y al cortar se desmorona.", "Si adelantas el relleno: enfríalo rápido, repartido en un recipiente bajo, y a la nevera antes de 2 horas; úsalo en 1–2 días. Si montas con el relleno frío de la nevera, el centro tarda más en calentarse: 45–55 minutos y comprueba que el centro está muy caliente (75 °C con termómetro) antes de servir. Si montas el pastel entero el día antes, a la nevera (el puré lleva yemas crudas) y al horno igual que con el relleno frío.", "Sobras: a la nevera en menos de 2 horas, cómelas en 2 días y recaliéntalas una sola vez, hasta que el centro esté muy caliente (75 °C).", "Variante clásica: con carne picada de ternera (aguja o espaldilla con grasa) guisada al fuego 45 minutos, en lugar de la pieza braseada. Una hora de trabajo en total. Menos untuosa y con grano en vez de hebra, pero es la versión canónica y está muy buena.", "Variante con cordero: con paletilla o cuello de cordero se llama shepherd's pie. Usa caldo de cordero."]
}, {
  id: "cigalas-a-la-plancha", titulo: "Cigalas a la plancha", sub: "", sale: "4 raciones", pais: "España", tipo: "pescados-y-mariscos", tags: ["receta", "españa", "pescados-y-mariscos", "propuesta"], uso: [],
  intro: ["Cigalas abiertas a lo largo y hechas solo por el lado de la carne, en plancha bien caliente con un poco de aceite, sin darles la vuelta, y medio minuto de reposo con la carne hacia arriba. Unos 40–60 segundos según el tamaño, a fuego medio-fuerte, porque el fallo habitual es pasarse.", "Por persona: como entrante, unos 250 g (1 kg para 4); es una estimación."],
  ing: [
    { cant: "1000 g", txt: "cigalas", nota: "frescas, medianas o grandes; muy frías hasta el momento. Si son congeladas, descongeladas en la nevera desde la víspera" },
    { cant: "", txt: "sal gruesa", nota: "para la carne" },
    { cant: "15 ml", txt: "aceite de oliva virgen extra", nota: "un poco para la plancha y un hilo al servir" },
    { cant: "", txt: "sal en escamas", nota: "para servir, opcional" },
    { cant: "1 ×", txt: "limón", nota: "en cuartos, para servir" }
  ],
  pasos: [
    { t: "Abrir", min: "", txt: "Con un cuchillo grande y firme, abre cada cigala por la mitad a lo largo, de la cabeza a la cola, para que apoye plana sobre la carne. Quita el hilo oscuro del intestino de la cola y el estómago, la bolsita que hay detrás de los ojos. Si están congeladas, sécalas muy bien con papel antes." },
    { t: "Calentar la plancha", min: "5 min", txt: "Plancha o sartén de hierro a fuego fuerte hasta que esté bien caliente: unas gotas de agua tienen que evaporarse al instante. Unta la superficie con un poco de aceite y baja a fuego medio-fuerte." },
    { t: "Salar", min: "", txt: "Justo antes de cocinarlas, sala ligeramente la carne con sal gruesa: si se salan antes, la sal saca agua." },
    { t: "A la plancha, solo por la carne", min: "40 s–1 min", txt: "Pon las cigalas con la carne hacia abajo, sin amontonarlas (por tandas si hace falta), y no las muevas ni les des la vuelta: 40 segundos las medianas, hasta 1 minuto las grandes, hasta que la carne pase de translúcida a opaca." },
    { t: "Reposo y servir", min: "30 s", txt: "Sácalas a una fuente con la carne hacia arriba y deja medio minuto de reposo: el calor termina de hacerlas por dentro. Un hilo de aceite, unas escamas de sal si quieres y el limón aparte. Se comen enseguida." }
  ],
  claves: ["Poco tiempo y sin vuelta: la cigala pasada queda seca y fibrosa. Si dudas, sácala un poco antes, porque el reposo la termina.", "Frescura: ojos brillantes, cuerpo firme y cabeza sin manchas negras. Guárdalas entre 0 y 4 °C y hazlas el mismo día o al siguiente de comprarlas.", "Punto: la carne tiene que pasar de translúcida a opaca. Para embarazadas, niños pequeños, mayores o personas con las defensas bajas, opaca del todo.", "Cadmio: la AESAN recomienda limitar en lo posible la carne oscura de la cabeza de gambas, langostinos y cigalas, porque concentra cadmio. Mejor no chupar las cabezas, y menos los niños; comprueba que sigue así en aesan.gob.es.", "Alérgenos: es marisco (crustáceo), y las cigalas, frescas o congeladas, pueden llevar sulfitos para que no se ennegrezca la cabeza. Si a alguien le afecta, mira la etiqueta o pregunta en la pescadería."],
  fuente: ["Abrir a lo largo, quitar el intestino y el punto (la carne pasa de translúcida a opaca entre 50 y 55 °C): Harold McGee, «La buena cocina».", "Cadmio en la cabeza de los crustáceos: AESAN.", "Hacerlas solo por la carne, los 40–60 segundos y el reposo no salen de ningún libro: son orientativos; manda el punto."],
  variantes: [
    { id: "carne", n: "Por la carne" },
    { id: "caparazon", n: "Por el caparazón, sobre sal", cambia: {
      intro: ["Cigalas abiertas a lo largo y hechas solo por el lado del caparazón, sin darles la vuelta, sobre una cama de sal gruesa muy caliente, sin aceite y tapadas para que la carne se haga con el vapor. La carne queda dulce y nacarada, sin dorar; y como el caparazón hace de bandeja, el jugo que suelta se queda dentro en vez de caer a la plancha. Las pinzas se quitan antes, porque tardan más en hacerse.", "Estimaciones: unos 250 g por persona como entrante (1 kg para 4) y unos 700 g de sal para una capa de 1 cm en una sartén de 28 cm."],
      ing: [
        { cant: "1000 g", txt: "cigalas", nota: "frescas, medianas o grandes; muy frías hasta el momento. Si son congeladas, descongeladas en la nevera desde la víspera" },
        { cant: "700 g", txt: "sal gruesa", nota: "para la cama de la sartén, en capa de 1 cm; no se come y se tira al acabar. Otro tanto si quieres servirlas sobre sal" },
        { cant: "", txt: "agua", nota: "unas gotas" },
        { cant: "", txt: "sal en escamas", nota: "para servir, opcional" },
        { cant: "1 ×", txt: "limón", nota: "en cuartos, para servir, opcional" }
      ],
      pasos: [
        { t: "Cama de sal", min: "5 min", txt: "En una sartén grande de hierro o acero, o en una plancha de hierro con borde (nunca antiadherente: la sal en seco a fuego fuerte la estropea), extiende la sal gruesa en una capa de 1 cm y ponla a fuego fuerte hasta que esté muy caliente. Sin aceite." },
        { t: "Abrir", min: "", txt: "Mientras se calienta la sal: quita las pinzas a las cigalas y guárdalas aparte. Con un cuchillo grande y firme, abre cada cigala por la mitad a lo largo, de la cabeza a la cola, para que apoye plana sobre el caparazón. Quita el hilo oscuro del intestino de la cola y el estómago, la bolsita que hay detrás de los ojos. Si están congeladas, sécalas muy bien con papel. Si no vas a cocinarlas enseguida, a la nevera." },
        { t: "Por el caparazón, tapadas", min: "1–1,5 min", txt: "Por tandas, en una sola capa y con hueco entre ellas: coloca las cigalas sobre la sal con el caparazón abajo y la carne hacia arriba, y las pinzas al lado, sobre la sal. Echa unas gotas de agua sobre la sal y tapa enseguida con una tapa (o, si no tienes, con papel de aluminio). Minuto o minuto y medio las medianas; las grandes, algo más tapadas. No les des la vuelta." },
        { t: "Destapadas", min: "1 min", txt: "Destapa abriendo por el lado contrario a ti y apartando la cara, que sale vapor muy caliente. Déjalas otro minuto. Los minutos son orientativos: están cuando la carne de la parte más gruesa de la cola ha pasado de translúcida a opaca hasta el caparazón. Las pinzas tardan más: déjalas sobre la sal mientras sirves los cuerpos, hasta que estén opacas por dentro." },
        { t: "Entre tandas", min: "1–2 min", txt: "Quita la sal que se haya mojado, añade un poco si hace falta y deja que vuelva a estar muy caliente antes de la siguiente tanda." },
        { t: "Servir", min: "", txt: "En una fuente limpia (no en la tabla donde se abrieron crudas), con la carne hacia arriba para que no se derrame el jugo del caparazón; si quieres, sobre otra cama de sal gruesa. Unas escamas de sal si hace falta y el limón aparte. Se comen enseguida." }
      ],
      claves: ["La gracia es que el jugo no se pierde: sírvelas siempre con el caparazón abajo.", "La carne no se dora: si se quiere tostado, es la otra manera, «Por la carne».", "Por tandas y sin amontonar: con muchas a la vez la sal se enfría y se cuecen en vez de hacerse sobre el calor.", "La sal de la sartén ha tocado marisco crudo: tírala al terminar y no la uses para sazonar.", "Frescura: ojos brillantes, cuerpo firme y cabeza sin manchas negras. Guárdalas entre 0 y 4 °C y hazlas el mismo día o al siguiente de comprarlas.", "Punto: la carne tiene que pasar de translúcida a opaca. Para embarazadas, niños pequeños, mayores o personas con las defensas bajas, opaca del todo.", "Cadmio: la AESAN recomienda limitar en lo posible la carne oscura de la cabeza de gambas, langostinos y cigalas, porque concentra cadmio. Mejor no chupar las cabezas, y menos los niños; comprueba que sigue así en aesan.gob.es.", "Alérgenos: es marisco (crustáceo), y las cigalas, frescas o congeladas, pueden llevar sulfitos para que no se ennegrezca la cabeza. Si a alguien le afecta, mira la etiqueta o pregunta en la pescadería."],
      fuente: ["Marisco abierto con el caparazón hacia abajo, tapado y sin darle la vuelta, y sal gruesa sobre la plancha: Claudia Roden, «The Food of Spain» (lo hace con bogavante y con langostinos, a fuego medio).", "Abrir a lo largo, quitar el intestino y el punto (de translúcida a opaca, 50–55 °C): Harold McGee, «La buena cocina».", "Cadmio en la cabeza de los crustáceos: AESAN.", "Los minutos, la capa de sal de 1 cm y el fuego fuerte no salen de ningún libro: son orientativos; manda el punto."]
    } }
  ]
}, {
  id: "lengua-sous-vide-glaseada", titulo: "Lengua de ternera sous vide, a la plancha y glaseada con su jugo", sub: "", sale: "4 raciones", pais: "", tipo: "carnes", tags: ["receta", "carnes", "propuesta"], uso: [],
  intro: ["La misma lengua que la de «Tacos de lengua (sous vide y plancha)», pero sin el taco: en lonchas, dorada a la plancha y glaseada con el jugo de la propia bolsa, clarificado y reducido. Baño a 70 °C: a las 24 h queda algo firme; a las 40 h, muy tierna.", "El glaseado es el jugo de la bolsa reducido hasta que cubre la cuchara. La sal de la bolsa va a la mitad que en los tacos (0,5 %) porque al reducir el jugo la sal se concentra. Cuánto jugo suelta la lengua varía: si sale poco o salado, se alarga con caldo sin sal.", "Raciones estimadas: una lengua pierde cerca de la mitad entre cocción, piel y recortes, así que de 1–1,3 kg salen unos 450–700 g de carne, unos 150 g por persona para 4."],
  ing: [
    { cant: "1 ×", txt: "lengua de ternera", nota: "de 1–1,3 kg" },
    { cant: "6 g", txt: "sal", nota: "en la bolsa, alrededor del 0,5 % del peso de la lengua; más al servir si hace falta" },
    { cant: "2 ×", txt: "dientes de ajo", nota: "opcional, en la bolsa" },
    { cant: "2 ×", txt: "hojas de laurel", nota: "opcional, en la bolsa" },
    { cant: "200 ml", txt: "caldo de carne", nota: "casero o sin sal; opcional, solo si hay poco jugo o sale salado" },
    { cant: "15 ml", txt: "aceite de oliva suave", nota: "para la plancha" },
    { cant: "", txt: "sal en escamas", nota: "para servir, opcional" }
  ],
  pasos: [
    { t: "Limpiar", min: "3 h", txt: "Lava bien la lengua y déjala desangrar 3 horas en agua con hielo, en la nevera. Sécala. Es una limpieza corta: la completa la blanquea además 3 veces y la tiene 2 h en salmuera fría; con el blanqueado completo el jugo sale más limpio." },
    { t: "Envasar", min: "", txt: "Sálala por todas partes y métela en la bolsa con el ajo y el laurel. Saca el aire y cierra." },
    { t: "Baño", min: "24–40 h", txt: "Con el baño ya a 70 °C, entre 24 y 40 horas: a las 24 h queda sabrosa pero algo firme; a las 40 h, muy tierna. Con tantas horas: bolsa gruesa o doble, baño tapado para que no se evapore, y vigila que siga sumergida." },
    { t: "Enfriar (si la guardas)", min: "2–3 h", txt: "Solo si no la vas a comer ahora. Sin abrir la bolsa, a un bol con agua y mitad de hielo, reponiendo hielo, hasta que el centro esté frío (mejor con termómetro); luego a la nevera, a 3 °C o menos. El día de comerla, templa la bolsa en agua caliente 20–30 minutos: eso afloja la piel y vuelve líquido el jugo, pero no calienta la lengua por dentro." },
    { t: "Abrir y guardar el jugo", min: "", txt: "Abre la bolsa sobre un colador puesto encima de un cazo y guarda todo el jugo: es la base del glaseado. Tira el ajo y el laurel." },
    { t: "Pelar", min: "", txt: "Pélala en caliente, con guantes o un paño: la piel sale sola." },
    { t: "Cortar", min: "", txt: "Recorta la parte de la garganta si tiene grasa o cartílago y corta el resto en lonchas de 1 cm, un poco al bies. Tápalas mientras haces el jugo." },
    { t: "Clarificar el jugo", min: "2 min", txt: "Lleva el jugo a hervir 1–2 minutos, sin reducir todavía: la proteína cuaja en una espuma gris. Cuélalo otra vez por un colador fino forrado con papel de cocina o una gasa y quita la grasa que flote." },
    { t: "Reducir el jugo", min: "5–10 min", txt: "Pruébalo: si ya está salado, o si hay muy poco, añade el caldo sin sal. Redúcelo a fuego medio-fuerte, espumando, hasta que quede como un almíbar ligero que cubra el dorso de la cuchara. No le añadas sal." },
    { t: "Plancha", min: "1–2 min por cara", txt: "Plancha o sartén de hierro bien caliente con un poco de aceite. Seca las lonchas con papel y dóralas en una sola capa, sin moverlas al principio, hasta que tengan costra por las dos caras. Por tandas si no caben. Si la lengua venía de la nevera, el centro de las lonchas tiene que llegar a estar muy caliente (70 °C con termómetro): si no, dales un poco más a fuego medio." },
    { t: "Glasear", min: "30 s–1 min", txt: "Pasa las lonchas a una sartén templada, o a la misma después de quitar el aceite y bajar el fuego del todo: en el hierro muy caliente el jugo reducido se quema en segundos. Echa el glaseado y dales la vuelta un par de veces, hasta que queden brillantes y pegajosas, no secas." },
    { t: "Servir", min: "", txt: "En una fuente caliente, con lo que quede de glaseado por encima. Escamas de sal solo si hace falta." }
  ],
  claves: ["Puedes tenerla hecha uno o dos días antes, sin abrir la bolsa, siempre que la enfríes en agua con hielo nada más sacarla y la guardes a 3 °C o menos: el día de la comida solo templar, abrir, pelar, cortar, hacer el glaseado y dorar.", "El jugo de la bolsa es el glaseado: no lo tires. Hiérvelo y cuélalo antes de reducirlo; si no, sale gris y con grumos.", "Sal: por eso la bolsa lleva la mitad que en los tacos. Prueba el jugo antes de reducirlo, y si está salado, alárgalo con caldo sin sal en vez de reducir menos.", "Una vez abierta la bolsa, la lengua y el jugo se usan en el momento. Lo que sobre, a la nevera antes de 2 horas, en 1–2 días, y se recalienta una sola vez, hasta que esté muy caliente por dentro."],
  fuente: ["Baño a 70 °C: receta «Sous Vide Beef Tongue Tacos» de Anova (36 h); los puntos de 24 y 40 h, de Amazing Food Made Easy.", "Limpieza: versión corta de la de Rocook.", "Enfriado y conservación: Douglas Baldwin, «A Practical Guide to Sous Vide Cooking».", "Glaseado: a partir de la idea de reducir el jugo de la bolsa, de Amazing Food Made Easy; aquí se reduce más."]
}, {
  id: "arajiru-chicharro", titulo: "Arajiru de chicharro", sub: "Sopa · dificultad media · 45 min (20 de preparación y 25 de cocción)", sale: "2 raciones", pais: "Japón", tipo: "caldos-y-sopas", tags: ["receta", "japón", "caldos-y-sopas", "propuesta"], uso: [],
  intro: ["Sopa de miso japonesa hecha con los descartes del pescado: cabezas, espinas y recortes. «Ara» es justo eso, lo que queda tras filetear, y es la manera de aprovechar del todo un pescado que ya se ha usado para sashimi o sushi. Lo que la hace salir bien: salar y escaldar los restos (shimofuri), que es la técnica japonesa habitual para el ara, la misma que en «Sopa de palometa»; sacar el kombu antes de que hierva, porque se pone baboso y amarga, y no hervir el miso, porque pierde el aroma. La proporción de miso, unos 50 g para 700 ml, también es la habitual (una cucharada por taza).", "Vale con cualquier pescado: chicharro, besugo, dorada, lubina o rodaballo. Con pescado azul, como el chicharro, sale más intensa y el shimofuri es todavía más necesario."],
  ing: [
    { cant: "300 g", txt: "cabezas y espinas de chicharro", nota: "del fileteado, frescas o congeladas; sin agallas" },
    { cant: "10 g", txt: "sal gruesa", nota: "solo para el shimofuri; no sazona la sopa" },
    { cant: "700 ml", txt: "agua", nota: "fría" },
    { cant: "5 g", txt: "kombu", nota: "un trozo de unos 10 cm" },
    { cant: "30 ml", txt: "sake", nota: "" },
    { cant: "150 g", txt: "daikon", nota: "opcional; en medias lunas de 5 mm" },
    { cant: "50 g", txt: "miso", nota: "blanco o mezcla; ajústalo al gusto" },
    { cant: "1 ×", txt: "cebolleta", nota: "tierna, o negi; solo la parte verde, en aros finos" },
    { cant: "10 g", txt: "jengibre fresco", nota: "rallado, al final" }
  ],
  pasos: [
    { t: "Salar (shimofuri)", min: "15 min", txt: "Es el paso que decide la sopa. Espolvorea las cabezas y las espinas con la sal gruesa y déjalas reposar." },
    { t: "Escaldar y limpiar", min: "", txt: "Sumérgelas en agua hirviendo unos 20–30 segundos (la cabeza, hasta un minuto), o ponlas en un colador y échales el agua hirviendo por encima dándoles la vuelta, solo hasta que toda la superficie blanquee. Pásalas enseguida a agua fría y, con los dedos, quita las agallas si quedan, toda la sangre coagulada (sobre todo la pegada a la espina central), las escamas, las membranas oscuras y los escudetes duros de los costados. Es lo que quita el olor fuerte a pescado: sin esto la sopa sale turbia y con un fondo desagradable." },
    { t: "Agua y kombu", min: "", txt: "Pon los restos ya limpios en una olla con el agua fría, el kombu y el daikon, si lo usas, a fuego suave: así el daikon se va haciendo mientras se calienta." },
    { t: "Sacar el kombu", min: "", txt: "Retira el kombu justo antes de que rompa a hervir: hervido suelta una baba que enturbia el caldo y amarga." },
    { t: "Cocer", min: "10 min", txt: "Añade el sake y espuma bien la superficie. Cuece a hervor apenas perceptible unos 10 minutos (las recetas japonesas de arajiru dan 10–15): más tiempo no mejora la sopa, la enturbia si borbotea y, a la larga, las espinas amargan. El daikon tiene que quedar tierno; pruébalo." },
    { t: "Miso", min: "", txt: "Apaga el fuego. Disuelve el miso en un cazo con un poco del caldo caliente, o pásalo por un colador dentro de la olla, y mézclalo. Prueba y ajusta con más miso si hace falta. Que no vuelva a hervir: el miso hervido pierde el aroma y queda plano." },
    { t: "Servir", min: "", txt: "En cuencos, con los restos de pescado, la cebolleta en aros y el jengibre rallado por encima. Se come con palillos, y las cabezas con los dedos, chupándolas: la carne de las carrilleras y la de alrededor del ojo es la mejor del pescado. Cuidado con las espinas." }
  ],
  claves: ["No lleva sal añadida: el miso ya sala. Prueba antes de añadir nada.", "El shimofuri no se salta, y menos con pescado azul.", "Si los restos vienen del congelador, descongélalos en la nevera y haz el shimofuri igual.", "Si los restos son frescos, guárdalos en la nevera, a 0–4 °C, y hazla el mismo día o al siguiente de filetear el pescado; si no, congélalos. Al cocer no hace falta haberlos congelado antes: el anisakis muere con el calor. Con pescado azul como el chicharro, la cadena de frío importa también por la histamina, que no desaparece al cocer ni al congelar: si los restos huelen mal, fuera.", "Alérgenos: pescado y soja (el miso).", "Kombu fuera antes del hervor, cocción corta y miso sin hervir: los tres puntos que la dejan limpia."],
  fuente: ["Dictionary of Japanese Food, Richard Hosking (shimofuri: escaldar de 30 segundos a un minuto)", "JapanEasy, Tim Anderson (el kombu, por debajo del hervor)", "Japanese Farm Food, Nancy Singleton Hachisu (sakana no arajiru, la versión clara y sin miso)"]
}, {
  id: "tortilla-bacalao", porContrastar: true, titulo: "Tortilla de bacalao",
  fuente: ["Desalado del lomo: «Felicidad», Carme Ruscalleda y Rosa Rivas (técnica para desalar el bacalao)"],
  sub: "", sale: "4 raciones", pais: "España", tipo: "huevos",
  tags: ["receta", "españa", "huevos", "pescados-y-mariscos", "propuesta"], uso: [],
  intro: ["La tortilla de las sidrerías vascas: bacalao desalado en lascas y mucha cebolla pochada despacio, con el huevo justo para atarlo. Se cuaja en un momento a fuego fuerte y queda fina y jugosa, casi babosa por dentro; se pone en el centro de la mesa para compartir.", "Hay cinco maneras con el interruptor de arriba. Dos propias: con cebolla, la clásica, dulce; y con ajetes, sin cebolla ni pimiento, más verde y con más bacalao. Y tres de cocineros, tal como las dan ellos, para comparar: cambian la verdura, cuánto bacalao lleva cada huevo, cómo se prepara el bacalao y si se le da la vuelta o se dobla. Muchas sidrerías pochan también un pimiento verde con la cebolla; esta va solo con cebolla.", "Con el bacalao salado hay que empezar cuatro o cinco días antes, para desalarlo. Comprado ya desalado, se hace en unos 50 minutos."],
  ing: [
    { cant: "300 g", txt: "bacalao desalado", nota: "en lascas: migas gruesas o un trozo de lomo, ya desalado. Si es salado, unos 230 g en seco: gana peso al desalarse. Ya desalado aguanta poco: en la nevera, tapado, y úsalo en 1–2 días" },
    { cant: "6 ×", txt: "huevos", nota: "grandes (L); sácalos de la nevera un rato antes" },
    { cant: "500 g", txt: "cebolla", nota: "unas 3 medianas, en juliana fina; al pocharse se queda en menos de la mitad" },
    { cant: "100 ml", txt: "aceite de oliva virgen extra", nota: "para pochar; se escurre y se guarda el sobrante" },
    { cant: "", txt: "sal", nota: "muy poca: el bacalao ya sala" }
  ],
  pasos: [
    { t: "Desalar (si el bacalao es salado)", min: "", txt: "Son 4 días y medio. Para un lomo: córtalo en trozos regulares de unos 125 g, cúbrelo con el doble de su peso en agua fría (medio litro para 250 g) y tenlo 4 días en la nevera, a 4 °C. Después pásalo a un colador metido en un recipiente grande, para que quede colgado y no toque el fondo, y cúbrelo con mucha más agua, unos 3 litros para 250 g; déjalo otras 12 horas en la nevera. Prueba una lasca cruda: tiene que saber a mar, no a salazón. Si aún está salado, déjalo más tiempo en el agua; si te pasas, queda soso y no tiene arreglo. Sécalo bien y guárdalo envuelto en papel de cocina, en lo más frío de la nevera. Las migas finas van mucho más rápido: alrededor de un día, cambiando el agua tres veces." },
    { t: "Pochar la cebolla", min: "30–40 min", txt: "En una sartén amplia, a fuego medio-bajo, pon el aceite y la cebolla en juliana con una pizca de sal. Remueve de vez en cuando hasta que esté muy blanda y dulce, de color dorado claro, sin quemarse por los bordes. Es el paso que da el sabor: no lo acortes." },
    { t: "Preparar el bacalao", min: "", txt: "Mientras se pocha la cebolla: escurre el bacalao, sécalo con papel de cocina y sepáralo en lascas con los dedos, quitando la piel y las espinas. Déjalo en lascas, no en migas: tienen que notarse en la tortilla." },
    { t: "Bacalao a la cebolla", min: "1–2 min", txt: "Añade el bacalao a la cebolla y remueve con cuidado a fuego suave solo hasta que se caliente y las lascas pierdan el brillo de crudo. Más tiempo lo endurece. Pásalo todo a un colador sobre un cuenco, guarda el aceite que escurra y deja templar 5 minutos: si entra muy caliente, el huevo empieza a cuajarse en el bol. Pruébalo ahora y sala solo si hace falta, que el bacalao ya sala." },
    { t: "Batir y juntar", min: "", txt: "En un bol grande, bate los huevos con un tenedor, poco, solo hasta que se mezclen la clara y la yema. Añade la cebolla y el bacalao templados y mezcla." },
    { t: "Cuajar", min: "1–1,5 min", txt: "Pon una sartén antiadherente de 24 cm a fuego fuerte con dos cucharadas (unos 30 ml) del aceite escurrido (si no llega, complétalo con aceite nuevo). Cuando esté bien caliente, echa la mezcla y remueve unos 20 segundos con una espátula, rascando el fondo como en un revuelto, para que cuaje por abajo de forma pareja. Luego déjala quieta unos 40–60 segundos, moviendo la sartén en vaivén para que no se pegue, hasta que los bordes estén cuajados y el centro siga muy blando." },
    { t: "Vuelta", min: "30–45 s", txt: "Pon encima un plato llano más grande que la sartén y, mejor sobre el fregadero, dale la vuelta con decisión: el centro está líquido. Vuelve a poner la sartén al fuego, con un hilo de aceite si está seca, y desliza la tortilla con el lado crudo hacia abajo. Deja que cuaje un poco más; si la quieres más hecha, baja a fuego medio y alarga un par de minutos. Sácala a una fuente y llévala a la mesa enseguida: con el reposo se sigue cuajando." }
  ],
  claves: [
    "Mucha cebolla y bien pochada: parece demasiada en crudo, pero se queda en menos de la mitad. Si la cebolla está a medio hacer, la tortilla sabe a cebolla cruda y suelta agua.",
    "El bacalao, en lascas y solo templado en la sartén, sin llegar a hacerse: termina de cocinarse dentro de la tortilla. Si se pasa en la sartén, queda seco y como de goma.",
    "Poca sal y al final: el bacalao desalado sigue siendo salado. Prueba antes de añadir.",
    "La sartén, del tamaño justo: con 24 cm para 6 huevos sale de unos 2 cm de grosor, que se cuaja por fuera sin secarse por dentro. En una más grande se seca; en una más pequeña, el centro no se hace.",
    "Fuego fuerte y poco tiempo: así sale babosa por dentro, como en las sidrerías, en menos de dos minutos y medio en total.",
    "Seguridad: el desalado, siempre en la nevera y con agua fría; a temperatura ambiente, el pescado se estropea.", "Anisakis: el bacalao salado y curado de forma tradicional no necesita congelarse, porque la salazón ya lo resuelve. Si es bacalao fresco o «al punto de sal» sin curar, como aquí queda poco hecho, cómpralo congelado o congélalo antes como indica la AESAN: −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador).",
    "Seguridad: por dentro el huevo queda poco cuajado. Cómela recién hecha y no guardes lo que sobre. Para embarazadas, niños pequeños, personas mayores o con las defensas bajas, cuájala del todo (a fuego medio, 2–3 minutos por cada lado, hasta que al apretar el centro no salga líquido) o hazla con huevo pasteurizado."
  ],
  variantes: [
    { id: "cebolla", n: "Con cebolla" },
    { id: "ajetes", n: "Con ajetes", cambia: {
      intro: ["La misma tortilla de bacalao de sidrería, pero con ajetes en lugar de la cebolla: sin cebolla ni pimiento. Queda más verde y menos dulce, con el sabor del ajo tierno, y el bacalao manda más.", "Lleva más bacalao que la de cebolla: la cebolla pochada da volumen y jugo, y los ajetes se quedan en poco al cocinarse. Con el mismo bacalao, la tortilla sería sobre todo huevo.", "Con el bacalao salado hay que empezar cuatro o cinco días antes, para desalarlo. Comprado ya desalado, se hace en unos 30 minutos."],
      ing: [
        { cant: "400 g", txt: "bacalao desalado", nota: "en lascas: migas gruesas o un trozo de lomo, ya desalado. Si es salado, unos 300 g en seco: gana peso al desalarse. Ya desalado aguanta poco: en la nevera, tapado, y úsalo en 1–2 días" },
        { cant: "6 ×", txt: "huevos", nota: "grandes (L); sácalos de la nevera un rato antes" },
        { cant: "350 g", txt: "ajetes", nota: "unos dos manojos, en bruto; limpios quedan unos 250 g" },
        { cant: "60 ml", txt: "aceite de oliva virgen extra", nota: "para los ajetes; se escurre y se guarda el sobrante" },
        { cant: "", txt: "sal", nota: "muy poca: el bacalao ya sala" }
      ],
      pasos: [
        { t: "Desalar (si el bacalao es salado)", min: "", txt: "Son 4 días y medio. Para un lomo: córtalo en trozos regulares de unos 125 g, cúbrelo con el doble de su peso en agua fría (medio litro para 250 g) y tenlo 4 días en la nevera, a 4 °C. Después pásalo a un colador metido en un recipiente grande, para que quede colgado y no toque el fondo, y cúbrelo con mucha más agua, unos 3 litros para 250 g; déjalo otras 12 horas en la nevera. Prueba una lasca cruda: tiene que saber a mar, no a salazón. Si aún está salado, déjalo más tiempo en el agua; si te pasas, queda soso y no tiene arreglo. Sécalo bien y guárdalo envuelto en papel de cocina, en lo más frío de la nevera. Las migas finas van mucho más rápido: alrededor de un día, cambiando el agua tres veces." },
        { t: "Limpiar los ajetes", min: "", txt: "Corta la raíz y la parte de arriba de las hojas, la verde oscura y dura, y quita la capa de fuera si está estropeada. Córtalos en rodajas de 1 cm. Si traen tierra, lávalos después de cortarlos y sécalos bien." },
        { t: "Pochar los ajetes", min: "5–8 min", txt: "En una sartén amplia, a fuego medio-bajo, pon el aceite y los ajetes con una pizca de sal. Remueve hasta que estén tiernos y brillantes, apenas dorados. Quemados amargan, así que no subas el fuego." },
        { t: "Preparar el bacalao", min: "", txt: "Mientras tanto: escurre el bacalao, sécalo con papel de cocina y sepáralo en lascas con los dedos, quitando la piel y las espinas. Déjalo en lascas, no en migas: tienen que notarse en la tortilla." },
        { t: "Bacalao a los ajetes", min: "1–2 min", txt: "Añade el bacalao a los ajetes y remueve con cuidado a fuego suave solo hasta que se caliente y las lascas pierdan el brillo de crudo. Más tiempo lo endurece. Pásalo todo a un colador sobre un cuenco, guarda el aceite que escurra y deja templar 5 minutos: si entra muy caliente, el huevo empieza a cuajarse en el bol. Pruébalo ahora y sala solo si hace falta, que el bacalao ya sala." },
        { t: "Batir y juntar", min: "", txt: "En un bol grande, bate los huevos con un tenedor, poco, solo hasta que se mezclen la clara y la yema. Añade los ajetes y el bacalao templados y mezcla." },
        { t: "Cuajar", min: "1–1,5 min", txt: "Pon una sartén antiadherente de 24 cm a fuego fuerte con dos cucharadas (unos 30 ml) del aceite escurrido (si no llega, complétalo con aceite nuevo). Cuando esté bien caliente, echa la mezcla y remueve unos 20 segundos con una espátula, rascando el fondo como en un revuelto, para que cuaje por abajo de forma pareja. Luego déjala quieta unos 40–60 segundos, moviendo la sartén en vaivén para que no se pegue, hasta que los bordes estén cuajados y el centro siga muy blando." },
        { t: "Vuelta", min: "30–45 s", txt: "Pon encima un plato llano más grande que la sartén y, mejor sobre el fregadero, dale la vuelta con decisión: el centro está líquido. Vuelve a poner la sartén al fuego, con un hilo de aceite si está seca, y desliza la tortilla con el lado crudo hacia abajo. Deja que cuaje un poco más; si la quieres más hecha, baja a fuego medio y alarga un par de minutos. Sácala a una fuente y llévala a la mesa enseguida: con el reposo se sigue cuajando." }
      ],
      claves: [
        "Más bacalao que en la de cebolla: los ajetes casi no dan volumen ni jugo, así que el bacalao es el que da cuerpo a la tortilla.", "Sin la cebolla, queda menos jugosa: quédate corto con el cuajado.",
        "Los ajetes, tiernos y sin quemar: a fuego medio-bajo y removiendo. Quemados amargan toda la tortilla.",
        "El bacalao, en lascas y solo templado en la sartén, sin llegar a hacerse: termina de cocinarse dentro de la tortilla. Si se pasa en la sartén, queda seco y como de goma.",
        "Poca sal y al final: el bacalao desalado sigue siendo salado. Prueba antes de añadir.",
        "La sartén, del tamaño justo: con 24 cm para 6 huevos sale de unos 2 cm de grosor. Fuego fuerte y menos de dos minutos en total.",
        "Seguridad: el desalado, siempre en la nevera y con agua fría; a temperatura ambiente, el pescado se estropea.", "Anisakis: el bacalao salado y curado de forma tradicional no necesita congelarse, porque la salazón ya lo resuelve. Si es bacalao fresco o «al punto de sal» sin curar, como aquí queda poco hecho, cómpralo congelado o congélalo antes como indica la AESAN: −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador).",
        "Seguridad: por dentro el huevo queda poco cuajado. Cómela recién hecha y no guardes lo que sobre. Para embarazadas, niños pequeños, personas mayores o con las defensas bajas, cuájala del todo (a fuego medio, 2–3 minutos por cada lado, hasta que al apretar el centro no salga líquido) o hazla con huevo pasteurizado."
      ]
    } },
    { id: "berasategui", n: "Berasategui", cambia: {
      sale: "1 tortilla grande, de 8 huevos", porContrastar: false,
      fuente: ["«Las 1.150 recetas definitivas», Martín Berasategui (tortilla de bacalao)", "Desalado del lomo: «Felicidad», Carme Ruscalleda y Rosa Rivas (técnica para desalar el bacalao)"],
      intro: ["La versión con más verdura y más bacalao: puerro, cebolleta y pimiento verde pochados muy despacio con un punto de guindilla, y perejil en el huevo.", "El bacalao no va crudo a la sartén: primero se templa unos minutos en el horno o en el microondas, se desmiga y se junta con la verdura hasta que se seca el jugo que suelta.", "La receta da las cantidades y el orden, pero no los tiempos de pochar ni de cuajar: se va a ojo."],
      ing: [
        { cant: "650 g", txt: "bacalao desalado", nota: "desmigado o en lomos; comprueba que esté bien desalado" },
        { cant: "8 ×", txt: "huevos" },
        { cant: "1 ×", txt: "puerro", nota: "pequeño, picado" },
        { cant: "1 ×", txt: "cebolleta", nota: "pequeña, picada" },
        { cant: "1 ×", txt: "pimiento verde", nota: "picado" },
        { cant: "75 ml", txt: "aceite de oliva", nota: "5 cucharadas, para la verdura; y unas gotas más para el bacalao" },
        { cant: "", txt: "perejil", nota: "picado" },
        { cant: "", txt: "guindilla seca", nota: "una pizca, picada" },
        { cant: "", txt: "sal", nota: "muy poca: el bacalao ya sala" }
      ],
      pasos: [
        { t: "Desalar (si el bacalao es salado)", min: "", txt: "Son 4 días y medio. Para un lomo: córtalo en trozos regulares de unos 125 g, cúbrelo con el doble de su peso en agua fría (medio litro para 250 g) y tenlo 4 días en la nevera, a 4 °C. Después pásalo a un colador metido en un recipiente grande, para que quede colgado y no toque el fondo, y cúbrelo con mucha más agua, unos 3 litros para 250 g; déjalo otras 12 horas en la nevera. Prueba una lasca cruda: tiene que saber a mar, no a salazón. Si aún está salado, déjalo más tiempo en el agua; si te pasas, queda soso y no tiene arreglo. Sécalo bien y guárdalo envuelto en papel de cocina, en lo más frío de la nevera. Las migas finas van mucho más rápido: alrededor de un día, cambiando el agua tres veces." },
        { t: "Pochar la verdura", min: "", txt: "Pon el puerro, la cebolleta, el pimiento verde y la guindilla en una cazuela o una sartén con el aceite, a fuego muy suave, para que se hagan despacio." },
        { t: "Templar el bacalao", min: "5 min", txt: "Pon el bacalao en una bandeja, rociado con unas gotas de aceite, y mételo en el horno o en el microondas unos 5 minutos a 120 °C. Sácalo, quítale la piel y las espinas y desmígalo." },
        { t: "Bacalao a la verdura", min: "", txt: "Añade el bacalao desmigado a la verdura rehogada y dale unas vueltas, justo hasta que coja calor y se reduzca el jugo que suelte." },
        { t: "Batir y juntar", min: "", txt: "Bate los huevos y mézclalos con la verdura, el bacalao y el perejil. Sala muy poco." },
        { t: "Cuajar", min: "", txt: "Cuaja la tortilla sin secarla, para que el centro quede jugoso." }
      ],
      claves: [
        "Mucho más bacalao por huevo que en las otras: unos 80 g por huevo.",
        "Tres verduras en vez de solo cebolla, y en poca cantidad: aquí manda el bacalao, no el dulce de la cebolla.",
        "El jugo que suelta el bacalao se reduce en la sartén antes de juntarlo con el huevo: si entra con agua, la tortilla la suelta después.",
        "Seguridad: el desalado, siempre en la nevera y con agua fría; a temperatura ambiente, el pescado se estropea.",
        "Anisakis: el bacalao salado y curado de forma tradicional no necesita congelarse, porque la salazón ya lo resuelve. Si es bacalao fresco o «al punto de sal» sin curar, como aquí queda poco hecho, cómpralo congelado o congélalo antes como indica la AESAN: −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador).",
        "Seguridad: por dentro el huevo queda poco cuajado. Cómela recién hecha y no guardes lo que sobre. Para embarazadas, niños pequeños, personas mayores o con las defensas bajas, cuájala del todo (a fuego medio, 2–3 minutos por cada lado, hasta que al apretar el centro no salga líquido) o hazla con huevo pasteurizado."
      ]
    } },
    { id: "charo", n: "Charo (Robin Food)", cambia: {
      sale: "4 raciones", porContrastar: false,
      fuente: ["Robin Food, David de Jorge: tortilla de bacalao (programa del 22 de enero de 2013)", "Desalado del lomo: «Felicidad», Carme Ruscalleda y Rosa Rivas (técnica para desalar el bacalao)"],
      intro: ["La de sidrería con mucha cebolla y guindilla: el aceite se perfuma primero con la guindilla y con ese aceite se pocha la cebolla.", "El bacalao, desmigado, se rehoga con la cebolla y el perejil antes de echar el huevo.", "La receta da los ingredientes y el orden, pero no los tiempos ni la cantidad de aceite: se va a ojo."],
      ing: [
        { cant: "5 ×", txt: "cebolla", nota: "picadas" },
        { cant: "350 g", txt: "bacalao desalado", nota: "desmigado" },
        { cant: "", txt: "perejil", nota: "un puñado, picado" },
        { cant: "7 ×", txt: "huevos" },
        { cant: "", txt: "aceite de oliva" },
        { cant: "", txt: "guindilla" },
        { cant: "", txt: "sal" }
      ],
      pasos: [
        { t: "Desalar (si el bacalao es salado)", min: "", txt: "Son 4 días y medio. Para un lomo: córtalo en trozos regulares de unos 125 g, cúbrelo con el doble de su peso en agua fría (medio litro para 250 g) y tenlo 4 días en la nevera, a 4 °C. Después pásalo a un colador metido en un recipiente grande, para que quede colgado y no toque el fondo, y cúbrelo con mucha más agua, unos 3 litros para 250 g; déjalo otras 12 horas en la nevera. Prueba una lasca cruda: tiene que saber a mar, no a salazón. Si aún está salado, déjalo más tiempo en el agua; si te pasas, queda soso y no tiene arreglo. Sécalo bien y guárdalo envuelto en papel de cocina, en lo más frío de la nevera. Las migas finas van mucho más rápido: alrededor de un día, cambiando el agua tres veces." },
        { t: "Perfumar el aceite", min: "", txt: "Pocha la guindilla en una sartén con aceite de oliva." },
        { t: "Pochar la cebolla", min: "", txt: "Pon la cebolla en otra sartén. Retira la guindilla y escurre su aceite sobre la cebolla; póchala." },
        { t: "Bacalao y perejil", min: "", txt: "Añade el bacalao y rehógalo todo junto. Añade el perejil y sigue hasta que la mezcla quede homogénea." },
        { t: "Huevo", min: "", txt: "Añade los huevos batidos y remueve bien para que todo quede cubierto." },
        { t: "Vuelta", min: "", txt: "Dale la vuelta a la tortilla." }
      ],
      claves: [
        "Mucha cebolla: cinco para 350 g de bacalao y siete huevos.",
        "La guindilla solo perfuma el aceite: se retira antes de pochar la cebolla.",
        "El bacalao va desmigado, no en lascas, y se rehoga con la cebolla; en la de cebolla de esta misma receta solo se templa.",
        "Seguridad: el desalado, siempre en la nevera y con agua fría; a temperatura ambiente, el pescado se estropea.",
        "Anisakis: el bacalao salado y curado de forma tradicional no necesita congelarse, porque la salazón ya lo resuelve. Si es bacalao fresco o «al punto de sal» sin curar, como aquí queda poco hecho, cómpralo congelado o congélalo antes como indica la AESAN: −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador).",
        "Seguridad: por dentro el huevo queda poco cuajado. Cómela recién hecha y no guardes lo que sobre. Para embarazadas, niños pequeños, personas mayores o con las defensas bajas, cuájala del todo (a fuego medio, 2–3 minutos por cada lado, hasta que al apretar el centro no salga líquido) o hazla con huevo pasteurizado."
      ]
    } },
    { id: "roden", n: "Claudia Roden", cambia: {
      sale: "2 raciones", porContrastar: false,
      fuente: ["«The Food of Spain», Claudia Roden (tortilla jugosa de bacalao)", "Desalado del lomo: «Felicidad», Carme Ruscalleda y Rosa Rivas (técnica para desalar el bacalao)"],
      intro: ["Pequeña, para dos, y sin vuelta: se cuaja menos de un minuto y se dobla sobre sí misma, como una tortilla francesa alargada, líquida en el centro.", "Lleva cebolleta y pimiento verde en vez de cebolla, y el bacalao se cuece 3 minutos en agua antes de desmenuzarlo."],
      ing: [
        { cant: "8 ×", txt: "cebolleta", nota: "finas, o 4 gordas; en rodajas finas, sin la parte más verde" },
        { cant: "0,5 ×", txt: "pimiento verde", nota: "sin semillas, picado" },
        { cant: "45 ml", txt: "aceite de oliva", nota: "3 cucharadas: 1 para la verdura y 2 para cuajar" },
        { cant: "125 g", txt: "bacalao desalado", nota: "enjuagado y escurrido" },
        { cant: "4 ×", txt: "huevos", nota: "grandes" },
        { cant: "", txt: "perejil", nota: "1 cucharada, picado fino" },
        { cant: "", txt: "sal" }
      ],
      pasos: [
        { t: "Desalar (si el bacalao es salado)", min: "", txt: "Son 4 días y medio. Para un lomo: córtalo en trozos regulares de unos 125 g, cúbrelo con el doble de su peso en agua fría (medio litro para 250 g) y tenlo 4 días en la nevera, a 4 °C. Después pásalo a un colador metido en un recipiente grande, para que quede colgado y no toque el fondo, y cúbrelo con mucha más agua, unos 3 litros para 250 g; déjalo otras 12 horas en la nevera. Prueba una lasca cruda: tiene que saber a mar, no a salazón. Si aún está salado, déjalo más tiempo en el agua; si te pasas, queda soso y no tiene arreglo. Sécalo bien y guárdalo envuelto en papel de cocina, en lo más frío de la nevera. Las migas finas van mucho más rápido: alrededor de un día, cambiando el agua tres veces." },
        { t: "Sofreír la verdura", min: "", txt: "En una sartén antiadherente grande, de unos 25 cm de base, sofríe la cebolleta y el pimiento con 1 cucharada de aceite a fuego bajo, removiendo, hasta que estén blandos. Añade un poco de sal." },
        { t: "Cocer el bacalao", min: "3 min", txt: "Pon el bacalao desalado y escurrido en un cazo con agua fría y llévalo despacio a ebullición; después tenlo 3 minutos a un hervor muy suave. Sácalo y, cuando se pueda tocar, quítale la piel y las espinas y rómpelo en trozos pequeños." },
        { t: "Batir y juntar", min: "", txt: "Bate bien los huevos con un tenedor, con un poco de sal. Añade la cebolleta, el pimiento, el bacalao y el perejil, y mezcla bien." },
        { t: "Cuajar", min: "", txt: "Limpia la sartén con papel de cocina y pon las 2 cucharadas de aceite que quedan. A fuego fuerte, hasta que casi humee, echa la mezcla inclinando la sartén para que se reparta, y baja a fuego medio. Remueve solo unos segundos, para que parte del huevo líquido de arriba toque el fondo y cuaje. Mueve la sartén para que no se pegue." },
        { t: "Doblar", min: "", txt: "Antes de un minuto, cuando aún queda huevo líquido, dobla con una espátula un lado hacia el centro y después el otro por encima: queda un óvalo alargado. Córtala por la mitad y pásala a los platos. Tiene que quedar líquida en el centro." }
      ],
      claves: [
        "No se le da la vuelta: se dobla en la sartén.",
        "El bacalao se cuece antes, 3 minutos; en las otras maneras solo se templa o se rehoga.",
        "Otra opción de la misma receta: en vez de cebolleta y pimiento, una cebolla picada y un trozo de guindilla.",
        "Sin bacalao salado, se puede hacer con filetes de merluza o de bacalao fresco.",
        "Seguridad: el desalado, siempre en la nevera y con agua fría; a temperatura ambiente, el pescado se estropea.",
        "Anisakis: el bacalao salado y curado de forma tradicional no necesita congelarse, porque la salazón ya lo resuelve. Si es bacalao fresco o «al punto de sal» sin curar, como aquí queda poco hecho, cómpralo congelado o congélalo antes como indica la AESAN: −15 °C o menos al menos 4 días (cuenta 5 desde que entra en el congelador).",
        "Seguridad: por dentro el huevo queda poco cuajado. Cómela recién hecha y no guardes lo que sobre. Para embarazadas, niños pequeños, personas mayores o con las defensas bajas, cuájala del todo (a fuego medio, 2–3 minutos por cada lado, hasta que al apretar el centro no salga líquido) o hazla con huevo pasteurizado."
      ]
    } }
  ]
}];
// Retoques a mano, por encima de todo lo demás: títulos sin redundancias («Cottage pie», no «Cottage pie de ternera…») y cambios de texto.
// `texto` son pares [lo que pone, lo que debe poner], y se aplican a intro, pasos y claves.
const RETOQUES = {
  "cottage-pie-ternera-deshilachada": { titulo: "Cottage pie" },
  "tacos-lengua": { titulo: "Tacos de lengua", texto: [
    ["70 °C como en los «Sous Vide Beef Tongue Tacos» de Anova (36 h); los tiempos de 24 y 40 h son de cocineros del foro de Amazing Food Made Easy, donde las 24 h se atribuyen a Thomas Keller; limpieza abreviada de Rocook, como en la ficha de lengua de Sous vide; el montaje es el de taquería: lengua en dados dorada, cebolla, cilantro, lima y salsa.", "Lengua de ternera hecha sous vide a 70 °C, pelada, cortada en dados y dorada a la plancha; el montaje es el de taquería: cebolla, cilantro, lima y salsa."],
    [" Es la versión corta de la limpieza de Rocook, que además la blanquea 3 veces y la tiene 2 h en salmuera fría; aquí la sal va en la bolsa.", " Es una limpieza corta: la completa la blanquea además 3 veces y la tiene 2 h en salmuera fría; aquí la sal va en la bolsa."],
    [" La receta de tacos de Anova va a 70 °C, 36 h; su otra receta, «Beef Tongue (Lengua)», a 76,7 °C, 24–48 h.", ""]] },
  "lengua-sous-vide-glaseada": { titulo: "Lengua de ternera glaseada", texto: [["«Tacos de lengua (sous vide y plancha)»", "«Tacos de lengua»"]] },
  "rodaballo-al-horno": { titulo: "Rodaballo al horno" },
  "cafe-prensa-francesa": { titulo: "Café en prensa francesa" },
  "mollejas-pollo-sous-vide": { titulo: "Mollejas de pollo sous vide" },
  "misozuke-pepino": { titulo: "Misozuke de pepino" },
  "huevos-onsen": { titulo: "Huevos onsen" },
  "tororo-jiru": { texto: [["«Huevos onsen como los de Matsuya y Sukiya»", "«Huevos onsen»"]] },
  "gazpacho-andaluz": { titulo: "Gazpacho andaluz" },
  "ceviche-peruano": { titulo: "Ceviche peruano" },
  "oyakodon": { titulo: "Oyakodon" },
  "nam-ngiao": { titulo: "Nam ngiao" },
  "garbanzos-cocidos": { titulo: "Garbanzos cocidos" },
  "vitello-tonnato": { titulo: "Vitello tonnato" },
  "anchoas-salazon": { titulo: "Anchoas en salazón" },
  // dos maneras: la de concurso (la receta tal cual) y la de bar de toda la vida
  "ensaladilla-elkano-txiki": { titulo: "Ensaladilla rusa", variantes: [
    { id: "elkano", n: "Estilo Elkano Txiki" },
    { id: "tradicional", n: "Tradicional (ODER)", cambia: {
      sale: "6 raciones", tradicional: null,
      intro: ["La ensaladilla de siempre, con lo que admite el Observatorio de la Ensaladilla Rusa (ODER): patata, zanahoria, atún o melva, huevo duro, pimiento morrón y mayonesa; los guisantes, si se quiere. Sin aceitunas, sin encurtidos y sin adornos.", "El ODER dice qué lleva y cómo se trata, pero no da cantidades: las de aquí son las de una receta tradicional de libro, sin sus aceitunas."],
      ing: [
        { cant: "1000 g", txt: "patata", nota: "entera y con piel" },
        { cant: "400 g", txt: "zanahoria", nota: "entera y con piel" },
        { cant: "250 g", txt: "guisantes", nota: "opcionales" },
        { cant: "400 g", txt: "atún en aceite", nota: "o melva" },
        { cant: "4 ×", txt: "huevos", nota: "cocidos" },
        { cant: "1 ×", txt: "pimiento morrón", nota: "asado, en conserva" },
        { cant: "", txt: "mayonesa", nota: "mejor casera: aceite de girasol, huevo, vinagre, unas gotas de limón, sal y un chorrito de agua fría" },
        { cant: "", txt: "sal", nota: "" }
      ],
      pasos: [
        { t: "Cocer la patata y la zanahoria", min: "", txt: "Lava las patatas y las zanahorias y cuécelas enteras y con piel, en cazos distintos y a fuego lento para que no se rompan, hasta que un cuchillo entre sin resistencia." },
        { t: "Cocer los guisantes", min: "", txt: "Si los pones: aparte, cuécelos con el cazo destapado, para que no se pongan grises. Refréscalos con agua fría y escúrrelos bien." },
        { t: "Pelar y cortar", min: "", txt: "Deja que la patata y la zanahoria se templen, pélalas y córtalas en cuadraditos pequeños, o desbarata la patata con un tenedor. Que no llegue a puré." },
        { t: "Mezclar", min: "", txt: "Con las verduras ya frías: desmiga el atún, corta los huevos cocidos y el pimiento morrón y ponlo todo en una ensaladera con la patata, la zanahoria y los guisantes. Sala, echa mayonesa al gusto y remueve con cuidado." },
        { t: "Al frío", min: "", txt: "Guárdala en la nevera hasta el momento de servir." },
        { t: "Servir", min: "", txt: "Una buena cucharada en el plato, cubierta con más mayonesa. Sin molde y sin adornos." }
      ],
      claves: ["Patata y zanahoria, siempre cocidas con piel: así no se aguan.", "En cuadraditos pequeños o desbaratada, nunca en puré.", "Lo que el ODER deja fuera, entre otras cosas: aceitunas, pepinillos y demás encurtidos, cebolla, perejil, pimentón, palitos de cangrejo, anchoas, jamón cocido, maíz, tomate crudo, salsa rosa y mayonesas de colores. Y para servirla: ni bolas de helado, ni moldes, ni vasos, ni pizarras.", "Las cantidades no son del ODER, que no da ninguna: salen de una receta de libro, que tampoco da minutos de cocción ni raciones. Las 6 raciones son una estimación por el peso total (algo más de 2 kg): 6 como plato, 10–12 como tapa. Los huevos, duros: unos 10 minutos desde que hierve el agua.", "La mayonesa casera lleva huevo crudo: mejor con huevo pasteurizado; si es con huevo fresco, de cáscara limpia y sin grietas y guardado en la nevera. Hazla en el día, ten la ensaladilla en la nevera hasta servirla, guarda lo que sobre enseguida y cómela en 24 horas. Si no se va a poder conservar bien, o si la come alguien embarazada, un niño pequeño, una persona mayor o inmunodeprimida, mayonesa comprada.", "Variante que el ODER también admite: ensaladilla de gambas, solo con patata, gambas o langostinos y mayonesa, cociendo la patata en el agua de las gambas.", "Alérgenos: pescado y huevo. La mayonesa comprada puede llevar mostaza, y el pimiento en conserva, sulfitos: mira la etiqueta."],
      fuente: ["Qué lleva, cómo se cuece y cómo se sirve: Observatorio de la Ensaladilla Rusa (ODER), «La receta de la ensaladilla rusa perfecta» e «Ingredientes prohibidos en la ensaladilla rusa», ensaladillaoder.com.", "Cantidades: «El gran libro de la cocina tradicional» (RTVE, Sergio Fernández), «Ensaladilla rusa»."]
    } } ] },
};
// Recetas que se juntaron en una sola con interruptor: el id viejo lleva a la receta y a su manera.
export const ALIAS = { "cigalas-a-la-plancha-por-el-caparazon": ["cigalas-a-la-plancha", "caparazon"] };
// Correcciones de seguridad y de coherencia sobre el texto de recetario (ejemplos/limpias.js es generado y no se edita):
// [texto que hay, texto que debe haber], aplicadas a todos los campos de la receta.
const RETOQUES_SEG = {
 "arroz-jazmin": [
  [
   "enfriado y a la nevera en menos de 1–2 horas tras cocerlo (el arroz cocido a temperatura ambiente cría Bacillus cereus)",
   "enfriado y a la nevera cuanto antes, como mucho 2 horas después de cocerlo (el arroz cocido a temperatura ambiente cría Bacillus cereus y su toxina no se destruye al recalentar; AESAN)"
  ]
 ],
 "arroz-glutinoso": [
  [
   "En el kratip se mantiene caliente y tierno; en un bol abierto se seca enseguida.",
   "En el kratip se mantiene tierno; en un bol abierto se seca enseguida. El cesto no lo mantiene caliente: como mucho 2 horas a temperatura ambiente, y lo que sobre, a la nevera antes de ese plazo (AESAN, Bacillus cereus)."
  ]
 ],
 "kapi-tostado": [
  [
   "Hay kapi dulce (สูตรกะปิหวาน), para salsas de mojar y arroz salteado, y kapi de curry (สูตรกะปิแกง), para pastas de curry y sopas.",
   "Algunas etiquetas distinguen un kapi «dulce» (สูตรกะปิหวาน), para salsas de mojar y arroz salteado, y otro de curry (สูตรกะปิแกง), para pastas de curry y sopas."
  ],
  [
   "Regla fija: el kapi nunca se come crudo. Tostado gana mucho aroma y es más seguro.",
   "Regla de la casa, por aroma: aquí el kapi se tuesta siempre antes de usarlo. Tostado gana mucho aroma."
  ]
 ],
 "jaew": [
  [
   "Más Isan: añade 5 ml de pla ra.",
   "Más Isan: añade 5 ml de pla ra. El pla ra, siempre hervido antes de usarlo, también el de bote: llévalo a hervor y mantenlo hirviendo al menos 10 minutos (Departamento de Control de Enfermedades de Tailandia)."
  ]
 ],
 "nam-jim-seafood": [
  [
   "Mejor recién hecha: el ajo y la lima se apagan en unas horas.",
   "Mejor recién hecha: el ajo y la lima se apagan en unas horas. Es para marisco cocinado: la lima no cuece, y el marisco crudo o poco hecho puede llevar Vibrio (CDC)."
  ]
 ],
 "nam-jim-kai": [
  [
   "Se asocia a menudo con la ciudad de Si Racha, aunque el origen no está documentado.",
   "El origen no está documentado."
  ]
 ],
 "kor-moo-yang": [
  [
   "hasta 63–65 °C en el centro.",
   "hasta 70 °C en el centro: hecho del todo, sin rosa (AESAN). Queda algo más firme, pero un corte graso sigue jugoso."
  ],
  [
   "Aquí se da una temperatura final de 63–65 °C; en los puestos se asa a ojo.",
   "Aquí se da una temperatura final de 70 °C; en los puestos se asa a ojo."
  ]
 ],
 "larb-nam-tok-pla-ra": [
  [
   "Carne asada en tiras = nam tok. Carne picada salteada sin aceite = larb. El mismo aliño.",
   "Carne asada en tiras = nam tok. Carne picada salteada sin aceite = larb. El mismo aliño. En los dos, el cerdo va hecho del todo: el larb de cerdo crudo transmite Streptococcus suis y el Departamento de Control de Enfermedades de Tailandia pide no comerlo."
  ],
  [
   "Asa la carne a la plancha o a la brasa, con el centro jugoso (62–65 °C). Reposa y corta en tiras finas a contrafibra.",
   "Nam tok: asa la carne a la plancha o a la brasa hasta 70 °C en el centro: hecha del todo, sin rosa (AESAN). Queda algo más firme, pero la presa y la aguja, por su grasa, siguen jugosas. Reposa y corta en tiras finas a contrafibra. Larb: saltea la carne picada sin aceite, con un chorrito de agua, a fuego medio y deshaciéndola, hasta que no quede nada rosa."
  ],
  [
   "El secreto, mejor como kor moo yang con jaew.",
   "El secreto, mejor como kor moo yang con jaew. El pla ra, siempre hervido antes de usarlo, también el de bote: llévalo a hervor y mantenlo hirviendo al menos 10 minutos (Departamento de Control de Enfermedades de Tailandia)."
  ],
  [
   "Aquí se usa presa o aguja con punto de 62–65 °C; en el Isan se usa cuello de cerdo asado hasta hecho.",
   "Aquí se usa presa o aguja; en el Isan, cuello de cerdo. En los dos casos, asado hasta hecho."
  ]
 ],
 "nam-tok-jugoso-neng": [
  [
   "Añade la carne y mezcla.",
   "Añade la carne y mezcla. Si es cerdo, asado antes hasta 70 °C en el centro (AESAN)."
  ],
  [
   "Conviene probar una tanda solo con caldo y otra con caldo y pla ra, y quedarse con la que más guste.",
   "Conviene probar una tanda solo con caldo y otra con caldo y pla ra, y quedarse con la que más guste. El pla ra, siempre hervido antes de usarlo, también el de bote: llévalo a hervor y mantenlo hirviendo al menos 10 minutos (Departamento de Control de Enfermedades de Tailandia)."
  ]
 ],
 "nam-tok-magret": [
  [
   "que las guías oficiales piden para las aves, pato incluido (USDA): servirlo así es decisión de quien cocina. Para embarazadas, niños pequeños, personas mayores o inmunodeprimidas, hazlo del todo.",
   "que la AESAN pide para la carne de aves: servirlo así es decisión de quien cocina. Para embarazadas, niños pequeños, personas mayores o inmunodeprimidas, hazlo del todo. El pla ra, siempre hervido antes de usarlo, también el de bote: llévalo a hervor y mantenlo hirviendo al menos 10 minutos (Departamento de Control de Enfermedades de Tailandia)."
  ]
 ],
 "nam-tok-lengua": [
  [
   "Figuraba en las cartas de Somtum Der y Larb Lab Lab. ",
   "Es una variante del nam tok que aparece en restaurantes de cocina de Isan. "
  ]
 ],
 "som-tum": [
  [
   "2 judías verdes en trozos de 3 cm",
   "2 judías largas tailandesas en trozos de 3 cm"
  ],
  [
   "añade 20 ml de pla ra. Se come con arroz glutinoso.",
   "añade 20 ml de pla ra. Se come con arroz glutinoso. El pla ra, siempre hervido antes de usarlo, también el de bote: llévalo a hervor y mantenlo hirviendo al menos 10 minutos (Departamento de Control de Enfermedades de Tailandia)."
  ],
  [
   "La fuente la da para 1 ración, aunque usa la misma papaya que la base, que es para 2.",
   "Estas cantidades son para 1 ración, aunque llevan la misma papaya que la base, que es para 2."
  ],
  [
   "Si es la que tienes, cuécela antes.",
   "Si solo hay judía verde común, cuécela antes. El cangrejo salado o encurtido de algunos som tum (tam pu) va crudo y puede transmitir la duela pulmonar, aunque esté salado (CDC): aquí no se usa."
  ],
  [
   "La ensalada de papaya verde machacada en mortero es de origen lao e Isan (en Laos, tam mak hoong).",
   "El origen de la ensalada de papaya verde machacada en mortero no está documentado; se asocia a Laos y a Isan (en Laos, tam mak hoong)."
  ]
 ],
 "khao-khluk-kapi": [
  [
   "Echa el arroz y saltéalo hasta que quede de color uniforme.",
   "Echa el arroz, que tiene que venir de la nevera (guardado como mucho 2 horas después de cocerlo; AESAN), y saltéalo hasta que quede de color uniforme."
  ]
 ],
 "khai-dao": [
  [
   "Fríe el huevo en mucho aceite caliente, con los bordes crujientes.",
   "Fríe el huevo en mucho aceite caliente, con los bordes crujientes. Con la yema líquida, se sirve y se come en el acto (AESAN); para embarazadas, niños pequeños, personas mayores o inmunodeprimidas, mejor cuajada."
  ],
  [
   "Sobre el arroz, con el Maggi y el prik nam pla por encima.",
   "Sobre el arroz, con la salsa de sazonar y el prik nam pla por encima."
  ],
  [
   "½ sobre de Maggi",
   "½ sobre de salsa de sazonar"
  ]
 ],
 "curry-verde-tailandes": [
  [
   "Depende de la marca: Maesri y Mae Ploy pican de verdad, empieza con 50 g y sube; las marcas occidentales son flojas y hará falta casi el doble.",
   "Depende de la marca: las tailandesas pican de verdad, empieza con 50 g y sube; las occidentales son flojas y hará falta casi el doble."
  ],
  [
   "Que no lleve goma guar ni emulgentes: Chaokoh y Aroy-D separan bien la nata.",
   "Que no lleve goma guar ni emulgentes: así separa bien la nata."
  ],
  [
   "solo si la pasta es de las occidentales sin kapi, como Thai Kitchen, tiene sentido",
   "solo si la pasta es de las occidentales sin kapi tiene sentido"
  ],
  [
   "Aquí la pasta es comprada (Maesri, Mae Ploy) en lugar de machacada en casa.",
   "Aquí la pasta es comprada en lugar de machacada en casa."
  ]
 ],
 "nam-jim-khao-man-gai": [
  [
   "Healthy Boy es la marca tailandesa de referencia: más clara, salada y líquida que la china; con ella, empieza con los 10 g de azúcar y la cantidad de caldo de la receta.",
   "El tao jiao tailandés es más claro, salado y líquido que la pasta china; con él, empieza con los 10 g de azúcar y la cantidad de caldo de la receta."
  ]
 ],
 "nam-ngiao": [
  [
   "En la mesa, los cuatro botes (ver «Los cuatro botes de las sopas de fideos»).",
   "Al lado, brotes de soja, col, verdura encurtida y lima; los cuatro botes de los puestos de fideos (prik pon, prik nam pla, prik nam som y azúcar), si se quiere."
  ]
 ],
 "kaeng-som": [
  [
   "Con cúrcuma ya es la versión amarilla, kaeng lueang.",
   "Lleva cúrcuma: es la versión del sur, que en el resto del país se llama kaeng lueang, curry amarillo."
  ]
 ]
};
// Recetas escritas sin un libro delante: la web lo dice al pie hasta que se contrasten.
const POR_CONTRASTAR = new Set(["arroz-jazmin", "arroz-glutinoso", "khao-khua", "prik-pon", "tamarindo", "kapi-tostado", "prik-nam-pla", "jaew", "nam-jim-seafood", "nam-jim-kai", "kor-moo-yang", "kai-yang", "larb-nam-tok-pla-ra", "nam-tok-jugoso-neng", "nam-tok-magret", "nam-tok-lengua", "som-tum", "tom-yum-kung", "phak-bung", "khao-khluk-kapi", "khai-dao", "curry-verde-tailandes", "nam-jim-khao-man-gai", "nam-prik-noom", "nam-prik-ong", "larb-khua", "thua-nao-tostado", "nam-ngiao", "kaeng-som"]);
const CAMPOS_SEG = ["intro", "ing", "pasos", "claves", "uso", "historia", "tradicional", "explica"];
const retocarSeg = r => { if (POR_CONTRASTAR.has(r.id) && !r.fuente?.length) r.porContrastar = true;
  for (const [a, b] of RETOQUES_SEG[r.id] || []) for (const k of CAMPOS_SEG) if (r[k] != null) r[k] = JSON.parse(JSON.stringify(r[k]).split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1)));
  return r; };
const retocar = r => { retocarSeg(r); const t = RETOQUES[r.id]; if (!t) return r; if (t.titulo) r.titulo = t.titulo; if (t.fuente) r.fuente = t.fuente; if (t.variantes) r.variantes = t.variantes;
  for (const [a, b] of t.texto || []) for (const k of ["intro", "pasos", "claves"]) r[k] = JSON.parse(JSON.stringify(r[k]).split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1)));
  return r; };
const limpiar = r => { const l = LIMPIAS[r.id]; if (!l) return retocar(r); if (l.titulo) r.titulo = l.titulo; for (const k of ["intro", "ing", "pasos", "claves", "uso"]) if (Array.isArray(l[k])) r[k] = l[k]; r.explica = l.explica || null; r.historia = l.historia || ""; r.tradicional = l.tradicional || null; return retocar(r); };
export const recetas = [...BASE.filter(b => b.id.startsWith("b-r-") || (b.id.startsWith("b-t-") && /#receta\b/.test(b.texto))).map(trocear), ...PROPUESTAS].map(limpiar).sort(porTitulo);
export const utensilios = BASE.filter(b => b.id.startsWith("b-e-")).map(trocear).sort(porTitulo);
export const receta = id => recetas.find(r => r.id === (ALIAS[id]?.[0] || id));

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
