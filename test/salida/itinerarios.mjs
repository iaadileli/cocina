// Aprender → Itinerarios: lista, abrir uno, apuntar una prueba, marcar «Ya me sale»; en Mac y móvil.
import { chromium } from "playwright-core";
const base = process.argv[2] || "http://localhost:8765/index.html";
const b = await chromium.launch({ channel: "chromium" }); let f = 0; const ok = (v, m) => { console.log((v ? "  ✓ " : "  ✗ ") + m); if (!v) f++; };
for (const [n, vp] of [["Mac", { width: 1440, height: 900 }], ["móvil", { width: 390, height: 844 }]]) {
  console.log(n); const p = await b.newPage({ viewport: vp, hasTouch: n === "móvil" }); const err = []; p.on("pageerror", e => err.push(e.message));
  await p.goto(base + "#/aprender"); await p.waitForTimeout(500);
  ok(await p.locator('.ap-tabs a[href="#/aprender/itinerarios"]').isVisible(), "pestaña «Itinerarios» en Aprender");
  await p.click('.ap-tabs a[href="#/aprender/itinerarios"]'); await p.waitForTimeout(300);
  const tjs = await p.locator(".it-tj > b").allInnerTexts(); ok(tjs.join("|") === "Sushi|Arroces valencianos|Tailandia", "tres itinerarios: " + tjs.join(", "));
  await p.click('.it-tj[href$="/sushi"]'); await p.waitForTimeout(300);
  ok(await p.locator(".it-e").count() >= 6, "Sushi: etapas " + await p.locator(".it-e").count());
  ok(await p.locator(".it-p.sig[open]").count() === 1, "la práctica que toca está abierta y marcada");
  const pid = (await p.locator(".it-p.sig").getAttribute("id")).slice(3);
  await p.click(".it-p.sig [data-itint]"); await p.click('[data-apnota="4"]'); await p.fill("[data-ittexto]", "Sardinas: el corte bien, la piel se rompió"); await p.click("[data-itguardar]"); await p.waitForTimeout(200);
  const tx = await p.locator(`#it-${pid}`).innerText(); ok(/Prueba 01/i.test(tx) && /4 \/ 5/.test(tx), "la prueba queda apuntada"); if (!/Prueba 01/i.test(tx)) console.log("   →", JSON.stringify(tx.slice(-300)));
  await p.click(`#it-${pid} [data-itya]`); await p.waitForTimeout(200);
  ok(await p.locator(`#it-${pid}.ya`).count() === 1, "«Ya me sale» la marca");
  ok((await p.locator(".it-p.sig").getAttribute("id")) !== "it-" + pid, "y la siguiente pasa a ser la que toca");
  const a = await p.evaluate(() => JSON.parse(localStorage.getItem("n-aprender"))); ok(a.itin?.[pid]?.p.length === 1 && a.itin[pid].ya, "guardado en n-aprender (se sincroniza)");
  for (const id of ["arroces", "tailandia"]) { await p.goto(base + "#/aprender/itinerarios/" + id); await p.waitForTimeout(300); ok(await p.locator(".it-e").count() >= 5, id + ": " + await p.locator(".it-e").count() + " etapas"); }
  const malos = await p.evaluate(async () => { const out = []; for (const a of document.querySelectorAll('.it-ln a')) if (!a.getAttribute("href").startsWith("#/")) out.push(a.href); return out; }); ok(!malos.length, "enlaces internos");
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "sin desbordar");
  await p.goto(base + "#/aprender/itinerarios/sushi"); await p.waitForTimeout(300);
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/itin-${vp.width}.png` });
  await p.goto(base + "#/aprender/itinerarios"); await p.waitForTimeout(300);
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/itin-lista-${vp.width}.png` });
  ok(!err.length, "sin errores " + err.join(" | ")); await p.close(); }
console.log(f ? f + " FALLOS" : "Todo bien"); await b.close();
