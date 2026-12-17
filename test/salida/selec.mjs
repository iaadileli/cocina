import { chromium } from "playwright-core";
const S = "/private/tmp/claude-1594544871/s/389364954381/scratchpad/";
const b = await chromium.launch({ channel: "chromium" });
for (const [w,h,n] of [[1180,820,"ipad"],[390,844,"movil"]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: n==="movil" });
  const err=[]; p.on("pageerror", e => err.push(e.message));
  await p.goto("http://localhost:8765/index.html#/notas"); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
  const st = () => p.evaluate(() => JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")) || {});
  const pane = p.locator(".pane").first(), bb = await pane.boundingBox();
  await p.locator('[data-h="selec"]').first().click();
  // recuadro sobre la parte de arriba-izquierda
  await p.mouse.move(bb.x + 20, bb.y + 60); await p.mouse.down(); await p.mouse.move(bb.x + bb.width*.55, bb.y + 200, { steps: 8 });
  const nsel = await p.locator(".pane").first().locator(".gsel").count();
  await p.screenshot({ path: S + `selec-${n}-zona.png` }); await p.mouse.up();
  console.log(n, "seleccionados con recuadro:", nsel, "marco visible:", await pane.locator(".marco").isVisible());
  // mover el grupo
  const it0 = (await st()).items?.find(t=>t.id==="s1"); 
  const tit = pane.locator('.it[data-id="s1"]'), tb = await tit.boundingBox();
  await p.mouse.move(tb.x+20, tb.y+20); await p.mouse.down(); await p.mouse.move(tb.x+80, tb.y+70, {steps:6}); await p.mouse.up(); await p.waitForTimeout(300);
  const s1 = (await st()).items; console.log(n, "s1 movido:", it0 ? `${it0.x},${it0.y} → ${s1.find(t=>t.id==="s1").x},${s1.find(t=>t.id==="s1").y}` : "sin estado previo (semilla)", "chile d0:", s1.find(t=>t.id==="s3")?.d.slice(0,20));
  await p.screenshot({ path: S + `selec-${n}-movido.png` });
  // borrar con el botón rojo
  const antes = s1.length; await pane.locator(".quita").click(); await p.waitForTimeout(200);
  const despues = (await st()).items.length; console.log(n, "borrados:", antes - despues, "quedan:", despues);
  // deshacer
  await p.locator('[data-h="deshacer"]').first().click(); await p.waitForTimeout(200); console.log(n, "tras deshacer:", (await st()).items.length);
  // ⌘A + Supr
  if (n==="ipad") { await pane.click({position:{x:400,y:500}}); await p.keyboard.press("Meta+a"); await p.keyboard.press("Delete"); await p.waitForTimeout(200); console.log(n, "⌘A+Supr deja:", (await st()).items.length);
    await p.keyboard.press("Meta+z"); await p.waitForTimeout(200); console.log(n, "⌘Z vuelve a:", (await st()).items.length); }
  console.log(n, "errores:", err);
}
await b.close();
