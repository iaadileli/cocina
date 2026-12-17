import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto("http://localhost:8765/ejemplos/n/index.html#/recetas/curry-verde-tailandes"); await p.waitForTimeout(500);
await p.evaluate(() => { const d = document.createElement("div"); d.style.width = "900px"; d.textContent = "x"; document.querySelector("#main").append(d); });
console.log("desborde detectado:", await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2));
await b.close();
