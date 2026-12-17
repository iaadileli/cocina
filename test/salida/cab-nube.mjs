import { chromium } from "playwright-core";
const S = "/private/tmp/claude-1594544871/s/389364954381/scratchpad/";
const b = await chromium.launch({ channel: "chromium" });
for (const [w,h,n,r] of [[1180,820,"ipad","#/notas"],[390,844,"movil","#/notas"],[390,844,"movil-rec","#/recetas"],[1440,900,"mac","#/compra"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); const err=[]; p.on("pageerror", e => err.push(e.message)); p.on("console", m => m.type()==="warning"||m.type()==="error" ? err.push(m.text()) : 0);
  await p.goto((process.argv[2]||"http://localhost:8765/index.html") + r); await p.waitForTimeout(2500);
  console.log(n, "botón:", await p.locator("#nube").innerText(), "errores:", err);
  await p.screenshot({ path: S + `cab-${n}.png`, clip: { x: 0, y: 0, width: w, height: 140 } });
}
await b.close();
