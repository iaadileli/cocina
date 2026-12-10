// node test/probar.mjs              → prueba la carpeta local (incluye la nube simulada con dos dispositivos)
// URL=https://… node test/probar.mjs → prueba la web publicada
// WEBKIT=1 añade WebKit (el Safari del iPhone)
import { chromium, webkit } from "playwright-core";
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, "test/salida"); fs.mkdirSync(out, { recursive: true });
const MIME = { ".html": "text/html", ".json": "application/json", ".svg": "image/svg+xml", ".js": "text/javascript", ".png": "image/png" };
let URL_ = process.env.URL, srv, fallos = 0;
if (!URL_) { srv = http.createServer((q, s) => { let f = path.join(root, decodeURI(q.url.split("?")[0]).replace(/^\/cocina\//, "/")); if (f.endsWith("/")) f += "index.html";
  fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { "Content-Type": MIME[path.extname(f)] || "text/plain" }); s.end(d); }); }).listen(0); URL_ = `http://localhost:${srv.address().port}/cocina/`; }
const ok = (c, t) => { console.log((c ? "  ✓ " : "  ✗ ") + t); if (!c) fallos++; };
const { BASE } = await import(path.join(root, "paginas-base.js"));
const docs = p => p.evaluate(() => JSON.parse(localStorage.getItem("cuaderno-v1") || "[]"));
const ir = async (p, h) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(80); };
const sinDesborde = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const MIC = ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"];
const texto = (p, s) => p.textContent(s, { timeout: 3000 }).catch(e => (console.log("    [texto]", s, e.message.split("\n")[0]), ""));
// una foto de prueba (PNG 2400×1200 pintado en el navegador) para el selector de fotos
const fotoPNG = async p => Buffer.from(await p.evaluate(() => { const c = document.createElement("canvas"); c.width = 2400; c.height = 1200; const x = c.getContext("2d"); x.fillStyle = "#c63"; x.fillRect(0, 0, 2400, 1200); x.fillStyle = "#fff"; x.fillRect(200, 200, 800, 400); return c.toDataURL("image/png").split(",")[1]; }), "base64");

ok(new Set(BASE.map(b => b.id)).size === BASE.length && BASE.length > 300, `páginas de antes: ${BASE.length}, sin ids repetidos`);
ok(BASE.every(b => /^\d{4}-\d{2}-\d{2}$/.test(b.fecha) && b.texto.trim()), "todas con fecha y texto");

for (const [nom, mot] of [["Chromium", chromium], ["WebKit", webkit]].filter(x => process.env.WEBKIT || x[1] !== webkit)) {
  console.log(nom, URL_);
  const b = await mot.launch(mot === chromium ? { channel: "chromium", args: MIC } : {}), ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("dialog", d => { errs.push("diálogo " + d.message()); d.dismiss(); });
  // datos de la web anterior en este navegador: deben pasar a páginas
  await p.goto(URL_ + "manifest.json");
  await p.evaluate(() => { localStorage.setItem("cocina-th-v1", JSON.stringify([
    { id: "n-viejo", tipo: "nota", fecha: "2026-11-30", texto: "Nota vieja del jaew", receta: "jaew", estado: "", creado: 5 },
    { id: "i-viejo", tipo: "intento", receta: "salt-beef-brick-lane", fecha: "2026-11-29", nota: 4, salio: "Muy tierno", cambiar: "Menos sal", creado: 6 }])); });
  ok((await p.goto(URL_)).status() === 200, "carga (200)");
  ok(await p.isVisible("#entrada") && !(await p.isVisible("#app")), "sin cuenta: primero la pantalla de entrada");
  await p.screenshot({ path: `${out}/${nom}-entrada.png` });
  await p.click("#sin-cuenta"); ok(await p.isVisible("#app"), "«Continuar sin entrar» abre el cuaderno");
  await p.reload(); ok(await p.isVisible("#app"), "en la misma visita no vuelve a salir");
  ok((await p.title()) === "Cuaderno de cocina", "título «Cuaderno de cocina»");
  // Lo primero: la hoja para escribir
  ok(await p.isVisible("form.hoja #h-texto") && (await texto(p, ".hoja-dia")).length > 5, "arriba, la hoja de hoy con su fecha");
  let d = await docs(p);
  ok(d.some(x => x.id === "n-viejo" && x.texto.includes("Nota vieja del jaew") && x.texto.includes("(sobre: Salsa jaew")) || d.some(x => x.id === "n-viejo" && x.texto.includes("Nota vieja")), "la nota de la web anterior pasa a página");
  ok(d.some(x => x.id === "i-viejo" && x.texto.includes("Muy tierno") && x.texto.includes("Salt beef") && x.texto.includes("#lo-hice")), "el intento de la web anterior pasa a página");
  ok(await p.locator("#diario .pag").count() === 30 && await p.isVisible("#mas"), "el diario enseña 30 páginas y luego «Más páginas»");
  await p.screenshot({ path: `${out}/${nom}-inicio.png` });
  await p.screenshot({ path: `${out}/${nom}-inicio-largo.png`, fullPage: true });
  ok(await sinDesborde(p), "inicio sin desbordes a 390");
  // Escribir una página
  await p.click("form.hoja [type=submit]"); ok((await texto(p, "#h-msg")).includes("Escribe algo"), "vacía: avisa y no guarda");
  await p.fill("#h-texto", "Cena mexicana del miércoles: <b>cochinita</b> pibil\n- achiote\n- naranja agria\n#mexicana #idea");
  ok(JSON.parse(await p.evaluate(() => localStorage.getItem("cuaderno-borrador"))).includes("cochinita"), "lo que escribes se guarda como borrador al momento");
  await p.reload(); ok((await p.inputValue("#h-texto")).includes("cochinita"), "tras recargar, el borrador sigue ahí");
  await p.click("form.hoja [type=submit]"); await p.waitForTimeout(150);
  d = await docs(p); const mia = d.find(x => x.texto.includes("cochinita"));
  ok(!!mia && mia.fecha === new Date().toISOString().slice(0, 10).replace(/./g, (c, i) => c) && mia.id.startsWith("p-"), "guarda la página con la fecha de hoy");
  ok((await p.inputValue("#h-texto")) === "" && !(await p.evaluate(() => localStorage.getItem("cuaderno-borrador"))), "la hoja se queda en blanco y el borrador se borra");
  const prim = p.locator("#diario .pag").first();
  ok((await prim.textContent()).includes("Cena mexicana") && (await texto(p, "#diario .dia")) === "Hoy", "sale la primera, bajo «Hoy»");
  ok(await prim.locator(".texto li").count() === 2 && await prim.locator("a.tag").count() === 2 && (await prim.innerHTML()).includes("&lt;b&gt;cochinita"), "lista, #etiquetas como enlaces y el texto escapado");
  // Etiquetas rápidas
  ok((await p.$$eval(".chips .chip", c => c.map(x => x.textContent))).includes("#mexicana"), "tus etiquetas salen para tocarlas");
  await p.fill("#h-texto", "Dudas: ¿el achiote se tuesta?"); await p.click('.chips [data-t="#duda"]');
  ok((await p.inputValue("#h-texto")).endsWith("#duda "), "tocar una etiqueta la añade al texto");
  await p.keyboard.press(process.platform === "darwin" ? "Meta+Enter" : "Control+Enter"); await p.waitForTimeout(150);
  ok((await docs(p)).some(x => x.texto.includes("achiote se tuesta")), "⌘/Ctrl+Enter guarda");
  // Buscar
  await p.click("#b-buscar"); ok(await p.isVisible("#q"), "la lupa abre el buscador");
  await p.fill("#q", "mexicana"); await p.waitForTimeout(100);
  ok(await p.locator("#diario .pag").count() === 1 && (await texto(p, "#n-res")).includes("1 página") && await p.locator("#diario mark").count() >= 1 && !(await p.isVisible("form.hoja")), "buscar «mexicana»: 1 página, resaltada, sin la hoja");
  await p.fill("#q", "ACHIOTE"); await p.waitForTimeout(100); ok(await p.locator("#diario .pag").count() === 2, "sin distinguir mayúsculas: «ACHIOTE» → 2");
  await p.fill("#q", "jengibre"); await p.waitForTimeout(100); const nJ = await p.locator("#diario .pag").count();
  ok(nJ > 3, `encuentra también en lo de antes: «jengibre» → ${nJ}`);
  await p.fill("#q", "salsa de pescado"); await p.waitForTimeout(100); ok(await p.locator("#diario .pag").count() > 3, "varias palabras");
  await p.fill("#q", "cancion"); await p.waitForTimeout(100); ok((await texto(p, "#diario")).includes("Nada en el cuaderno"), "sin resultados: lo dice");
  await p.fill("#q", "japon"); await p.waitForTimeout(100); ok(await p.locator("#diario .pag").count() > 10, "sin tildes: «japon» encuentra «Japón»");
  await p.screenshot({ path: `${out}/${nom}-buscar.png` });
  await p.fill("#q", ""); await p.waitForTimeout(100); ok(await p.isVisible("form.hoja"), "al vaciar la búsqueda vuelve la hoja");
  // Etiqueta → búsqueda
  await p.locator('#diario a.tag', { hasText: "#mexicana" }).first().click(); await p.waitForTimeout(120);
  ok(p.url().includes("#buscar/") && await p.inputValue("#q") === "#mexicana" && await p.locator("#diario .pag").count() === 1, "tocar #mexicana busca esa etiqueta");
  await p.click("#b-buscar"); await p.waitForTimeout(100); ok(await p.isVisible("form.hoja") && !(await p.isVisible("#q")), "cerrar la lupa vuelve al cuaderno");
  // Índice
  await p.click('a[href="#indice"]'); await p.waitForTimeout(100);
  ok((await texto(p, "#vista")).includes("Lo tuyo") && await p.locator(".indice a", { hasText: "mexicana" }).count() === 2, "índice: «Lo tuyo» y la lista completa");
  await p.screenshot({ path: `${out}/${nom}-indice.png`, fullPage: true });
  await p.locator(".indice a", { hasText: "tailandia" }).first().click(); await p.waitForTimeout(120);
  ok(await p.locator("#diario .pag").count() === 30 && await p.isVisible("#mas"), "del índice a #tailandia (muchas: de 30 en 30)");
  await p.click("#mas button"); await p.waitForTimeout(150); ok(await p.locator("#diario .pag").count() > 30, "«Más páginas» añade");
  await p.click("#b-buscar"); await p.waitForTimeout(80);
  // Página larga de antes: abrir, editar, borrar
  await ir(p, "#p/b-r-salt-beef-brick-lane");
  ok((await texto(p, ".pag.abierta h3")) === "Salt beef estilo Brick Lane" && await p.locator(".pag.abierta .texto li").count() > 10, "abrir una receta de antes: título y lista de ingredientes");
  ok((await texto(p, ".fecha-pag")).includes("pasada a limpio"), "marcada como pasada a limpio");
  await p.screenshot({ path: `${out}/${nom}-receta.png`, fullPage: true });
  ok(await sinDesborde(p), "receta sin desbordes");
  await p.click('a[href^="#editar/"]'); await p.waitForSelector("form.hoja.editando");
  ok((await p.inputValue("#h-texto")).startsWith("# Salt beef"), "editar: el texto completo en la hoja");
  await p.fill("#h-texto", (await p.inputValue("#h-texto")) + "\n\nLo hice el 8-dic: 5 días de salmuera bastan. #lo-hice");
  await p.click("form.hoja [type=submit]"); await p.waitForTimeout(150);
  ok(p.url().endsWith("#p/b-r-salt-beef-brick-lane") && (await texto(p, ".pag.abierta")).includes("5 días de salmuera"), "guardar vuelve a la página, con el cambio");
  d = await docs(p); ok(d.filter(x => x.id === "b-r-salt-beef-brick-lane").length === 1 && d.find(x => x.id === "b-r-salt-beef-brick-lane").fecha === "2026-08-28", "la editada es tuya (mismo id, misma fecha)");
  await p.click("[data-a=borrar]"); ok(await p.isVisible(".pag.abierta"), "una pulsación no borra");
  await p.click("[data-a=borrar]"); await p.waitForTimeout(120);
  ok(!(await docs(p)).some(x => x.id === "b-r-salt-beef-brick-lane") && (await p.evaluate(() => JSON.parse(localStorage.getItem("cuaderno-borradas"))))["b-r-salt-beef-brick-lane"], "la segunda borra (y queda anotado el borrado)");
  await p.click("#b-buscar"); await p.fill("#q", "brick lane"); await p.waitForTimeout(100); ok(await p.locator('#diario .pag[data-id="b-r-salt-beef-brick-lane"]').count() === 0 && await p.locator("#diario .pag").count() > 0, "ya no sale en el cuaderno (sí las que la nombran)");
  await p.click("#b-buscar");
  // Volver a donde estabas
  await ir(p, ""); await p.click("#mas button"); await p.waitForTimeout(100); await p.evaluate(() => scrollTo(0, 5000)); await p.waitForTimeout(80);
  const art = p.locator("#diario .pag .abrir").nth(40); await art.scrollIntoViewIfNeeded(); const y0 = await p.evaluate(() => scrollY); await art.click(); await p.waitForTimeout(120);
  ok(p.url().includes("#p/"), "«Abrir» abre la página");
  await p.click(".volver"); await p.waitForTimeout(150); const y1 = await p.evaluate(() => scrollY);
  ok(Math.abs(y1 - y0) < 200 && y1 > 1000, `«← Cuaderno» vuelve más o menos donde estabas (${y0} → ${y1})`);
  // Foto
  await ir(p, ""); await p.evaluate(() => scrollTo(0, 0));
  await p.setInputFiles("#h-foto", { name: "plato.png", mimeType: "image/png", buffer: await fotoPNG(p) }); await p.waitForSelector(".adj-foto img");
  ok(await p.$eval(".adj-foto img", i => i.naturalWidth === 1600 && i.naturalHeight === 800), "la foto se reduce a 1600 px");
  await p.click("form.hoja [type=submit]"); await p.waitForTimeout(250);
  d = await docs(p); const conFoto = d.find(x => x.fotos?.length);
  ok(!!conFoto && !conFoto.texto && conFoto.fotos[0].mime === "image/jpeg" && conFoto.fotos[0].bytes < 400000, `página solo con foto (${conFoto?.fotos[0].bytes} bytes JPEG)`);
  await p.waitForFunction(() => document.querySelector("#diario .pag .foto img")?.complete && document.querySelector("#diario .pag .foto img").naturalWidth > 0, null, { timeout: 3000 }).catch(() => {});
  ok(await p.$eval("#diario .pag .foto img", i => i.naturalWidth === 1600).catch(() => false), "la foto se ve en el diario");
  await p.click("#diario .pag .foto"); ok(await p.isVisible("#visor"), "tocar la foto la abre en grande"); await p.screenshot({ path: `${out}/${nom}-visor.png` });
  await p.click("#visor"); ok(!(await p.isVisible("#visor")), "y otro toque la cierra");
  ok((await p.evaluate(() => localStorage.getItem("cuaderno-medios-pend"))).includes(conFoto.fotos[0].id), "sin cuenta: la foto queda pendiente de subir");
  // Audio (micrófono simulado: solo Chromium)
  if (mot === chromium) {
    await p.fill("#h-texto", "Idea para el mole");
    await p.click("[data-a=grabar]"); await p.waitForSelector(".grabando"); await p.waitForTimeout(2300);
    ok(/0:0[12]/.test(await texto(p, "#g-tiempo")), "grabando: cuenta el tiempo");
    await p.screenshot({ path: `${out}/${nom}-grabando.png` });
    await p.click("form.hoja [type=submit]"); ok((await texto(p, "#h-msg")).includes("Para la grabación"), "no guarda mientras graba");
    await p.click("[data-a=parar]"); await p.waitForSelector(".adj-audio audio");
    await p.click("form.hoja [type=submit]"); await p.waitForTimeout(300);
    d = await docs(p); const ca = d.find(x => x.audio);
    ok(!!ca && ca.texto === "Idea para el mole" && ca.audio.bytes > 1000 && ca.audio.dur >= 2, `página con texto y audio (${ca?.audio?.bytes} bytes, ${ca?.audio?.mime})`);
    await p.reload(); await p.click("#diario [data-a=oir]"); await p.waitForSelector("#diario .oir audio");
    ok(await p.$eval("#diario .oir audio", a => a.src.startsWith("blob:")), "tras recargar, «Escuchar» lo reproduce");
    ok((await texto(p, "#diario")).includes("Audio sin pasar a texto"), "marca que el audio está sin pasar a texto");
  }
  // Editar una tuya: quitar la foto
  await ir(p, "#p/" + conFoto.id); await p.click('a[href^="#editar/"]'); await p.waitForSelector(".adj-foto");
  await p.fill("#h-texto", "Tacos al pastor del sábado"); await p.click("[data-a=quitar-foto]"); await p.click("form.hoja [type=submit]"); await p.waitForTimeout(150);
  d = await docs(p); ok(d.find(x => x.id === conFoto.id)?.fotos.length === 0 && d.find(x => x.id === conFoto.id)?.texto === "Tacos al pastor del sábado", "editar: cambia el texto y quita la foto");
  // Respuesta y transcripción (las escribo yo por la nube): se ven
  await p.evaluate(() => { const a = JSON.parse(localStorage.getItem("cuaderno-v1")); const x = a.find(o => o.texto.includes("achiote se tuesta")); x.respuesta = "Sí: en sartén seca, 1 min."; localStorage.setItem("cuaderno-v1", JSON.stringify(a)); });
  await ir(p, ""); await p.reload(); ok((await texto(p, "#diario .respuesta")).includes("sartén seca"), "una respuesta se ve debajo de la página");
  // Anchos
  for (const w of [320, 390, 768, 1280]) { await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(80); ok(await sinDesborde(p), `inicio a ${w}: sin desbordes`); await p.screenshot({ path: `${out}/${nom}-inicio-${w}.png` }); }
  ok(!errs.length, "sin errores JS ni diálogos " + errs.join(" | "));
  await b.close();
}

if (!process.env.URL) { console.log("Nube (simulada)"); const b = await chromium.launch({ channel: "chromium", args: MIC }), nube = new Map(), falso = fs.readFileSync(path.join(root, "test/firebase-falso.js"), "utf8");
  const abrir = async () => { const c = await b.newContext({ viewport: { width: 390, height: 844 } }); await c.route("**/vendor/firebase.js", r => r.fulfill({ contentType: "text/javascript", body: falso }));
    const p = await c.newPage(); p.on("pageerror", e => ok(false, "error JS " + e.message));
    await p.exposeFunction("__nubeLeer", ruta => [...nube].filter(([k]) => k.startsWith(ruta + "/") && !k.slice(ruta.length + 1).includes("/")).map(([, v]) => v));
    await p.exposeFunction("__nubeEscribir", (ruta, d) => { nube.set(ruta, d); }); await p.exposeFunction("__nubeBorrar", ruta => { nube.delete(ruta); }); await p.goto(URL_); return p; };
  const A = await abrir(); await A.click("#entrada [data-nube=entrar]"); await A.waitForTimeout(400);
  ok(await A.isVisible("#app") && (await A.textContent(".cuenta")).includes("adil@gmail.com"), "A: entra y se ve la cuenta");
  await A.fill("#h-texto", "Desde el móvil: guacamole con lima #mexicana");
  await A.setInputFiles("#h-foto", { name: "g.png", mimeType: "image/png", buffer: await fotoPNG(A) }); await A.waitForSelector(".adj-foto img");
  await A.click("[data-a=grabar]"); await A.waitForSelector(".grabando"); await A.waitForTimeout(1500); await A.click("[data-a=parar]"); await A.waitForSelector(".adj-audio audio");
  await A.click("form.hoja [type=submit]"); await A.waitForTimeout(900);
  const pag = [...nube.entries()].find(([k, v]) => k.startsWith("users/adil/paginas/") && v.texto?.includes("guacamole"))?.[1];
  ok(!!pag, "A: la página sube a users/adil/paginas");
  ok(!!pag && nube.get(`users/adil/medios/${pag.fotos[0].id}_0`)?.datos?.b64?.length > 1000 && nube.get(`users/adil/medios/${pag.audio.id}_0`)?.datos?.b64?.length > 1000, "A: la foto y el audio suben a users/adil/medios");
  ok((await A.evaluate(() => localStorage.getItem("cuaderno-medios-pend"))) === "[]", "A: ya no queda nada pendiente");
  // borrar una de antes en A
  await ir(A, "#p/b-p-pla-ra-casero-se-puede"); await A.click("[data-a=borrar]"); await A.click("[data-a=borrar]"); await A.waitForTimeout(500);
  ok(nube.get("users/adil/paginas/b-p-pla-ra-casero-se-puede")?.borrado === true, "A: borrar una de antes sube el borrado");
  const B = await abrir(); await B.click("#entrada [data-nube=entrar]"); await B.waitForTimeout(900);
  ok((await B.textContent("#diario")).includes("guacamole con lima"), "B: la página llega al otro dispositivo");
  await B.waitForFunction(() => document.querySelector("#diario .foto img")?.naturalWidth > 0, null, { timeout: 4000 }).catch(() => {});
  ok(await B.$eval("#diario .foto img", i => i.naturalWidth === 1600).catch(() => false), "B: la foto se trae de la cuenta");
  await B.click("#diario [data-a=oir]"); await B.waitForSelector("#diario .oir audio", { timeout: 3000 }).catch(() => {});
  ok(await B.$eval("#diario .oir audio", a => a.src.startsWith("blob:")).catch(() => false), "B: el audio se trae de la cuenta y suena");
  await ir(B, "#p/b-p-pla-ra-casero-se-puede"); ok((await B.textContent("#vista")).includes("ya no está"), "B: la de antes borrada en A tampoco está en B");
  // respuesta escrita en la nube (como la escribiría yo) → aparece en A
  nube.set(`users/adil/paginas/${pag.id}`, { ...pag, respuesta: "Pon la lima al final.", creado: Date.now() });
  await ir(A, ""); await A.waitForTimeout(700); ok((await A.textContent("#diario")).includes("Pon la lima al final"), "A: una respuesta escrita en la cuenta aparece sola");
  // borrar en B → desaparece en A y se borran los medios
  await ir(B, "#p/" + pag.id); await B.click("[data-a=borrar]"); await B.click("[data-a=borrar]"); await B.waitForTimeout(700);
  ok(!nube.has(`users/adil/medios/${pag.fotos[0].id}_0`) && !nube.has(`users/adil/medios/${pag.audio.id}_0`), "borrar en B borra su foto y su audio de la cuenta");
  await A.waitForTimeout(600); ok(!(await A.textContent("#diario")).includes("guacamole con lima"), "y desaparece en A");
  await b.close(); }
srv?.close(); console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo bien"); process.exit(fallos ? 1 : 0);
