// Voz del modo cocinar con un reconocedor de mentira: se le «dicen» frases y se mira qué hace.
import { chromium } from "playwright-core";
const URL0 = process.argv[2] || "http://localhost:8765/index.html";
const b = await chromium.launch({ channel: "chromium" }); let fallos = 0; const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) fallos++; };
for (const [nombre, vp] of [["Mac", { width: 1440, height: 900 }], ["móvil", { width: 390, height: 844 }]]) {
  console.log(nombre);
  const p = await b.newPage({ viewport: vp }); const err = []; p.on("pageerror", e => err.push(e.message));
  await p.addInitScript(() => {
    window.__dicho = [];
    window.SpeechRecognition = window.webkitSpeechRecognition = class { start() { window.__sr = this; } stop() {} abort() {} };
    Object.defineProperty(window, "speechSynthesis", { value: { speaking: false, cancel() {}, getVoices: () => [{ name: "Mónica", lang: "es-ES" }, { name: "Mónica (mejorada)", lang: "es-ES" }, { name: "Jorge", lang: "es-ES" }, { name: "Samantha", lang: "en-US" }], addEventListener() {}, speak: u => { window.__dicho.push(u.text); window.__voz = u.voice?.name; } } });
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
    window.__oir = t => window.__sr.onresult({ results: [[{ transcript: t }]] });
  });
  await p.goto(URL0 + "#/recetas/curry-verde-tailandes"); await p.waitForTimeout(500);
  await p.click("[data-cocinar]"); await p.waitForTimeout(200);
  ok(await p.locator("[data-ckvoz]").isVisible(), "hay botón «Voz»");
  await p.click("[data-ckvoz]"); await p.waitForTimeout(200);
  ok(/Escuchando/.test(await p.locator("[data-ckvoz]").innerText()), "se pone «Escuchando»");
  ok(await p.evaluate(() => window.__voz) === "Mónica (mejorada)", "elige sola la voz mejorada: " + await p.evaluate(() => window.__voz));
  const ops = await p.locator("[data-ckvozsel] option").allInnerTexts(); ok(ops.join("|") === "Mónica|Mónica (mejorada)|Jorge", "selector solo con voces en español: " + ops.join(", "));
  await p.selectOption("[data-ckvozsel]", "Jorge"); await p.waitForTimeout(100);
  ok(await p.evaluate(() => window.__voz === "Jorge" && localStorage.getItem("voz-nombre") === "Jorge"), "al elegir Jorge, habla con Jorge y lo recuerda");
  ok((await p.evaluate(() => window.__dicho)).some(x => /^Paso 1 de/.test(x)), "lee el paso 1 en voz alta");
  await p.evaluate(() => window.__oir("siguiente")); await p.waitForTimeout(150);
  ok(/Paso 2 de/.test(await p.locator(".ck-p small").innerText()), "«siguiente» pasa al paso 2");
  ok(/^Paso 2 de/.test((await p.evaluate(() => window.__dicho)).at(-1)), "y lo lee");
  await p.evaluate(() => window.__oir("vuelve atrás")); await p.waitForTimeout(150);
  ok(/Paso 1 de/.test(await p.locator(".ck-p small").innerText()), "«vuelve atrás» vuelve al 1");
  await p.evaluate(() => window.__oir("ingredientes")); await p.waitForTimeout(150);
  ok(/^Ingredientes:/.test((await p.evaluate(() => window.__dicho)).at(-1)), "«ingredientes» los lee");
  await p.evaluate(() => window.__oir("pon un temporizador de cinco minutos")); await p.waitForTimeout(200);
  ok(await p.locator("#relojes .rlj").count() === 1, "«temporizador de cinco minutos» crea un reloj");
  ok(/5 min/.test(await p.locator("#relojes").innerText()) || /4:5\d|5:00/.test(await p.locator("#relojes").innerText()), "de 5 minutos: " + (await p.locator("#relojes").innerText()).replace(/\s+/g, " "));
  await p.evaluate(() => window.__oir("media hora de temporizador")); await p.waitForTimeout(200);
  ok(await p.locator("#relojes .rlj").count() === 2, "«media hora» también");
  ok(await p.locator(".ck-oido").isVisible(), "se ve lo último que ha oído");
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/voz-on-${vp.width}.png` });
  await p.evaluate(() => window.__oir("cállate")); await p.waitForTimeout(150);
  ok(/^Voz$/.test(await p.locator("[data-ckvoz]").innerText()), "«cállate» deja de escuchar");
  await p.screenshot({ path: `/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/voz-${vp.width}.png` });
  await p.click("[data-ckvoz]"); await p.keyboard.press("Escape"); await p.waitForTimeout(150);
  ok(await p.locator("#cocinar").count() === 0, "al cerrar el modo cocinar se apaga todo");
  ok(!err.length, "sin errores " + err.join(" | ")); await p.close();
}
console.log(fallos ? fallos + " FALLOS" : "Todo bien"); await b.close();
