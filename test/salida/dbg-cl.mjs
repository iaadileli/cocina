import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage(); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
await p.goto("https://iaadileli.github.io/cocina/ejemplos/n/index.html#/calc"); await p.waitForTimeout(400);
const r = async s => (await p.$eval(s,e=>e.innerText)).replace(/\n/g," ");
for (const mm of ["80","0","","23","70"]) { await p.fill('[data-cp="mm"]',mm); console.log("mm",JSON.stringify(mm),"→",await r("#cp-r")); }
console.log("cura defecto:", await r("#cn-r"));
await p.fill('[data-cn="agua"]',"4000"); await p.fill('[data-cn="cura"]',"30"); console.log("salt beef:", await r("#cn-r"));
await p.fill('[data-cn="pct"]',"0.6"); console.log("nitrificada 0,6 %:", await r("#cn-r"));
await p.fill('[data-cs="pct"]',"30"); console.log("salmuera 30 %:", await r("#cs-r"));
console.log("errores:", errs.length?errs:"ninguno"); await b.close();
