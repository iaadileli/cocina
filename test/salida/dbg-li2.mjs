import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 1400, height: 1000 } });
await p.goto("http://localhost:8765/ejemplos/n/index.html#/recetas/nam-jim-khao-man-gai"); await p.waitForTimeout(500);
await p.click(".saber details:nth-child(2) summary");
console.log(await p.$$eval(".saber li", a => a.map(e => getComputedStyle(e).display + " " + Math.round(e.getBoundingClientRect().width) + "px")));
const el = await p.$(".saber"); await el.screenshot({ path: "/private/tmp/claude-1594544871/s/389364954381/scratchpad/saber-c.png" });
await b.close();
