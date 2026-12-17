import { chromium } from "playwright-core";
const U = "http://localhost:8765/";
const b = await chromium.launch({ channel: "chromium" }); const ctx = await b.newContext({ viewport: { width: 1180, height: 820 }, hasTouch: true }); const p = await ctx.newPage();
await p.goto(U + "#/notas/cena"); await p.waitForTimeout(900);
await p.evaluate(() => { const el = document.querySelector(".pane"); for (const t of ["pointerdown", "pointerup", "pointercancel"]) el.addEventListener(t, e => console.log(t, e.pointerId, e.isPrimary, e.pointerType, e.target.className), true); });
p.on("console", m => console.log("  ", m.text()));
const bb = await p.locator(".pane").first().boundingBox(), cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
const z = () => p.locator(".pane >> nth=0 >> .zoom span").innerText();
const cdp = await ctx.newCDPSession(p); const T = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
await p.mouse.move(cx, cy); await p.keyboard.down("Control"); await p.mouse.wheel(0, -200); await p.keyboard.up("Control"); await p.waitForTimeout(900); console.log("tras ctrl", await z());
for (const k of [1, 2]) { const za = await z(); await T("touchStart", [[cx - 40, cy], [cx + 40, cy]]); for (let i = 1; i <= 10; i++) await T("touchMove", [[cx - 40 - i * 15, cy], [cx + 40 + i * 15, cy]]); await T("touchEnd", []); await p.waitForTimeout(400); console.log("abrir", k, za, "→", await z()); }
console.log(await p.evaluate(() => Object.keys(localStorage)));
const tx = p.locator(".pane >> nth=0 >> .it.tx").first(); console.log("tx", await tx.count(), await tx.getAttribute("data-id"));
await b.close();
