import { chromium } from "playwright-core";
const B = process.argv[2] || "http://localhost:8765/ejemplos/n/index.html";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage(); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
await p.goto(B+"#/recetas/salsa-verde-cruda"); await p.waitForTimeout(500);
const t = await p.$eval("#main",e=>e.innerText); console.log(t.includes("Raw Salsa Verde") ? "ficha OK" : "FALTA", "|", t.split("\n").filter(l=>/Tomatillos|cilantro/i.test(l)).slice(0,3).join(" / "));
await p.goto(B+"#/recetas"); await p.waitForTimeout(300); console.log("en el índice:", await p.$$eval("a[data-f]",a=>a.filter(x=>/Salsa verde/.test(x.innerText)).map(x=>x.innerText.split("\n")[0]).join(" | ")));
console.log("errores:", errs.length?errs:"ninguno"); await b.close();
