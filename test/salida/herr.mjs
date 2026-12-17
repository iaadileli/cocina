import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" });
for (const w of [360,390,430]) { const p = await b.newPage({ viewport: { width: w, height: 800 } });
await p.goto("http://localhost:8765/index.html#/notas"); await p.waitForTimeout(700);
console.log(w, await p.evaluate(() => { const h = document.querySelector(".herr"), r = h.getBoundingClientRect(); return { izq: Math.round(r.left), der: Math.round(r.right), ancho: Math.round(r.width), botones: h.querySelectorAll("button").length, sw: h.scrollWidth, cw: h.clientWidth }; }));
if (w===390) await p.locator(".herr").screenshot({path:"/private/tmp/claude-1594544871/s/389364954381/scratchpad/herr390.png"}); }
await b.close();
