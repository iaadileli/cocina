import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" });
const p = await b.newPage({ viewport: { width: 1180, height: 820 } }); const err=[]; p.on("pageerror", e => err.push(e.message));
await p.goto("http://localhost:8765/index.html#/notas"); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
await p.locator('[data-h="selec"]').first().click();
const pt = await p.evaluate(() => { const pa = document.querySelector('.pane g[data-id="s5"] path.tr'), l = pa.getTotalLength(), q = pa.getPointAtLength(l*.9), m = pa.getScreenCTM(); return { x: q.x*m.a+m.e, y: q.y*m.d+m.f }; });
await p.mouse.move(pt.x, pt.y); await p.mouse.down(); await p.mouse.move(pt.x+100, pt.y+120, {steps:6}); await p.mouse.up(); await p.waitForTimeout(300);
const d = await p.evaluate(() => JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")).items.find(t=>t.id==="s5").d);
console.log("s5 d:", d, "| transform residual:", await p.evaluate(()=>document.querySelector('.pane g[data-id="s5"]').getAttribute("transform")), "| marco:", await p.locator(".pane .marco").first().isVisible());
await p.keyboard.press("Backspace"); await p.waitForTimeout(200);
console.log("s5 tras Supr:", await p.evaluate(() => !!JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")).items.find(t=>t.id==="s5")));
// doble clic en texto con seleccionar → editar
const tb = await p.locator('.pane .it[data-id="s4"]').first().boundingBox();
await p.mouse.click(tb.x+10, tb.y+8); await p.waitForTimeout(80); await p.mouse.click(tb.x+10, tb.y+8); await p.waitForTimeout(200);
console.log("editando s4:", await p.evaluate(()=>document.activeElement?.dataset?.id));
// cambiar a mover limpia la selección
await p.keyboard.press("Escape"); await p.locator('[data-h="selec"]').first().click(); await p.keyboard.press("Meta+a"); await p.keyboard.press("v");
console.log("tras V, gsel:", await p.locator(".gsel").count(), "marco:", await p.locator(".pane .marco").first().isVisible());
console.log("errores:", err); await b.close();
