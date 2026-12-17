import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" });
for (const [w,h,n] of [[1180,820,"ipad"],[390,844,"movil"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const err=[]; p.on("pageerror", e => err.push(e.message));
  await p.goto("http://localhost:8765/index.html#/notas"); await p.waitForTimeout(800);
  let sel = p.locator(".pnl-ic .cats select").first();
  if (!(await sel.isVisible().catch(()=>false))) { const bt = p.locator("[data-h=iconos], button:has-text('Iconos')").first(); if (await bt.count()) await bt.click(); await p.waitForTimeout(300); sel = p.locator(".pnl-ic .cats select").first(); }
  console.log(n, "opciones:", await sel.locator("option").count());
  await sel.selectOption({ label: /Utensilios|Cuchillos/ }).catch(async()=>{ const o=await sel.locator("option").nth(20).getAttribute("value"); await sel.selectOption(o); });
  await p.waitForTimeout(200);
  console.log(n, "elegida:", await sel.evaluate(s=>s.selectedOptions[0].text), "secciones:", await p.locator(".pnl-ic .rej h4").allTextContents());
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/cats-${n}.png` });
  console.log(n, "errores:", err);
}
await b.close();
