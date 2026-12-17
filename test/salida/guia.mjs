// Modo guía: botón «?», negativo, panel por página, todos los recorridos, «¿Qué es esto?», tareas guiadas, modo cocinar; Mac y móvil.
// node test/salida/guia.mjs [base] [webkit]   (webkit necesita el Playwright 1.59 del scratchpad en macOS 14)
import { chromium } from "playwright-core";
const base = process.argv[2] || "http://localhost:8765/index.html", wk = process.argv[3] === "webkit";
const br = wk ? (await import(process.env.PW_WEBKIT)).webkit : chromium;
const b = await br.launch(wk ? {} : { channel: "chromium" }); let f = 0; const ok = (v, m) => { console.log((v ? "  ✓ " : "  ✗ ") + m); if (!v) f++; };
const RUTAS = { notas: "#/notas", recetas: "#/recetas", receta: "#/recetas/curry-verde-tailandes", aprender: "#/aprender", itinerarios: "#/aprender/itinerarios", itinerario: "#/aprender/itinerarios/sushi",
  tecnica: "#/tecnica", "tecnica-ficha": null, vacio: "#/vacio", calc: "#/calc", compra: "#/compra", cocina: "#/cocina", utensilios: "#/utensilios" };
async function vis(p, sel) { for (const s of sel.split(/,(?![^\[(]*[\])])/).map(x => x.trim())) { const l = p.locator(s), n = await l.count(); for (let i = 0; i < n; i++) if (await l.nth(i).isVisible()) return l.nth(i); } return null; }
const c = s => async p => (await vis(p, s)).click();
const fl = (s, t) => async p => { const e = await vis(p, s); await e.click(); await e.fill(t); };
const ACC = {
  buscar: { 0: c("#q"), 1: fl("#paleta input", "curry"), 2: c("#paleta li[role='option']") },
  filtrar: { 2: c("#filtros .fz:not(:disabled)"), 4: c(".indice li a") },
  cocinar: { 2: c("[data-cocinar]"), 4: c("#cocinar .ck-b .sig"), 7: c("#cocinar .ck-der [data-ckfuera]") },
  temporizador: { 1: c(".pas button.tmp"), 4: c("#q"), 5: async p => { await fl("#paleta input", "10 min")(p); await p.waitForTimeout(200); await p.keyboard.press("Enter"); }, 6: c("#relojes [data-rfuera]") },
  cena: { 2: c("[data-cnueva]"), 5: async p => { await fl("[data-pick='cena'] input", "curry")(p); await p.waitForTimeout(250); await c(".pick-r li[data-pi]")(p); } },
  valorar: { 1: c("[data-checha]"), 2: c(".memo button") },
  lienzo: { 1: c("#nuevo"), 3: c("[data-h='lapiz']"), 4: async p => { const e = await vis(p, ".pane.activo, .pane"), r = await e.boundingBox(); await p.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await p.mouse.down(); await p.mouse.move(r.x + r.width / 2 + 60, r.y + r.height / 2 + 40, { steps: 8 }); await p.mouse.up(); },
    5: async p => { if (await vis(p, "[data-h='iconos']")) await c("[data-h='iconos']")(p); await p.waitForTimeout(300); await fl(".pnl-ic input", "ajo")(p); await p.waitForTimeout(300); await c(".pnl-ic .rej [data-ic]")(p); } },
  itinerario: { 1: c(".it-tj"), 4: c("details.it-p[open] [data-itint]"), 5: async p => { await c(".ap-form [data-apnota='4']")(p); await c("[data-itguardar]")(p); } },
  fermento: { 2: c(".empezar button") },
};
const est = p => p.evaluate(() => window.guia.estado());
const dentroVista = p => p.evaluate(() => { const e = document.querySelector(".gu-burb:not([hidden]), .gu-panel:not([hidden])"); if (!e) return true; const r = e.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; });
for (const [n, vp] of [["Mac", { width: 1440, height: 900 }], ["móvil", { width: 390, height: 844 }]]) {
  console.log(n + (wk ? " (WebKit)" : "")); const ctx = await b.newContext({ viewport: vp, hasTouch: n === "móvil" }); const p = await ctx.newPage(); const err = []; p.on("pageerror", e => err.push(e.message));
  await p.goto(base + "#/compra"); await p.waitForTimeout(600);
  ok(await p.locator("#cab [data-guia]").isVisible(), "botón «?» en la cabecera");
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "la cabecera no desborda con el botón");
  await p.click("#cab [data-guia]"); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !document.querySelector(".gu").hidden && getComputedStyle(document.querySelector(".gu-n2")).mixBlendMode === "difference"), "se pone en negativo");
  ok(/Cenas/.test(await p.locator(".gu-panel .gu-pag").innerText()), "el panel sabe que estás en Cenas");
  ok(await dentroVista(p), "el panel cabe en la pantalla");
  // el color de la guía es el de cada sección, y legible sobre negro
  const luz = async h => { await p.evaluate(x => { location.hash = x; }, h); await p.waitForTimeout(400); return p.evaluate(() => getComputedStyle(document.querySelector(".gu")).getPropertyValue("--gu-luz").trim()); };
  const lN = await luz("#/notas"), lR = await luz("#/recetas"), lA = await luz("#/aprender");
  ok(lN !== lR && lR !== lA && lN !== lA, `cada sección con su color: ${lN} · ${lR} · ${lA}`);
  // el buscador de la web, abierto: la guía se hace pestaña y no se va; al cerrarlo, vuelve
  await c("#q")(p); await p.waitForTimeout(300); await p.keyboard.type("salsa de cacahuete"); await p.waitForTimeout(250);
  ok(await p.evaluate(() => document.querySelector(".gu-panel").hidden && !document.querySelector(".gu-pill").hidden && window.guia.activa()), "con el buscador abierto, la guía queda como pestaña");
  ok(await p.evaluate(() => { const r = document.querySelector("#paleta li[role='option']").getBoundingClientRect(), e = document.elementFromPoint(r.x + 20, r.y + r.height / 2); return !e.closest(".gu"); }), "la guía no tapa los resultados del buscador");
  await p.keyboard.press("Enter"); await p.waitForTimeout(800);
  ok(await p.evaluate(() => !document.querySelector(".gu-panel").hidden && window.guia.estado().pagina === "receta"), "al elegir, la guía vuelve con la receta");
  // con la guía abierta, lo que tocas funciona y, al lado, sale qué es y qué tiene dentro
  await p.evaluate(() => { location.hash = "#/notas"; }); await p.waitForTimeout(700);
  if (n === "móvil") await c('.gu-panel [data-gu="plegar"]')(p);
  await c("[data-h='lapiz']")(p); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelector("[data-h='lapiz']").getAttribute("aria-pressed") === "true"), "con la guía, «Lápiz» funciona");
  ok(await p.evaluate(() => !document.querySelector(".gu-ficha").hidden && document.querySelector(".gu-ficha h2").innerText === "Lápiz"), "y al lado sale la ficha de «Lápiz»");
  ok(await p.evaluate(() => { const r = document.querySelector(".gu-ficha").getBoundingClientRect(), b = document.querySelector("[data-h='lapiz']").getBoundingClientRect(); return r.right <= b.left || r.left >= b.right || r.bottom <= b.top || r.top >= b.bottom; }), "la ficha no tapa lo tocado");
  if (n === "móvil") await c("[data-h='iconos']")(p);
  await c("[data-ic]")(p); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const f = document.querySelector(".gu-ficha"); return !f.hidden && /Iconos/.test(f.innerText) && f.querySelector("h2").innerText !== "Iconos"; }), "un icono: la ficha dice su nombre y que es de Iconos");
  await c('.gu-ficha [data-gu="cfich"]')(p); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.querySelector(".gu-ficha").hidden), "la ficha se cierra con la ×");
  if (n === "móvil") await c(".gu-pill")(p);
  await p.evaluate(() => { location.hash = "#/compra"; }); await p.waitForTimeout(500);
  await c("header nav a[href='#/recetas']")(p); await p.waitForTimeout(500);
  ok(await p.evaluate(() => location.hash === "#/recetas" && !document.querySelector(".gu-ficha").hidden && document.querySelector(".gu-ficha h2").innerText === "Recetas"), "tocar «Recetas» te lleva y te explica qué es");
  await c('.gu-ficha [data-gu="cfich"]')(p); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.querySelector(".gu-panel").hidden), "al cerrar la ficha, vuelve el panel");
  // el buscador de la guía ofrece buscar en la web
  await p.fill(".gu-q", "salsa de cacahuete"); await p.waitForTimeout(250); await c('.gu-panel [data-gu="web"]')(p); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !document.querySelector("#paleta").hidden && document.querySelector("#paleta input").value === "salsa de cacahuete" && window.guia.activa()), "«Buscar en toda la cocina» abre el buscador con el texto");
  await p.keyboard.press("Escape"); await p.waitForTimeout(400); await p.fill(".gu-q", ""); await p.evaluate(() => { location.hash = "#/compra"; }); await p.waitForTimeout(500);
  ok(await p.evaluate(() => window.guia.activa() && !document.querySelector(".gu-panel").hidden), "Esc en el buscador de la web no apaga la guía");
  // recorrido de cada página
  for (const [id, r] of Object.entries(RUTAS)) { if (!r) continue;
    await p.evaluate(h => { location.hash = h; }, r); await p.waitForTimeout(700);
    const e0 = await est(p); if (e0.pagina !== id) { ok(false, `${r}: la guía cree que es «${e0.pagina}»`); continue; }
    if (!(await vis(p, '.gu-panel [data-gu="recorrido"]'))) { ok(false, `${id}: sin «Enséñame esta página»`); continue; }
    await c('.gu-panel [data-gu="recorrido"]')(p); await p.waitForTimeout(500);
    let pasos = 0, malos = [];
    for (let k = 0; k < 20; k++) { const e = await est(p); if (e.modo !== "paso") break;
      const fin = await p.locator(".gu-burb h2").innerText().catch(() => ""); if (/^(Ya está|Hecho)$/.test(fin)) break;
      pasos++; let m = false; for (let w = 0; w < 12 && !m; w++) { m = await p.evaluate(() => !document.querySelector(".gu-marco").hidden); if (!m) await p.waitForTimeout(250); } // en el móvil, bajar hasta el final de una página larga lleva su rato if (!m) malos.push("sin marco: " + fin);
      if (!(await dentroVista(p))) malos.push("burbuja fuera: " + fin);
      await c('.gu-burb [data-gu="sig"]')(p); await p.waitForTimeout(450); }
    ok(pasos >= 2 && !malos.length, `recorrido de ${id}: ${pasos} pasos${malos.length ? " · " + malos.join(" · ") : ""}`);
    await c('.gu-burb [data-gu="fin"]')(p); await p.waitForTimeout(250);
    ok(await p.evaluate(() => document.querySelector(".gu-n1").style.clipPath === "none" && document.querySelector(".gu-marco").hidden), `  al acabar no queda ningún recorte`); }
  // buscador de la guía y «Algo no va»
  await p.fill(".gu-panel .gu-q", "borrar"); await p.waitForTimeout(200);
  ok(await p.locator(".gu-panel .gu-res [data-gu-problema], .gu-panel .gu-res [data-gu-pieza]").count() >= 2, "el buscador de la guía encuentra «borrar»");
  await p.fill(".gu-panel .gu-q", "temporizador no suena"); await p.waitForTimeout(200); await c(".gu-panel .gu-res [data-gu-problema]")(p); await p.waitForTimeout(500);
  ok(/no suena/.test(await p.locator(".gu-burb h2").innerText()), "«Algo no va» responde");
  await c('.gu-burb [data-gu="sig"]')(p); await p.waitForTimeout(300); await c('.gu-burb [data-gu="fin"]')(p); await p.waitForTimeout(300);
  await p.fill(".gu-panel .gu-q", "minimapa"); await p.waitForTimeout(200); await c(".gu-panel .gu-res [data-gu-pieza]")(p); await p.waitForTimeout(1500);
  ok((await est(p)).pagina === "notas" && /Minimapa/.test(await p.locator(".gu-burb h2").innerText()) && await p.evaluate(() => !document.querySelector(".gu-marco").hidden), "buscar «minimapa» te lleva a Notas y lo señala");
  await c('.gu-burb [data-gu="sig"]')(p); await p.waitForTimeout(300); await c('.gu-burb [data-gu="fin"]')(p); await p.waitForTimeout(300);
  await p.fill(".gu-panel .gu-q", ""); await p.evaluate(() => { location.hash = "#/compra"; }); await p.waitForTimeout(600);
  // ¿Qué es esto?
  await p.evaluate(() => { location.hash = "#/compra"; }); await p.waitForTimeout(600);
  await c('.gu-panel [data-gu="seguro"]')(p); await p.waitForTimeout(200);
  ok(await p.locator('.gu-panel [data-gu="seguro"]').getAttribute("aria-checked") === "true", "el interruptor «Explícame sin que se active» se enciende");
  await p.click("#q", { force: true }); await p.waitForTimeout(400);
  ok((await p.locator(".gu-ficha h2").innerText()) === "Buscar" && await p.locator("#paleta").isHidden(), "con el interruptor encendido, explica Buscar y no abre el buscador");
  await p.click("[data-cnueva]", { force: true }); await p.waitForTimeout(300);
  const nc = await p.evaluate(() => JSON.parse(localStorage.getItem("n-compra") || "{}").cenas?.length);
  ok((await p.locator(".gu-ficha h2").innerText()) === "+ Otra cena", "explica «+ Otra cena»…"); ok(nc === undefined || nc === 1, "…sin crear una cena");
  await c('.gu-ficha [data-gu="seguro"]')(p); await p.waitForTimeout(200);
  await p.click("#q", { force: true }); await p.waitForTimeout(400);
  ok(await p.locator("#paleta").isVisible(), "con «Volver a usar la web», Buscar vuelve a abrir el buscador");
  await p.keyboard.press("Escape"); await p.waitForTimeout(300); await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  if (!(await p.evaluate(() => document.documentElement.classList.contains("guia")))) { await p.click("[data-guia]"); await p.waitForTimeout(700); }
  // tareas
  for (const t of ["vuelta", ...Object.keys(ACC)]) {
    await p.evaluate(() => { location.hash = "#/"; }); await p.waitForTimeout(500);
    if (await p.locator(".gu-pill").isVisible()) await p.click(".gu-pill");
    await p.evaluate(() => document.querySelectorAll(".gu-panel details").forEach(d => d.open = true));
    await c(`.gu-panel [data-gu-tarea="${t}"]`)(p); await p.waitForTimeout(700);
    let fin = "", log = [];
    for (let k = 0; k < 40; k++) { const e = await est(p); const h = await p.locator(".gu-burb h2").innerText().catch(() => "");
      if (/^(Hecho|Ya está)$/.test(h) && e.modo === "paso" && !(await vis(p, '.gu-burb [data-gu="sig"]'))) { fin = h; break; }
      const espera = await p.locator(".gu-burb .gu-hazlo:not(.gu-ok)").count();
      if (espera) { const a = ACC[t]?.[e.i]; if (!a) { log.push(`paso ${e.i} espera y no sé hacerlo`); break; } try { await a(p); } catch (x) { log.push(`paso ${e.i}: ${x.message.split("\n")[0]}`); break; } await p.waitForTimeout(1400);
        if ((await est(p)).i === e.i) { log.push(`paso ${e.i} no avanzó al hacerlo`); break; } }
      else { await c('.gu-burb [data-gu="sig"]')(p); await p.waitForTimeout(500); } }
    ok(fin === "Hecho" && !log.length, `tarea ${t}${log.length ? ": " + log.join("; ") : ""}`);
    await c('.gu-burb [data-gu="fin"]')(p); await p.waitForTimeout(300);
    ok(await p.locator(`.gu-panel [data-gu-tarea="${t}"].hecha`).count() === 1, `  y queda marcada ✓`);
    if (await p.locator("#cocinar").count()) await p.evaluate(() => document.querySelector("#cocinar [data-ckfuera]")?.click());
  }
  // Esc con el buscador de la web abierto: lo cierra la web, la tarea sigue
  await p.evaluate(() => { location.hash = "#/"; }); await p.waitForTimeout(500);
  await p.evaluate(() => document.querySelectorAll(".gu-panel details").forEach(d => d.open = true)); await c('.gu-panel [data-gu-tarea="buscar"]')(p); await p.waitForTimeout(600);
  await p.click("#q"); await p.waitForTimeout(1500); await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  ok(await p.locator("#paleta").isHidden() && (await est(p)).tarea === "buscar", "Esc cierra el buscador de la web sin cortar la tarea");
  // te vas de la página en mitad de una tarea: «Llévame»
  await p.evaluate(() => { location.hash = "#/recetas"; }); await p.waitForTimeout(400);
  await c('.gu-burb [data-gu="terminar"]')(p); await p.waitForTimeout(300);
  await p.evaluate(() => document.querySelectorAll(".gu-panel details").forEach(d => d.open = true)); await c('.gu-panel [data-gu-tarea="cena"]')(p); await p.waitForTimeout(900);
  for (let k = 0; k < 8 && !(await p.locator(".gu-burb .gu-hazlo:not(.gu-ok)").count()); k++) { await c('.gu-burb [data-gu="sig"]')(p); await p.waitForTimeout(500); } // hasta un paso que espera algo
  await p.evaluate(() => { location.hash = "#/tecnica"; }); await p.waitForTimeout(900);
  ok(await p.locator('.gu-burb [data-gu="llevame"]').isVisible(), "si te vas de la página, ofrece «Llévame»");
  await c('.gu-burb [data-gu="llevame"]')(p); await p.waitForTimeout(1200);
  ok((await est(p)).pagina === "compra" && await p.evaluate(() => !document.querySelector(".gu-marco").hidden), "…y te devuelve a Cenas con lo que tocaba señalado");
  await c('.gu-burb [data-gu="terminar"]')(p); await p.waitForTimeout(300);
  ok(await p.locator('.gu-panel [data-gu="seguir"]').isVisible(), "ofrece «Seguir con…» la tarea a medias");
  // plegada, la pestaña no tapa botones de la web
  await c('.gu-panel [data-gu="plegar"]')(p); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const r = document.querySelector(".gu-pill").getBoundingClientRect(); for (const fx of [.2, .5, .8]) for (const fy of [.3, .7]) { const e = document.elementsFromPoint(r.left + r.width * fx, r.top + r.height * fy).find(e => !e.closest(".gu")); if (e?.closest("a,button,input,select,textarea,summary,label")) return false; } return true; }), "la pestaña «Guía» plegada no tapa botones");
  await p.click(".gu-pill"); await p.waitForTimeout(300);
  // modo cocinar: botón dentro y página propia
  await p.keyboard.press("Escape"); await p.waitForTimeout(600);
  await p.evaluate(() => { location.hash = "#/recetas/curry-verde-tailandes"; }); await p.waitForTimeout(600); await p.click("[data-cocinar]"); await p.waitForTimeout(300);
  await p.click("#cocinar [data-guia]"); await p.waitForTimeout(800);
  ok((await est(p)).pagina === "cocinar" && /Modo cocinar/.test(await p.locator(".gu-panel .gu-pag").innerText()), "en el modo cocinar, la guía habla del modo cocinar");
  await p.keyboard.press("Escape"); await p.waitForTimeout(700);
  ok(await p.evaluate(() => document.querySelector(".gu").hidden), "Esc sale de la guía y la web vuelve a su color");
  ok(!err.length, "sin errores" + (err.length ? ": " + err.join(" | ") : ""));
  await ctx.close();
}
await b.close(); console.log(f ? `✗ ${f} fallos` : "Todo bien"); process.exit(f ? 1 : 0);
