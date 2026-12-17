import { chromium } from "playwright-core";
const B = process.argv[2] || "http://localhost:8765/ejemplos/n/index.html", S = process.argv[3];
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({viewport:{width:1400,height:950}}); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
await p.goto(B+"#/compra"); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
const ops = await p.$$eval("#dl-rec option",a=>a.map(o=>o.value));
console.log("opciones:", ops.length, "| fuera café/tare/chalota/matcha/shio:", !ops.some(o=>/Café|Tare|chalota|matcha|Shio koji|Cold brew|Ponzu/i.test(o)), "| siguen macha/tacos/jaew/arroz jazmín:", ["Salsa macha","Tacos de lengua (sous vide y plancha)","Jaew, la salsa de la brasa Isan","Arroz jazmín"].every(x=>ops.includes(x)));
await p.click("[data-cnueva]"); for (let i=0;i<4;i++) await p.click('[data-pers="1"]'); await p.click('[data-aporto="plato"]');
for (const t of ["Tacos de lengua (sous vide y plancha)","Salsa verde cruda (de tomatillo)","Salsa macha"]) { await p.fill("[data-anadir]",t); await p.waitForTimeout(150); }
const n0 = await p.$$eval(".art",a=>a.length), v0 = await p.$$eval(".art",a=>a.some(x=>/Vinagre de sidra/.test(x.innerText)));
await p.click('[data-yahecho="2"]');
const n1 = await p.$$eval(".art",a=>a.length), v1 = await p.$$eval(".art",a=>a.some(x=>/Vinagre de sidra|Cacahuetes/.test(x.innerText)));
console.log("líneas antes/después de «ya hecha»:", n0, "→", n1, "| macha en lista:", v0, "→", v1, "| botón:", await p.$eval('[data-yahecho="2"]',e=>e.innerText));
if (S) await p.screenshot({path:S+"/hecho.png", fullPage:true});
await p.goto(B+"#/recetas/cafe-aeropress"); await p.waitForTimeout(300); console.log("café sin botón de cena:", !(await p.$("[data-acompra]")));
await p.goto(B+"#/recetas/tacos-lengua"); await p.waitForTimeout(300); console.log("tacos con botón:", !!(await p.$("[data-acompra]")));
console.log("errores:", errs.length?errs:"ninguno"); await b.close();
