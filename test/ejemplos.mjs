// node test/ejemplos.mjs a,b,c [URL-base] → capturas de cada ejemplo (pc y móvil) en test/salida/ejemplos/
import { chromium } from "playwright-core"; import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))), out = path.join(root, "test/salida/ejemplos"); fs.mkdirSync(out, { recursive: true });
const MIME = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png" };
const cuales = (process.argv[2] || "a,b,c").split(","); let U = process.argv[3], srv, fallos = 0;
if (!U) { srv = http.createServer((q, s) => { let f = path.join(root, decodeURI(q.url.split("?")[0]).replace(/^\/cocina\//, "/")); if (f.endsWith("/")) f += "index.html"; fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { "Content-Type": MIME[path.extname(f)] || "text/plain" }); s.end(d); }); }).listen(0); U = `http://localhost:${srv.address().port}/cocina/ejemplos/`; }
const RUTAS = ["#/", "#/recetas", "#/recetas/arroz-glutinoso", "#/recetas/curry-verde-tailandes", "#/aprender/arroz-glutinoso", "#/quiero", "#/utensilios/usuba", "#/notas/cena"];
const b = await chromium.launch({ channel: "chromium", args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
for (const e of cuales) for (const [nom, vp] of [["pc", { width: 1366, height: 860 }], ["movil", { width: 390, height: 844 }]]) {
  const p = await (await b.newContext({ viewport: vp, hasTouch: nom === "movil", isMobile: nom === "movil" })).newPage(), errs = []; p.on("pageerror", x => { errs.push(x.message); if (process.env.V) console.log("    ERROR:", x.message); });
  for (const [i, r] of RUTAS.entries()) { if (process.env.V) console.log("   ", e, nom, r); await p.goto(U + e + "/" + r); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/${e}-${nom}-${i}.png` });
    const ancho = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (ancho > 0) { console.log(`  ✗ ${e} ${nom} ${r} desborda ${ancho}px`); fallos++; } }
  if ("defghn".includes(e)) { // el lienzo de Notas: dibujar, texto, zoom, audio
    await p.goto(U + e + "/#/notas/cena"); await p.waitForTimeout(900); const pane = p.locator(".pane").first(), bb = await pane.boundingBox();
    await p.click('[data-h="lapiz"]'); await p.mouse.move(bb.x + bb.width * .3, bb.y + bb.height * .7); await p.mouse.down(); for (let i = 0; i < 12; i++) await p.mouse.move(bb.x + bb.width * (.3 + i * .02), bb.y + bb.height * (.7 - Math.sin(i / 2) * .05)); await p.mouse.up();
    await p.click('[data-h="texto"]'); await p.mouse.click(bb.x + bb.width * .55, bb.y + bb.height * .8); await p.waitForTimeout(200); await p.keyboard.type("Nota de prueba"); await p.click('[data-h="mover"]');
    const n0 = await p.evaluate(() => JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")).items.length);
    await p.click('[data-h="audio"]'); await p.waitForTimeout(1500); await p.click('[data-h="audio"]'); await p.waitForTimeout(500);
    const st = await p.evaluate(() => JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")));
    if (!(st.items.some(t => t.t === "tr" && /Q/.test(t.d)) && st.items.some(t => t.txt === "Nota de prueba") && st.items.some(t => t.t === "au"))) { console.log(`  ✗ ${e} ${nom} lienzo: trazo/texto/audio no guardados`, n0, st.items.length); fallos++; }
    // zoom suave: un giro de rueda del ratón = un paso pequeño
    const z0 = await p.evaluate(() => JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")).s);
    await p.mouse.move(bb.x + bb.width * .5, bb.y + bb.height * .5); await p.keyboard.down("Meta"); await p.mouse.wheel(0, -100); await p.keyboard.up("Meta"); await p.waitForTimeout(400);
    const z1 = await p.evaluate(() => JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")).s);
    if (!(z1 / z0 > 1.05 && z1 / z0 < 1.3)) { console.log(`  ✗ ${e} ${nom} zoom de rueda brusco: ${z0} → ${z1}`); fallos++; }
    // iconos
    if (await p.locator('[data-h="iconos"]').count()) await p.click('[data-h="iconos"]'); await p.fill(".pnl-ic input", "palillos"); await p.click('.pnl-ic [data-ic="m-palillos"]');
    if (!(await p.evaluate(() => JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")).items.some(t => t.t === "ic" && t.n === "m-palillos")))) { console.log(`  ✗ ${e} ${nom} icono no pegado`); fallos++; }
    if (await p.isVisible(".pnl-ic .x")) await p.click(".pnl-ic .x");
    await p.screenshot({ path: `${out}/${e}-${nom}-lienzo-icono.png` });
    // perderse: arrastrar muy lejos → flechas → tocar una → vuelve a verse algo
    await p.click('[data-h="mover"]'); for (let i = 0; i < 3; i++) { await p.mouse.move(bb.x + bb.width * .85, bb.y + bb.height * .5); await p.mouse.down(); await p.mouse.move(bb.x + 10, bb.y + bb.height * .5, { steps: 4 }); await p.mouse.up(); }
    await p.waitForTimeout(200); const nf = await p.locator(".pane >> nth=0 >> .flecha").count();
    await p.screenshot({ path: `${out}/${e}-${nom}-lienzo-perdido.png` });
    if (!nf) { console.log(`  ✗ ${e} ${nom} sin flechas al perderse`); fallos++; } else { await p.click(".pane >> nth=0 >> .flecha >> nth=0"); await p.waitForTimeout(700);
      if (await p.locator(".pane >> nth=0 >> .vacio-l").count()) { console.log(`  ✗ ${e} ${nom} la flecha no lleva a nada`); fallos++; } }
    await p.click('.pane >> nth=0 >> [data-z="mas"]'); await p.click('.pane >> nth=0 >> [data-z="mas"]'); await p.screenshot({ path: `${out}/${e}-${nom}-lienzo-zoom.png` });
    await p.click('.pane >> nth=0 >> [data-z="encajar"]'); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${e}-${nom}-lienzo.png` });
    await p.evaluate(() => { localStorage.removeItem("ejemplos-lienzo-cena"); });
  }
  if (e === "c") { await p.goto(U + "c/#/recetas/curry-verde-tailandes"); await p.waitForTimeout(600); await p.click("[data-cocina]"); await p.click('[data-paso="1"]'); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/c-${nom}-cocina.png` }); }
  if (errs.length) { console.log(`  ✗ ${e} ${nom} errores: ${errs.join(" | ")}`); fallos++; }
}
await b.close(); srv?.close(); console.log(fallos ? fallos + " FALLOS" : "Todo bien");
