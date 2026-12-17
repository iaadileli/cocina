import { chromium } from "playwright-core";
const B = process.argv[2] || "http://localhost:8765/ejemplos/n/index.html", S = process.argv[3];
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({viewport:{width:1400,height:950}}); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
await p.goto(B+"#/compra"); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
await p.click("[data-cnueva]"); for (let i=0;i<4;i++) await p.click('[data-pers="1"]');
await p.fill("[data-anadir]","Tacos de lengua (sous vide y plancha)"); await p.waitForTimeout(150);
const st = async (t) => console.log(t, "|", (await p.$$eval(".pl .calc",a=>a.map(x=>x.innerText))).join(" / "), "|", await p.$eval(".reparto",e=>e.innerText).catch(()=>"-"));
await st("toda");
for (const v of ["0.5","0.25","plato"]) { await p.click(`[data-aporto="${v}"]`); await st(v); }
console.log("lista:", (await p.$$eval(".art",a=>a.map(x=>x.innerText.split("\n").slice(0,2).join(" ")))).join(" ; "));
await p.fill("[data-anadir]","Salsa verde asada (de tomatillo)"); await p.waitForTimeout(150); await st("con salsa");
await p.goto(B+"#/recetas/salsa-macha"); await p.waitForTimeout(300); console.log("macha intro:", (await p.$eval("#main",e=>e.innerText)).slice(0,160).replace(/\n/g," "));
if (S) { await p.goto(B+"#/compra"); await p.waitForTimeout(300); await p.screenshot({path:S+"/ap.png", fullPage:true}); }
console.log("errores:", errs.length?errs:"ninguno"); await b.close();
