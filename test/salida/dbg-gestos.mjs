import { chromium } from "playwright-core";
const U = process.argv[2] || "http://localhost:8765/";
const b = await chromium.launch({ channel: "chromium" }); const ctx = await b.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true }); const p = await ctx.newPage(); const errs = []; p.on("pageerror", e => errs.push(e.message));
await p.goto(U + "#/notas/cena"); await p.waitForTimeout(900);
const pane = p.locator(".pane").first(), bb = await pane.boundingBox(), cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
const z = () => p.locator(".pane >> nth=0 >> .zoom span").innerText();
const st = () => p.evaluate(() => { const k = Object.keys(localStorage).find(k => k.startsWith("ejemplos-lienzo-cena")); return k ? JSON.parse(localStorage[k]) : null; });
console.log("zoom inicial", await z());
// 1) rueda sin teclas: desplaza, no hace zoom
await p.mouse.move(cx, cy); const z0 = await z(); await p.mouse.wheel(0, 300); await p.waitForTimeout(500); console.log("rueda → zoom igual:", (await z()) === z0);
// 2) Ctrl + rueda: zoom
await p.keyboard.down("Control"); await p.mouse.wheel(0, -200); await p.keyboard.up("Control"); await p.waitForTimeout(900); console.log("ctrl+rueda → zoom", z0, "→", await z());
// 3) pellizco táctil con dos dedos (CDP)
const cdp = await ctx.newCDPSession(p); const T = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
const za = await z(); await T("touchStart", [[cx - 40, cy], [cx + 40, cy]]);
for (let i = 1; i <= 10; i++) await T("touchMove", [[cx - 40 - i * 15, cy], [cx + 40 + i * 15, cy]]);
await T("touchEnd", []); await p.waitForTimeout(400); console.log("pellizco abrir →", za, "→", await z());
const zb = await z(); await T("touchStart", [[cx - 200, cy], [cx + 200, cy]]);
for (let i = 1; i <= 10; i++) await T("touchMove", [[cx - 200 + i * 15, cy], [cx + 200 - i * 15, cy]]);
await T("touchEnd", []); await p.waitForTimeout(400); console.log("pellizco cerrar →", zb, "→", await z());
// 4) gesto de Safari simulado
const zc = await z(); await p.evaluate(([x, y]) => { const el = document.querySelector(".pane"); const ev = (t, sc) => { const e = new Event(t, { cancelable: true, bubbles: true }); e.scale = sc; e.clientX = x; e.clientY = y; el.dispatchEvent(e); return e.defaultPrevented; };
  ev("gesturestart", 1); for (const s of [1.2, 1.5, 2]) ev("gesturechange", s); ev("gestureend", 2); }, [cx, cy]); await p.waitForTimeout(300); console.log("gesture Safari ×2 →", zc, "→", await z());
// 5) texto: editar, y que un repintado no lo pise
await p.locator(".pane >> nth=0 >> .zoom >> [data-z=encajar]").click(); await p.waitForTimeout(800);
const tx = p.locator(".pane >> nth=0 >> .it.tx").first(); const id = await tx.getAttribute("data-id");
await tx.dblclick(); await p.keyboard.press("End"); await p.keyboard.type(" CAMBIADO"); await p.waitForTimeout(400);
const guardado = (await st())?.items.find(t => t.id === id)?.txt || ""; console.log("guardado sin salir:", guardado.endsWith("CAMBIADO"));
await p.goto(U + "#/recetas"); await p.waitForTimeout(500); await p.goto(U + "#/notas/cena"); await p.waitForTimeout(900);
console.log("tras salir y volver:", (await p.locator(`.pane >> nth=0 >> [data-id="${id}"]`).innerText()).endsWith("CAMBIADO"));
console.log("errores:", errs.length ? errs : "ninguno"); await b.close();
