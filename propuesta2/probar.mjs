// node propuesta2/probar.mjs → prueba la propuesta 2 en local (390, 820, 1440; claro y oscuro)
import { chromium } from "playwright-core";
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, "propuesta2/capturas");
const M = { ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".html": "text/html", ".json": "application/json" };
const srv = http.createServer((q, s) => { let f = path.join(root, decodeURI(q.url.split("?")[0]).replace(/^\/cocina\//, "/")); if (f.endsWith("/")) f += "index.html";
  fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { "Content-Type": M[path.extname(f)] || "text/plain" }); s.end(d); }); }).listen(0);
const URL_ = `http://localhost:${srv.address().port}/cocina/propuesta2/`;
let fallos = 0; const ok = (c, t) => { console.log((c ? "  ✓ " : "  ✗ ") + t); if (!c) fallos++; };
const b = await chromium.launch({ channel: "chromium" });
for (const cs of ["light", "dark"]) for (const [w, h] of [[390, 844], [820, 1180], [1440, 900]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: cs }), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && !m.text().startsWith("Failed to load resource") && errs.push(m.text()));
  // los datos opcionales que aún no existen dan 404 a propósito: la sección sale vacía
  p.on("response", r => r.status() >= 400 && !/propuesta\/(ingredientes|equipo|preguntas|clasificacion)\.js/.test(r.url()) && !r.url().includes("fonts.g") && errs.push(r.status() + " " + r.url()));
  await p.goto(URL_); await p.click("#sin-cuenta"); await p.waitForTimeout(200);
  const des = async n => { if (await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) errs.push("desborde " + n); };
  const foto = async n => { await des(n); await p.screenshot({ path: `${out}/${w}-${cs}-${n}.png`, fullPage: w < 700 }); };
  await foto("inicio");
  await p.evaluate(() => location.hash = "#platos"); await p.waitForTimeout(100); await foto("platos");
  await p.evaluate(() => location.hash = "#r/chupito-matcha"); await p.waitForTimeout(150); await foto("receta");
  if (cs === "light") {
    await p.fill("#esc", "200"); await p.waitForTimeout(50);
    ok((await p.textContent("#ing")).includes("5 g"), `${w}: escalar a 200 g → 5 g de matcha`);
    await p.click("[data-a=cocinar]"); await p.waitForTimeout(100); ok(await p.isVisible("#cocinar"), `${w}: modo cocinar abierto`);
    await p.click("[data-a=ck-sig]"); await p.click("[data-a=ck-sig]"); await p.click("[data-a=ck-sig]");   // paso 4: «10–15 minutos»
    const t = p.locator(".tbtn").first(); ok(await t.count() > 0, `${w}: el paso 4 tiene temporizador`);
    if (await t.count()) { await t.click(); await p.waitForTimeout(700); ok(await p.locator(".tm").count() === 1 && /\d+:\d\d/.test(await p.textContent(".tm b")), `${w}: temporizador contando (${await p.textContent(".tm b")})`); }
    await foto("cocinar");
    await p.keyboard.press("Escape"); ok(await p.isHidden("#cocinar"), `${w}: Escape cierra el modo cocinar`);
    await p.keyboard.press(process.platform === "darwin" ? "Meta+k" : "Control+k"); await p.waitForTimeout(100); ok(await p.isVisible("#buscador"), `${w}: ⌘K abre el buscador`);
    await p.fill("#bq", "tailandia"); await p.waitForTimeout(80); const n = await p.locator("#bres .br").count(); ok(n >= 20, `${w}: «tailandia» encuentra ${n}`); await foto("buscar");
    await p.fill("#bq", "mirin"); await p.waitForTimeout(80); ok(await p.locator("#bres .br").count() > 0, `${w}: «mirin» encuentra algo`);
    await p.keyboard.press("Enter"); await p.waitForTimeout(150); ok(!(await p.isVisible("#buscador")) && (await p.evaluate(() => location.hash)).length > 2, `${w}: Enter abre el primer resultado (${await p.evaluate(() => location.hash)})`);
    await p.evaluate(() => location.hash = "#notas/nueva"); await p.waitForTimeout(120); await p.fill("#n-texto", "Probar en " + w); await p.click("form.nota [type=submit]"); await p.waitForTimeout(150);
    ok((await p.evaluate(() => localStorage.getItem("cocina-th-v1"))).includes("Probar en " + w), `${w}: nota guardada`);
    for (const hh of ["#bases", "#tecnicas/fermentar-curar", "#ingredientes", "#preguntas", "#tailandia", "#region/isan", "#cuaderno", "#despensa", "#mas", "#r/som-tum"]) { await p.evaluate(h => location.hash = h, hh); await p.waitForTimeout(100); await foto(hh.replace(/[#/]/g, "_")); }
  }
  ok(!errs.length, `${w} ${cs}: sin errores ni desbordes ${errs.join(" | ")}`);
  await p.close();
}
await b.close(); srv.close(); console.log(fallos ? `${fallos} FALLOS` : "Todo bien"); process.exit(fallos ? 1 : 0);
