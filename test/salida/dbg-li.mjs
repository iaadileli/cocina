import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({viewport:{width:1400,height:900}});
await p.goto("http://localhost:8765/ejemplos/n/#/cocina"); await p.fill("[data-desp]","Kapi"); await p.press("[data-desp]","Enter");
console.log(await p.$eval(".desp li", e => [...e.children].map(c=>c.tagName+"."+c.className+" "+c.offsetHeight+" "+getComputedStyle(c).margin)));
console.log(await p.$eval(".desp li .est", e => [...e.children].map(c=>c.tagName+" "+c.offsetHeight+" "+getComputedStyle(c).margin+" "+getComputedStyle(c).display)));
await b.close();
