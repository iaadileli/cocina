import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto("http://localhost:8765/ejemplos/n/index.html#/cocina"); await p.waitForTimeout(500);
console.log("Mi cocina visible:", await p.$eval("#cab nav a[aria-current]", a => { const r = a.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }));
await b.close();
