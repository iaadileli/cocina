// Datos comunes de los tres ejemplos: las recetas y utensilios reales (paginas-base.js) ya troceados,
// y unas pocas entradas DE EJEMPLO (intentos, quiero, notas) para que se vea cómo quedaría con uso.
import { BASE } from "../paginas-base.js";
import { LIMPIAS } from "./limpias.js"; // versión de recetario (sin restos de conversación) + historia, versión tradicional y explicación de salsas

export const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, "$1<i>$2</i>");
export const sinTilde = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const PAIS = { tailandia: "Tailandia", "japón": "Japón", "españa": "España", marruecos: "Marruecos", italia: "Italia", "reino-unido": "Reino Unido", "bélgica": "Bélgica", china: "China", grecia: "Grecia", "perú": "Perú", "méxico": "México" };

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
  sub: "", sale: "4 raciones", pais: "España", tipo: "huevos",
  tags: ["receta", "españa", "huevos", "pescados-y-mariscos", "propuesta"], uso: [],
  intro: ["La tortilla de las sidrerías vascas: bacalao desalado en lascas y mucha cebolla pochada despacio, con el huevo justo para atarlo. Se cuaja en un momento a fuego fuerte y queda fina y jugosa, casi babosa por dentro; se pone en el centro de la mesa para compartir.", "Hay cinco maneras con el interruptor de arriba. Dos propias: con cebolla, la clásica, dulce; y con ajetes, sin cebolla ni pimiento, más verde y con más bacalao. Y tres de cocineros, tal como las dan ellos, para comparar: cambian la verdura, cuánto bacalao lleva cada huevo, cómo se prepara el bacalao y si se le da la vuelta o se dobla. Muchas sidrerías pochan también un pimiento verde con la cebolla; esta va solo con cebolla.", "Con un lomo de bacalao salado hay que empezar cuatro o cinco días antes, para desalarlo. Comprado ya desalado, se hace en unos 50 minutos."],
  ing: [
    { cant: "300 g", txt: "bacalao desalado", nota: "en lascas: migas gruesas o un trozo de lomo, ya desalado. Si es salado, unos 230 g en seco: gana peso al desalarse. Ya desalado aguanta poco: en la nevera, tapado, y úsalo en 1–2 días" },
    { cant: "6 ×", txt: "huevos", nota: "grandes (L); sácalos de la nevera un rato antes" },
    { cant: "500 g", txt: "cebolla", nota: "unas 3 medianas, en juliana fina; al pocharse se queda en menos de la mitad" },
    { cant: "100 ml", txt: "aceite de oliva virgen extra", nota: "para pochar; se escurre y se guarda el sobrante" },
    { cant: "", txt: "sal", nota: "muy poca: el bacalao ya sala" }
  ],
  pasos: [
    { t: "Desalar (si el bacalao es salado)", min: "", tec: "desalar-bacalao", txt: "Si es un trozo de lomo, empieza 4 días y medio antes: 4 días en agua mineral en la nevera, sin cambiarla, y 12 horas más con mucha agua nueva. Pruébalo antes de sacarlo. Las migas van mucho más rápido. Está paso a paso en la técnica de abajo. Si lo compras ya desalado, sáltate este paso." },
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
      intro: ["La misma tortilla de bacalao de sidrería, pero con ajetes en lugar de la cebolla: sin cebolla ni pimiento. Queda más verde y menos dulce, con el sabor del ajo tierno, y el bacalao manda más.", "Lleva más bacalao que la de cebolla: la cebolla pochada da volumen y jugo, y los ajetes se quedan en poco al cocinarse. Con el mismo bacalao, la tortilla sería sobre todo huevo.", "Con un lomo de bacalao salado hay que empezar cuatro o cinco días antes, para desalarlo. Comprado ya desalado, se hace en unos 30 minutos."],
      ing: [
        { cant: "400 g", txt: "bacalao desalado", nota: "en lascas: migas gruesas o un trozo de lomo, ya desalado. Si es salado, unos 300 g en seco: gana peso al desalarse. Ya desalado aguanta poco: en la nevera, tapado, y úsalo en 1–2 días" },
        { cant: "6 ×", txt: "huevos", nota: "grandes (L); sácalos de la nevera un rato antes" },
        { cant: "350 g", txt: "ajetes", nota: "unos dos manojos, en bruto; limpios quedan unos 250 g" },
        { cant: "60 ml", txt: "aceite de oliva virgen extra", nota: "para los ajetes; se escurre y se guarda el sobrante" },
        { cant: "", txt: "sal", nota: "muy poca: el bacalao ya sala" }
      ],
      pasos: [
        { t: "Desalar (si el bacalao es salado)", min: "", tec: "desalar-bacalao", txt: "Si es un trozo de lomo, empieza 4 días y medio antes: 4 días en agua mineral en la nevera, sin cambiarla, y 12 horas más con mucha agua nueva. Pruébalo antes de sacarlo. Las migas van mucho más rápido. Está paso a paso en la técnica de abajo. Si lo compras ya desalado, sáltate este paso." },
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
      fuente: ["«Las 1.150 recetas definitivas», Martín Berasategui (tortilla de bacalao)"],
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
        { t: "Desalar (si el bacalao es salado)", min: "", tec: "desalar-bacalao", txt: "Si es un trozo de lomo, empieza 4 días y medio antes: 4 días en agua mineral en la nevera, sin cambiarla, y 12 horas más con mucha agua nueva. Pruébalo antes de sacarlo. Las migas van mucho más rápido. Está paso a paso en la técnica de abajo. Si lo compras ya desalado, sáltate este paso." },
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
      fuente: ["Robin Food, David de Jorge: tortilla de bacalao (programa del 22 de enero de 2013)"],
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
        { t: "Desalar (si el bacalao es salado)", min: "", tec: "desalar-bacalao", txt: "Si es un trozo de lomo, empieza 4 días y medio antes: 4 días en agua mineral en la nevera, sin cambiarla, y 12 horas más con mucha agua nueva. Pruébalo antes de sacarlo. Las migas van mucho más rápido. Está paso a paso en la técnica de abajo. Si lo compras ya desalado, sáltate este paso." },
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
      fuente: ["«The Food of Spain», Claudia Roden (tortilla jugosa de bacalao)"],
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
        { t: "Desalar (si el bacalao es salado)", min: "", tec: "desalar-bacalao", txt: "Si es un trozo de lomo, empieza 4 días y medio antes: 4 días en agua mineral en la nevera, sin cambiarla, y 12 horas más con mucha agua nueva. Pruébalo antes de sacarlo. Las migas van mucho más rápido. Está paso a paso en la técnica de abajo. Si lo compras ya desalado, sáltate este paso." },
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
},
// ── Recetas añadidas el 28-dic-2026: clásicos de España y de Marruecos, desde los libros ──
{
 "id": "tortilla-de-patatas",
 "titulo": "Tortilla de patatas",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "huevos",
 "tags": [
  "receta",
  "españa",
  "huevos",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Tortilla de patata confitada, jugosa por dentro y con mordida: la patata se corta a cuchillo en trozos desiguales, se confita despacio y al final se le sube el fuego para que los bordes queden crujientes. Lleva dos yemas más que huevos, y la patata pasa del aceite muy caliente directamente al huevo, que empieza a cuajar mientras se remueve.",
  "Es una receta de hacer a ojo: las cantidades son orientativas. Se hace igual con cebolla o sin ella; el interruptor de arriba cambia la lista."
 ],
 "ing": [
  {
   "cant": "800 g",
   "txt": "patata",
   "nota": "kennebec, o gallega para freír; pelada"
  },
  {
   "cant": "6 ×",
   "txt": "huevos",
   "nota": "grandes (L), a temperatura ambiente"
  },
  {
   "cant": "2 ×",
   "txt": "yemas de huevo",
   "nota": "dos yemas más que huevos, sean los que sean"
  },
  {
   "cant": "500 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "el que haga falta para que la patata quede casi cubierta; colado, sirve para otra tortilla"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  }
 ],
 "pasos": [
  {
   "t": "Cortar la patata",
   "min": "",
   "txt": "Corta la patata a cuchillo, en trozos desiguales: clava el cuchillo y gira para arrancar el trozo, como para cachelos, unos finos y otros más gruesos. Así unos se deshacen y ligan con el huevo y otros se quedan enteros. No la laves después de cortarla. Sálala."
  },
  {
   "t": "Confitar",
   "min": "20–25 min",
   "txt": "Pon el aceite en una sartén honda a fuego medio-bajo y añade la patata: tiene que quedar casi cubierta y burbujear suave, sin dorarse. Muévela de vez en cuando. Está cuando un trozo grueso se rompe sin resistencia al apretarlo con la espumadera."
  },
  {
   "t": "Subir el fuego",
   "min": "3–4 min",
   "txt": "Sube el fuego a fuerte y deja que los bordes de la patata se doren y queden crujientes, moviéndola lo justo para que no se pegue. No la dejes hacerse entera: solo las puntas."
  },
  {
   "t": "Batir el huevo",
   "min": "",
   "txt": "Mientras tanto, bate en un bol grande los huevos con las yemas y una pizca de sal. Poco: lo justo para romperlos, que se vean hebras de clara."
  },
  {
   "t": "Patata al huevo",
   "min": "2–3 min",
   "txt": "Saca la patata con la espumadera, escurriéndola bien, y échala directamente al bol, tal como sale del aceite, muy caliente. Hazlo en tres o cuatro veces y sin dejar de remover el huevo: se va cuajando con el calor de la patata y la mezcla espesa. Prueba de sal. Déjala reposar un par de minutos."
  },
  {
   "t": "Cuajar",
   "min": "1 min",
   "txt": "Vuelca el aceite, con cuidado porque quema, en un cazo o un bol de metal (nunca de plástico) y deja solo una cucharada en la sartén; o usa una antiadherente de unos 24 cm. Ponla a fuego fuerte, vuelca la mezcla y remueve el centro unos segundos con una espátula. Baja el fuego a medio y redondea los bordes."
  },
  {
   "t": "Las vueltas",
   "min": "2–3 min",
   "txt": "Dale la vuelta con un plato o una tapa más ancha que la sartén y devuélvela al fuego. Dale varias vueltas cortas, de medio minuto por lado, en vez de dos largas: así coge forma y se dora sin secarse. Sácala cuando al apretar el centro con el dedo ceda todavía un poco."
  },
  {
   "t": "Reposar",
   "min": "5 min",
   "txt": "Déjala reposar en el plato antes de cortarla: el centro termina de asentarse con su propio calor."
  }
 ],
 "claves": [
  "El corte a cuchillo y desigual es lo que da la textura: con la patata en láminas iguales sale una tortilla más compacta y sin mordida.",
  "Las dos yemas de más dan un interior más cremoso y más color sin añadir clara, que es la que seca la tortilla.",
  "La patata va al huevo recién sacada del aceite. Ese calor cuaja parte del huevo en el bol y hace que la tortilla necesite muy poca sartén.",
  "Sal en dos veces: en la patata al cortarla y en el huevo. Prueba la mezcla antes de cuajarla; después ya no tiene arreglo.",
  "Seguridad: una tortilla jugosa lleva el huevo poco cuajado. Usa huevos frescos y sin fisuras, cómela recién hecha y no la dejes más de dos horas a temperatura ambiente; lo que sobre, a la nevera cuanto antes y para comer al día siguiente como muy tarde. Para embarazadas, niños pequeños, personas mayores o con las defensas bajas, cuájala del todo."
 ],
 "fuente": [
  "Receta de casa, hecha a ojo: las cantidades y los tiempos son orientativos"
 ],
 "variantes": [
  {
   "id": "sin-cebolla",
   "n": "Sin cebolla"
  },
  {
   "id": "con-cebolla",
   "n": "Con cebolla",
   "cambia": {
    "ing": [
     {
      "cant": "800 g",
      "txt": "patata",
      "nota": "kennebec, o gallega para freír; pelada"
     },
     {
      "cant": "250 g",
      "txt": "cebolla",
      "nota": "1 grande, en juliana"
     },
     {
      "cant": "6 ×",
      "txt": "huevos",
      "nota": "grandes (L), a temperatura ambiente"
     },
     {
      "cant": "2 ×",
      "txt": "yemas de huevo",
      "nota": "dos yemas más que huevos, sean los que sean"
     },
     {
      "cant": "500 ml",
      "txt": "aceite de oliva virgen extra",
      "nota": "el que haga falta para que la patata quede casi cubierta; colado, sirve para otra tortilla"
     },
     {
      "cant": "",
      "txt": "sal",
      "nota": ""
     }
    ],
    "pasos": [
     {
      "t": "Cortar la patata",
      "min": "",
      "txt": "Corta la patata a cuchillo, en trozos desiguales: clava el cuchillo y gira para arrancar el trozo, como para cachelos, unos finos y otros más gruesos. Así unos se deshacen y ligan con el huevo y otros se quedan enteros. No la laves después de cortarla. Sálala. Corta la cebolla en juliana."
     },
     {
      "t": "Confitar",
      "min": "20–25 min",
      "txt": "Pon el aceite en una sartén honda a fuego medio-bajo y añade la patata y la cebolla a la vez: tienen que quedar casi cubiertas y burbujear suave, sin dorarse. Muévelas de vez en cuando. Está cuando un trozo grueso de patata se rompe sin resistencia al apretarlo con la espumadera y la cebolla está transparente y dulce."
     },
     {
      "t": "Subir el fuego",
      "min": "3–4 min",
      "txt": "Sube el fuego a fuerte y deja que los bordes de la patata se doren y queden crujientes, moviéndola lo justo para que no se pegue. Vigila la cebolla: tiene que coger color sin quemarse, porque amarga."
     },
     {
      "t": "Batir el huevo",
      "min": "",
      "txt": "Mientras tanto, bate en un bol grande los huevos con las yemas y una pizca de sal. Poco: lo justo para romperlos, que se vean hebras de clara."
     },
     {
      "t": "Patata al huevo",
      "min": "2–3 min",
      "txt": "Saca la patata y la cebolla con la espumadera, escurriéndolas bien, y échalas directamente al bol, tal como salen del aceite, muy calientes. Hazlo en tres o cuatro veces y sin dejar de remover el huevo: se va cuajando con el calor y la mezcla espesa. Prueba de sal. Déjala reposar un par de minutos."
     },
     {
      "t": "Cuajar",
      "min": "1 min",
      "txt": "Vuelca el aceite, con cuidado porque quema, en un cazo o un bol de metal (nunca de plástico) y deja solo una cucharada en la sartén; o usa una antiadherente de unos 24 cm. Ponla a fuego fuerte, vuelca la mezcla y remueve el centro unos segundos con una espátula. Baja el fuego a medio y redondea los bordes."
     },
     {
      "t": "Las vueltas",
      "min": "2–3 min",
      "txt": "Dale la vuelta con un plato o una tapa más ancha que la sartén y devuélvela al fuego. Dale varias vueltas cortas, de medio minuto por lado, en vez de dos largas: así coge forma y se dora sin secarse. Sácala cuando al apretar el centro con el dedo ceda todavía un poco."
     },
     {
      "t": "Reposar",
      "min": "5 min",
      "txt": "Déjala reposar en el plato antes de cortarla: el centro termina de asentarse con su propio calor."
     }
    ]
   }
  }
 ]
},
{
 "id": "paella-valenciana",
 "titulo": "Paella valenciana",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "arroces",
 "tags": [
  "receta",
  "españa",
  "arroces",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "El arroz seco de la huerta de Valencia: pollo y conejo dorados en la propia paella, judía verde plana, garrofó, tomate, pimentón, azafrán y agua, sin caldo aparte, porque el caldo se hace en la paella con las carnes antes de echar el arroz. Los caracoles son opcionales; si no los hay, una rama de romero da un aroma parecido. El grano queda suelto, seco y entero, en capa fina, con el fondo tostado: el socarrat.",
  "Para 4 raciones hace falta una paella de 40 cm de diámetro, medida por arriba (de 45 cm para 6); para 2 o 3 sirve una sartén grande de 30 cm. La capa de arroz tiene que ser fina, de alrededor de un dedo, y no pasar de los remaches de las asas. No lleva proporción fija de agua y arroz: se parte de unos 4 ml de agua por gramo de arroz, se deja reducir 45 minutos con las carnes y se aparta una parte del caldo para ir ajustando."
 ],
 "ing": [
  {
   "cant": "100 ml",
   "txt": "aceite de oliva",
   "nota": ""
  },
  {
   "cant": "500 g",
   "txt": "pollo",
   "nota": "muslos y contramuslos, con hueso, en trozos"
  },
  {
   "cant": "330 g",
   "txt": "conejo",
   "nota": "en trozos, con hueso"
  },
  {
   "cant": "170 g",
   "txt": "judía verde plana",
   "nota": "ferraúra o bajoqueta; despuntada y cortada por la mitad"
  },
  {
   "cant": "1 ×",
   "txt": "tomate",
   "nota": "pequeño y maduro; pelado y picado"
  },
  {
   "cant": "2 g",
   "txt": "Pimentón dulce",
   "nota": "algo más de media cucharadita"
  },
  {
   "cant": "1350 ml",
   "txt": "agua",
   "nota": "aproximada; además, agua hirviendo a mano por si hace falta al final"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "8 ×",
   "txt": "caracoles",
   "nota": "opcionales; pequeños, de tierra, ya purgados y cocidos, o de conserva"
  },
  {
   "cant": "1 rama",
   "txt": "romero",
   "nota": "opcional, en lugar de los caracoles"
  },
  {
   "cant": "",
   "txt": "Hebras de azafrán",
   "nota": "una pizca generosa"
  },
  {
   "cant": "135 g",
   "txt": "garrofó cocido",
   "nota": "peso escurrido, de bote; el fresco o congelado entra antes, con las judías verdes"
  },
  {
   "cant": "330 g",
   "txt": "arroz redondo",
   "nota": "de grano medio, tipo bomba o de Valencia; sin lavar"
  }
 ],
 "pasos": [
  {
   "t": "Preparar",
   "min": "",
   "txt": "Trocea el pollo y el conejo si no vienen cortados. Despunta las judías y córtalas por la mitad; pela y pica el tomate; escurre el garrofó. Coloca la paella bien nivelada sobre el fuego: si es más grande que el quemador, enciende todos los fuegos que cubra y cuenta con ir moviéndola para que el calor llegue a los bordes."
  },
  {
   "t": "Dorar las carnes",
   "min": "",
   "txt": "Calienta el aceite en la paella a fuego fuerte y fríe el pollo y el conejo, dándoles la vuelta, hasta que se doren ligeramente por todos los lados."
  },
  {
   "t": "Verdura, tomate y pimentón",
   "min": "",
   "txt": "Añade las judías verdes y, a continuación, el tomate y el pimentón. Remueve y no dejes el pimentón solo en el aceite: se quema en segundos y amarga, así que el agua va enseguida."
  },
  {
   "t": "El caldo",
   "min": "45 min",
   "txt": "Vierte el agua, lleva a ebullición y baja el fuego. Sala y deja cocer suavemente unos 45 minutos, hasta que las carnes estén muy tiernas. Buena parte del agua se habrá evaporado; si baja tanto que las carnes quedan en seco antes de tiempo, añade un poco de agua hirviendo. Prueba el caldo: tiene que estar sabroso y un punto subido de sal, porque el arroz se la lleva."
  },
  {
   "t": "Apartar caldo y echar el arroz",
   "min": "",
   "txt": "Saca unos 350 ml de caldo y guárdalos calientes al lado. Añade los caracoles o el romero, el azafrán y el garrofó. Sube el fuego y echa el arroz, removiendo solo para repartirlo en una capa igualada. Devuelve del caldo apartado lo justo para que el arroz quede cubierto. Desde aquí no se remueve más."
  },
  {
   "t": "Fuego fuerte",
   "min": "10 min",
   "txt": "Cuece 10 minutos a fuego vivo, con hervor en toda la superficie. Si la paella sobresale del fuego, ve girándola para que hierva igual por todas partes."
  },
  {
   "t": "Fuego bajo y socarrat",
   "min": "8–10 min",
   "txt": "Baja el fuego y sigue otros 8–10 minutos, hasta que el grano esté tierno pero firme y el caldo se haya consumido. Si se queda seco y se oye crepitar antes de que el arroz esté hecho, añade un poco del caldo apartado. Cuando el arroz ya está y el fondo crepita, se está formando el socarrat: retira la paella antes de que huela a quemado."
  },
  {
   "t": "Reposo",
   "min": "5–10 min",
   "txt": "Deja reposar la paella fuera del fuego de 5 a 10 minutos. Si el grano de arriba ha quedado algo duro, cúbrela durante el reposo con un paño limpio húmedo. Retira el romero y sirve en la misma paella."
  }
 ],
 "claves": [
  "Capa fina y paella ancha: es la superficie de evaporación lo que da el grano seco y suelto. Con más arroz del que admite la paella queda apelmazado; para más comensales, una paella mayor.",
  "El fuego va de más a menos: vivo los primeros 10 minutos y bajo el resto, 18–20 minutos de arroz en total. El arroz no se lava ni se remueve después de repartirlo, porque soltaría almidón.",
  "El caldo se corrige de sal antes de echar el arroz, y se tiene siempre a mano caldo o agua hirviendo: cada arroz y cada fuego piden una cantidad algo distinta.",
  "Pollo y conejo tienen que quedar hechos del todo, sin rosa junto al hueso; con los 45 minutos de cocción previos al arroz lo están.",
  "Arroz sobrante: no lo dejes a temperatura ambiente. Pásalo a un recipiente bajo para que se enfríe rápido, a la nevera en una hora (dos como mucho), cómelo en un día como mucho y recaliéntalo una sola vez, hasta que humee. Las esporas de Bacillus cereus resisten la cocción y, si el arroz cocido pasa horas templado, producen una toxina que el recalentado no destruye."
 ],
 "fuente": [
  "«The Food of Spain», Claudia Roden (Chicken, rabbit, snail and bean paella, paella valenciana; y el capítulo de arroces para el tamaño de la paella, el fuego y el reposo)"
 ]
},
{
 "id": "arroz-de-marisco",
 "titulo": "Arroz de marisco",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "arroces",
 "tags": [
  "receta",
  "españa",
  "arroces",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Arroz seco a la marinera hecho en paella: un sofrito de cebolla, ajo y tomate con pimentón y azafrán, calamar, el arroz rehogado en ese sofrito y, después, caldo de pescado y vino blanco hirviendo. Los langostinos se hacen encima del arroz en la segunda mitad de la cocción y los mejillones se abren aparte, al vapor, y se colocan al final.",
  "Para 4 raciones, paella de 40 cm de diámetro medida por arriba (de 45 cm para 6), con 100 g de arroz por persona. La proporción es de 1 litro de líquido (750 ml de caldo y 250 ml de vino) para 400 g de arroz, es decir, 2,5 ml por gramo, con algo más de caldo caliente a mano por si el arroz lo pide."
 ],
 "ing": [
  {
   "cant": "1 ×",
   "txt": "cebolla",
   "nota": "grande, picada fina"
  },
  {
   "cant": "75 ml",
   "txt": "aceite de oliva",
   "nota": ""
  },
  {
   "cant": "2 ×",
   "txt": "dientes de ajo",
   "nota": "pelados y machacados"
  },
  {
   "cant": "2 ×",
   "txt": "tomates",
   "nota": "unos 200 g en total; pelados y picados"
  },
  {
   "cant": "2 g",
   "txt": "azúcar",
   "nota": "media cucharadita"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "3 g",
   "txt": "Pimentón dulce",
   "nota": "una cucharadita"
  },
  {
   "cant": "",
   "txt": "Hebras de azafrán",
   "nota": "una buena pizca"
  },
  {
   "cant": "4 ×",
   "txt": "calamares",
   "nota": "pequeños, limpios; el cuerpo en anillas y los tentáculos enteros"
  },
  {
   "cant": "400 g",
   "txt": "arroz redondo",
   "nota": "de grano medio, tipo bomba o de Valencia; sin lavar"
  },
  {
   "cant": "750 ml",
   "txt": "caldo de pescado",
   "nota": "y algo más, caliente, por si hace falta"
  },
  {
   "cant": "250 ml",
   "txt": "Vino blanco seco",
   "nota": ""
  },
  {
   "cant": "12 ×",
   "txt": "langostinos",
   "nota": "grandes, crudos y con cáscara"
  },
  {
   "cant": "16 ×",
   "txt": "mejillones",
   "nota": "o almejas; limpios"
  }
 ],
 "pasos": [
  {
   "t": "Limpiar el marisco",
   "min": "20 min",
   "txt": "Tira los mejillones rotos y los que estén abiertos y no se cierren al golpearlos contra el fregadero. Ráspalos con un cepillo en agua fría, arráncales las barbas y déjalos 20 minutos en agua fría limpia; después sácalos y acláralos una o dos veces más. Corta los calamares: el cuerpo en anillas, los tentáculos enteros."
  },
  {
   "t": "Sofrito",
   "min": "",
   "txt": "En la paella, a fuego bajo, pocha la cebolla en el aceite, removiendo a menudo, hasta que esté blanda. Añade el ajo y, antes de que coja color, el tomate. Incorpora el azúcar, sal, el pimentón y el azafrán, remueve y cuece a fuego medio hasta que el tomate quede reducido a una mermelada y el aceite chisporrotee."
  },
  {
   "t": "Calamar y arroz",
   "min": "1–2 min",
   "txt": "Añade el calamar y rehógalo un minuto, removiendo. Echa el arroz y remueve hasta que todos los granos queden envueltos en el sofrito. Hasta aquí se puede dejar hecho con 2 horas de antelación como mucho, por el calamar."
  },
  {
   "t": "Caldo y vino",
   "min": "",
   "txt": "Lleva a ebullición el caldo con el vino en un cazo y viértelos hirviendo sobre el arroz. Sala: el caldo tiene que saber un poco subido de sal, porque el arroz la absorbe. Remueve bien una sola vez, reparte el arroz en una capa igualada y no lo vuelvas a tocar."
  },
  {
   "t": "Cocer el arroz",
   "min": "18–20 min",
   "txt": "Cuece a fuego bajo de 18 a 20 minutos en total, moviendo la paella sobre el fuego para que se haga igual por todas partes. A los 10 minutos coloca los langostinos sobre el arroz y dales la vuelta cuando se pongan rosados por debajo. Si hacia el final el arroz se ve seco y se oye crepitar el fondo antes de que el grano esté hecho, añade un poco de caldo caliente y tapa la paella con papel de aluminio."
  },
  {
   "t": "Mejillones al vapor",
   "min": "",
   "txt": "Mientras se hace el arroz, pon los mejillones en una cazuela con un dedo de agua, tapa bien y lleva a ebullición: en cuanto se abren están hechos. Tira los que no se hayan abierto."
  },
  {
   "t": "Socarrat y reposo",
   "min": "5–10 min",
   "txt": "Con el grano ya tierno y el caldo consumido, el crepitar del fondo indica que se está formando el socarrat; retira la paella antes de que huela a quemado. Coloca los mejillones abiertos sobre el arroz y deja reposar de 5 a 10 minutos; si el grano de arriba ha quedado algo duro, cubre la paella con un paño limpio húmedo durante el reposo."
  }
 ],
 "claves": [
  "El sofrito es el sabor del plato: la cebolla blanda y sin dorar, y el tomate reducido hasta que deja de soltar agua y el aceite vuelve a chisporrotear.",
  "El líquido entra hirviendo y todo de una vez; se remueve una sola vez y ya no se toca, para que el grano no suelte almidón. La regla general de los arroces en paella es fuego fuerte al principio y bajarlo cuando asoman los primeros agujeros en la superficie; aquí el hervor inicial lo da el caldo hirviendo y el resto va a fuego bajo.",
  "No cargues la paella de marisco: el arroz es lo que lleva el sabor del caldo y del sofrito y no debe quedar tapado. Capa fina, sin pasar de los remaches de las asas.",
  "Mejillones: antes de cocerlos, fuera los rotos y los abiertos que no se cierran al golpearlos; después de cocerlos, fuera los que no se han abierto. Los langostinos tienen que quedar rosados y opacos del todo.",
  "Arroz sobrante: no lo dejes a temperatura ambiente. Pásalo a un recipiente bajo para que se enfríe rápido, a la nevera en una hora (dos como mucho), cómelo en un día como mucho y recaliéntalo una sola vez, hasta que humee. Las esporas de Bacillus cereus resisten la cocción y, si el arroz cocido pasa horas templado, producen una toxina que el recalentado no destruye.",
  "Alérgenos: crustáceos, moluscos y pescado (el caldo); los langostinos, frescos o congelados, pueden llevar sulfitos, y el vino los lleva. El vino hierve con el caldo, pero no pierde todo el alcohol."
 ],
 "fuente": [
  "«The Food of Spain», Claudia Roden (Seafood paella, arroz a la marinera; y el capítulo de arroces para el tamaño de la paella, el fuego y el reposo)"
 ]
},
{
 "id": "salmorejo",
 "titulo": "Salmorejo",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "caldos-y-sopas",
 "tags": [
  "receta",
  "españa",
  "caldos-y-sopas",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "La crema fría de Córdoba: tomate crudo, mucho pan, ajo, aceite y vinagre, más espesa y densa que un gazpacho. Se sirve muy fría, con huevo duro picado, jamón serrano y un hilo de aceite por encima.",
  "El tomate va con su piel: se tritura hasta que solo se ve como puntitos rojos en la crema rosada. La cantidad de ajo, vinagre y azúcar se decide probando."
 ],
 "ing": [
  {
   "cant": "150–200 g",
   "txt": "Pan del día anterior, sin corteza",
   "nota": "blanco; cuanto más pan, más espeso"
  },
  {
   "cant": "750 g",
   "txt": "tomates maduros",
   "nota": ""
  },
  {
   "cant": "2–4 ×",
   "txt": "dientes de ajo",
   "nota": "pelados y machacados; empieza por 2 y prueba"
  },
  {
   "cant": "130 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "100 ml para la crema y 30 ml para servir"
  },
  {
   "cant": "22–30 ml",
   "txt": "Vinagre de Jerez",
   "nota": "o de vino tinto o blanco; de cucharada y media a 2 cucharadas"
  },
  {
   "cant": "2–3 g",
   "txt": "azúcar",
   "nota": "de media a tres cuartos de cucharadita, según lo ácido que esté el tomate"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "pimienta negra molida",
   "nota": ""
  },
  {
   "cant": "2 ×",
   "txt": "huevos",
   "nota": "cocidos, pelados y picados; para servir"
  },
  {
   "cant": "100 g",
   "txt": "jamón serrano",
   "nota": "picado; para servir"
  }
 ],
 "pasos": [
  {
   "t": "Cocer los huevos",
   "min": "10 min",
   "txt": "Cuece los huevos en agua hirviendo hasta que estén duros, unos 10 minutos. Enfríalos en agua fría, pélalos y guárdalos en la nevera hasta la hora de servir."
  },
  {
   "t": "Migar el pan",
   "min": "",
   "txt": "Tritura el pan sin corteza en el robot o la picadora hasta dejarlo en migas finas. Pásalas a un bol grande, el mismo en el que se va a enfriar la crema."
  },
  {
   "t": "Triturar el tomate",
   "min": "",
   "txt": "Lava los tomates, córtalos en cuartos y quítales la parte blanca y dura del pedúnculo. No hace falta pelarlos. Tritúralos hasta que la piel solo se vea como puntitos rojos en una crema rosada."
  },
  {
   "t": "Aliñar",
   "min": "",
   "txt": "Añade al tomate el ajo machacado, 100 ml de aceite, el vinagre, el azúcar, sal y pimienta. Empieza por la cantidad pequeña de ajo, vinagre y azúcar, tritura bien, prueba y ajusta."
  },
  {
   "t": "Mezclar con el pan",
   "min": "",
   "txt": "Vierte la crema de tomate sobre las migas del bol y remueve bien hasta que el pan la absorba y quede una crema espesa y homogénea."
  },
  {
   "t": "Enfriar",
   "min": "",
   "txt": "Tapa el bol con film y déjalo en la nevera hasta que esté bien frío. Remueve y prueba de sal antes de servir: en frío los sabores se apagan un poco."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Reparte en cuencos y termina cada uno con un hilo de aceite, el huevo duro picado y el jamón."
  }
 ],
 "claves": [
  "El tomate manda: muy maduro y con sabor. El azúcar solo corrige la acidez, así que se ajusta probando, igual que el ajo y el vinagre.",
  "El pan del día anterior, sin corteza, es lo que le da el cuerpo. Con 150 g queda cremoso; con 200 g, denso, casi para comer con tenedor.",
  "Triturar el tomate el tiempo suficiente evita tener que pelarlo y colarlo: la piel debe quedar reducida a puntitos.",
  "Lleva tomate y ajo crudos: se guarda siempre tapado en la nevera y se come en uno o dos días. El huevo duro y el jamón se añaden en el momento de servir, no antes."
 ],
 "fuente": [
  "«The Food of Spain», Claudia Roden (Cold tomato soup with chopped hard-boiled eggs and ham, salmorejo cordobés con huevos y jamón)"
 ]
},
{
 "id": "pisto-manchego",
 "titulo": "Pisto manchego",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "verduras",
 "tags": [
  "receta",
  "españa",
  "verduras",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Verduras de verano cortadas en dados y fritas despacio en aceite de oliva: cebolla, pimiento, calabacín y tomate en una sartén, y la berenjena aparte, a fuego fuerte, para que quede hecha y no empape de aceite el conjunto. Al final se junta todo un par de minutos.",
  "Se come caliente, templado o frío, solo, con pan o con un huevo frito encima. Hay versiones sin berenjena, y otras que la pelan, igual que el calabacín."
 ],
 "ing": [
  {
   "cant": "330 g",
   "txt": "cebolla",
   "nota": "una grande y media; pelada y picada gruesa"
  },
  {
   "cant": "100 ml",
   "txt": "aceite de oliva",
   "nota": "la mitad para cada sartén"
  },
  {
   "cant": "330 g",
   "txt": "Pimiento rojo",
   "nota": "2 piezas, o mezcla de rojo y verde; sin semillas, en cuadrados de 1,5 cm"
  },
  {
   "cant": "330 g",
   "txt": "Calabacín",
   "nota": "2 piezas; en dados de 1,5 cm"
  },
  {
   "cant": "330 g",
   "txt": "tomates maduros",
   "nota": "3–4 piezas; pelados y en dados"
  },
  {
   "cant": "3–5 g",
   "txt": "azúcar",
   "nota": "de una cucharadita escasa a una colmada; al gusto"
  },
  {
   "cant": "330 g",
   "txt": "Berenjena",
   "nota": "1 pieza; en dados de 1,5 cm"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "pimienta negra molida",
   "nota": ""
  }
 ],
 "pasos": [
  {
   "t": "Cortar",
   "min": "",
   "txt": "Pica la cebolla gruesa. Corta el pimiento, el calabacín y la berenjena en dados de 1,5 cm, cada uno por separado. Pela los tomates y córtalos en dados."
  },
  {
   "t": "Cebolla",
   "min": "",
   "txt": "En una sartén grande o una paella, calienta la mitad del aceite a fuego medio-bajo y fríe la cebolla, removiendo a menudo, hasta que empiece a ablandarse."
  },
  {
   "t": "Pimiento y calabacín",
   "min": "",
   "txt": "Añade el pimiento y, cuando empiece a ablandarse, el calabacín. Sazona con sal y pimienta y sigue cocinando, dando vueltas a la verdura con cuidado, hasta que todo esté tierno."
  },
  {
   "t": "Tomate",
   "min": "",
   "txt": "Añade el tomate y el azúcar y deja cocer hasta que se haya evaporado el líquido."
  },
  {
   "t": "Berenjena",
   "min": "10–15 min",
   "txt": "Mientras, en otra sartén grande, fríe la berenjena en el resto del aceite a fuego fuerte, removiendo y dándole la vuelta con una espumadera. Al principio absorbe mucho aceite y luego va soltando la mayor parte. Cuando esté blanda y bien hecha, sácala y escúrrela sobre papel de cocina."
  },
  {
   "t": "Juntar",
   "min": "2 min",
   "txt": "Pasa la berenjena a la sartén de las demás verduras, mezcla con cuidado y cocina todo junto un par de minutos más. Prueba de sal."
  }
 ],
 "claves": [
  "Cada verdura entra cuando la anterior empieza a ablandarse: así todas llegan tiernas a la vez y ninguna se deshace.",
  "La berenjena va aparte y a fuego fuerte. Chupa aceite al principio y lo devuelve cuando está hecha; por eso se escurre sobre papel antes de juntarla.",
  "El tomate se cuece hasta que no quede líquido: el pisto debe quedar jugoso de aceite, no aguado.",
  "Los dados del mismo tamaño, de 1,5 cm, se hacen por igual y dan el aspecto del plato.",
  "Aguanta bien de un día para otro en la nevera, tapado."
 ],
 "fuente": [
  "«The Food of Spain», Claudia Roden (Sautéed vegetable medley, pisto manchego)"
 ]
},
{
 "id": "lentejas-estofadas",
 "titulo": "Lentejas estofadas",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "legumbres-y-tofu",
 "tags": [
  "receta",
  "españa",
  "legumbres-y-tofu",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Las lentejas de casa: un sofrito suave de cebolleta, puerro y zanahoria con un poco de tomate y pimentón, las lentejas rehogadas en él, agua fría y un chorizo fresco entero que cuece con ellas. Al final, un refrito de ajos volcado encima.",
  "El chorizo se escalda antes para que suelte la primera grasa y no se quede en el guiso. Quedan melosas y con el caldo justo."
 ],
 "ing": [
  {
   "cant": "300 g",
   "txt": "lentejas",
   "nota": "secas"
  },
  {
   "cant": "½ ×",
   "txt": "chorizo fresco",
   "nota": "algo picante; una pieza pequeña entera también vale"
  },
  {
   "cant": "½ ×",
   "txt": "cebolleta",
   "nota": "picada"
  },
  {
   "cant": "½ ×",
   "txt": "puerro",
   "nota": "solo el blanco; picado"
  },
  {
   "cant": "½ ×",
   "txt": "zanahoria",
   "nota": "picada"
  },
  {
   "cant": "15 ml",
   "txt": "salsa de tomate",
   "nota": "1 cucharada"
  },
  {
   "cant": "1 pizca",
   "txt": "Pimentón dulce de la Vera",
   "nota": ""
  },
  {
   "cant": "1 ×",
   "txt": "dientes de ajo",
   "nota": "fileteado; para el refrito"
  },
  {
   "cant": "40 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "cucharada y media para el sofrito y 1 cucharada para el refrito"
  },
  {
   "cant": "",
   "txt": "agua",
   "nota": "fría; hasta cubrir las lentejas dos dedos"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  }
 ],
 "pasos": [
  {
   "t": "Escaldar el chorizo",
   "min": "",
   "txt": "Pincha el chorizo con un tenedor y ponlo en un cazo con agua fría al fuego. En cuanto rompa a hervir, sácalo y escúrrelo. Así suelta la primera grasa y no se queda en las lentejas."
  },
  {
   "t": "Sofrito",
   "min": "5 min",
   "txt": "En una cazuela amplia, a fuego suave, pon cucharada y media de aceite con la cebolleta, el puerro y la zanahoria picados y unos granos de sal. Rehoga unos 5 minutos, sin que cojan color. Añade la salsa de tomate y el pimentón y remueve."
  },
  {
   "t": "Rehogar las lentejas",
   "min": "2 min",
   "txt": "Lava las lentejas, escúrrelas y échalas a la cazuela. Dales vueltas con el sofrito unos 2 minutos."
  },
  {
   "t": "Cocer",
   "min": "50 min",
   "txt": "Cubre con agua fría, unos dos dedos por encima de las lentejas. Mete el chorizo escaldado y deja cocer suavemente 50 minutos. Vigila el agua y añade un poco, fría, si se quedan sin caldo."
  },
  {
   "t": "Refrito",
   "min": "",
   "txt": "Calienta el resto del aceite en una sartén a fuego fuerte. Cuando esté muy caliente, echa el ajo fileteado, dóralo muy rápido, sin que se queme, y vuélcalo con su aceite sobre las lentejas, todavía al fuego."
  },
  {
   "t": "Terminar",
   "min": "",
   "txt": "Deja hervir suavemente unos minutos más. Comprueba que las lentejas están tiernas y sabrosas, corrige de sal y retira del fuego. Saca el chorizo, córtalo en rodajas gruesas y devuélvelo al guiso."
  }
 ],
 "claves": [
  "Hervor suave todo el tiempo: a borbotones las lentejas se despellejan y se rompen.",
  "El sofrito va sin color y a fuego bajo; el pimentón entra con el tomate, que lo protege de quemarse y amargar.",
  "El ajo del refrito se dora en segundos: si se pasa, amarga todo el guiso.",
  "La sal, al final y probando: el chorizo sala el caldo mientras cuece.",
  "Las lentejas tienen que quedar del todo tiernas, nunca duras por dentro. Las sobras se enfrían pronto, se guardan en la nevera y se recalientan hasta que hiervan."
 ],
 "fuente": [
  "«Las 1.150 recetas definitivas», Martín Berasategui (Lentejas con chorizo)"
 ]
},
{
 "id": "cocido-madrileno",
 "titulo": "Cocido madrileño",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "legumbres-y-tofu",
 "tags": [
  "receta",
  "españa",
  "legumbres-y-tofu",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Garbanzos, carnes y verduras cocidos a la vez en tres ollas y servidos por partes: primero la sopa de fideos hecha con el caldo, luego las verduras y al final los garbanzos con las carnes y los embutidos. También se puede sacar todo a la mesa de una vez.",
  "No es difícil, solo largo: los garbanzos se ponen a remojo la víspera y la olla grande cuece de 2 a 3 horas a fuego muy bajo. Con las sobras se hacen croquetas y ropa vieja."
 ],
 "ing": [
  {
   "cant": "235 g",
   "txt": "garbanzos secos",
   "nota": "en remojo desde la noche anterior"
  },
  {
   "cant": "335 g",
   "txt": "morcillo de ternera deshuesado",
   "nota": "en una pieza"
  },
  {
   "cant": "2 ×",
   "txt": "huesos de tuétano",
   "nota": "de vaca o ternera, o un trozo de hueso de jamón"
  },
  {
   "cant": "135 g",
   "txt": "panceta fresca",
   "nota": "en una pieza; o tocino entreverado"
  },
  {
   "cant": "3 ×",
   "txt": "contramuslos de pollo",
   "nota": ""
  },
  {
   "cant": "1 ×",
   "txt": "cebolla",
   "nota": "pequeña; pelada y entera, con los clavos pinchados"
  },
  {
   "cant": "2 ×",
   "txt": "Clavos de olor",
   "nota": ""
  },
  {
   "cant": "2 ×",
   "txt": "zanahoria",
   "nota": "peladas"
  },
  {
   "cant": "5 ×",
   "txt": "patata",
   "nota": "nuevas y pequeñas; peladas"
  },
  {
   "cant": "1 ×",
   "txt": "apio",
   "nota": "1 tallo grande"
  },
  {
   "cant": "165 g",
   "txt": "repollo",
   "nota": "o col rizada; en cuartos, cortado por el tronco para que no se deshoje"
  },
  {
   "cant": "165 g",
   "txt": "judías verdes",
   "nota": "planas; opcional"
  },
  {
   "cant": "2 ×",
   "txt": "nabos",
   "nota": "pelados y partidos por la mitad; opcional"
  },
  {
   "cant": "135 g",
   "txt": "chorizo",
   "nota": "de guisar, semicurado"
  },
  {
   "cant": "135 g",
   "txt": "morcilla",
   "nota": "mejor de cebolla"
  },
  {
   "cant": "65–100 g",
   "txt": "fideos finos",
   "nota": "partidos en trozos pequeños"
  },
  {
   "cant": "40 ml",
   "txt": "aceite de oliva",
   "nota": "para rehogar el repollo"
  },
  {
   "cant": "1 ×",
   "txt": "dientes de ajo",
   "nota": "pelado y entero; para el repollo"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "pimienta negra molida",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "pan",
   "nota": "opcional; en rebanadas tostadas, para el tuétano"
  },
  {
   "cant": "",
   "txt": "aceite de oliva virgen extra",
   "nota": "opcional; en la mesa"
  },
  {
   "cant": "",
   "txt": "encurtidos",
   "nota": "opcional; pepinillos, cebolletas y guindillas en vinagre"
  }
 ],
 "pasos": [
  {
   "t": "Remojo",
   "min": "",
   "txt": "La noche anterior, pon los garbanzos en un bol grande con agua abundante, que los cubra de sobra: doblan de tamaño."
  },
  {
   "t": "Carnes al fuego",
   "min": "",
   "txt": "Pon el morcillo, los huesos, la panceta y los contramuslos en una olla muy grande y cúbrelos con agua, unos 4 cm por encima. Lleva a ebullición, deja hervir suave unos minutos y retira la espuma que suba."
  },
  {
   "t": "Garbanzos y cocción",
   "min": "2–3 h",
   "txt": "Escurre los garbanzos y échalos a la olla con la cebolla pinchada con los clavos. Cuece a fuego muy bajo de 2 a 3 horas, hasta que las carnes estén muy tiernas. Sala con generosidad cuando lleve más o menos 1 hora. Espuma de vez en cuando y ve añadiendo agua para que las carnes sigan bien cubiertas: tiene que sobrar caldo para la sopa."
  },
  {
   "t": "Verduras",
   "min": "20 min",
   "txt": "Media hora antes de servir, cuece en otra olla grande, con agua con sal, las zanahorias, las patatas, el apio y el repollo, y las judías verdes y los nabos si los pones, unos 20 minutos. Escúrrelas vertiendo su agua de cocción en la olla de las carnes, para aumentar el caldo."
  },
  {
   "t": "Embutidos",
   "min": "20 min",
   "txt": "A la vez, en una tercera cazuela, cuece el chorizo en agua 10 minutos. Añade la morcilla y deja otros 10 minutos a fuego muy suave: si cuece fuerte o demasiado tiempo, revienta."
  },
  {
   "t": "La sopa",
   "min": "5 min",
   "txt": "Cuela a otra cazuela alrededor de 1,3 litros de caldo, dejando el resto en la olla para que las carnes no se sequen. Desgrásalo, llévalo a ebullición, echa los fideos, sazona con sal y pimienta y cuece 5 minutos, hasta que estén blandos. Sírvela de primero."
  },
  {
   "t": "Las verduras",
   "min": "",
   "txt": "Rehoga el repollo en el aceite, a fuego medio, con el diente de ajo entero para que le dé sabor. Sirve las verduras escurridas en una fuente."
  },
  {
   "t": "Garbanzos y carnes",
   "min": "",
   "txt": "Recalienta los garbanzos, las carnes y los embutidos en el caldo que quedó en la olla y pásalos a una fuente honda. Corta las carnes en trozos y el chorizo y la morcilla en rodajas gruesas. El tuétano de los huesos se unta en las rebanadas de pan tostado. En la mesa, aceite de oliva virgen extra y los encurtidos."
  }
 ],
 "claves": [
  "Fuego muy bajo y paciencia: el cocido no hierve a borbotones, apenas tiembla. Así el caldo sale limpio y los garbanzos enteros.",
  "Espumar al principio y de vez en cuando, y reponer agua para que todo siga cubierto: el caldo de la sopa sale de ahí.",
  "La sal, cuando lleve una hora de cocción y con generosidad: es mucha agua y mucha carne.",
  "La morcilla es lo más delicado: fuego mínimo y solo 10 minutos, o se deshace. Por eso los embutidos van en cazuela aparte, y además no tiñen ni engrasan el caldo.",
  "Los garbanzos secos necesitan el remojo de toda la noche y deben quedar completamente tiernos; el agua del remojo se tira. El pollo queda de sobra hecho con las horas de cocción.",
  "Las sobras se enfrían pronto y se guardan en la nevera, el caldo por un lado y las carnes y garbanzos por otro; al usarlas, se recalientan hasta que hiervan."
 ],
 "fuente": [
  "«The Food of Spain», Claudia Roden (Boiled meats and chickpeas with vegetables, cocido madrileño)"
 ]
},
{
 "id": "croquetas-de-jamon",
 "titulo": "Croquetas de jamón",
 "sub": "",
 "sale": "8 raciones",
 "pais": "España",
 "tipo": "carnes",
 "tags": [
  "receta",
  "españa",
  "carnes",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Croquetas de bechamel muy cremosa, con poca harina para la leche que llevan, jamón ibérico picado fino, un poco de cebolla pochada y huevo cocido. La masa se hace un día y se fríe al siguiente: necesita una noche entera de nevera para poder darle forma.",
  "Con estas cantidades sale algo más de 1 kg de masa. Las raciones son una estimación: unas 5 croquetas medianas por persona como entrante."
 ],
 "ing": [
  {
   "cant": "30 g",
   "txt": "cebolla",
   "nota": "picada muy fina"
  },
  {
   "cant": "25 g",
   "txt": "mantequilla",
   "nota": "y un poco más para untar la masa"
  },
  {
   "cant": "25 ml",
   "txt": "aceite de oliva",
   "nota": ""
  },
  {
   "cant": "80 g",
   "txt": "harina de trigo",
   "nota": "para la bechamel"
  },
  {
   "cant": "1100 ml",
   "txt": "leche entera",
   "nota": ""
  },
  {
   "cant": "100 g",
   "txt": "jamón ibérico",
   "nota": "puntas, cortadas muy finas"
  },
  {
   "cant": "1 ×",
   "txt": "huevos",
   "nota": "cocido y picado"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": "se prueba al final: el jamón ya sala"
  },
  {
   "cant": "",
   "txt": "harina de trigo",
   "nota": "para rebozar"
  },
  {
   "cant": "2 ×",
   "txt": "huevos",
   "nota": "batidos, para rebozar; los que hagan falta"
  },
  {
   "cant": "",
   "txt": "pan rallado",
   "nota": "para rebozar"
  },
  {
   "cant": "",
   "txt": "Aceite para freír",
   "nota": "abundante, para que las croquetas queden cubiertas"
  }
 ],
 "pasos": [
  {
   "t": "Preparar",
   "min": "",
   "txt": "Corta el jamón muy fino. Pica el huevo cocido y la cebolla."
  },
  {
   "t": "Pochar la cebolla",
   "min": "",
   "txt": "En una cazuela amplia, funde la mantequilla con el aceite de oliva a fuego suave y pocha la cebolla hasta que esté blanda y transparente, sin que tome color."
  },
  {
   "t": "Cocer la harina",
   "min": "20 min",
   "txt": "Añade la harina, mezcla bien con la grasa y la cebolla y deja que se cueza unos 20 minutos a fuego muy suave, removiendo a menudo para que no se agarre ni se tueste."
  },
  {
   "t": "Bechamel",
   "min": "",
   "txt": "Ve añadiendo la leche poco a poco, según la vaya pidiendo la masa, sin dejar de remover. Deja que cueza, siempre removiendo y rascando el fondo, hasta que espese bien y quede untuosa y cremosa. Con tanta leche tarda: no la retires antes de tiempo."
  },
  {
   "t": "Jamón y huevo",
   "min": "1 min",
   "txt": "Añade el jamón y el huevo picado, mezcla y deja 1 minuto más al fuego. Prueba el punto de sal y corrige si hace falta."
  },
  {
   "t": "Enfriar",
   "min": "24 h",
   "txt": "Vuelca la masa en una bandeja forrada con papel film, en una capa no muy gruesa. Unta la superficie con un poco de mantequilla y cúbrela con film pegado a la masa, para que no haga costra. En cuanto deje de humear, a la nevera: un día entero, hasta que esté sólida."
  },
  {
   "t": "Formar y rebozar",
   "min": "",
   "txt": "Al día siguiente, forma las croquetas y pásalas por harina, huevo batido y pan rallado. Ve dejándolas ordenadas en una bandeja, sin que se toquen para que no se estropeen."
  },
  {
   "t": "Freír",
   "min": "",
   "txt": "Fríelas en aceite abundante y bien caliente, unos 175–180 °C, en tandas pequeñas para que el aceite no se enfríe, hasta que estén doradas por todos lados. Sácalas a papel de cocina y sírvelas enseguida."
  }
 ],
 "claves": [
  "La bechamel lleva poca harina para tanta leche, por eso queda tan cremosa; a cambio pide paciencia en el fuego y un día entero de frío antes de poder formarla.",
  "Seguridad de la masa: es leche cocida con harina, y a temperatura ambiente se estropea pronto. Extendida en capa fina, tapada con film a piel y a la nevera cuanto antes; no más de 2 horas fuera. Hecha la masa, fórmala y fríela en 1–2 días, o congela las croquetas ya rebozadas y fríelas sin descongelar.",
  "El rebozado tiene que cerrar toda la croqueta: por una grieta se sale la bechamel y salpica el aceite. Si la masa se ablanda al formarlas, vuelve a enfriarlas antes de freír.",
  "Aceite: caliente pero sin humear. Si echa humo, se ha quemado y hay que cambiarlo. Llena la sartén o el cazo como mucho hasta la mitad y fríe pocas croquetas cada vez.",
  "Si el aceite prende, nunca le eches agua: apaga el fuego y tapa con una tapadera.",
  "Alérgenos: leche, gluten y huevo."
 ],
 "fuente": [
  "«Las 1.150 recetas definitivas», Martín Berasategui (Croquetas de jamón)"
 ]
},
{
 "id": "pulpo-a-feira",
 "titulo": "Pulpo á feira",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "pescados-y-mariscos",
 "tags": [
  "receta",
  "españa",
  "pescados-y-mariscos",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "El pulpo de las ferias y fiestas de Galicia, «polbo á feira»: cocido entero en agua, cortado con tijeras en bocados y servido sobre patata cocida, con aceite de oliva, sal gruesa y pimentón. En el resto de España se conoce como pulpo a la gallega.",
  "El pulpo hay que ablandarlo antes de cocerlo. Antiguamente se golpeaba; hoy se ablanda congelándolo, así que se parte de pulpo congelado y descongelado. Lo tradicional es servirlo en un plato redondo de madera."
 ],
 "ing": [
  {
   "cant": "850 g",
   "txt": "pulpo",
   "nota": "congelado y descongelado en la nevera; limpio"
  },
  {
   "cant": "330 g",
   "txt": "patata",
   "nota": "de carne firme, para cocer"
  },
  {
   "cant": "60 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "como máximo; para las patatas y para regar el pulpo"
  },
  {
   "cant": "5 g",
   "txt": "Pimentón dulce",
   "nota": "o un poco de pimentón picante, o mezcla de los dos"
  },
  {
   "cant": "",
   "txt": "sal gruesa",
   "nota": "para el agua y para servir"
  }
 ],
 "pasos": [
  {
   "t": "Limpiar",
   "min": "",
   "txt": "Si el pulpo no viene limpio, corta hasta la mitad el músculo que une los tentáculos con el interior de la cabeza y vacía la cabeza: la bolsa de tinta, las vísceras gelatinosas y el pico duro. Quita con un cuchillo la boca, los ojos y el cartílago de alrededor. Dale la vuelta a la cabeza y lávala bajo el grifo de agua fría, y lava bien el cuerpo y las ventosas."
  },
  {
   "t": "Cocer el pulpo",
   "min": "30–45 min",
   "txt": "Pon a hervir agua abundante, ligeramente salada, en una olla grande. Echa el pulpo y cuécelo tapado, a hervor suave, de 30 a 45 minutos, hasta que esté tierno. Para saberlo, corta con las tijeras un trozo de tentáculo y pruébalo: no tiene que estar gomoso."
  },
  {
   "t": "Patatas",
   "min": "",
   "txt": "Mientras, pela las patatas y cuécelas en agua hasta que estén tiernas. Córtalas en rodajas de 1 cm de grosor y repártelas en una fuente ancha y baja que pueda ir al horno. Riégalas con aceite y dales la vuelta para que se impregnen."
  },
  {
   "t": "Calentar las patatas",
   "min": "10 min",
   "txt": "Antes de servir, calienta la fuente de patatas unos 10 minutos en el horno, precalentado a 160 °C."
  },
  {
   "t": "Cortar",
   "min": "",
   "txt": "Saca el pulpo del agua. Si no se va a servir enseguida, déjalo entero, guarda el agua de cocción en la olla y, antes de servir, ponla a hervir de nuevo y sumerge el pulpo para calentarlo. Corta la cabeza con las tijeras y apártala: lo bueno son los tentáculos. Corta los tentáculos en bocados con las tijeras y repártelos sobre las patatas."
  },
  {
   "t": "Aliñar y servir",
   "min": "",
   "txt": "Riega con aceite de oliva generosamente, espolvorea sal gruesa y termina con el pimentón, dulce, picante o mezcla. Se sirve caliente."
  }
 ],
 "claves": [
  "La congelación es lo que ablanda el pulpo: fresco y sin congelar ni golpear, queda duro y gomoso.",
  "También es costumbre «asustarlo» antes de cocerlo: sumergirlo en el agua hirviendo 10 segundos y sacarlo, tres veces seguidas.",
  "El tiempo depende del tamaño: prueba un trozo de tentáculo a partir de los 30 minutos. Tierno, pero firme al morder.",
  "Descongela el pulpo en la nevera, no en la encimera, y cuécelo en cuanto esté descongelado.",
  "Lo que sobre, tapado a la nevera antes de 2 horas y para comer en 1–2 días.",
  "Alérgenos: es un molusco."
 ],
 "fuente": [
  "«The Food of Spain», Claudia Roden (Boiled octopus with potatoes, pulpo a la feria)"
 ]
},
{
 "id": "marmitako",
 "titulo": "Marmitako",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "pescados-y-mariscos",
 "tags": [
  "receta",
  "españa",
  "pescados-y-mariscos",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Guiso marinero vasco de patata con bonito o atún. La patata se cuece en un caldo corto hecho con las pieles y las espinas del propio pescado, sobre un fondo de pimientos, cebolleta, pimiento choricero y salsa de tomate. El pescado no se guisa: se saltea aparte, en dados y muy rápido, y se añade al final para que no se seque.",
  "Las raciones son una estimación: una patata grande y 100 g de pescado limpio por persona."
 ],
 "ing": [
  {
   "cant": "500 g",
   "txt": "pieles y espinas de atún o de bonito",
   "nota": "para el caldo; se piden en la pescadería al comprar el pescado"
  },
  {
   "cant": "30 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "para el caldo"
  },
  {
   "cant": "2 ×",
   "txt": "zanahoria",
   "nota": "en rodajas, para el caldo"
  },
  {
   "cant": "1 ×",
   "txt": "dientes de ajo",
   "nota": "pelado, para el caldo"
  },
  {
   "cant": "1 ×",
   "txt": "cebolla",
   "nota": "troceada, para el caldo"
  },
  {
   "cant": "1 ×",
   "txt": "puerro",
   "nota": "troceado, para el caldo"
  },
  {
   "cant": "",
   "txt": "agua",
   "nota": "abundante, para cubrir el caldo"
  },
  {
   "cant": "60 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "para el guiso"
  },
  {
   "cant": "1 ×",
   "txt": "pimiento morrón rojo",
   "nota": "picado"
  },
  {
   "cant": "2 ×",
   "txt": "pimientos verdes",
   "nota": "picados"
  },
  {
   "cant": "2 ×",
   "txt": "pimientos choriceros",
   "nota": "remojados en agua hasta que se ablanden; solo la pulpa, raspada con una cuchara"
  },
  {
   "cant": "1 ×",
   "txt": "cebolleta",
   "nota": "picada"
  },
  {
   "cant": "1 ×",
   "txt": "dientes de ajo",
   "nota": "picado, para el guiso"
  },
  {
   "cant": "4 ×",
   "txt": "patata",
   "nota": "grandes"
  },
  {
   "cant": "250 ml",
   "txt": "salsa de tomate",
   "nota": "una taza"
  },
  {
   "cant": "30 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "para saltear el pescado"
  },
  {
   "cant": "400 g",
   "txt": "atún o bonito",
   "nota": "limpio, en dados"
  },
  {
   "cant": "",
   "txt": "perejil",
   "nota": "picado"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "guindilla",
   "nota": "opcional: una punta, picada"
  }
 ],
 "pasos": [
  {
   "t": "Caldo",
   "min": "15 min",
   "txt": "En una cazuela, rehoga las pieles y las espinas en el aceite a fuego fuerte y añade la zanahoria, el ajo entero, la cebolla y el puerro. Cubre con agua abundante, sala ligeramente y deja hervir fuerte unos 15 minutos. Cuela y reserva el caldo."
  },
  {
   "t": "Fondo de verduras",
   "min": "5 min",
   "txt": "En la cazuela del guiso, rehoga a fuego suave en el aceite los pimientos rojo y verdes y la cebolleta, todo picado, durante 5 minutos. Si quieres que pique, añade aquí la punta de guindilla. Añade el ajo picado y dale unas vueltas."
  },
  {
   "t": "Patatas",
   "min": "",
   "txt": "Pela las patatas y cáscalas: clava el cuchillo y arranca cada trozo sin terminar el corte, para que suelten almidón y liguen el caldo. Rehógalas unos minutos en el fondo de verduras. Añade la pulpa de los pimientos choriceros y la salsa de tomate y rehoga unos minutos más."
  },
  {
   "t": "Guisar",
   "min": "",
   "txt": "Cubre las patatas con abundante caldo, sala y cuece a fuego lento hasta que la patata esté tierna."
  },
  {
   "t": "Saltear el pescado",
   "min": "",
   "txt": "Cuando la patata esté hecha, calienta mucho una sartén con el aceite. Sala los dados de atún o bonito y saltéalos muy rápido, lo justo para que se marquen por fuera y no se sequen."
  },
  {
   "t": "Juntar y servir",
   "min": "",
   "txt": "Vuelca el pescado sobre las patatas guisadas, rectifica de sal y espolvorea el perejil. Sirve enseguida: si se mantiene mucho tiempo al calor, el pescado se seca."
  }
 ],
 "claves": [
  "La patata cascada, no cortada: el almidón que suelta es lo que da cuerpo al caldo.",
  "El pescado entra al final: salteado aparte y a la cazuela justo antes de servir.",
  "El caldo de pieles y espinas hierve fuerte y poco tiempo; se cuela bien para que no queden espinas.",
  "Anisakis: si el pescado va a quedar rosado por dentro, congélalo antes. En casa, la AESAN recomienda −15 °C o menos al menos 4 días (contando 5 desde que entra en el congelador), o comprarlo ya congelado; comprueba que sigue así en aesan.gob.es. Sin congelación previa, que los dados queden hechos del todo: 60 °C en el centro durante 1 minuto.",
  "Histamina: el atún y el bonito mal refrigerados la producen, y la cocción no la destruye. Pescado muy fresco, siempre en frío hasta el momento de cocinarlo.",
  "La pulpa del pimiento choricero entra con la salsa de tomate y se rehoga con ella unos minutos antes de mojar con el caldo."
 ],
 "fuente": [
  "«Las 1.150 recetas definitivas», Martín Berasategui (Marmitako de atún/bonito)"
 ]
},
{
 "id": "merluza-en-salsa-verde",
 "titulo": "Merluza en salsa verde",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "pescados-y-mariscos",
 "tags": [
  "receta",
  "españa",
  "pescados-y-mariscos",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Lomos de merluza hechos a fuego muy suave en una salsa corta de aceite, ajo, una pizca de harina y caldo de pescado, con almejas abiertas en la misma cazuela y perejil picado al final. Es un plato de la cocina vasca: rápido, de pocos ingredientes, en el que manda el punto del pescado."
 ],
 "ing": [
  {
   "cant": "4 ×",
   "txt": "lomos de merluza",
   "nota": "sin espinas y con su piel; de unos 200 g cada uno"
  },
  {
   "cant": "3 ×",
   "txt": "dientes de ajo",
   "nota": "picados"
  },
  {
   "cant": "45 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "harina de trigo",
   "nota": "una pizca"
  },
  {
   "cant": "200 ml",
   "txt": "caldo de pescado",
   "nota": ""
  },
  {
   "cant": "20 ×",
   "txt": "almejas",
   "nota": "grandes, vivas y purgadas"
  },
  {
   "cant": "",
   "txt": "perejil",
   "nota": "picado"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  }
 ],
 "pasos": [
  {
   "t": "Base de la salsa",
   "min": "1 min",
   "txt": "En una cazuela ancha y baja, pon el aceite con el ajo picado, en frío, y calienta. Cuando el ajo empiece a bailar, añade la pizca de harina y rehógala unos segundos, sin que tome color. Añade el caldo de pescado y deja hervir 1 minuto."
  },
  {
   "t": "Merluza, piel arriba",
   "min": "5 min",
   "txt": "Sala los lomos y ponlos en la salsa con la piel hacia arriba. Tenlos a fuego muy suave durante 5 minutos."
  },
  {
   "t": "Dar la vuelta",
   "min": "2 min",
   "txt": "Da la vuelta a los lomos con una espátula, con cuidado de no romperlos, y déjalos otros 2 minutos, siempre a fuego suave."
  },
  {
   "t": "Almejas",
   "min": "",
   "txt": "Justo antes de retirar el pescado del fuego, añade las almejas y tapa la cazuela. Ve sacándolas a un plato según se abran, para que no se pasen. Cuando se haya abierto la última, vuelve a meterlas todas. Si alguna se resiste, tírala."
  },
  {
   "t": "Perejil y servir",
   "min": "",
   "txt": "Espolvorea el perejil picado y sirve enseguida, con la salsa por encima."
  }
 ],
 "claves": [
  "El fuego, muy suave todo el tiempo: la merluza se rompe y se seca si la salsa hierve fuerte.",
  "El ajo no tiene que dorarse ni la harina tomar color: la salsa debe quedar clara y verde.",
  "Las almejas, vivas: antes de cocinarlas, desecha las rotas y las que estén abiertas y no se cierren al tocarlas; después, las que no se abran.",
  "Anisakis: aquí la merluza va cocinada. Tiene que quedar opaca hasta el centro (60 °C al menos 1 minuto); como orientación de la AESAN, una pieza de unos 2,5 cm de grosor necesita unos 10 minutos en total, dándole la vuelta a los 5, así que con lomos gruesos hay que alargar el tiempo. Si se quiere dejar poco hecha, hay que congelarla antes: la AESAN recomienda −15 °C o menos al menos 4 días (contando 5 desde que entra en el congelador); comprueba que sigue así en aesan.gob.es.",
  "Alérgenos: pescado, moluscos y gluten (la harina)."
 ],
 "fuente": [
  "«Las 1.150 recetas definitivas», Martín Berasategui (Merluza en salsa verde con almejas)"
 ]
},
{
 "id": "bacalao-al-pil-pil",
 "titulo": "Bacalao al pil-pil",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "pescados-y-mariscos",
 "tags": [
  "receta",
  "españa",
  "pescados-y-mariscos",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Tajadas de bacalao desalado confitadas en aceite templado con ajo y guindilla, y una salsa amarilla y ligada que no lleva nada más: la gelatina que suelta el pescado emulsiona el aceite al mover la cazuela en vaivén. Primero se confitan los ajos, después el bacalao en ese mismo aceite, y al final se liga la salsa en otra cazuela añadiendo el aceite poco a poco.",
  "Se parte de bacalao ya desalado. Si es salado, hay que desalarlo antes: está explicado en la técnica «Desalar bacalao»."
 ],
 "ing": [
  {
   "cant": "4 ×",
   "txt": "bacalao desalado",
   "nota": "en tajadas de lomo con su piel, una por persona; muy bien secas con papel"
  },
  {
   "cant": "",
   "txt": "aceite de oliva",
   "nota": "suave; el necesario para cubrir las tajadas en la cazuela"
  },
  {
   "cant": "12 ×",
   "txt": "dientes de ajo",
   "nota": "pelados y enteros"
  },
  {
   "cant": "",
   "txt": "guindilla",
   "nota": "una punta de cayena"
  }
 ],
 "pasos": [
  {
   "t": "Desalar (si el bacalao es salado)",
   "min": "",
   "tec": "desalar-bacalao",
   "txt": "Si el bacalao es salado, desálalo antes siguiendo la técnica «Desalar bacalao» y pruébalo de sal antes de empezar. Si se compra ya desalado, este paso no hace falta."
  },
  {
   "t": "Secar el bacalao",
   "min": "",
   "txt": "Seca muy bien las tajadas con papel de cocina, por la carne y por la piel. Déjalas fuera de la nevera mientras se hacen los ajos."
  },
  {
   "t": "Confitar los ajos",
   "min": "45 min",
   "txt": "Elige una cazuela baja en la que quepan justas las cuatro tajadas. Pon el aceite, los dientes de ajo y la guindilla, y tenlo a fuego muy suave unos 45 minutos, hasta que los ajos estén tiernos y ligeramente dorados. Sácalos con una espumadera y resérvalos; el aceite se queda en la cazuela."
  },
  {
   "t": "Confitar el bacalao",
   "min": "10 min",
   "txt": "Deja que el aceite se temple. Mete las tajadas con la piel hacia arriba y cuécelas muy suavemente unos 10 minutos: el aceite no tiene que freír, solo borbotear de vez en cuando. Retira la cazuela del fuego."
  },
  {
   "t": "Cambiar de cazuela",
   "min": "",
   "txt": "Escurre el bacalao con cuidado y pásalo a otra cazuela igual, con solo una pizca del aceite que se ha usado. Guarda el resto del aceite, templado, en un cazo o una jarra."
  },
  {
   "t": "Ligar el pil-pil",
   "min": "",
   "txt": "Pon la cazuela a fuego suave y muévela en vaivén, sin parar, para que la gelatina del pescado ligue el aceite y empiece a formarse la salsa amarilla. Ve añadiendo el aceite templado poco a poco, sin dejar de mover, hasta tener la salsa. No tiene que quedar muy espesa."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Coloca los ajos confitados sobre las tajadas y sirve enseguida, en la misma cazuela o en platos calientes."
  }
 ],
 "claves": [
  "El bacalao, muy seco, y el aceite, templado: si el aceite está caliente, el pescado se fríe, no suelta su gelatina y la salsa no liga.",
  "La piel es la que más gelatina tiene. No se quita, y las tajadas van con la piel hacia arriba mientras se confitan.",
  "La salsa se liga con poco aceite al principio y añadiendo el resto poco a poco. Si se echa todo de golpe, no emulsiona.",
  "Se sirve en el momento: al recalentarla fuerte, la salsa se corta.",
  "El bacalao desalado aguanta poco: en la nevera, tapado, y cocinado en 1–2 días. Los ajos confitados que sobren no se guardan en aceite a temperatura ambiente: a la nevera y gastados en pocos días.",
  "Alérgenos: pescado."
 ],
 "fuente": [
  "«Las 1.150 recetas definitivas», Martín Berasategui (Bacalao al pilpil)"
 ]
},
{
 "id": "pollo-al-ajillo",
 "titulo": "Pollo al ajillo",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "carnes",
 "tags": [
  "receta",
  "españa",
  "carnes",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Pollo troceado, dorado en aceite de oliva y guisado con muchos dientes de ajo enteros, laurel, vino blanco y un poco de caldo. Los ajos, pelados y dorados despacio, quedan blandos, dulces y suaves, y se comen con el pollo; la salsa pide patatas o pan para mojar.",
  "Un pollo de 1,5 kg da para 4 raciones abundantes, o para 6 si hay más platos."
 ],
 "ing": [
  {
   "cant": "1 ×",
   "txt": "pollo",
   "nota": "de 1,5 kg; cortado en 6 trozos"
  },
  {
   "cant": "60 ml",
   "txt": "aceite de oliva",
   "nota": "4 cucharadas"
  },
  {
   "cant": "2 ×",
   "txt": "cabezas de ajo",
   "nota": "1 o 2, al gusto; los dientes pelados y enteros"
  },
  {
   "cant": "3 ×",
   "txt": "hojas de laurel",
   "nota": "mejor frescas"
  },
  {
   "cant": "250 ml",
   "txt": "Vino blanco seco",
   "nota": "o jerez seco"
  },
  {
   "cant": "250 ml",
   "txt": "caldo de pollo",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "Pimienta negra recién molida",
   "nota": ""
  }
 ],
 "pasos": [
  {
   "t": "Dorar el pollo",
   "min": "",
   "txt": "Calienta el aceite en una cazuela ancha de fondo grueso, o en una sartén grande. Pon los trozos de pollo en una sola capa (por tandas si no caben) y dóralos ligeramente por todos los lados a fuego medio. Salpimiéntalos y sácalos a un plato."
  },
  {
   "t": "Dorar los ajos",
   "min": "",
   "txt": "En el mismo aceite, a fuego bajo, fríe los dientes de ajo removiendo y dándoles la vuelta, hasta que estén apenas dorados. No deben oscurecerse."
  },
  {
   "t": "Guisar tapado",
   "min": "10 min",
   "txt": "Devuelve el pollo a la cazuela, añade el laurel y vierte el vino y el caldo. Lleva a ebullición, baja el fuego, tapa y cuece a fuego suave 10 minutos, dando la vuelta a los trozos."
  },
  {
   "t": "Terminar destapado",
   "min": "10–15 min",
   "txt": "Saca los trozos de pechuga cuando estén hechos. Sigue cociendo los muslos y contramuslos, ya sin tapa, otros 10–15 minutos, hasta que al cortarlos junto al hueso no quede carne rosada."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Devuelve la pechuga a la cazuela, caliéntala en la salsa y sirve con los ajos, con patatas o con pan."
  }
 ],
 "claves": [
  "Dorar en una sola capa y sin amontonar: si la cazuela se llena, el pollo cuece en su jugo y no coge color.",
  "Los ajos, a fuego bajo y solo hasta que cojan un dorado claro: el ajo quemado amarga toda la salsa.",
  "La pechuga se hace antes que el muslo. Sacarla en cuanto está hecha y devolverla al final evita que se seque.",
  "La forma más habitual es con los dientes de ajo sin pelar, que se retiran antes de servir. Pelados y enteros se deshacen en la boca y se comen.",
  "El pollo tiene que quedar hecho del todo: sin carne rosada junto al hueso y con los jugos claros; con termómetro, 75 °C en la parte más gruesa. El pollo crudo no se lava, y la tabla, el cuchillo y las manos se lavan con agua caliente y jabón después de tocarlo.",
  "Las sobras, a la nevera antes de dos horas y gastadas en 2–3 días, recalentadas hasta que hiervan."
 ],
 "fuente": [
  "«The Food of Spain», Claudia Roden (Garlic chicken, pollo al ajillo)"
 ]
},
{
 "id": "fabada-asturiana",
 "titulo": "Fabada asturiana",
 "sub": "",
 "sale": "6 raciones",
 "pais": "España",
 "tipo": "legumbres-y-tofu",
 "tags": [
  "receta",
  "españa",
  "legumbres-y-tofu",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Fabes guisadas muy despacio con su compango: chorizo, morcilla, lacón y panceta. Todo va a la olla a la vez, en frío, con el agua del remojo, un poco de cebolla, ajo, perejil, aceite y pimentón; el azafrán entra al final. Dos horas y media de fuego mínimo y una hora de reposo, que es cuando el caldo termina de trabarse.",
  "Hay que empezar la víspera: las fabes necesitan 8 horas de remojo. Si el lacón y la panceta son salados, se ponen en remojo dos días antes. Medio kilo de fabes da para unas 6 raciones; es una estimación."
 ],
 "ing": [
  {
   "cant": "500 g",
   "txt": "fabes",
   "nota": "secas; de la última cosecha si puede ser"
  },
  {
   "cant": "2000 ml",
   "txt": "agua",
   "nota": "mineral o blanda, para el remojo y la cocción; algo más, fría, por si hace falta durante el guiso"
  },
  {
   "cant": "¼ ×",
   "txt": "cebolla dulce",
   "nota": "en un trozo"
  },
  {
   "cant": "1 ×",
   "txt": "dientes de ajo",
   "nota": "pelado y entero"
  },
  {
   "cant": "1 ×",
   "txt": "ramo de perejil",
   "nota": "atado"
  },
  {
   "cant": "75 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": ""
  },
  {
   "cant": "150 g",
   "txt": "panceta de cerdo",
   "nota": "ya desalada, en un trozo"
  },
  {
   "cant": "100 g",
   "txt": "lacón",
   "nota": "ya desalado, en un trozo"
  },
  {
   "cant": "1 ×",
   "txt": "chorizo asturiano",
   "nota": "pequeño; ahumado, de guisar"
  },
  {
   "cant": "1 ×",
   "txt": "morcilla asturiana",
   "nota": "pequeña; ahumada"
  },
  {
   "cant": "4 g",
   "txt": "Pimentón dulce",
   "nota": "media cucharada"
  },
  {
   "cant": "",
   "txt": "Hebras de azafrán",
   "nota": "un pellizco"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": "al final: depende de lo que suelte el compango"
  }
 ],
 "pasos": [
  {
   "t": "Desalar el lacón y la panceta",
   "min": "48 h",
   "txt": "Si son salados, ponlos en un recipiente con agua fría abundante, en la nevera, durante dos días. Si se compran ya desalados, este paso no hace falta."
  },
  {
   "t": "Remojar las fabes",
   "min": "8 h",
   "txt": "Lava las fabes y ponlas en remojo en los 2 litros de agua durante 8 horas, en un sitio fresco o en la nevera. El agua no se tira: se guisa con ella."
  },
  {
   "t": "Montar la olla",
   "min": "",
   "txt": "En una olla ancha y baja (unos 34 cm) pon las fabes con su agua de remojo, la cebolla, el ajo, el perejil, el aceite, la panceta, el lacón, el chorizo, la morcilla y el pimentón. Todo en frío."
  },
  {
   "t": "Hervir y espumar",
   "min": "10 min",
   "txt": "Pon la olla a fuego fuerte hasta que rompa a hervir. Mantén un hervor franco unos 10 minutos y retira con una espumadera la espuma y las impurezas que suban."
  },
  {
   "t": "Guisar a fuego mínimo",
   "min": "2 h",
   "txt": "Baja el fuego al mínimo, sin que se pierda un hervor muy suave, y deja que se hagan lentamente 2 horas, sin remover con cuchara: mueve la olla por las asas de vez en cuando. Las fabes tienen que estar siempre cubiertas; si hace falta, añade agua fría poco a poco."
  },
  {
   "t": "Azafrán y sal",
   "min": "30 min",
   "txt": "Añade el azafrán, prueba y rectifica de sal. Guisa 30 minutos más. Las fabes tienen que quedar enteras y mantecosas por dentro; si aún están firmes, déjalas un rato más. Prueba otra vez la sal."
  },
  {
   "t": "Reposar y servir",
   "min": "1 h",
   "txt": "Retira el perejil, la cebolla y el ajo, y deja la fabada 1 hora en reposo, fuera del fuego. Corta el chorizo, la morcilla, el lacón y la panceta en trozos y sírvelos con las fabes, bien calientes."
  }
 ],
 "claves": [
  "Fuego mínimo y la olla quieta: con un hervor fuerte durante el guiso las fabes se despellejan y se rompen. Se mueve la olla, no se mete la cuchara.",
  "Las fabes, siempre cubiertas de líquido. El agua que se añade va fría y en poca cantidad.",
  "La sal, al final: el lacón, la panceta y los embutidos sueltan la suya y no se sabe cuánta hasta probar.",
  "El reposo cuenta como parte de la receta: el caldo se traba y el sabor se asienta. De un día para otro está mejor.",
  "Las alubias secas no se comen poco hechas: crudas o a medio cocer tienen una lectina que sienta mal y que solo se destruye con un hervor de verdad. Por eso la olla tiene que hervir con fuerza al principio antes de bajar el fuego, y las fabes quedar tiernas del todo.",
  "Las sobras, enfriadas pronto y a la nevera antes de dos horas; aguantan 2–3 días. Al recalentar, que vuelva a hervir, despacio y moviendo la olla."
 ],
 "fuente": [
  "«Las 1.150 recetas definitivas», Martín Berasategui (Fabada asturiana)"
 ]
},
{
 "id": "patatas-a-la-riojana",
 "titulo": "Patatas a la riojana",
 "sub": "",
 "sale": "4 raciones",
 "pais": "España",
 "tipo": "verduras",
 "tags": [
  "receta",
  "españa",
  "verduras",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Guiso de patatas con chorizo: un sofrito de cebolla y pimiento verde, ajo, laurel, pimentón y una guindilla, y las patatas cascadas, no cortadas, para que suelten almidón y engorden el caldo. Queda caldoso, de cuchara, con el color y el sabor del chorizo y un punto picante.",
  "Con 1 kg de patatas y dos chorizos sale un plato único para cuatro."
 ],
 "ing": [
  {
   "cant": "1000 g",
   "txt": "patata",
   "nota": "nueva"
  },
  {
   "cant": "2 ×",
   "txt": "chorizo",
   "nota": "de guisar; en rodajas"
  },
  {
   "cant": "1 ×",
   "txt": "cebolla",
   "nota": "picada"
  },
  {
   "cant": "1 ×",
   "txt": "pimiento verde",
   "nota": "picado"
  },
  {
   "cant": "2 ×",
   "txt": "dientes de ajo",
   "nota": "picados finos"
  },
  {
   "cant": "1 ×",
   "txt": "hojas de laurel",
   "nota": ""
  },
  {
   "cant": "1 ×",
   "txt": "guindilla",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "Pimentón dulce",
   "nota": "al gusto"
  },
  {
   "cant": "",
   "txt": "aceite de oliva virgen extra",
   "nota": "un poco, para el sofrito"
  },
  {
   "cant": "",
   "txt": "agua",
   "nota": "la justa para cubrir"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  }
 ],
 "pasos": [
  {
   "t": "Sofrito",
   "min": "",
   "txt": "Pica la cebolla y el pimiento verde y póchalos en una cazuela amplia con un poco de aceite, a fuego medio. Cuando estén un poco dorados, añade los ajos picados finos y el laurel. Sazona."
  },
  {
   "t": "Cascar las patatas",
   "min": "",
   "txt": "Pela las patatas y rómpelas en trozos de bocado: mete el cuchillo hasta la mitad y arranca el trozo girando la hoja, de forma que haga «clac». Corta los chorizos en rodajas."
  },
  {
   "t": "Guisar",
   "min": "40 min",
   "txt": "Añade las patatas y el chorizo al sofrito. Cubre con agua, pon un poco de sal, la guindilla y el pimentón, y deja cocer 40 minutos a fuego no muy vivo, hasta que la patata esté tierna y el caldo trabado."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Prueba de sal, retira el laurel y la guindilla y sirve caliente, en plato hondo."
  }
 ],
 "claves": [
  "La patata se casca, no se corta: la rotura irregular suelta almidón y es lo que espesa el caldo sin harina.",
  "El agua, solo hasta cubrir. Con demasiada queda una sopa; si al final está muy líquido, aplasta un par de trozos de patata contra la cazuela y dale un hervor.",
  "Fuego tranquilo: con un hervor fuerte la patata se deshace por fuera antes de hacerse por dentro.",
  "Poca sal al principio, porque el chorizo aporta la suya, y la guindilla entera, para poder retirarla.",
  "Las sobras, a la nevera antes de dos horas y gastadas en 2–3 días, recalentadas hasta que hiervan. Al día siguiente el caldo está más espeso: se aligera con un poco de agua."
 ],
 "fuente": [
  "«Gran recetario. Legumbres, verduras y hortalizas», Karlos Arguiñano (Patatas a la riojana)"
 ]
},
{
 "id": "cuscus-siete-verduras",
 "titulo": "Cuscús de siete verduras",
 "sub": "",
 "sale": "4 raciones",
 "pais": "Marruecos",
 "tipo": "carnes",
 "tags": [
  "receta",
  "marruecos",
  "carnes",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "El cuscús de los viernes en Marruecos: sémola hecha al vapor en dos tandas sobre el caldo en el que se cuecen el cordero, los garbanzos y las verduras. Las siete clásicas son zanahoria, calabacín, col, calabaza, nabo, habas y tomate (aquí va sin calabaza), pero se cambia según la temporada: berenjena, patata o boniato también valen. La sémola es la normal, fina o mediana, no la precocida; se moja, se cuece al vapor, se vuelve a mojar y se cuece otra vez, y así queda suelta y esponjosa. Se sirve en una fuente, con la sémola en montaña, la carne arriba, las verduras alrededor y el caldo aparte. Los garbanzos se ponen en remojo la víspera."
 ],
 "ing": [
  {
   "cant": "335 g",
   "txt": "sémola de cuscús",
   "nota": "fina o mediana; no precocida. La de tienda marroquí: la de supermercado casi siempre es precocida"
  },
  {
   "cant": "4 g",
   "txt": "sal",
   "nota": "para la sémola; y más para el caldo, al gusto"
  },
  {
   "cant": "40 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": "10 ml para la sémola y 30 ml para el caldo"
  },
  {
   "cant": "60 g",
   "txt": "mantequilla",
   "nota": "sin sal; 20 g derretida para la sémola y 40 g para el caldo"
  },
  {
   "cant": "65 g",
   "txt": "garbanzos secos",
   "nota": "en remojo desde la víspera, con una pizca de bicarbonato"
  },
  {
   "cant": "",
   "txt": "bicarbonato",
   "nota": "una pizca, para el remojo"
  },
  {
   "cant": "335 g",
   "txt": "cordero sin hueso",
   "nota": "cuello o carne del jarrete, en trozos grandes"
  },
  {
   "cant": "",
   "txt": "Hebras de azafrán",
   "nota": "un buen pellizco"
  },
  {
   "cant": "200 g",
   "txt": "cebolla",
   "nota": "en cuartos"
  },
  {
   "cant": "265 g",
   "txt": "tomate troceado en conserva",
   "nota": ""
  },
  {
   "cant": "1,5 g",
   "txt": "pimienta negra molida",
   "nota": "unos dos tercios de cucharadita"
  },
  {
   "cant": "1 ×",
   "txt": "col picuda",
   "nota": "pequeña; sin las hojas de fuera y en cuartos"
  },
  {
   "cant": "100 g",
   "txt": "zanahoria",
   "nota": "pequeñas y enteras, o en trozos largos"
  },
  {
   "cant": "100 g",
   "txt": "Calabacín",
   "nota": "pequeños y enteros, o en trozos largos"
  },
  {
   "cant": "100 g",
   "txt": "nabo",
   "nota": "pequeños y enteros, o en cuartos"
  },
  {
   "cant": "100 g",
   "txt": "habas",
   "nota": "congeladas, con su piel"
  },
  {
   "cant": "",
   "txt": "perejil",
   "nota": "unas ramas, picado fino"
  },
  {
   "cant": "",
   "txt": "cilantro",
   "nota": "unas ramas, picado fino"
  },
  {
   "cant": "35 g",
   "txt": "pasas sultanas",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "guindilla seca",
   "nota": "en copos, una pizca o al gusto"
  },
  {
   "cant": "",
   "txt": "harissa",
   "nota": "para servir, aparte"
  }
 ],
 "pasos": [
  {
   "t": "Remojo",
   "min": "12 h",
   "txt": "La víspera, pon los garbanzos en agua abundante con una pizca de bicarbonato. Si hace calor en la cocina, en la nevera."
  },
  {
   "t": "Mojar la sémola",
   "min": "",
   "txt": "Pon la sémola en una fuente ancha y baja. Disuelve los 4 g de sal en 105 ml de agua y ve rociando la sémola con la mano, poco a poco, mientras la peinas con los dedos para que absorba el agua por igual. Cuando se acabe el agua, añade 10 ml de aceite y mezcla, deshaciendo los grumos entre las manos. Pásala a la parte de arriba de la cuscusera, sin apretarla. La cuscusera es una olla de dos pisos: abajo hierve el caldo y arriba, en un recipiente con el fondo agujereado que encaja en la boca de la olla, se hace la sémola con el vapor que sube. Sin cuscusera: un colador metálico forrado con una gasa, que encaje bien en la boca de una olla honda y quede por encima del caldo, sin tocarlo. La sémola espera así mientras se hace el caldo."
  },
  {
   "t": "Caldo",
   "min": "45 min",
   "txt": "Escurre y enjuaga los garbanzos y ponlos en la parte de abajo de la cuscusera con el cordero, el azafrán, la cebolla, el tomate, 1 litro de agua, la pimienta y sal. Lleva a ebullición y cuece 45 minutos, o hasta que la carne y los garbanzos estén tiernos; si el caldo baja mucho, repón agua caliente. Añade entonces 30 ml de aceite y 40 g de mantequilla."
  },
  {
   "t": "Primer vapor",
   "min": "15 min",
   "txt": "Con el caldo hirviendo, encaja encima la parte de arriba con la sémola, tapa y deja que se haga al vapor 15 minutos."
  },
  {
   "t": "Trabajar la sémola",
   "min": "",
   "txt": "Retira la parte de arriba y tapa la olla para que la carne siga cociendo. Vuelca la sémola en la fuente y rocíala con otros 105 ml de agua, removiendo con una cuchara de madera porque quema. Cuando haya absorbido el agua y no queden grumos, mezcla 20 g de mantequilla derretida. Tapa la fuente y deja que se hinche mientras sigues."
  },
  {
   "t": "Col",
   "min": "15 min",
   "txt": "Echa la col al caldo y cuece 15 minutos."
  },
  {
   "t": "Verduras y segundo vapor",
   "min": "15 min",
   "txt": "Añade al caldo las zanahorias, los calabacines, los nabos, las habas, el perejil, el cilantro, las pasas y la guindilla. Devuelve la sémola a la parte de arriba, ponla sobre el caldo y déjala al vapor, esta vez sin tapar, 15 minutos o hasta que la carne y las verduras estén tiernas. Prueba el caldo de sal."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Amontona la sémola en una fuente grande y poco honda, en forma de pirámide, y aplana la punta. La carne va arriba y las verduras alrededor, apoyadas en los lados. El caldo, en una salsera, y la harissa aparte para quien lo quiera picante."
  }
 ],
 "claves": [
  "El agua se añade a la sémola en dos veces y poco a poco: primero en frío, antes del primer vapor, y otra vez en caliente, entre los dos vapores. Hay que deshacer todos los grumos cada vez.",
  "Dos vapores bastan para que quede esponjosa. La sémola precocida, que solo se hidrata con agua hirviendo, es más cómoda pero nunca queda igual de suelta.",
  "La parte de arriba no debe tocar el caldo: la sémola se hace con el vapor, no hervida.",
  "Las verduras entran por orden de dureza y no se pasan: tienen que llegar enteras a la fuente.",
  "Los garbanzos secos van siempre remojados y cocidos hasta que estén tiernos del todo; el bicarbonato del remojo acorta la cocción. Si después de los tiempos indicados siguen duros, alarga el caldo antes de echar las verduras.",
  "Las sobras, a la nevera en menos de 2 horas, con la sémola y el caldo por separado; se recalientan hasta que hiervan (el caldo) o humeen (la sémola, al vapor)."
 ],
 "fuente": [
  "«Feast: Food of the Islamic World», Anissa Helou (Couscous with Seven Vegetables / Kseksû bidawi)"
 ]
},
{
 "id": "harira",
 "titulo": "Harira",
 "sub": "",
 "sale": "4 raciones",
 "pais": "Marruecos",
 "tipo": "caldos-y-sopas",
 "tags": [
  "receta",
  "marruecos",
  "caldos-y-sopas",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Sopa marroquí de legumbres, con poca carne, pocas verduras y muchas hierbas y especias: garbanzos, lentejas, cordero o ternera, tomate, apio, jengibre, canela y azafrán. Lo que la distingue es el final: se liga con harina desleída en agua, que le da una textura aterciopelada, y se termina con limón, cilantro y perejil. Es la sopa con la que se rompe el ayuno cada tarde de Ramadán, servida con cuartos de limón y acompañada de dátiles y dulces de miel; fuera de esas fechas es cena de plato único. Los garbanzos se ponen en remojo la víspera."
 ],
 "ing": [
  {
   "cant": "80 g",
   "txt": "garbanzos secos",
   "nota": "en remojo desde la víspera"
  },
  {
   "cant": "180 g",
   "txt": "cordero sin hueso",
   "nota": "paletilla o cuello; o ternera. En dados de algo más de 1 cm"
  },
  {
   "cant": "1 ×",
   "txt": "hueso de caña",
   "nota": "opcional; lavado"
  },
  {
   "cant": "1 ×",
   "txt": "cebolla",
   "nota": "grande, picada gruesa"
  },
  {
   "cant": "60 g",
   "txt": "lentejas castellanas",
   "nota": "o pardinas; enjuagadas"
  },
  {
   "cant": "180 g",
   "txt": "tomate maduro",
   "nota": "pelado y picado"
  },
  {
   "cant": "2 ×",
   "txt": "apio",
   "nota": "tallos, en dados, con algunas hojas"
  },
  {
   "cant": "6 g",
   "txt": "concentrado de tomate",
   "nota": "una cucharadita colmada"
  },
  {
   "cant": "1 g",
   "txt": "pimienta negra molida",
   "nota": "media cucharadita escasa"
  },
  {
   "cant": "1 g",
   "txt": "jengibre molido",
   "nota": "media cucharadita escasa"
  },
  {
   "cant": "1 ×",
   "txt": "Rama de canela",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "Hebras de azafrán",
   "nota": "un pellizco; o media cucharadita escasa de cúrcuma"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "15 g",
   "txt": "harina de trigo",
   "nota": "2 cucharadas"
  },
  {
   "cant": "55 g",
   "txt": "fideos cabello de ángel",
   "nota": "opcional; rotos con la mano. O pasta pequeña de sopa, tipo lengua de pájaro"
  },
  {
   "cant": "2 ×",
   "txt": "limón",
   "nota": "el zumo de medio para la sopa y el resto en cuartos, para servir"
  },
  {
   "cant": "",
   "txt": "cilantro",
   "nota": "picado, unas 5 cucharadas"
  },
  {
   "cant": "",
   "txt": "perejil",
   "nota": "picado, unas 2 cucharadas"
  },
  {
   "cant": "",
   "txt": "dátiles",
   "nota": "opcional, para acompañar"
  }
 ],
 "pasos": [
  {
   "t": "Remojo",
   "min": "12 h",
   "txt": "La víspera, pon los garbanzos en agua abundante. Si hace calor en la cocina, en la nevera."
  },
  {
   "t": "Hueso",
   "min": "",
   "txt": "Si usas el hueso de caña, escáldalo unos minutos en agua hirviendo y tira esa agua."
  },
  {
   "t": "Carne y garbanzos",
   "min": "1 h",
   "txt": "Pon en una olla grande el hueso, la carne, la cebolla y los garbanzos escurridos. Cubre con 1,25 litros de agua y lleva a ebullición. Espuma y cuece tapado, a fuego suave, 1 hora. Si has puesto hueso, sácalo, vacía el tuétano con un cuchillo y echa el tuétano a la sopa; el hueso se tira."
  },
  {
   "t": "Lentejas y especias",
   "min": "15 min",
   "txt": "Añade las lentejas, el tomate, el apio, el concentrado de tomate, la pimienta, el jengibre, la canela y el azafrán. Cuece 15 minutos más, reponiendo agua si baja el nivel. La sal, cuando las lentejas empiecen a ablandarse."
  },
  {
   "t": "Ligazón",
   "min": "10 min",
   "txt": "Mientras, pon la harina en un cazo y añade 215 ml de agua fría, poco a poco y batiendo fuerte con una cuchara de madera para que no haga grumos. Ponlo a fuego medio y remueve sin parar hasta que espese; después déjalo cocer 10 minutos al mínimo, removiendo a menudo para que no se pegue."
  },
  {
   "t": "Ligar",
   "min": "",
   "txt": "Vierte la ligazón en la sopa, removiendo con energía, y cuece unos minutos hasta que la sopa quede ligera y cremosa."
  },
  {
   "t": "Pasta y hierbas",
   "min": "10 min",
   "txt": "Antes de echar la pasta, prueba los garbanzos y las lentejas: si aún están duros, sigue cociendo hasta que estén tiernos. Echa entonces los fideos, el zumo de medio limón, el cilantro y el perejil, y cuece unos 10 minutos más; si la pasta es cabello de ángel, que se hace en mucho menos, échala al final según el tiempo del paquete. Rectifica de sal."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Muy caliente, con cuartos de limón para exprimir en el plato y, si se quiere, dátiles."
  }
 ],
 "claves": [
  "La ligazón de harina se cuece aparte antes de echarla: así no sabe a harina cruda ni hace grumos. Se vierte despacio y removiendo.",
  "La sal entra cuando las lentejas ya empiezan a ablandarse, no al principio.",
  "La sopa se puede hacer con mucha antelación, pero la pasta se añade solo 10–15 minutos antes de servir: si espera en la sopa, se hincha y se deshace.",
  "Los garbanzos secos van siempre remojados y cocidos hasta que estén tiernos del todo; si son viejos o el agua es dura pueden necesitar más de la hora indicada. Alarga esa primera cocción antes de añadir las lentejas.",
  "Las sobras, a la nevera en menos de 2 horas y recalentadas hasta que hiervan. Al enfriarse espesa: se aligera con un poco de agua."
 ],
 "fuente": [
  "«Arabesque», Claudia Roden (Chickpea and Lentil Soup / Harira)"
 ]
},
{
 "id": "tajin-pollo-limon",
 "titulo": "Tajín de pollo con limón",
 "sub": "",
 "sale": "4 raciones",
 "pais": "Marruecos",
 "tipo": "carnes",
 "tags": [
  "receta",
  "marruecos",
  "carnes",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "El guiso de pollo más conocido de Marruecos: pollo troceado, cocido despacio con cebolla rallada, ajo, azafrán y jengibre, y terminado con piel de limón confitado en sal, aceitunas, cilantro y perejil. La salsa se reduce al final hasta quedar espesa y untuosa. Se hace en una cazuela ancha, donde quepan los trozos en una sola capa, y se come con pan. El limón confitado se compra hecho o se prepara en casa, pero tarda alrededor de un mes en estar listo."
 ],
 "ing": [
  {
   "cant": "45 ml",
   "txt": "aceite de oliva virgen extra",
   "nota": ""
  },
  {
   "cant": "2 ×",
   "txt": "cebolla",
   "nota": "rallada o picada muy fina"
  },
  {
   "cant": "3 ×",
   "txt": "dientes de ajo",
   "nota": "2 o 3, machacados"
  },
  {
   "cant": "",
   "txt": "Hebras de azafrán",
   "nota": "media cucharadita, machacadas; o azafrán molido"
  },
  {
   "cant": "",
   "txt": "jengibre molido",
   "nota": "entre un cuarto y media cucharadita"
  },
  {
   "cant": "1 ×",
   "txt": "pollo",
   "nota": "entero, cortado en 6 u 8 trozos"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "pimienta negra molida",
   "nota": ""
  },
  {
   "cant": "300 ml",
   "txt": "agua",
   "nota": "y algo más si se seca"
  },
  {
   "cant": "1 ×",
   "txt": "limón",
   "nota": "el zumo de medio"
  },
  {
   "cant": "",
   "txt": "cilantro",
   "nota": "picado, 2 cucharadas"
  },
  {
   "cant": "",
   "txt": "perejil",
   "nota": "picado, 2 cucharadas"
  },
  {
   "cant": "1 ×",
   "txt": "limón confitado en sal",
   "nota": "grande, o 2 pequeños; solo la piel. Se vende también como limón encurtido o en salmuera"
  },
  {
   "cant": "16 ×",
   "txt": "aceitunas verdes o moradas",
   "nota": "de 12 a 16; pueden ir con hueso"
  }
 ],
 "pasos": [
  {
   "t": "Limón y aceitunas",
   "min": "",
   "txt": "Saca la pulpa del limón confitado y tírala; enjuaga la piel bajo el grifo para quitarle la sal y córtala en cuartos o en tiras. Prueba las aceitunas: si están muy saladas, déjalas en agua hasta 1 hora, cambiándola dos veces."
  },
  {
   "t": "Sofrito",
   "min": "",
   "txt": "En una cazuela ancha o una sartén de fondo grueso donde quepa el pollo en una capa, calienta el aceite y rehoga la cebolla a fuego suave, removiendo, hasta que se ablande. Añade el ajo, el azafrán y el jengibre y mezcla."
  },
  {
   "t": "Pollo",
   "min": "15 min",
   "txt": "Pon los trozos de pollo, salpimienta y vierte los 300 ml de agua. Lleva a ebullición, baja el fuego y cuece tapado, a hervor suave, dándoles la vuelta varias veces y añadiendo un poco de agua si se seca. A los 15 minutos, saca las pechugas y resérvalas."
  },
  {
   "t": "Muslos",
   "min": "25 min",
   "txt": "Sigue cociendo el resto de los trozos, tapado, unos 25 minutos más. Comprueba que los muslos están hechos (el jugo sale transparente al pincharlos junto al hueso) y devuelve entonces las pechugas a la cazuela, con el jugo que hayan soltado."
  },
  {
   "t": "Final",
   "min": "5–10 min",
   "txt": "Añade a la salsa el zumo de medio limón, el cilantro, el perejil, la piel de limón confitado y las aceitunas. Cuece destapado de 5 a 10 minutos, hasta que la salsa reduzca y quede espesa y untuosa. Si queda demasiado líquido, saca el pollo, reduce la salsa sola y devuélvelo para calentarlo. Las pechugas, que salieron a los 15 minutos, tienen que acabar de hacerse en este rato: comprueba la más gruesa antes de servir."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "En una fuente, con la salsa, las aceitunas y la piel de limón por encima del pollo, y pan para mojar."
  }
 ],
 "claves": [
  "Las pechugas se hacen antes que los muslos: sacarlas a los 15 minutos y devolverlas al final evita que se sequen.",
  "La cebolla se ablanda sin dorarse, y es la que da cuerpo a la salsa al deshacerse.",
  "Del limón confitado se usa solo la piel, enjuagada. Con ella y las aceitunas el guiso ya lleva mucha sal: sala poco al principio y rectifica al final.",
  "La salsa tiene que acabar corta y espesa, no caldosa: se reduce destapada.",
  "El pollo tiene que quedar hecho por dentro: sin carne rosada junto al hueso y con el jugo transparente; con termómetro, 74 °C en el centro de la pieza más gruesa. Si los trozos son grandes, alarga la cocción.",
  "Limón confitado casero: limones sin encerar cortados en cuartos sin llegar a separarlos, rellenos de sal, apretados en un bote esterilizado y cubiertos del todo a los 3–4 días con zumo de limón; al menos un mes en sitio fresco."
 ],
 "fuente": [
  "«Arabesque», Claudia Roden (Tagine of Chicken with Preserved Lemon and Olives / Tagine djaj bi zaytoun wal hamid; y «About Preserved Lemons»)"
 ]
},
{
 "id": "falafel",
 "titulo": "Falafel",
 "sub": "",
 "sale": "4 raciones",
 "pais": "",
 "tipo": "legumbres-y-tofu",
 "tags": [
  "receta",
  "legumbres-y-tofu",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Bolas fritas de garbanzo seco, remojado y triturado en crudo con cebolla, ajo, perejil y cilantro, y sazonado con comino y cilantro molido. El garbanzo no se cuece antes, ni vale el cocido o de bote: se hace en la fritura, y por eso el falafel queda crujiente por fuera y ligero por dentro. Salen entre 30 y 40 piezas, según el tamaño. Se comen recién fritas, con pan de pita, salsa de tahini, verduras y encurtidos. Los garbanzos se ponen en remojo la víspera."
 ],
 "ing": [
  {
   "cant": "250 g",
   "txt": "garbanzos secos",
   "nota": "crudos: no valen cocidos ni de bote. En remojo desde la víspera y escurridos"
  },
  {
   "cant": "1 ×",
   "txt": "cebolla",
   "nota": "pelada y en trozos"
  },
  {
   "cant": "2 ×",
   "txt": "dientes de ajo",
   "nota": "pequeños"
  },
  {
   "cant": "",
   "txt": "perejil",
   "nota": "picado, 2 cucharadas"
  },
  {
   "cant": "",
   "txt": "cilantro",
   "nota": "picado, 2 cucharadas"
  },
  {
   "cant": "1 ×",
   "txt": "chile rojo o verde",
   "nota": "fresco; opcional"
  },
  {
   "cant": "2 g",
   "txt": "Comino molido",
   "nota": "1 cucharadita"
  },
  {
   "cant": "2 g",
   "txt": "cilantro molido",
   "nota": "1 cucharadita"
  },
  {
   "cant": "6 g",
   "txt": "sal",
   "nota": "1 cucharadita"
  },
  {
   "cant": "4 g",
   "txt": "levadura química",
   "nota": "1 cucharadita; es el polvo de hornear de repostería, no levadura de panadería. Se añade justo antes de freír"
  },
  {
   "cant": "",
   "txt": "aceite vegetal",
   "nota": "para freír, 5–7 cm de fondo"
  },
  {
   "cant": "",
   "txt": "pan de pita",
   "nota": "para servir"
  },
  {
   "cant": "",
   "txt": "salsa de tahini",
   "nota": "para servir; tahini batido con zumo de limón, yogur, agua y sal"
  },
  {
   "cant": "",
   "txt": "verduras y encurtidos",
   "nota": "para servir"
  }
 ],
 "pasos": [
  {
   "t": "Remojo",
   "min": "12 h",
   "txt": "La víspera, pon los garbanzos en agua abundante, que doblan de tamaño. En la nevera, porque después no se cuecen en agua. Escúrrelos bien."
  },
  {
   "t": "Triturar",
   "min": "",
   "txt": "Tritura en el robot la cebolla, el ajo, el perejil, el cilantro y el chile hasta que queden picados finos. Añade los garbanzos escurridos y sigue triturando, parando para bajar lo que se pega a las paredes, hasta tener una pasta gruesa que se una al apretarla: más granulosa que un hummus."
  },
  {
   "t": "Sazonar",
   "min": "",
   "txt": "Pasa la pasta a un bol y mezcla bien el comino, el cilantro molido y la sal. Si no se fríe enseguida, se guarda tapada en la nevera."
  },
  {
   "t": "Aceite",
   "min": "",
   "txt": "Pon 5–7 cm de aceite en un wok o en una olla honda, sin pasar de la mitad de su altura, y caliéntalo a fuego medio-alto hasta 180 °C. Sin termómetro: un pellizco de masa tiene que burbujear enseguida y subir a la superficie."
  },
  {
   "t": "Formar",
   "min": "",
   "txt": "Mientras se calienta, espolvorea la levadura química sobre la masa y mezcla bien. Forma las piezas con un molde de falafel o, a mano, en bolas del tamaño de una nuez, apenas aplastadas entre las palmas."
  },
  {
   "t": "Freír",
   "min": "5 min",
   "txt": "Echa las bolas al aceite de una en una y por tandas, sin llenarlo, y fríelas unos 5 minutos, hasta que tengan un dorado oscuro. Sácalas con una espumadera a papel de cocina."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Calientes, con pan de pita, salsa de tahini, verduras y encurtidos."
  }
 ],
 "claves": [
  "El garbanzo va remojado pero crudo. Con garbanzo cocido o de bote la masa queda húmeda y pastosa y se deshace en el aceite.",
  "La pasta, gruesa: si se tritura hasta dejarla fina, el falafel sale denso en vez de ligero.",
  "La levadura química entra en el último momento, justo antes de formar y freír.",
  "Aceite a 180 °C y pocas piezas cada vez, para que no baje la temperatura: más frío, absorben aceite y se rompen; más caliente, se queman por fuera con el centro crudo. La masa es legumbre cruda: no se prueba sin freír, y cada pieza tiene que quedar hecha hasta el centro; abre una de la primera tanda para comprobarlo.",
  "Con el aceite: recipiente hondo, lleno como mucho hasta la mitad; las piezas se dejan caer cerca de la superficie para no salpicar, y nunca se echa agua a un aceite que arde: se tapa y se apaga el fuego.",
  "La masa sin levadura aguanta un par de días en la nevera, o un par de meses congelada."
 ],
 "fuente": [
  "«The Palestinian Table», Reem Kassis (Falafel)"
 ]
},
{
 "id": "galette-de-patata",
 "titulo": "Galette de patata",
 "sub": "",
 "sale": "6 raciones",
 "pais": "",
 "tipo": "verduras",
 "tags": [
  "receta",
  "verduras",
  "propuesta"
 ],
 "uso": [],
 "intro": [
  "Torta de patata cortada en láminas casi transparentes, puestas en capas con mantequilla y tomillo y hecha al horno hasta que queda dorada por arriba y tierna por dentro. Se saca del molde y se corta en porciones. Es una guarnición: va bien con cordero.",
  "Tiene dos maneras, y el interruptor de arriba cambia la lista y los pasos: en láminas y al horno, o rallada y en sartén, que queda crujiente por las dos caras."
 ],
 "ing": [
  {
   "cant": "5 ×",
   "txt": "patata harinosa",
   "nota": "medianas"
  },
  {
   "cant": "90 g",
   "txt": "mantequilla",
   "nota": ""
  },
  {
   "cant": "4 ×",
   "txt": "tomillo fresco",
   "nota": "ramas; solo se usan las hojas"
  },
  {
   "cant": "",
   "txt": "sal",
   "nota": ""
  },
  {
   "cant": "",
   "txt": "pimienta negra molida",
   "nota": ""
  }
 ],
 "pasos": [
  {
   "t": "Horno",
   "min": "",
   "txt": "Enciende el horno a 200 °C."
  },
  {
   "t": "Cortar",
   "min": "",
   "txt": "Pela las patatas y córtalas en láminas muy finas, tanto que casi se vea a través de ellas. Con mandolina salen todas iguales: úsala con el protector puesto. Lo mejor es cortar y montar seguido. Solo si vas despacio, ve dejándolas en un bol con agua fría para que no se oscurezcan, y sécalas bien con un paño antes de montarlas."
  },
  {
   "t": "Molde",
   "min": "",
   "txt": "Derrite la mantequilla. Pinta con ella el fondo y las paredes de un molde redondo, o de uno rectangular de bizcocho. Fórralo con papel de horno, que se pega a la mantequilla, dejando que sobresalga por dos lados: servirá para sacar la torta."
  },
  {
   "t": "Capas",
   "min": "",
   "txt": "Cubre el fondo con una capa de láminas, píntala con mantequilla y échale sal, pimienta y unas hojas de tomillo. Sigue poniendo capas, con mantequilla, sal, pimienta y tomillo cada dos o tres, hasta acabar la patata. Vierte por encima la mantequilla que quede."
  },
  {
   "t": "Hornear",
   "min": "40–50 min",
   "txt": "Hornea de 40 a 50 minutos, hasta que la superficie esté dorada y una brocheta atraviese las capas sin ninguna resistencia."
  },
  {
   "t": "Servir",
   "min": "",
   "txt": "Déjala reposar unos minutos fuera del horno. Sácala tirando hacia arriba del papel por los dos lados que sobresalen, con cuidado, porque puede gotear mantequilla muy caliente, y córtala en seis porciones. Si se desmonta al cortarla, se vuelven a juntar las láminas."
  }
 ],
 "claves": [
  "El grosor de la lámina es lo que cuenta: muy fina y toda igual, para que todas se hagan a la vez y queden tiernas.",
  "Patata harinosa, que es la que mejor resultado da. Y mejor sin pasarla por agua: el agua se lleva parte del almidón de la superficie.",
  "La sal, la pimienta y el tomillo se reparten entre las capas, no solo por arriba: la patata del centro no coge sazón de otra manera.",
  "La brocheta manda más que el reloj: si encuentra resistencia en el centro, le falta horno aunque esté dorada."
 ],
 "fuente": [
  "«Tender», Nigel Slater (Potato cake with thyme)"
 ],
 "variantes": [
  {
   "id": "laminas",
   "n": "En láminas, al horno"
  },
  {
   "id": "rallada",
   "n": "Rallada, en sartén",
   "cambia": {
    "sale": "4 raciones",
    "intro": [
     "Torta fina de patata rallada en hebras, hecha en sartén con grasa de oca y ajo hasta que queda dorada y crujiente por las dos caras. Se sirve caliente, recién hecha, directamente de la sartén.",
     "Tiene dos maneras, y el interruptor de arriba cambia la lista y los pasos: en láminas y al horno, o rallada y en sartén."
    ],
    "ing": [
     {
      "cant": "500 g",
      "txt": "patata",
      "nota": "harinosa y seca, de las de freír"
     },
     {
      "cant": "40 g",
      "txt": "grasa de oca",
      "nota": "unas 3 cucharadas; también vale mantequilla"
     },
     {
      "cant": "4 ×",
      "txt": "dientes de ajo",
      "nota": "pelados"
     },
     {
      "cant": "",
      "txt": "sal",
      "nota": ""
     },
     {
      "cant": "",
      "txt": "sal en escamas",
      "nota": "para servir"
     }
    ],
    "pasos": [
     {
      "t": "Rallar",
      "min": "",
      "txt": "Pela las patatas y rállalas finas, en hebras del grosor de un hilo de lana de tejer. A mano se puede, pero con el disco de rallar medio-fino de un robot son unos segundos. Rállalas justo antes de cocinarlas, porque se oscurecen, y no las laves."
     },
     {
      "t": "A la sartén",
      "min": "",
      "txt": "Derrite la grasa en una sartén ancha y baja, antiadherente o de hierro bien curado, y echa la patata rallada, repartida en una capa uniforme. Échale un poco de sal. Aplasta los dientes de ajo y mételos entre las hebras, sin que toquen el fondo."
     },
     {
      "t": "Primera cara",
      "min": "15–20 min",
      "txt": "Hazla a fuego entre bajo y medio de 15 a 20 minutos, hasta que la cara de abajo esté dorada y crujiente. Mientras se hace, ve despegando los bordes con una espátula y metiéndola cada vez más por debajo, hasta que la torta se deslice suelta por la sartén."
     },
     {
      "t": "Vuelta",
      "min": "",
      "txt": "Si queda grasa suelta en la sartén, retírala antes. Pon encima un plato llano más ancho que la sartén, que aguante el calor, sujétalo con firmeza con un paño y da la vuelta a todo de un solo movimiento decidido, lejos del cuerpo. Desliza la torta de nuevo a la sartén y dora la otra cara al mismo fuego."
     },
     {
      "t": "Servir",
      "min": "",
      "txt": "Cuando esté bien dorada, échale una pizca de sal en escamas y sírvela enseguida, caliente y crujiente."
     }
    ],
    "claves": [
     "Fuego entre bajo y medio y sin prisa: con el fuego fuerte se quema por fuera antes de hacerse el centro.",
     "La patata, sin lavar: el almidón de la superficie es lo que une las hebras.",
     "No se le da la vuelta hasta que se mueve suelta por la sartén: si aún está pegada, se rompe.",
     "La vuelta es el momento de cuidado: la sartén lleva grasa muy caliente.",
     "Se come al momento: al enfriarse pierde el crujiente."
    ],
    "fuente": [
     "«Tender», Nigel Slater (A crisp cake of shredded potato)"
    ]
   }
  }
 ]
}
];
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
// Repaso del 28-dic-2026, receta por receta: `seg` son pares [texto que hay, texto que debe haber] sobre la receta entera (también sus maneras);
// `ingMas`, ingredientes que faltaban en la lista; `fuente` es el libro con el que se ha contrastado, y quita la marca de «por contrastar».
const REPASO = {
 "arroz-glutinoso": {
  "seg": [
   [
    "Vapor 12–15 minutos.",
    "Vapor 15 minutos (20 si el remojo ha sido de solo 4 horas)."
   ],
   [
    "y otros 10 minutos",
    "y otros 10–15 minutos"
   ]
  ],
  "fuente": [
   "«The Simple Art of Rice», JJ Johnson y Danica Novgorodoff (Laotian Sticky Rice)"
  ]
 },
 "khao-khua": {
  "seg": [
   [
    "Muélelo grueso",
    "Déjalo enfriar y muélelo grueso"
   ]
  ],
  "fuente": [
   "«The Science of Spice», Stuart Farrimond (Khao kua)"
  ]
 },
 "khao-khluk-kapi": {
  "seg": [
   [
    "(guardado como mucho 2 horas después de cocerlo; AESAN)",
    "(metido en la nevera antes de 2 horas desde que se coció; AESAN)"
   ]
  ]
 },
 "prik-pon": {
  "seg": [
   [
    "Deja la mitad gruesa, en el mortero.",
    "Machaca la mitad en el mortero y déjala gruesa, en copos."
   ]
  ]
 },
 "curry-verde-tailandes": {
  "seg": [
   [
    "Prueba la salsa antes de meter el pollo, que luego ya no hay vuelta atrás.",
    "La cantidad de pasta se decide antes de meter el pollo: la que se añada después ya no se fríe y sabe a cruda."
   ]
  ],
  "fuente": [
   "«Take One Fish», Josh Niland (Spanish mackerel green curry)",
   "«From Scratch», Michael Ruhlman (Thai Green Curry)"
  ]
 },
 "nam-tok-lengua": {
  "seg": [
   [
    "Pélala en caliente y enfríala.",
    "Pélala en caliente y enfríala en su líquido de cocción, en la nevera antes de 2 horas."
   ]
  ]
 },
 "nam-tok-jugoso-neng": {
  "seg": [
   [
    "El khao khua al final, y a la mesa enseguida.",
    "El khao khua, la cebolla morada y la menta al final, y a la mesa enseguida, con la judía larga cruda al lado."
   ]
  ]
 },
 "nam-tok-magret": {
  "seg": [
   [
    "; el atún, no",
    ""
   ]
  ]
 },
 "palometa-nigiri-aburi": {
  "seg": [
   [
    "El soplete solo tuesta la superficie: no basta: hace falta",
    "El soplete solo tuesta la superficie y no basta: hace falta"
   ]
  ],
  "fuente": [
   "«A Visual Guide to Sushi-Making at Home», Hiro Sone y Lissa Doumani (cómo cortar el pescado para nigiri, cómo formar el nigiri-zushi, soplete sobre la piel)",
   "AESAN: recomendaciones sobre anisakis",
   "Reglamento (CE) 853/2004, modificado por el Reglamento (UE) 1276/2011: congelación de pescado para consumo en crudo"
  ]
 },
 "tortilla-bacalao": {
  "seg": [
   [
    "Fuego fuerte y menos de dos minutos en total.",
    "Fuego fuerte y menos de dos minutos y medio en total."
   ],
   [
    "Hay cinco maneras con el interruptor de arriba. Dos propias: con cebolla, la clásica, dulce; y con ajetes, sin cebolla ni pimiento, más verde y con más bacalao. Y tres de cocineros, tal como las dan ellos, para comparar: cambian la verdura, cuánto bacalao lleva cada huevo, cómo se prepara el bacalao y si se le da la vuelta o se dobla. Muchas sidrerías pochan también un pimiento verde con la cebolla; esta va solo con cebolla.",
    "Hay cinco maneras en el interruptor de arriba: dos propias y tres de libro o de cocinero, tal como las dan ellos. La tabla «Comparar las 5 maneras» las pone lado a lado."
   ]
  ]
 },
 "anchoas-salazon": {
  "seg": [
   [
    "a -20 °C al menos 5 días",
    "a −15 °C o menos al menos 4 días"
   ],
   [
    "compra el bocarte ya congelado.",
    "compra el bocarte ya congelado. Descongélalo en la nevera antes de descabezarlo."
   ],
   [
    "Si es muy magro, la anchoa",
    "Si el bocarte es muy magro, la anchoa"
   ]
  ]
 },
 "cottage-pie-ternera-deshilachada": {
  "seg": [
   [
    "o otra grasa",
    "u otra grasa"
   ]
  ]
 },
 "lengua-sous-vide-glaseada": {
  "seg": [
   [
    "horas, en 1–2 días, y se recalienta",
    "horas; se come en 1–2 días y se recalienta"
   ]
  ]
 },
 "palometa-nigiri-yubiki": {
  "seg": [
   [
    "El agua hirviendo solo toca la piel: no basta: hace falta",
    "El agua hirviendo solo toca la piel y no basta: hace falta"
   ],
   [
    "se escalda la piel con agua hirviendo y se corta en hielo, para",
    "se escalda la piel con agua hirviendo y se enfría enseguida en agua con hielo, para"
   ]
  ],
  "ingMas": [
   {
    "cant": "",
    "txt": "sal fina",
    "nota": "un poco, para la piel antes de escaldar"
   }
  ]
 },
 "nukadoko": {
  "seg": [
   [
    "Entierra dentro el kombu, las guindillas y el ajo.",
    "Entierra dentro el kombu, las guindillas y el ajo, y lo opcional si lo usas: el jengibre, la piel de limón y la mostaza en polvo, esta bien mezclada con el salvado."
   ]
  ]
 },
 "picantones-rellenos": {
  "seg": [
   [
    "con termómetro hasta 72 °C",
    "con termómetro hasta 74 °C"
   ],
   [
    "debajo de la fuente absorben",
    "en la fuente, debajo de los picantones, absorben"
   ]
  ]
 },
 "salsa-macha": {
  "seg": [
   [
    "La salsa macha de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Es una versión triturada",
    "Es una versión triturada"
   ],
   [
    "con trozos, que Stupak conoció en Veracruz, y aguanta",
    "con trozos de Veracruz, y aguanta"
   ],
   [
    "Stupak dice que sabe como un cruce",
    "Sabe como un cruce"
   ],
   [
    "también sale, según él: hay",
    "también sale: hay"
   ]
  ],
  "fuente": [
   "«Tacos: Recipes and Provocations», Alex Stupak y Jordana Rothman (Salsa Macha)"
  ]
 },
 "salsa-gyudon": {
  "seg": [
   [
    "dashi como base líquida (3–4 veces)",
    "dashi como base líquida (2–3 veces la soja)"
   ]
  ]
 },
 "salsa-verde-asada": {
  "seg": [
   [
    "Es la «Roasted Salsa Verde» de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Él la prefiere a la cruda y a la hervida: asar",
    "Salsa verde de tomatillo asado, pasada a gramos. Entre la cruda, la hervida y la asada, el libro se queda con esta: asar"
   ]
  ],
  "fuente": [
   "«Tacos: Recipes and Provocations», Alex Stupak y Jordana Rothman (Roasted Salsa Verde)"
  ]
 },
 "salsa-verde-cruda": {
  "seg": [
   [
    "Es la «Raw Salsa Verde» de Alex Stupak en «Tacos: Recipes and Provocations», pasada a gramos. Mismas proporciones",
    "Salsa verde de tomatillo crudo, pasada a gramos. Mismas proporciones"
   ]
  ],
  "fuente": [
   "«Tacos: Recipes and Provocations», Alex Stupak y Jordana Rothman (Raw Salsa Verde)"
  ]
 },
 "salt-beef-brick-lane": {
  "seg": [
   [
    "el mismo curado que la pastrami",
    "el mismo curado que el pastrami"
   ],
   [
    "La pastrami neoyorquina clásica",
    "El pastrami neoyorquino clásico"
   ]
  ]
 },
 "sopa-palometa": {
  "seg": [
   [
    "gotas de usukuchi, y el caldo es solo agua, kombu y sake, para que sepa a pescado. Aquí",
    "gotas de usukuchi. Aquí"
   ]
  ]
 },
 "spaghetti-alle-vongole": {
  "seg": [
   [
    "en cuanto abran (pasarse las acartona).",
    "en cuanto abran (pasarse las acartona); las que no se abran, a la basura."
   ]
  ]
 },
 "tare-yakitori": {
  "seg": [
   [
    "vuelve a la brasa a que se lacree",
    "vuelve a la brasa a que se laquee"
   ],
   [
    "no se agarra al pollo y no lacrea",
    "no se agarra al pollo y no laquea"
   ]
  ]
 },
 "tofu-steak-tsuyu-ankake": {
  "seg": [
   [
    "Sin freidora, lo más cercano",
    "Sin freír en aceite, lo más cercano"
   ],
   [
    "hasta que napa la cuchara",
    "hasta que nape la cuchara"
   ]
  ]
 },
 "tsuyu-zaru-soba": {
  "seg": [
   [
    "Sirve el tsuyu frío con cebollín picado",
    "Sirve el tsuyu frío con la cebolleta picada"
   ],
   [
    "cebollín picado (negi)",
    "cebolleta picada (negi)"
   ]
  ]
 },
 "vinagre-frutas": {
  "seg": [
   [
    "todo a un tarro ancho, tapado",
    "la fruta, el agua y el azúcar (y la levadura, si la usas) a un tarro ancho, tapado"
   ]
  ]
 },
 "yemas-curadas-soja": {
  "seg": [
   [
    "sirve para dos o tres tandas más.",
    "sirve para dos o tres tandas más; si ha tenido yemas crudas, hiérvela antes de guardarla (mira las claves)."
   ]
  ]
 },
 "larb-khua": {
  "seg": [
   [
    "Pasos de elaboración propia, a partir de los ingredientes.",
    ""
   ]
  ]
 }
};
const repasar = r => { const t = REPASO[r.id]; if (!t) return r; let s = JSON.stringify(r);
  for (const [a, b] of t.seg || []) s = s.split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1));
  r = JSON.parse(s); if (Array.isArray(r.claves)) r.claves = r.claves.filter(Boolean); if (t.ingMas) r.ing.push(...t.ingMas); if (t.fuente) { r.fuente = t.fuente; delete r.porContrastar; } return r; };
export const recetas = [...BASE.filter(b => b.id.startsWith("b-r-") || (b.id.startsWith("b-t-") && /#receta\b/.test(b.texto))).map(trocear), ...PROPUESTAS].map(limpiar).map(repasar).sort(porTitulo);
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
