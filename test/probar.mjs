// node test/probar.mjs              → prueba la carpeta local (incluye la nube simulada)
// URL=https://… node test/probar.mjs → prueba la web publicada (y la redirección de la dirección vieja)
// WEBKIT=1 añade WebKit (el Safari del iPhone)
import { chromium, webkit } from "playwright-core";
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, "test/salida"); fs.mkdirSync(out, { recursive: true });
const MIME = { ".html": "text/html", ".json": "application/json", ".svg": "image/svg+xml", ".js": "text/javascript", ".png": "image/png" };
let URL_ = process.env.URL, srv, fallos = 0;
if (!URL_) { srv = http.createServer((q, s) => { let f = path.join(root, decodeURI(q.url.split("?")[0]).replace(/^\/cocina\//, "/")); if (f.endsWith("/")) f += "index.html";
  fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { "Content-Type": MIME[path.extname(f)] || "text/plain" }); s.end(d); }); }).listen(0); URL_ = `http://localhost:${srv.address().port}/cocina/`; }
const ok = (c, t) => { console.log((c ? "  ✓ " : "  ✗ ") + t); if (!c) fallos++; };
const { RECETAS: TH, PLATOS, REGIONES } = await import(path.join(root, "datos-tailandia.js"));
const { GENERALES } = await import(path.join(root, "recetas.js"));
const TODAS = [...GENERALES.map(r => ({ ...r, general: true })), ...TH];
const docs = p => p.evaluate(() => JSON.parse(localStorage.getItem("cocina-th-v1") || "[]"));
const ir = async (p, h) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(60); };
const sinDesborde = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const MIC = ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"];
const texto = (p, s) => p.textContent(s, { timeout: 3000 }).catch(e => (console.log("    [texto]", s, e.message.split("\n")[0]), ""));
const pesoDe = (p, nombre) => p.$$eval("#ing li", (ls, n) => ls.find(l => l.textContent.includes(n))?.querySelector(".peso")?.textContent || "", nombre);

ok(new Set(TODAS.map(r => r.id)).size === TODAS.length, `sin ids repetidos entre generales y Tailandia (${TODAS.length} recetas)`);

for (const [nom, mot] of [["Chromium", chromium], ["WebKit", webkit]].filter(x => process.env.WEBKIT || x[1] !== webkit)) {
  console.log(nom, URL_);
  const b = await mot.launch(mot === chromium ? { channel: "chromium", args: MIC } : {}), ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("dialog", d => { errs.push("diálogo " + d.message()); d.dismiss(); });
  ok((await p.goto(URL_)).status() === 200, "carga (200)");
  ok(await p.isVisible("#entrada") && !(await p.isVisible("#app")), "sin cuenta: primero la pantalla de entrada");
  await p.screenshot({ path: `${out}/${nom}-entrada.png` });
  await p.click("#sin-cuenta"); ok(await p.isVisible("#app") && !(await p.isVisible("#entrada")), "«Continuar sin entrar» abre la web");
  await p.reload(); ok(await p.isVisible("#app"), "en la misma visita no vuelve a salir");
  ok(JSON.stringify(await p.$$eval("nav a", x => x.map(y => y.textContent))) === '["Recetas","Tailandia","Notas","Intentos","Despensa"]', "pestañas: Recetas, Tailandia, Notas, Intentos, Despensa");
  ok(await p.getAttribute('nav a[href="#recetas"]', "aria-current") === "page", "al abrir: Recetas");
  ok(await p.textContent("header h1") === "Cocina" && (await p.title()) === "Cocina", "título «Cocina»");
  // Lista de recetas, filtros y buscador
  ok(await p.locator("#lista-recetas .rec").count() === TODAS.length, `Recetas: las ${TODAS.length}`);
  for (const cs of ["light", "dark"]) for (const w of [390, 1100]) { await p.emulateMedia({ colorScheme: cs }); await p.setViewportSize({ width: w, height: 844 }); await p.waitForTimeout(80);
    ok(await sinDesborde(p), `recetas ${cs} ${w}: sin desbordes`); await p.screenshot({ path: `${out}/${nom}-recetas-${cs}-${w}.png` }); }
  await p.emulateMedia({ colorScheme: "light" }); await p.setViewportSize({ width: 390, height: 844 });
  await p.fill("#buscar", "matcha"); ok(await p.locator("#lista-recetas .rec").count() === 1 && (await texto(p, "#lista-recetas")).includes("Chupito de matcha"), "buscar «matcha»: 1");
  await p.fill("#buscar", "LIMA"); ok(await p.locator("#lista-recetas .rec").count() > 3, "buscar sin distinguir mayúsculas («LIMA»)");
  await p.fill("#buscar", "zzzz"); ok((await texto(p, "#lista-recetas")).includes("Ninguna receta"), "sin resultados: lo dice");
  await p.fill("#buscar", "");
  await ir(p, "#recetas/tailandia"); ok(await p.locator("#lista-recetas .rec").count() === TH.length, `filtro Tailandia: ${TH.length}`);
  await ir(p, "#recetas/bebidas"); ok(await p.locator("#lista-recetas .rec").count() === GENERALES.filter(r => r.cat === "bebidas").length, "filtro Bebidas");
  const nSal = GENERALES.filter(r => r.cat === "salsas").length + TH.filter(r => r.region === "salsas").length;
  await ir(p, "#recetas/salsas"); ok(await p.locator("#lista-recetas .rec").count() === nSal, `filtro Salsas junta generales y tailandesas (${nSal})`);
  await ir(p, "#recetas/isan"); ok(await p.locator("#lista-recetas .rec").count() === TH.filter(r => r.region === "isan").length, "dirección vieja #recetas/isan sigue filtrando");
  // Escalar el matcha
  await ir(p, "#r/chupito-matcha"); await p.screenshot({ path: `${out}/${nom}-matcha.png`, fullPage: true });
  ok(await pesoDe(p, "Matcha") === "2,5 g" && await pesoDe(p, "limón") === "23–26 g" && await pesoDe(p, "cítrico") === "0,15 g", "matcha base: 2,5 g · limón 23–26 g · cítrico 0,15 g");
  ok(!(await pesoDe(p, "Sal")) && (await texto(p, "#ing")).includes("una pizca"), "la pizca de sal no se escala");
  await p.fill("#esc", "60"); ok(await pesoDe(p, "Matcha") === "1,5 g" && await pesoDe(p, "Agua a 75") === "30 g", "a 60 g: 1,5 g de matcha y 30 g de agua");
  await p.click('.escala [data-x="2"]'); ok(await p.inputValue("#esc") === "200" && await pesoDe(p, "Matcha") === "5 g" && await pesoDe(p, "limón") === "46–52 g" && await p.getAttribute('.escala [data-x="2"]', "aria-pressed") === "true", "×2: 200 g, 5 g de matcha, 46–52 g de limón");
  await p.click('.escala [data-x="1"]'); ok(await pesoDe(p, "Matcha") === "2,5 g", "×1 vuelve a la base");
  ok(await sinDesborde(p), "matcha sin desbordes");
  // Piezas que escalan y cantidades fijas (huevos onsen: 12 huevos, 6000 g de agua de baño fija)
  await ir(p, "#r/huevos-onsen"); ok(await pesoDe(p, "Huevos") === "12" && await pesoDe(p, "Agua para el baño") === "6000 g", "onsen base: 12 huevos y 6000 g de agua");
  await p.fill("#esc", "6"); ok(await pesoDe(p, "Huevos") === "6" && await pesoDe(p, "Agua para el baño") === "6000 g" && (await texto(p, "#ing")).includes("No se multiplica") && await pesoDe(p, "Dashi") === "50 g", "a 6 raciones: 6 huevos, el agua del baño no cambia, el tare sí");
  await p.fill("#esc", "5"); ok(await pesoDe(p, "Huevos") === "5", "5 raciones: 5 huevos");
  await p.fill("#esc", "12");
  // Tailandia
  await p.click('nav a[href="#tailandia"]'); await p.waitForTimeout(60);
  ok(await p.locator(".paso").count() === 6 && await p.getAttribute('nav a[href="#tailandia"]', "aria-current") === "page", "Tailandia: la ruta de 6 pasos");
  await p.screenshot({ path: `${out}/${nom}-tailandia.png`, fullPage: true });
  await ir(p, "#ruta"); ok(await p.locator(".paso").count() === 6, "dirección vieja #ruta lleva a la ruta");
  await p.click(".sec-th .chip.salsas"); await p.waitForTimeout(60);
  ok(await p.locator("#vista .rec").count() === TH.filter(r => r.region === "salsas").length && await p.getAttribute('nav a[href="#tailandia"]', "aria-current") === "page", "Salsas tailandesas dentro de Tailandia");
  for (const g of REGIONES) { await ir(p, "#region/" + g.id); const n = PLATOS[g.id] ? PLATOS[g.id].length : TH.filter(r => r.region === g.id).length;
    ok(await p.locator(PLATOS[g.id] ? ".plato" : ".rec").count() === n && await sinDesborde(p), `región ${g.nombre}: ${n} entradas`); }
  // Todas las recetas se abren
  let malas = [];
  for (const r of TODAS) { await ir(p, "#r/" + r.id); const t = r.general ? await texto(p, ".receta .cab h1") : await texto(p, ".receta .cab .th");
    if (t !== (r.general ? r.titulo : r.th) || !(await sinDesborde(p))) malas.push(r.id + "[" + t + "|" + (await p.evaluate(() => document.documentElement.scrollWidth)) + "]"); }
  ok(!malas.length, `las ${TODAS.length} recetas se abren, sin desbordes ${malas.join(" ")}`);
  // Intentos (tailandesa y general)
  await ir(p, "#r/jaew"); ok((await texto(p, ".meta")).includes("Sin probar") && await p.getAttribute('nav a[href="#tailandia"]', "aria-current") === "page", "jaew: sin probar, en Tailandia");
  await p.click("[data-a=nuevo]"); await p.waitForSelector("form.intento");
  await p.fill("#i-salio", "Salada <b>de más</b>"); await p.fill("#i-cambiar", "Menos salsa de pescado"); await p.click('.estrellas [data-n="4"]');
  await p.click("form.intento [type=submit]"); await p.waitForTimeout(80);
  let d = await docs(p); ok(d.length === 1 && d[0].receta === "jaew" && d[0].nota === 4, "guarda el intento con su nota");
  ok((await texto(p, ".int")).includes("<b>de más</b>"), "el texto se escapa");
  await p.click(".int a.btn"); await p.waitForSelector("form.intento"); await p.fill("#i-cambiar", "Menos salsa de pescado y más lima"); await p.click("form.intento [type=submit]"); await p.waitForTimeout(80);
  d = await docs(p); ok(d.length === 1 && d[0].cambiar.endsWith("más lima"), "editar no duplica");
  await p.click("[data-a=dominar]"); await p.waitForTimeout(50); ok((await texto(p, ".meta")).includes("Dominada"), "marcar como dominada");
  await ir(p, "#r/chupito-matcha"); await p.click("[data-a=nuevo]"); await p.waitForSelector("form.intento"); await p.fill("#i-salio", "Muy ácido con el cítrico"); await p.click("form.intento [type=submit]"); await p.waitForTimeout(80);
  ok((await texto(p, ".meta")).includes("1 intento"), "matcha: 1 intento");
  await p.click('nav a[href="#intentos"]'); await p.waitForTimeout(50);
  ok(await p.locator(".int").count() === 2 && (await texto(p, "#vista")).includes("Chupito de matcha") && (await texto(p, "#vista")).includes("Jaew"), "Intentos lista los dos con su receta");
  await p.click(".int [data-a=borrar]"); ok(await p.locator(".int").count() === 2, "una pulsación no borra"); await p.click(".int [data-a=borrar]"); await p.waitForTimeout(50);
  ok(await p.locator(".int").count() === 1, "la segunda borra");
  // Notas de texto
  await p.click('nav a[href="#notas"]'); await p.waitForTimeout(50); ok((await texto(p, "#vista")).includes("Aún no hay notas"), "Notas: vacío al principio");
  await ir(p, "#r/chupito-matcha"); await p.click('a[href="#notas/nueva/chupito-matcha"]'); await p.waitForSelector("form.nota");
  ok(await p.inputValue("#n-receta") === "chupito-matcha", "«Añadir una nota» desde la receta la deja enlazada");
  await p.click("form.nota [type=submit]"); ok((await texto(p, "#n-msg")).includes("Escribe algo"), "nota vacía: avisa y no guarda");
  await p.fill("#n-texto", "Probar con <i>yuzu</i> en vez de limón"); await p.click("form.nota [type=submit]"); await p.waitForTimeout(80);
  ok(p.url().endsWith("#r/chupito-matcha") && (await texto(p, ".receta")).includes("<i>yuzu</i>"), "la nota sale en la receta (texto escapado)");
  await p.click('nav a[href="#notas"]'); await p.waitForTimeout(50);
  ok(await p.locator(".int.nota").count() === 1 && (await texto(p, ".int.nota .f")).includes("Chupito de matcha") && (await texto(p, ".int.nota .est")) === "Nueva", "Notas: con su receta y estado «Nueva»");
  await p.click(".int.nota a.btn"); await p.waitForSelector("form.nota"); await p.fill("#n-texto", "Probar con yuzu"); await p.click("form.nota [type=submit]"); await p.waitForTimeout(80);
  d = (await docs(p)).filter(x => x.tipo === "nota"); ok(d.length === 1 && d[0].texto === "Probar con yuzu", "editar la nota no duplica");
  // Nota de audio (micrófono simulado: solo en Chromium)
  if (mot === chromium) {
    await ir(p, "#notas/nueva"); await p.waitForSelector("form.nota");
    await p.click("[data-a=grabar]"); await p.waitForSelector(".grabando"); await p.waitForTimeout(2300);
    ok(/0:0[12]/.test(await texto(p, "#g-tiempo")), "grabando: cuenta el tiempo");
    await p.screenshot({ path: `${out}/${nom}-grabando.png` });
    await p.click("[data-a=parar]"); await p.waitForSelector(".audio-listo audio");
    ok(await p.$eval(".audio-listo audio", a => a.src.startsWith("blob:")), "al parar: se puede escuchar antes de guardar");
    await p.screenshot({ path: `${out}/${nom}-audio-listo.png`, fullPage: true });
    await p.click("form.nota [type=submit]"); await p.waitForTimeout(300);
    d = (await docs(p)).filter(x => x.tipo === "nota" && x.audio); ok(d.length === 1 && d[0].audio.bytes > 1000 && d[0].audio.dur >= 2 && !d[0].texto, `nota solo de audio guardada (${d[0]?.audio?.bytes} bytes, ${d[0]?.audio?.mime})`);
    const enIDB = await p.evaluate(id => new Promise(ok => { const r = indexedDB.open("cocina-audios"); r.onsuccess = () => { const g = r.result.transaction("audios").objectStore("audios").get(id); g.onsuccess = () => ok(g.result?.buf?.byteLength || 0); }; }), d[0].id);
    ok(enIDB === d[0].audio.bytes, "el audio está en este navegador (IndexedDB)");
    ok((await p.evaluate(() => localStorage.getItem("cocina-app-audio-pend"))).includes(d[0].id), "sin cuenta: queda pendiente de subir");
    await p.reload(); await p.waitForSelector(".int.nota [data-a=escuchar]"); await p.click(".int.nota [data-a=escuchar]"); await p.waitForSelector(".int.nota audio");
    ok(await p.$eval(".int.nota audio", a => a.src.startsWith("blob:")), "tras recargar, «Escuchar» lo reproduce");
    ok((await texto(p, "#vista")).includes("sin transcribir"), "marca que el audio está sin transcribir");
    await p.screenshot({ path: `${out}/${nom}-notas.png`, fullPage: true });
    const id = d[0].id; await p.click(`.int.nota[data-id="${id}"] [data-a=borrar]`); await p.click(`.int.nota[data-id="${id}"] [data-a=borrar]`); await p.waitForTimeout(150);
    const queda = await p.evaluate(id => new Promise(ok => { const r = indexedDB.open("cocina-audios"); r.onsuccess = () => { const g = r.result.transaction("audios").objectStore("audios").get(id); g.onsuccess = () => ok(!!g.result); }; }), id);
    ok(!queda && !(await docs(p)).some(x => x.id === id), "borrar la nota borra también su audio");
  }
  // Despensa
  await p.click('nav a[href="#despensa"]'); await p.waitForTimeout(50); ok(await p.locator(".desp li").count() > 15 && await p.locator(".duda").count() >= 3 && await sinDesborde(p), "despensa con lo dudoso marcado");
  ok(!errs.length, "sin errores de JS " + errs.join(" | "));
  await b.close();
}

// La dirección vieja de la web tailandesa redirige (solo contra la web publicada)
if (process.env.URL?.includes("github.io")) {
  const b = await chromium.launch({ channel: "chromium" }), p = await b.newPage();
  await p.goto("https://iaadileli.github.io/cocina-tailandesa/#r/jaew"); await p.waitForURL("**/cocina/#r/jaew", { timeout: 10000 }).catch(() => {});
  ok(p.url() === "https://iaadileli.github.io/cocina/#r/jaew", "la dirección vieja lleva a la receta en /cocina/ " + p.url());
  await b.close();
}

if (!process.env.URL) { console.log("Nube (simulada)"); const b = await chromium.launch({ channel: "chromium", args: MIC }), nube = new Map(), falso = fs.readFileSync(path.join(root, "test/firebase-falso.js"), "utf8");
  const abrir = async () => { const c = await b.newContext({ viewport: { width: 390, height: 844 } }); await c.route("**/vendor/firebase.js", r => r.fulfill({ contentType: "text/javascript", body: falso }));
    const p = await c.newPage(); p.on("pageerror", e => ok(false, "error JS " + e.message));
    await p.exposeFunction("__nubeLeer", ruta => [...nube].filter(([k]) => k.startsWith(ruta + "/")).map(([, v]) => v));
    await p.exposeFunction("__nubeEscribir", (ruta, d) => { nube.set(ruta, d); }); await p.exposeFunction("__nubeBorrar", ruta => { nube.delete(ruta); }); await p.goto(URL_); return p; };
  const A = await abrir(); await A.click("#entrada [data-nube=entrar]"); await A.waitForTimeout(400);
  ok(await A.isVisible("#app") && (await A.textContent(".cuenta")).includes("adil@gmail.com"), "A: entra y se ve la cuenta");
  await ir(A, "#r/som-tum/nuevo"); await A.fill("#i-salio", "Desde el móvil"); await A.click("form.intento [type=submit]"); await A.waitForTimeout(600);
  ok([...nube.keys()].some(k => k.startsWith("users/adil/intentos/")), "A: el intento sube a users/adil/intentos");
  await ir(A, "#notas/nueva"); await A.fill("#n-texto", "Nota con audio"); await A.click("[data-a=grabar]"); await A.waitForSelector(".grabando"); await A.waitForTimeout(1500);
  await A.click("[data-a=parar]"); await A.waitForSelector(".audio-listo audio"); await A.click("form.nota [type=submit]"); await A.waitForTimeout(800);
  const nota = [...nube.values()].find(v => v.tipo === "nota"), trozo = nota && nube.get(`users/adil/audios/${nota.id}_0`);
  ok(!!nota && !!trozo && trozo.n === 1 && trozo.datos?.b64?.length > 1000, "A: la nota sube y su audio también (users/adil/audios)");
  ok(!(await A.evaluate(() => localStorage.getItem("cocina-app-audio-pend") || "")).includes(nota?.id), "A: ya no queda pendiente");
  const B = await abrir(); await B.click("#entrada [data-nube=entrar]"); await B.waitForTimeout(700); await ir(B, "#notas");
  ok((await B.textContent("#vista")).includes("Nota con audio"), "B: la nota llega al otro dispositivo");
  await B.click(".int.nota [data-a=escuchar]"); await B.waitForSelector(".int.nota audio", { timeout: 3000 }).catch(() => {});
  ok(await B.$eval(".int.nota audio", a => a.src.startsWith("blob:")).catch(() => false), "B: el audio se trae de la cuenta y suena");
  await ir(B, "#intentos"); ok((await B.textContent("#vista")).includes("Desde el móvil"), "B: el intento llega");
  await ir(B, "#notas"); await B.locator(".int.nota [data-a=borrar]").click(); await B.locator(".int.nota [data-a=borrar]").click(); await B.waitForTimeout(700);
  ok(!nube.has(`users/adil/audios/${nota?.id}_0`), "borrar la nota en B borra su audio de la cuenta");
  await ir(A, "#notas"); await A.waitForTimeout(500); ok(!(await A.textContent("#vista")).includes("Nota con audio"), "y desaparece en A");
  await b.close(); }
srv?.close(); console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo bien"); process.exit(fallos ? 1 : 0);
