// node test/flujos.mjs [URL] → recorre los flujos nuevos (buscador ⌘K, receta, modo cocinar, comidas, aprender, mi cocina, calculadoras)
import { chromium } from "playwright-core";
const U = process.argv[2] || "http://localhost:8765/index.html";
const b = await chromium.launch({ channel: "chromium" }); let fallos = 0;
const ok = (c, t) => { console.log((c ? "  ✓ " : "  ✗ ") + t); if (!c) fallos++; };
for (const [nom, vp] of [["mac", { width: 1440, height: 900 }], ["móvil", { width: 390, height: 844 }]]) {
  console.log(nom);
  const ctx = await b.newContext({ viewport: vp, hasTouch: nom === "móvil" }), p = await ctx.newPage(), errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  const ls = k => p.evaluate(k => JSON.parse(localStorage.getItem(k)), k);
  await p.goto(U + "#/recetas"); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(500);
  // buscador
  await p.click("[data-buscar]"); await p.keyboard.type("lengua"); await p.waitForTimeout(150);
  const gs = await p.$$eval("#paleta h5", hs => hs.map(h => h.textContent));
  ok(gs.includes("Sous vide") && gs.includes("Recetas"), "buscador: «lengua» sale en recetas y sous vide (" + gs.join(", ") + ")");
  await p.keyboard.press("Enter"); await p.waitForTimeout(300); ok(/#\/(recetas|vacio)\//.test(p.url()), "buscador: Intro abre " + p.url().split("#")[1]);
  await p.keyboard.press(nom === "mac" ? "Meta+k" : "Control+k"); await p.keyboard.type("10 min"); await p.waitForTimeout(100); await p.keyboard.press("Enter"); await p.waitForTimeout(1200);
  ok(await p.locator("#relojes .rlj").count() === 1, "buscador: «10 min» pone un temporizador");
  ok(/9:5\d/.test(await p.locator("#relojes .rlj b").innerText()), "temporizador corre: " + await p.locator("#relojes .rlj b").innerText());
  await p.click("[data-rfuera]");
  // receta
  await p.goto(U + "#/recetas/curry-verde-tailandes"); await p.waitForTimeout(400);
  await p.click("[data-fav]"); ok((await ls("n-mis-recetas")).fav.includes("curry-verde-tailandes"), "favorita guardada");
  await p.click("#ing li[data-ingk] >> nth=1"); ok(await p.locator("#ing li.ok").count() === 1, "ingrediente tachado");
  await p.click(".pas .tmp >> nth=0"); ok(await p.locator("#relojes .rlj").count() === 1, "tiempo de un paso → temporizador: " + await p.locator("#relojes small").first().innerText());
  await p.click("[data-rfuera]");
  await p.fill("[data-mnota]", "Menos azúcar"); await p.waitForTimeout(700); ok((await ls("n-mis-recetas")).notas["curry-verde-tailandes"] === "Menos azúcar", "nota de la receta guardada");
  await p.click("[data-aaprender]"); ok((await ls("n-aprender")).platos.some(x => x.receta === "curry-verde-tailandes"), "«Quiero aprenderla» la apunta en Aprender");
  await p.click("[data-cocinar]"); await p.waitForTimeout(200); ok(await p.isVisible("#cocinar"), "modo cocinar abierto");
  const t1 = await p.locator(".ck-p small").innerText(); await p.click('[data-ckpaso="1"]'); const t2 = await p.locator(".ck-p small").innerText(); ok(t1 !== t2 && /Paso 2/.test(t2), "siguiente paso: " + t2);
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/flujo-${nom}-cocinar.png` });
  await p.click("[data-ckfuera] >> nth=0"); ok(!(await p.locator("#cocinar").count()), "modo cocinar cerrado");
  // comidas
  await p.click("[data-acompra]"); await p.goto(U + "#/compra"); await p.waitForTimeout(400);
  const n0 = await p.locator(".platos .pl").count();
  await p.click('[data-pick="cena"] input'); await p.keyboard.type("tacos"); await p.waitForTimeout(150);
  ok(await p.locator('[data-pick="cena"] li[data-pi]').count() > 0, "buscador de platos enseña resultados");
  await p.keyboard.press("Enter"); await p.waitForTimeout(300); ok(await p.locator(".platos .pl").count() === n0 + 1, "plato añadido con Intro");
  await p.fill("[data-chora]", "21:30"); await p.locator("[data-chora]").dispatchEvent("change"); await p.waitForTimeout(300);
  ok(await p.locator(".plan li").count() > 1, "plan del día con hora: " + (await p.locator(".plan li b").allInnerTexts()).join(" "));
  const nc = (await ls("n-compra")).cenas.length; await p.click("[data-crepetir]"); ok((await ls("n-compra")).cenas.length === nc + 1, "repetir comida crea otra");
  await p.click("[data-ccocinar]"); await p.waitForTimeout(200); ok(await p.locator(".ck-tabs button").count() > 1, "cocinar la cena: pestañas por plato (" + await p.locator(".ck-tabs button").count() + ")");
  await p.keyboard.press("Escape");
  // aprender
  await p.goto(U + "#/aprender/platos"); await p.waitForTimeout(300);
  await p.click('[data-pick="aprender"] input'); await p.keyboard.type("Pato laqueado"); await p.waitForTimeout(150); await p.keyboard.press("Enter"); await p.waitForTimeout(200);
  ok((await ls("n-aprender")).platos.some(x => x.titulo === "Pato laqueado"), "aprender: plato libre añadido");
  await p.click('.qu .tj:has-text("Pato laqueado") [data-apint]'); await p.click('[data-apnota="4"]'); await p.fill("[data-aptexto]", "Piel crujiente"); await p.click("[data-apguardar]"); await p.waitForTimeout(200);
  ok((await ls("n-aprender")).platos.find(x => x.titulo === "Pato laqueado").intentos[0]?.nota === 4, "aprender: intento guardado y pasa a Practicando");
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/flujo-${nom}-aprender.png`, fullPage: true });
  // mi cocina
  await p.goto(U + "#/cocina"); await p.waitForTimeout(300);
  await p.click("[data-dsug] >> nth=0"); const d = (await ls("n-cocina")).despensa; ok(d.length === 1, "despensa: sugerencia de un toque (" + d[0]?.n + ")");
  await p.click('[data-pick="desp"] input'); await p.keyboard.type("Pimentón de la Vera"); await p.keyboard.press("Enter"); await p.waitForTimeout(200); await p.click('li:has-text("Pimentón") [data-dest$="|no"]'); await p.goto(U + "#/compra"); await p.waitForTimeout(300);
  ok(await p.locator("[data-repuesto]").count() === 1, "lo que se acabó sale en «Reponer»");
  await p.click("[data-repuesto]"); ok((await ls("n-cocina")).despensa.find(x => /Pimentón/.test(x.n)).e === "hay", "comprado → vuelve a «Hay»");
  // calculadoras
  for (const k of ["salmuera", "equilibrio", "seco", "cura", "pasteurizar", "masa", "molde", "temperatura", "medidas"]) { await p.goto(U + "#/calc/" + k); await p.waitForTimeout(150); const t = await p.locator("#cr").innerText(); ok(t.trim().length > 5, `calc ${k}: ${t.split("\n")[0].slice(0, 60)}`); }
  await p.goto(U + "#/calc/escalar"); await p.waitForTimeout(150); await p.click('[data-pick="calc"] input'); await p.keyboard.type("shio koji"); await p.waitForTimeout(100); await p.keyboard.press("Enter"); await p.fill('[data-c="tengo"]', "200"); await p.waitForTimeout(100);
  ok(/×/.test(await p.locator("#cr").innerText()), "calc escalar: " + (await p.locator("#cr .frase").innerText().catch(() => "—")));
  await p.goto(U + "#/calc/salmuera"); await p.click('[data-cpre="pct=2"]'); ok(/20,4 g/.test(await p.locator("#cr").innerText()), "chip 2 %: " + (await p.locator("#cr .frase").innerText()));
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/flujo-${nom}-calc.png` });
  ok(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), "sin desborde horizontal");
  ok(!errs.length, "sin errores " + errs.join(" | "));
  await ctx.close();
}
await b.close(); console.log(fallos ? fallos + " FALLOS" : "Todo bien"); process.exit(fallos ? 1 : 0);
