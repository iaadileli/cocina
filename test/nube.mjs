// Prueba de la sincronización (ejemplos/nube.js) con dos «dispositivos» y una cuenta de mentira en memoria.
// Uso: node test/nube.mjs [http://localhost:8765/index.html]
import { chromium } from "playwright-core";
const URL0 = process.argv[2] || "http://localhost:8765/index.html", FOTO = "/private/tmp/claude-1594544871/s/389364954381/scratchpad/foto.png";
const b = await chromium.launch({ channel: "chromium" });
const docs = new Map(), trozos = new Map(), listas = new Map(), pags = [];
const mezclar = (a, b) => { for (const [k, v] of Object.entries(b)) a[k] = v && typeof v === "object" && !Array.isArray(v) ? mezclar(a[k] && typeof a[k] === "object" ? a[k] : {}, v) : v; return a; };
const avisarLista = id => setTimeout(() => pags.forEach(q => q.evaluate(([id, d]) => window.__fLcb?.[id]?.(d, false), [id, listas.get(id) || null]).catch(() => {})), 40); let escrituras = 0, fallos = 0;
const ok = (c, m) => { console.log((c ? "  ✓ " : "  ✗ ") + m); if (!c) fallos++; };
const espera = ms => new Promise(r => setTimeout(r, ms));
async function dispositivo(nombre, local, ancho = 1180) {
  const ctx = await b.newContext({ viewport: { width: ancho, height: 820 } }), p = await ctx.newPage(); p.nombre = nombre; const err = []; p.on("pageerror", e => err.push(e.message)); p.err = err;
  await ctx.exposeFunction("__fListar", () => [...docs.values()]);
  await ctx.exposeFunction("__fPoner", o => { escrituras++; docs.set(o.id, JSON.parse(JSON.stringify(o))); const ds = [...docs.values()]; setTimeout(() => pags.forEach(q => q.evaluate(d => window.__fCb?.(d, { pendiente: false }), ds).catch(() => {})), 30); });
  await ctx.exposeFunction("__fTrozo", o => { trozos.set(o.id, o); });
  await ctx.exposeFunction("__fLcrear", o => { listas.set(o.id, JSON.parse(JSON.stringify(o))); avisarLista(o.id); });
  await ctx.exposeFunction("__fLponer", (id, c) => { listas.set(id, mezclar(listas.get(id) || {}, c)); avisarLista(id); });
  await ctx.exposeFunction("__fLleer", id => listas.get(id) || null);
  await ctx.exposeFunction("__fLeerTrozo", id => trozos.get(id) || null);
  await ctx.exposeFunction("__fBorrarTrozo", id => { trozos.delete(id); });
  await ctx.addInitScript(local => {
    if (!sessionStorage.getItem("ya")) { sessionStorage.setItem("ya", "1"); localStorage.clear(); for (const [k, v] of Object.entries(local)) localStorage.setItem(k, v); }
    window.__nubeFalsa = {
      alUsuario(cb) { window.__fU = cb; cb(JSON.parse(localStorage.getItem("falsa-u") || "null")); },
      entrar: async () => { const u = { uid: "u1", email: "prueba@ejemplo.com" }; localStorage.setItem("falsa-u", JSON.stringify(u)); window.__fU(u); },
      salir: async () => { localStorage.removeItem("falsa-u"); window.__fU(null); },
      esperar: async () => {},
      escuchar(uid, cb) { window.__fCb = cb; window.__fListar().then(d => cb(d, { pendiente: false })); return () => { window.__fCb = null; }; },
      poner: (uid, o) => window.__fPoner(o),
      ponerTrozo: (uid, o) => window.__fTrozo({ ...o, datos: Array.from(o.datos) }),
      leerTrozo: async (uid, id) => { const x = await window.__fLeerTrozo(id); return x && { ...x, datos: new Uint8Array(x.datos) }; },
      borrarTrozo: (uid, id) => window.__fBorrarTrozo(id),
      listaCrear: o => window.__fLcrear(o),
      listaPoner: (id, c) => window.__fLponer(id, c),
      listaEscuchar(id, cb) { (window.__fLcb ||= {})[id] = cb; window.__fLleer(id).then(d => cb(d, false)); return () => { delete window.__fLcb[id]; }; }
    };
  }, local);
  await p.goto(URL0 + "#/notas"); await p.waitForTimeout(700); pags.push(p); return p;
}
const ls = (p, k) => p.evaluate(k => JSON.parse(localStorage.getItem(k)), k);
const cena = n => JSON.stringify({ sel: n, cenas: [{ id: n, nombre: "Comida " + n, comensales: 2, tengo: [], platos: [] }] });
const lzCena = txt => JSON.stringify({ nombre: "Comida mexicana", x: 30, y: 60, s: 1, items: [{ id: "s1", t: "tx", x: 20, y: 0, k: 1, c: "#1c1a17", txt }] });

console.log("1. El Mac ya tenía cosas antes de entrar");
const A = await dispositivo("Mac", { "n-compra": cena("A"), "ejemplos-lienzo-cena": lzCena("Texto del Mac") });
ok(await A.locator('#nube [data-nube="entrar"]').isVisible(), "sin entrar se ve el botón «Entrar»");
await A.click('#nube [data-nube="entrar"]'); await A.waitForTimeout(1500);
ok(docs.has("compra") && docs.has("lz-cena"), "al entrar sube comidas y el lienzo tocado: " + [...docs.keys()].join(", "));
ok(await A.locator("#nube .nube-b.ok").count() === 1, "el botón queda en verde (guardado)");

console.log("2. El iPad también tenía cosas: se juntan sin pisar nada");
const I = await dispositivo("iPad", { "n-compra": cena("B"), "ejemplos-lienzo-cena": lzCena("Texto del iPad") });
await I.click('#nube [data-nube="entrar"]'); await I.waitForTimeout(2000);
const cI = await ls(I, "n-compra"), cA = await ls(A, "n-compra");
ok(cI.cenas.map(c => c.id).sort().join() === "A,B", "iPad: las dos comidas, " + cI.cenas.map(c => c.nombre).join(" + "));
ok(cA.cenas.map(c => c.id).sort().join() === "A,B", "Mac: le llegan las dos comidas");
const lI = await ls(I, "ejemplos-lienzos");
ok(lI.some(l => /copia/.test(l.nombre)), "iPad: su lienzo distinto queda como copia: " + lI.map(l => l.nombre).join(" | "));
ok((await ls(I, "ejemplos-lienzo-cena")).items[0].txt === "Texto del Mac", "iPad: el original es el de la cuenta");
await A.waitForTimeout(800);
ok((await ls(A, "ejemplos-lienzos")).some(l => /copia/.test(l.nombre)), "Mac: también ve la copia del iPad");

console.log("3. Borrar en el Mac → desaparece en el iPad");
await A.goto(URL0 + "#/notas/cena"); await A.waitForTimeout(600);
await A.locator('[data-h="selec"]').first().click(); await A.locator(".pane.activo").first().click({ position: { x: 300, y: 500 } }); // el lienzo pedido queda en el panel activo (ya no se duplica en los dos)
await A.keyboard.press("Meta+a"); await A.keyboard.press("Delete"); await A.waitForTimeout(1800);
ok((await ls(I, "ejemplos-lienzo-cena")).items.length === 0, "iPad: el lienzo «Comida mexicana» queda vacío");
ok(await I.locator('.pane .it[data-id="s1"]').count() === 0, "iPad: y se ve vacío sin recargar");

console.log("4. Foto en el iPad → se ve en el Mac");
await I.goto(URL0 + "#/notas/cena"); await I.waitForTimeout(600);
await I.locator('input[type=file]').setInputFiles(FOTO); await I.waitForTimeout(2500);
ok([...trozos.keys()].length >= 1, "la foto sube en trozos: " + [...trozos.keys()].join(", "));
await A.waitForTimeout(1500);
ok(await A.evaluate(() => { const i = document.querySelector('.pane .it.ft img'); return !!(i && i.complete && i.naturalWidth); }), "Mac: la foto se ve (bajada de la cuenta)");

console.log("5. Lienzo nuevo y borrado de lienzo");
await A.goto(URL0 + "#/notas"); await A.waitForTimeout(500); await A.click("#nuevo"); await A.waitForTimeout(500);
await A.locator(".pane .nombre").first().click(); await A.keyboard.press("Meta+a"); await A.keyboard.type("Lista de la semana"); await A.locator(".pane").first().click({ position: { x: 300, y: 500 } }); await A.waitForTimeout(1800);
ok((await ls(I, "ejemplos-lienzos")).some(l => l.nombre === "Lista de la semana"), "iPad: aparece el lienzo nuevo con su nombre");
const nuevo = (await ls(A, "ejemplos-lienzos")).find(l => l.nombre === "Lista de la semana").id;
await A.locator(`[data-borrar="${nuevo}"]`).click(); await A.locator(`[data-borrar-si="${nuevo}"]`).click(); await A.waitForTimeout(1800);
ok(!(await ls(I, "ejemplos-lienzos")).some(l => l.id === nuevo), "iPad: al borrarlo en el Mac desaparece");

console.log("6. Mi cocina (despensa) del iPad al Mac");
await I.goto(URL0 + "#/cocina"); await I.waitForTimeout(500);
await I.fill(`[data-pick="desp"] input`, "Pimentón de la Vera"); await I.press(`[data-pick="desp"] input`, "Enter"); await I.waitForTimeout(1800);
ok((await ls(A, "n-cocina"))?.despensa?.some(d => /Pimentón/.test(d.n)), "Mac: el pimentón está en la despensa");

console.log("6b. Favorita, nota de receta y Aprender del Mac al iPad");
await A.goto(URL0 + "#/recetas/som-tum"); await A.waitForTimeout(400); await A.click("[data-fav]"); await A.fill("[data-mnota]", "Más lima"); await A.click("[data-aaprender]"); await A.waitForTimeout(1800);
ok((await ls(I, "n-mis-recetas"))?.fav?.includes("som-tum") && (await ls(I, "n-mis-recetas"))?.notas?.["som-tum"] === "Más lima", "iPad: favorita y nota llegan");
ok((await ls(I, "n-aprender"))?.platos?.some(x => x.receta === "som-tum"), "iPad: el plato de Aprender llega");
await I.goto(URL0 + "#/aprender/platos"); await I.waitForTimeout(400); ok(/Som tum/.test(await I.locator("main").innerText()), "iPad: se ve en Aprender sin recargar nada más");

console.log("6c. Lista de la compra en directo: el Mac la comparte, el iPad marca y los dos lo ven");
await A.evaluate(() => { const c = JSON.parse(localStorage.getItem("n-compra")); c.sel = "A"; c.cenas.find(x => x.id === "A").platos = [{ id: "som-tum" }]; localStorage.setItem("n-compra", JSON.stringify(c)); window.nubeN.marcar("n-compra"); });
await A.waitForTimeout(1200); await A.goto(URL0 + "#/notas"); await A.reload(); await A.goto(URL0 + "#/compra"); await A.waitForTimeout(800);
await A.click("[data-cdirecto]"); await A.waitForTimeout(700);
const cod = (await A.evaluate(() => location.hash)).split("/")[2];
ok(cod && cod.length >= 16 && listas.has(cod), "se crea la lista compartida con su código: " + cod);
const nArt = Object.keys(listas.get(cod)?.it || {}).length; ok(nArt > 3, `con los artículos de la comida (${nArt})`);
ok(/En directo/.test(await A.locator("main").innerText()), "Mac: se ve «En directo»");
await I.goto(URL0 + "#/lista/" + cod); await I.waitForTimeout(700);
ok(await I.locator("[data-lvok]").count() === nArt, "iPad: abre el enlace y ve los mismos artículos");
await I.locator("[data-lvok]").first().check(); await I.waitForTimeout(500);
ok(await A.locator("[data-lvok]:checked").count() === 1, "Mac: ve al momento lo que ha marcado el iPad");
await A.fill("[data-lvnuevo]", "hielo"); await A.press("[data-lvnuevo]", "Enter"); await A.waitForTimeout(500);
ok(/Hielo/.test(await I.locator("main").innerText()), "iPad: le llega «Hielo», añadido en el Mac");
const M = await dispositivo("Móvil", {}, 390); await M.click('#nube [data-nube="entrar"]'); await M.waitForTimeout(1200);
await M.goto(URL0 + "#/lista/" + cod); await M.waitForTimeout(700);
ok(await M.locator("[data-lvok]").count() === nArt + 1, "móvil: también la ve");
ok(await M.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "móvil: sin desbordar");
await M.screenshot({ path: "/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/lista-movil.png", fullPage: true });
await A.screenshot({ path: "/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/lista-mac.png" });
await I.click("[data-lvdesp]"); await I.waitForTimeout(300);
ok((await ls(I, "n-cocina")).despensa.some(d => d.e === "hay"), "iPad: lo comprado pasa a la despensa como «Hay»");
await I.click("[data-lvlimpiar]"); await I.waitForTimeout(500);
ok(await A.locator("[data-lvok]").count() === nArt, "Mac: «Quitar lo comprado» lo quita en los dos (queda " + (await A.locator("[data-lvok]").count()) + ")");
await A.goto(URL0 + "#/compra"); await A.waitForTimeout(300); ok(/Lista en directo/.test(await A.locator("[data-cdirecto]").innerText()), "Comidas recuerda que esa comida ya tiene lista en directo");

console.log("6d. Foto del punto en sous vide: del Mac al iPad");
await A.goto(URL0 + "#/vacio/lengua-de-ternera"); await A.waitForTimeout(400);
await A.locator("#sv-lengua-de-ternera [data-svfoto]").first().setInputFiles(FOTO); await A.waitForTimeout(1500);
ok(await A.locator(".svft img[src]").count() === 1, "Mac: la foto sale junto a su punto");
await I.goto(URL0 + "#/vacio/lengua-de-ternera"); await I.waitForTimeout(1800);
ok(await I.locator(".svft img[src]").count() === 1, "iPad: la foto le llega (bajada de la cuenta)");
await I.click("#sv-lengua-de-ternera .svft"); await I.waitForTimeout(300); ok(await I.locator("#svver img[src]").count() === 1, "iPad: se abre en grande");
await I.click("[data-svborrar]"); await I.waitForTimeout(1500); await A.goto(URL0 + "#/vacio/lengua-de-ternera"); await A.waitForTimeout(500);
ok(await A.locator(".svft").count() === 0, "borrada en el iPad, desaparece en el Mac");

console.log("7. Sin bucles: quieto no se escribe nada");
const e0 = escrituras; await espera(4000); ok(escrituras === e0, `escrituras en 4 s de calma: ${escrituras - e0}`);

console.log("8. Salir deja el iPad limpio");
await I.click('#nube [data-nube="menu"]'); await I.click('#nube [data-nube="salir"]'); await I.waitForTimeout(800);
ok(await I.evaluate(() => localStorage.getItem("n-compra") === null && localStorage.getItem("n-cocina") === null), "iPad: sin comidas ni Mi cocina en el navegador");
ok(docs.get("compra") && JSON.parse(docs.get("compra").datos).cenas.length === 2, "la cuenta lo sigue teniendo");
await I.click('#nube [data-nube="entrar"]'); await I.waitForTimeout(1500);
ok((await ls(I, "n-compra"))?.cenas?.length === 2, "al volver a entrar, todo vuelve");

for (const p of pags) ok(!p.err.length, p.nombre + " sin errores de JavaScript " + p.err.join(" | "));
console.log(fallos ? fallos + " FALLOS" : "Todo bien"); await b.close();
