import { chromium } from "playwright-core";
const S = "/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/";
const b = await chromium.launch({ channel: "chromium" });
const rutas = (process.argv[2]||"notas,recetas,recetas/curry-verde-tailandes,aprender,tecnica,tecnica/curado-nitrito,vacio,calc,calc/masa,compra,cocina").split(",");
const tams = process.argv[3] === "movil" ? [[390,844,"movil"]] : process.argv[3] === "mac" ? [[1440,900,"mac"]] : [[1440,900,"mac"],[390,844,"movil"]];
for (const [w,h,n] of tams) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); const err=[]; p.on("pageerror", e => err.push(e.message)); p.on("console", m => m.type()==="error" && err.push(m.text()));
  for (const r of rutas) { await p.goto("http://localhost:8765/index.html#/" + r); await p.waitForTimeout(900);
    await p.screenshot({ path: S + `${n}-${r.replace("/","_")}.png`, fullPage: process.env.FULL ? true : false }); }
  console.log(n, err);
}
await b.close();
