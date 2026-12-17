import { chromium } from "playwright-core";
const B = process.argv[2] || "http://localhost:8765/ejemplos/n/index.html", S = process.argv[3];
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({viewport:{width:1400,height:950}}); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
await p.goto(B+"#/compra"); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
await p.click("[data-cnueva]"); await p.fill("[data-cnom]","Cena mexicana"); await p.dispatchEvent("[data-cnom]","change");
for (let i=0;i<4;i++) await p.click('[data-pers="1"]');
await p.fill("[data-anadir]","Tortillas de maíz"); await p.waitForTimeout(150);
await p.fill("[data-anadir]","Curry verde tailandés (gaeng khiao wan)"); await p.waitForTimeout(150);
const calc = async () => (await p.$$eval(".pl .calc",a=>a.map(x=>x.innerText))).join(" | ");
console.log("solo yo:", await calc());
for (const [n,q] of [["Ceviche","Luis"],["Esquites","Ana"],["Postre",""],["Frijoles","Sara"]]) { await p.fill("[data-onom]",n); await p.fill("[data-oquien]",q); await p.press("[data-oquien]","Enter"); }
console.log("con 4 de otros:", await calc()); console.log("reparto:", await p.$eval(".reparto",e=>e.innerText));
console.log("otros:", await p.$$eval(".pl.otro",a=>a.map(x=>x.innerText.replace(/\n/g," ")).join(" | ")));
console.log("lista lleva ceviche?", await p.$$eval(".art",a=>a.some(x=>/Ceviche/.test(x.innerText))), "| líneas:", await p.$$eval(".art",a=>a.length));
await p.click('[data-parte$=":0.5"]'); await p.fill("[data-onom]","Guacamole"); await p.press("[data-onom]","Enter"); console.log("a mano se respeta:", await calc());
if (S) await p.screenshot({path:S+"/otro.png", fullPage:true});
console.log("errores:", errs.length?errs:"ninguno"); await b.close();
