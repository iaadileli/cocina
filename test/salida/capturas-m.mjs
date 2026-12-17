import { chromium } from "playwright-core";
const S = "/private/tmp/claude-1594544871/s/389364954381/scratchpad/m";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
await p.goto("http://localhost:8765/ejemplos/n/index.html#/notas"); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(700);
for (const r of ["notas", "recetas", "recetas/nam-jim-khao-man-gai", "tecnica", "vacio", "calc", "compra"]) {
  await p.evaluate(h => { location.hash = h; }, "#/" + r); await p.waitForTimeout(500);
  await p.screenshot({ path: `${S}-${r.replace("/", "_")}.png`, clip: { x: 0, y: 0, width: 390, height: 1500 }, fullPage: true });
}
await b.close();
