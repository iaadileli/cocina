// node test/probar.mjs              → prueba la carpeta local (incluye la nube simulada)
// URL=https://… node test/probar.mjs → prueba la web publicada
// WEBKIT=1 añade WebKit (el Safari del iPhone)
import { chromium, webkit } from "playwright-core";
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, "test/salida"); fs.mkdirSync(out, { recursive: true });
const MIME = { ".html": "text/html", ".json": "application/json", ".svg": "image/svg+xml", ".js": "text/javascript", ".png": "image/png" };
let URL_ = process.env.URL, srv, fallos = 0;
if (!URL_) { srv = http.createServer((q, s) => { let f = path.join(root, decodeURI(q.url.split("?")[0]).replace(/^\/cocina-tailandesa\//, "/")); if (f.endsWith("/")) f += "index.html";
  fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { "Content-Type": MIME[path.extname(f)] || "text/plain" }); s.end(d); }); }).listen(0); URL_ = `http://localhost:${srv.address().port}/cocina-tailandesa/`; }
const ok = (c, t) => { console.log((c ? "  ✓ " : "  ✗ ") + t); if (!c) fallos++; };
const { RECETAS, PLATOS, REGIONES } = await import(path.join(root, "datos.js"));
const docs = p => p.evaluate(() => JSON.parse(localStorage.getItem("cocina-th-v1") || "[]"));
const ir = async (p, h) => { await p.evaluate(h => { location.hash = h; }, h); await p.waitForTimeout(60); };
const sinDesborde = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

for (const [nom, mot] of [["Chromium", chromium], ["WebKit", webkit]].filter(x => process.env.WEBKIT || x[1] !== webkit)) {
  console.log(nom, URL_);
  const b = await mot.launch(mot === chromium ? { channel: "chromium" } : {}), ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("dialog", d => { errs.push("diálogo " + d.message()); d.dismiss(); });
  ok((await p.goto(URL_)).status() === 200, "carga (200)");
  ok(await p.isVisible("#entrada") && !(await p.isVisible("#app")), "sin cuenta: primero la pantalla de entrada");
  await p.screenshot({ path: `${out}/${nom}-entrada.png` });
  await p.click("#sin-cuenta"); ok(await p.isVisible("#app") && !(await p.isVisible("#entrada")), "«Continuar sin entrar» abre la web");
  await p.reload(); ok(await p.isVisible("#app"), "en la misma visita no vuelve a salir");
  // Ruta
  ok(await p.locator(".paso").count() === 6, "la ruta tiene 6 pasos");
  ok(JSON.stringify(await p.$$eval("nav a", x => x.map(y => y.textContent))) === '["Ruta","Salsas","Recetas","Intentos","Despensa"]', "pestañas: Ruta, Salsas, Recetas, Intentos, Despensa");
  ok(await p.getAttribute('nav a[href="#ruta"]', "aria-current") === "page", "Ruta marcada al abrir");
  for (const cs of ["light", "dark"]) for (const w of [390, 1100]) { await p.emulateMedia({ colorScheme: cs }); await p.setViewportSize({ width: w, height: 844 }); await p.waitForTimeout(80);
    ok(await sinDesborde(p), `ruta ${cs} ${w}: sin desbordes`); await p.screenshot({ path: `${out}/${nom}-ruta-${cs}-${w}.png`, fullPage: true }); }
  await p.emulateMedia({ colorScheme: "light" }); await p.setViewportSize({ width: 390, height: 844 });
  // Salsas
  await p.click('nav a[href="#salsas"]'); await p.waitForTimeout(60);
  const nSalsas = RECETAS.filter(r => r.region === "salsas").length;
  ok(await p.locator("#vista .rec").count() === nSalsas && await p.getAttribute('nav a[href="#salsas"]', "aria-current") === "page", `Salsas: ${nSalsas} salsas y la pestaña marcada`);
  await p.screenshot({ path: `${out}/${nom}-salsas.png`, fullPage: true });
  // Todas las recetas se abren y no desbordan
  let malas = [];
  for (const r of RECETAS) { await ir(p, "#r/" + r.id); const t = await p.textContent(".receta .cab .th").catch(() => "");
    if (t !== r.th || !(await sinDesborde(p))) malas.push(r.id); }
  ok(!malas.length, `las ${RECETAS.length} recetas se abren, con el tailandés arriba y sin desbordes ${malas.join(" ")}`);
  // Regiones: cada enlace de plato lleva a una receta que existe
  for (const g of REGIONES) { await ir(p, "#region/" + g.id); const n = PLATOS[g.id] ? PLATOS[g.id].length : RECETAS.filter(r => r.region === g.id).length;
    ok(await p.locator(PLATOS[g.id] ? ".plato" : ".rec").count() === n && await sinDesborde(p), `región ${g.nombre}: ${n} entradas`); }
  await ir(p, "#region/isan"); await p.screenshot({ path: `${out}/${nom}-isan.png`, fullPage: true });
  // Intento
  await ir(p, "#r/jaew"); await p.screenshot({ path: `${out}/${nom}-receta-jaew.png`, fullPage: true });
  ok(await p.textContent(".meta") .then(t => t.includes("Sin probar")), "jaew: sin probar");
  await p.click("[data-a=nuevo]"); await p.waitForSelector("form.intento");
  await p.fill("#i-salio", "Salada <b>de más</b>"); await p.fill("#i-cambiar", "Menos salsa de pescado"); await p.click('.estrellas [data-n="4"]');
  await p.screenshot({ path: `${out}/${nom}-intento-form.png`, fullPage: true });
  await p.click("form.intento [type=submit]"); await p.waitForTimeout(80);
  let d = await docs(p); ok(d.length === 1 && d[0].receta === "jaew" && d[0].nota === 4 && d[0].salio === "Salada <b>de más</b>", "guarda el intento con su nota");
  ok(await p.locator(".int b").filter({ hasText: "de más" }).count() === 0 && (await p.textContent(".int")).includes("<b>de más</b>"), "el texto se escapa");
  ok((await p.textContent(".meta")).includes("1 intento"), "estado: 1 intento");
  await p.reload(); ok(await p.locator(".int").count() === 1, "sigue tras recargar");
  // Editar
  await p.click(".int a.btn"); await p.waitForSelector("form.intento"); ok(await p.inputValue("#i-cambiar") === "Menos salsa de pescado" && await p.locator('.estrellas [aria-pressed=true]').count() === 4, "editar carga el intento");
  await p.fill("#i-cambiar", "Menos salsa de pescado y más lima"); await p.click("form.intento [type=submit]"); await p.waitForTimeout(80);
  d = await docs(p); ok(d.length === 1 && d[0].cambiar.endsWith("más lima"), "editar no duplica");
  // Dominada
  await p.click("[data-a=dominar]"); await p.waitForTimeout(50); ok((await p.textContent(".meta")).includes("Dominada"), "marcar como dominada");
  await ir(p, "#ruta"); ok((await p.textContent(".paso:nth-child(2) .prog")).includes("1 dominadas") || (await p.textContent(".paso:nth-child(2) .prog")).includes("1/"), "la ruta cuenta el progreso de Salsas");
  // Intentos
  await p.click('nav a[href="#intentos"]'); await p.waitForTimeout(50); ok(await p.locator(".int").count() === 1 && (await p.textContent(".int .f")).includes("Jaew"), "Intentos lista el de jaew con su receta");
  // Borrar (dos pulsaciones)
  await p.click("[data-a=borrar]"); ok(await p.locator(".int").count() === 1, "una pulsación no borra"); await p.click("[data-a=borrar]"); await p.waitForTimeout(50);
  ok(await p.locator(".int").count() === 0 && (await docs(p)).filter(x => x.tipo === "intento").length === 0, "la segunda borra");
  // Despensa
  await p.click('nav a[href="#despensa"]'); await p.waitForTimeout(50); ok(await p.locator(".desp li").count() > 15 && await p.locator(".duda").count() >= 3 && await sinDesborde(p), "despensa con lo dudoso marcado");
  await p.screenshot({ path: `${out}/${nom}-despensa.png`, fullPage: true });
  ok(!errs.length, "sin errores de JS " + errs.join(" | "));
  await b.close();
}

if (!process.env.URL) { console.log("Nube (simulada)"); const b = await chromium.launch({ channel: "chromium" }), nube = new Map(), falso = fs.readFileSync(path.join(root, "test/firebase-falso.js"), "utf8");
  const abrir = async () => { const c = await b.newContext({ viewport: { width: 390, height: 844 } }); await c.route("**/vendor/firebase.js", r => r.fulfill({ contentType: "text/javascript", body: falso }));
    const p = await c.newPage(); await p.exposeFunction("__nubeLeer", ruta => [...nube].filter(([k]) => k.startsWith(ruta + "/")).map(([, v]) => v));
    await p.exposeFunction("__nubeEscribir", (ruta, d) => { nube.set(ruta, d); }); await p.goto(URL_); return p; };
  const A = await abrir(); await A.click("#entrada [data-nube=entrar]"); await A.waitForTimeout(400);
  ok(await A.isVisible("#app") && (await A.textContent(".cuenta")).includes("adil@gmail.com"), "A: entra y se ve la cuenta");
  await ir(A, "#r/som-tum/nuevo"); await A.fill("#i-salio", "Desde el móvil"); await A.click("form.intento [type=submit]"); await A.waitForTimeout(600);
  ok([...nube.keys()].some(k => k.startsWith("users/adil/intentos/")), "A: el intento sube a users/adil/intentos");
  const B = await abrir(); await B.click("#entrada [data-nube=entrar]"); await B.waitForTimeout(700); await ir(B, "#intentos");
  ok((await B.textContent("#vista")).includes("Desde el móvil"), "B: el intento llega al otro dispositivo");
  await B.locator("[data-a=borrar]").click(); await B.locator("[data-a=borrar]").click(); await B.waitForTimeout(700); await ir(A, "#intentos"); await A.waitForTimeout(500);
  ok(!(await A.textContent("#vista")).includes("Desde el móvil"), "borrar en B lo borra en A");
  await b.close(); }
srv?.close(); console.log(fallos ? `\n${fallos} FALLOS` : "\nTodo bien"); process.exit(fallos ? 1 : 0);
