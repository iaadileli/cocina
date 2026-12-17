import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
for (const r of (process.argv[2] || "calc/salmuera").split(",")) {
await p.goto("http://localhost:8765/index.html#/" + r); await p.waitForTimeout(500);
console.log(r, await p.evaluate(() => { const w = document.documentElement.clientWidth; return [document.documentElement.scrollWidth, [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > w + 1 && !e.closest(".cnav,header nav")).slice(0, 6).map(e => e.tagName + "." + e.className + " " + Math.round(e.getBoundingClientRect().right))]; })); }
await b.close();
