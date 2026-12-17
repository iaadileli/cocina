import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }); const errs = []; p.on("pageerror", e => errs.push(e.message));
await p.goto("http://localhost:8765/ejemplos/n/index.html#/recetas/salsa-verde-cruda"); await p.waitForTimeout(600);
await p.click(".saber details:nth-child(2) summary");
const w = await p.evaluate(() => document.documentElement.scrollWidth); console.log("ancho", w, "errores", errs.length);
await (await p.$(".explica")).screenshot({ path: "/private/tmp/claude-1594544871/s/389364954381/scratchpad/m-explica.png" });
await (await p.$(".saber")).screenshot({ path: "/private/tmp/claude-1594544871/s/389364954381/scratchpad/m-saber.png" });
await b.close();
