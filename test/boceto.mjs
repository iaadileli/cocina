// node test/boceto.mjs [URL] → recorre el boceto en ordenador y móvil y saca capturas en test/salida/boceto/
import { chromium } from "playwright-core"; import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, "test/salida/boceto");
const MIME = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
let U = process.argv[2], srv, fallos = 0; const ok = (c, t) => { console.log((c ? "  ✓ " : "  ✗ ") + t); if (!c) fallos++; };
if (!U) { srv = http.createServer((q, s) => { let f = path.join(root, decodeURI(q.url.split("?")[0]).replace(/^\/cocina\//, "/")); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { "Content-Type": MIME[path.extname(f)] || "text/plain" }); s.end(d); }); }).listen(0); U = `http://localhost:${srv.address().port}/cocina/boceto/`; }
const b = await chromium.launch({ channel: "chromium" });
for (const [nom, vp] of [["pc", { width: 1366, height: 860 }], ["movil", { width: 390, height: 844 }]]) {
  console.log(nom); const p = await (await b.newContext({ viewport: vp, hasTouch: nom === "movil" })).newPage(), errs = []; p.on("pageerror", e => errs.push(e.message));
  const foto = async n => { await p.waitForTimeout(750); await p.screenshot({ path: `${out}/${nom}-${n}.png` }); };
  await p.goto(U); await foto("1-portada"); ok(await p.isVisible(".portada"), "portada");
  await p.click(".portada"); await p.waitForTimeout(250); await p.screenshot({ path: `${out}/${nom}-1b-abriendo.png` }); await foto("2-indice");
  ok((await p.textContent(".tit")) === "Índice", "abre en el índice");
  await p.click('.pest[data-ir="recetas"]'); await foto("3-recetas"); ok(await p.locator(".lista li").count() > 60, "índice de recetas");
  await p.click("#sig"); await p.waitForTimeout(170); await p.screenshot({ path: `${out}/${nom}-3b-pasando.png` }); await foto("4-receta");
  await p.click('.pest[data-ir="aprender"]'); await p.waitForTimeout(700); await p.click("#sig"); await p.waitForTimeout(700);
  ok((await p.textContent(".tit")).includes("Arroz glutinoso"), "lección de arroz");
  await p.fill('[data-f="intento"] textarea', "Lo dejé en remojo 4 h y quedó duro por dentro."); await p.click('[data-aj="+ agua"]'); await p.click('[data-aj="+ cocción"]'); await p.click('.estr[data-n="3"]'); await p.click('[data-f="intento"] .boton');
  ok((await p.textContent(".intento")).includes("remojo"), "apuntar un intento");
  await p.setInputFiles("#foto", { name: "a.png", mimeType: "image/png", buffer: Buffer.from(await p.evaluate(() => { const c = document.createElement("canvas"); c.width = 800; c.height = 600; const x = c.getContext("2d"); x.fillStyle = "#e9e1cf"; x.fillRect(0, 0, 800, 600); x.fillStyle = "#fff"; for (let i = 0; i < 40; i++) { x.beginPath(); x.arc(Math.random() * 800, Math.random() * 600, 60, 0, 7); x.fill(); } return c.toDataURL().split(",")[1]; }), "base64") });
  await p.waitForSelector(".pin img[src]"); ok(true, "foto pegada"); await foto("5-aprender");
  await p.click('.pest[data-ir="quiero"]'); await p.waitForTimeout(700); await p.fill('[data-f="quiero"] input', "Cochinita pibil"); await p.click('[data-f="quiero"] .boton'); await p.fill('[data-f="quiero"] input', "Mole poblano"); await p.click('[data-f="quiero"] .boton'); await p.check('.check >> nth=1'); await foto("6-quiero");
  await p.click('.pest[data-ir="notas"]'); await p.waitForTimeout(700); await p.fill('[data-f="nota"] textarea', "Para el miércoles: tortillas de maíz de verdad, ¿dónde las compro?"); await p.click('[data-f="nota"] .boton'); await foto("7-notas");
  await p.click('.pest[data-ir="utensilios"]'); await p.waitForTimeout(700); await p.click("#sig"); await foto("8-utensilio");
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "sin desbordes");
  ok(!errs.length, "sin errores JS " + errs.join(" | "));
}
await b.close(); srv?.close(); console.log(fallos ? fallos + " FALLOS" : "Todo bien");
