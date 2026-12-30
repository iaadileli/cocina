// node test/salida/lienzo-pro.mjs → prueba las funciones «pro» del lienzo de Notas contra http://localhost:8765
import { chromium } from "playwright-core";
const U = "http://localhost:8765/index.html#/notas", OUT = process.env.OUT || "inventario/tmp/notas";
const b = await chromium.launch({ channel: "chromium" });
let fallos = 0; const ok = (n, c, extra = "") => { console.log(`${c ? "✓" : "✗"} ${n}${extra ? " · " + extra : ""}`); if (!c) fallos++; };
const errores = [];
async function pagina(vp, touch = false) {
  const ctx = await b.newContext({ viewport: vp, hasTouch: touch, isMobile: false }), p = await ctx.newPage();
  p.on("pageerror", e => errores.push(e.message)); p.on("console", m => m.type() === "error" && errores.push(m.text()));
  await p.goto(U); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(900);
  return { p, ctx, cdp: await ctx.newCDPSession(p) };
}
const st = (p, id = "cena") => p.evaluate(id => JSON.parse(localStorage.getItem("ejemplos-lienzo-" + id) || "null"), id);
const n = async (p, f, id) => (await st(p, id))?.items.filter(f).length ?? 0;
const arrastra = async (p, x0, y0, x1, y1, pasos = 10) => { await p.mouse.move(x0, y0); await p.mouse.down(); await p.mouse.move(x1, y1, { steps: pasos }); await p.mouse.up(); };
const bbR = r => r.x + r.width;
const solapa = (a, c) => a.x < c.x + c.width && a.x + a.width > c.x && a.y < c.y + c.height && a.y + a.height > c.y;

// ── 1. Escritorio (ratón) ──
{
  const { p } = await pagina({ width: 1440, height: 900 }), pane = p.locator(".pane").first(), bb = await pane.boundingBox();
  // menú flotante sobre un texto
  const t2 = pane.locator('.it[data-id="s2"]'); const r2 = await t2.boundingBox();
  await p.mouse.click(r2.x + 30, r2.y + 20); await p.waitForTimeout(150);
  const ms = pane.locator(".msel"), rm = await ms.boundingBox();
  ok("menú flotante visible al elegir", await ms.isVisible());
  ok("el menú no tapa lo elegido", rm && !solapa(rm, r2));
  await p.screenshot({ path: `${OUT}/escritorio-menu.png` });
  // duplicar
  const nt0 = await n(p, t => t.t === "tx"); await ms.locator('[data-m="dup"]').click(); await p.waitForTimeout(100);
  ok("Duplicar desde el menú", await n(p, t => t.t === "tx") === nt0 + 1);
  await p.keyboard.press("Meta+d"); ok("⌘D duplica", await n(p, t => t.t === "tx") === nt0 + 2);
  await p.keyboard.press("Meta+z"); await p.keyboard.press("Meta+z"); ok("⌘Z deshace los duplicados", await n(p, t => t.t === "tx") === nt0);
  // tamaño y orden
  await p.mouse.click(r2.x + 30, r2.y + 20); const k0 = (await st(p)).items.find(t => t.id === "s2").k;
  await ms.locator('[data-m="mas"]').click(); ok("Más grande ×1,25", Math.abs((await st(p)).items.find(t => t.id === "s2").k / k0 - 1.25) < .001);
  await p.keyboard.press("["); ok("[ manda detrás", (await st(p)).items[0].id === "s2");
  await p.keyboard.press("]"); ok("] trae delante", (await st(p)).items.at(-1).id === "s2");
  // color
  await ms.locator('[data-m="col"]').click(); await ms.locator('[data-m="c"]').nth(1).click(); ok("Color desde el menú", (await st(p)).items.find(t => t.id === "s2").c === "#f2b705");
  // empujar con flechas
  const x0 = (await st(p)).items.find(t => t.id === "s2").x, s0 = (await st(p)).s;
  await p.keyboard.press("ArrowRight"); await p.keyboard.press("Shift+ArrowRight");
  ok("Flechas empujan 1 y 10 px", Math.abs(((await st(p)).items.find(t => t.id === "s2").x - x0) * s0 - 11) < .01);
  // bloquear
  await p.keyboard.press("Meta+l"); ok("⌘L bloquea", (await st(p)).items.find(t => t.id === "s2").lk === true);
  ok("candado visible", await pane.locator(".candado").isVisible());
  await p.screenshot({ path: `${OUT}/escritorio-bloqueado.png` });
  const rb = await t2.boundingBox(); await arrastra(p, rb.x + 30, rb.y + 20, rb.x + 130, rb.y + 90);
  const xb = (await st(p)).items.find(t => t.id === "s2").x; ok("bloqueado no se mueve", Math.abs(xb - (x0 + 11 / s0)) < .01);
  await p.keyboard.press("e"); const rb2 = await t2.boundingBox(); await arrastra(p, rb2.x + 20, rb2.y + 20, rb2.x + 60, rb2.y + 40, 4);
  ok("bloqueado resiste a la goma", (await st(p)).items.some(t => t.id === "s2"));
  await p.keyboard.press("s"); await arrastra(p, bb.x + 5, bb.y + 70, bb.x + bb.width - 5, bb.y + bb.height - 90, 6);
  ok("el recuadro no elige lo bloqueado", await p.evaluate(() => !document.querySelector('.pane .it[data-id="s2"]').classList.contains("gsel")));
  await p.keyboard.press("Escape"); await p.mouse.click((await t2.boundingBox()).x + 20, (await t2.boundingBox()).y + 20);
  await ms.locator('[data-m="bloq"]').click(); ok("Desbloquear", !(await st(p)).items.find(t => t.id === "s2").lk);
  await p.keyboard.press("Escape");
  // doble clic en vacío (ratón) crea texto
  await p.waitForTimeout(500); const ntx = await n(p, t => t.t === "tx"); await p.mouse.dblclick(bb.x + bb.width * .5, bb.y + bb.height * .72); await p.waitForTimeout(150); await p.keyboard.type("Doble clic"); await p.keyboard.press("Escape"); await p.mouse.click(bb.x + bb.width * .9, bb.y + bb.height * .9); await p.waitForTimeout(300);
  ok("doble clic en vacío crea texto", (await st(p)).items.some(t => t.txt === "Doble clic"), `${ntx} → ${await n(p, t => t.t === "tx")}`);
  // nota adhesiva con lista
  await p.keyboard.press("n"); await p.mouse.click(bb.x + bb.width * .25, bb.y + bb.height * .55); await p.waitForTimeout(150);
  await p.keyboard.type("Compra"); await p.keyboard.press("Enter"); await p.keyboard.type("- ajo"); await p.keyboard.press("Enter"); await p.keyboard.type("lima"); await p.keyboard.press("Enter"); await p.keyboard.press("Enter"); await p.keyboard.type("fin");
  await p.keyboard.press("Enter"); await p.keyboard.type("1. uno"); await p.keyboard.press("Enter"); await p.keyboard.type("dos");
  await p.waitForTimeout(400); const nota = (await st(p)).items.find(t => t.t === "nt");
  ok("nota creada con su fondo", nota && nota.bg === "#fff1a8");
  ok("listas automáticas (- y 1.)", nota?.txt === "Compra\n- ajo\n- lima\nfin\n1. uno\n2. dos", JSON.stringify(nota?.txt));
  await p.mouse.click(bb.x + bb.width * .9, bb.y + bb.height * .9); await p.waitForTimeout(100);
  await p.screenshot({ path: `${OUT}/escritorio-nota.png` });
  // color de fondo de la nota
  const rn = await pane.locator(".it.nt").boundingBox(); await p.mouse.click(rn.x + rn.width - 15, rn.y + rn.height - 15);
  await ms.locator('[data-m="col"]').click(); await ms.locator('[data-m="bg"]').nth(1).click(); ok("fondo de nota rosa", (await st(p)).items.find(t => t.t === "nt").bg === "#ffd3dd");
  await p.keyboard.press("Escape");
  // doble clic sobre la nota la edita
  await p.mouse.dblclick(rn.x + 40, rn.y + rn.height - 30); await p.waitForTimeout(150);
  ok("doble clic edita la nota", await p.evaluate(() => document.activeElement?.classList.contains("nt-t")));
  await p.keyboard.press("Escape"); await p.mouse.click(bb.x + bb.width * .9, bb.y + bb.height * .9);
  // resaltador
  await p.keyboard.press("h"); await arrastra(p, bb.x + 60, bb.y + bb.height * .82, bb.x + 300, bb.y + bb.height * .8, 12);
  const hl = (await st(p)).items.find(t => t.hl); ok("resaltador: trazo hl ancho", hl && Math.abs(hl.w * (await st(p)).s - 16) < .5);
  ok("resaltador detrás del resto", await p.evaluate(id => document.querySelector(".pane svg g").dataset.id === id, hl?.id));
  ok("resaltador semitransparente", await p.evaluate(id => document.querySelector(`.pane g[data-id="${id}"] path.tr`).getAttribute("stroke-opacity") === ".35", hl?.id));
  // goma parcial: una raya horizontal partida por la mitad
  await p.keyboard.press("l"); const yL = bb.y + bb.height * .9; await arrastra(p, bb.x + 380, yL, bb.x + 700, yL, 20);
  const ntr = await n(p, t => t.t === "tr" && !t.hl); await p.keyboard.press("e"); await arrastra(p, bb.x + 540, yL - 30, bb.x + 541, yL + 30, 8);
  ok("goma parcial parte el trazo en dos", await n(p, t => t.t === "tr" && !t.hl) === ntr + 1, `${ntr} → ${await n(p, t => t.t === "tr" && !t.hl)}`);
  await p.keyboard.press("Meta+z"); ok("deshacer la goma parcial", await n(p, t => t.t === "tr" && !t.hl) === ntr);
  await p.screenshot({ path: `${OUT}/escritorio-dibujos.png` });
  // formas
  const nf = await n(p, t => t.t === "tr");
  await p.keyboard.press("r"); await arrastra(p, bb.x + 80, bb.y + 420, bb.x + 200, bb.y + 480);
  await p.keyboard.press("o"); await p.keyboard.down("Shift"); await arrastra(p, bb.x + 240, bb.y + 420, bb.x + 330, bb.y + 470); await p.keyboard.up("Shift");
  await p.keyboard.press("a"); await p.keyboard.down("Shift"); await arrastra(p, bb.x + 380, bb.y + 480, bb.x + 470, bb.y + 410); await p.keyboard.up("Shift");
  const fs = (await st(p)).items.filter(t => t.t === "tr").slice(-3);
  ok("tres formas dibujadas", await n(p, t => t.t === "tr") === nf + 3);
  const cajaF = await p.evaluate(ids => ids.map(id => { const b = document.querySelector(`.pane g[data-id="${id}"] path.tr`).getBBox(); return [b.width, b.height]; }), fs.map(t => t.id));
  ok("⇧ en elipse da círculo", Math.abs(cajaF[1][0] - cajaF[1][1]) < 1, JSON.stringify(cajaF[1]));
  ok("rectángulo cerrado", /Z/.test(fs[0].d));
  ok("⇧ en flecha: 45°", Math.abs(cajaF[2][0] - cajaF[2][1]) < 2, JSON.stringify(cajaF[2]));
  ok("la barra ofrece las tres formas", await p.locator("[data-forma]").count() === 3);
  await p.screenshot({ path: `${OUT}/escritorio-formas.png` });
  // guías de alineación + imán
  await p.keyboard.press("v"); await p.keyboard.press("Escape");
  const a = await pane.locator('.it[data-id="s1"]').boundingBox(), c = await pane.locator('.it[data-id="s4"]').boundingBox();
  await p.mouse.move(c.x + 10, c.y + 10); await p.mouse.down(); await p.mouse.move(c.x + 60, c.y + 30, { steps: 4 });
  await p.mouse.move(a.x + 10 + 3, c.y + 30, { steps: 6 }); const nguias = await pane.locator(".guias i").count();
  await p.screenshot({ path: `${OUT}/escritorio-guias.png` }); await p.mouse.up();
  const s1 = (await st(p)).items.find(t => t.id === "s1"), s4 = (await st(p)).items.find(t => t.id === "s4");
  ok("guía de alineación visible", nguias > 0); const alin = await p.evaluate(() => { const pn = document.querySelector(".pane"), r = n => n.getBoundingClientRect(), m = r(pn.querySelector('.it[data-id="s4"]')), xs = q => [q.left, (q.left + q.right) / 2, q.right];
    const otros = [...pn.querySelectorAll(".it:not([data-id=s4])")].map(r).concat([...pn.querySelectorAll("svg path.tr")].map(r));
    return Math.min(...otros.flatMap(o => xs(o).flatMap(v => xs(m).map(a => Math.abs(v - a))))); });
  ok("imán: queda alineado con otra cosa", alin < .6, alin.toFixed(2) + " px");
  // ⇧ restringe el arrastre
  const c4 = await pane.locator('.it[data-id="s4"]').boundingBox(), y4 = s4.y;
  await p.mouse.move(c4.x + 10, c4.y + 10); await p.mouse.down(); await p.keyboard.down("Shift"); await p.mouse.move(c4.x + 200, c4.y + 40, { steps: 6 }); await p.mouse.up(); await p.keyboard.up("Shift");
  ok("⇧ al arrastrar: solo horizontal", Math.abs((await st(p)).items.find(t => t.id === "s4").y - y4) < .01);
  // ⌥ + arrastrar duplica
  const nAll = (await st(p)).items.length, c5 = await pane.locator('.it[data-id="s4"]').boundingBox();
  await p.keyboard.down("Alt"); await arrastra(p, c5.x + 10, c5.y + 10, c5.x + 10, c5.y + 120, 6); await p.keyboard.up("Alt");
  ok("⌥ + arrastrar duplica", (await st(p)).items.length === nAll + 1 && (await st(p)).items.filter(t => t.txt === s4.txt).length === 2);
  // copiar y pegar entre lienzos
  await p.keyboard.press("Escape"); await p.waitForTimeout(500); const n1 = (await st(p, "ideas"))?.items.length ?? 4; await p.mouse.click(a.x + 20, a.y + 20); await p.keyboard.press("Meta+c");
  await p.locator("#lz li").nth(1).click(); await p.waitForTimeout(500); const pane2 = await p.locator(".pane").first().boundingBox(); await p.mouse.click(pane2.x + pane2.width * .5, pane2.y + pane2.height * .75); await p.keyboard.press("Meta+v"); await p.waitForTimeout(300);
  ok("⌘C/⌘V pega en el otro lienzo", (await st(p, "ideas"))?.items.length === n1 + 1 && (await st(p, "ideas")).items.at(-1).txt === "Cena mexicana");
  await p.keyboard.press("Meta+z"); ok("⌘Z deshace el pegado", ((await st(p, "ideas"))?.items.length ?? 4) === n1); await p.locator("#lz li").nth(0).click(); await p.waitForTimeout(500);
  // ⇧1 y ⇧2
  await p.waitForTimeout(500); await p.mouse.click(a.x + 20, a.y + 20); await p.keyboard.press("Shift+Digit2"); await p.waitForTimeout(100); const sz = (await st(p)).s;
  await p.keyboard.press("Shift+Digit1"); await p.waitForTimeout(100); ok("⇧2 encaja lo elegido y ⇧1 todo", sz > (await st(p)).s, `${sz} > ${(await st(p)).s}`);
  // escenas
  await pane.locator('[data-z="escenas"]').click(); await pane.locator(".esc-m input").fill("Arriba"); await pane.locator(".esc-m input").press("Enter");
  const v0 = await st(p); await arrastra(p, bb.x + bb.width * .8, bb.y + 300, bb.x + 100, bb.y + 600, 5); await p.waitForTimeout(800);
  await pane.locator('[data-z="escenas"]').click(); await p.screenshot({ path: `${OUT}/escritorio-escenas.png` }); await pane.locator(".esc-m [data-ir]").first().click(); await p.waitForTimeout(700);
  const v1 = await st(p); ok("escena guardada y recuperada", v1.escenas?.[0]?.n === "Arriba" && Math.abs(v1.x - v0.x) < 1 && Math.abs(v1.y - v0.y) < 1);
  // estilo de iconos
  const est = p.locator('#iconos-l [data-est="color"]');
  if (await est.count()) { await est.click(); await p.waitForTimeout(800); ok("selector de estilo de iconos → color", await p.evaluate(() => localStorage.getItem("n-estilo-iconos")) === "color");
    await p.screenshot({ path: `${OUT}/escritorio-iconos-color.png` }); await p.locator('#iconos-l [data-est="dibujo"]').click(); await p.waitForTimeout(200); }
  else ok("selector de estilo de iconos", false, "no aparece");
  await p.keyboard.press("Escape"); await p.screenshot({ path: `${OUT}/escritorio.png` });
  await p.context().close();
}

// ── 1b. Conectores y minimapa (escritorio) ──
{
  const { p } = await pagina({ width: 1440, height: 900 }), pane = p.locator(".pane").first();
  const caja = id => pane.locator(`.it[data-id="${id}"]`).boundingBox(), cxs = async (id) => ((await st(p, id))?.items || []).filter(t => t.t === "cx");
  const centroDe = r => [r.x + r.width / 2, r.y + r.height / 2];
  // extremos del conector en pantalla y distancia de cada uno al borde de su caja (fuera de ella, a pocos px)
  const geo = (cid, ia, ib) => p.evaluate(([cid, ia, ib]) => { const pn = document.querySelector(".pane"), d = pn.querySelector(`g[data-id="${cid}"] path.cxl`)?.getAttribute("d"); if (!d) return null;
    const n = d.match(/-?\d*\.?\d+/g).map(Number), m = pn.querySelector(".mundo").getBoundingClientRect(), s = +getComputedStyle(pn.querySelector(".mundo")).getPropertyValue("--s");
    const scr = (x, y) => ({ x: m.left + x * s, y: m.top + y * s }), a = scr(n[0], n[1]), b = scr(n[2], n[3]);
    const fuera = (q, id) => { if (!id) return 0; const r = pn.querySelector(`.it[data-id="${id}"]`).getBoundingClientRect(), dx = Math.max(r.left - q.x, 0, q.x - r.right), dy = Math.max(r.top - q.y, 0, q.y - r.bottom); return Math.hypot(dx, dy); };
    let clic = null; for (let k = .2; k <= .8 && !clic; k += .05) { const x = a.x + (b.x - a.x) * k, y = a.y + (b.y - a.y) * k; if (document.elementFromPoint(x, y)?.closest("g.cx")?.dataset.id === cid) clic = [x, y]; }
    return { a, b, da: fuera(a, ia), db: fuera(b, ib), clic }; }, [cid, ia, ib]);
  ok("la barra trae «Conector»", await p.locator('[data-h="conector"]').isVisible());
  await p.keyboard.press("c"); ok("tecla C → conector", await p.locator('[data-h="conector"][aria-pressed="true"]').count() === 1);
  const a = await caja("s1"), c = await caja("s4");
  await arrastra(p, ...centroDe(a), ...centroDe(c), 12); await p.waitForTimeout(100);
  let cx = (await cxs())[0]; ok("conector creado de caja a caja", cx && cx.a === "s1" && cx.b === "s4" && cx.bx === undefined, JSON.stringify(cx));
  let gm = await geo(cx?.id, "s1", "s4");
  ok("sale y llega al borde de cada caja", gm && gm.da > 0 && gm.da < 12 && gm.db > 0 && gm.db < 12, gm && `${gm.da.toFixed(1)} / ${gm.db.toFixed(1)} px`);
  await p.screenshot({ path: `${OUT}/escritorio-conector.png` });
  await p.keyboard.press("Meta+z"); ok("⌘Z quita el conector recién hecho", (await cxs()).length === 0);
  await arrastra(p, ...centroDe(a), ...centroDe(c), 12); cx = (await cxs())[0];
  // suelto en vacío
  await arrastra(p, ...centroDe(c), c.x + c.width + 260, c.y + 260, 10);
  const libre = (await cxs()).find(t => t.a === "s4"); ok("soltado en vacío: extremo libre", libre && libre.b === null && Number.isFinite(libre.bx), JSON.stringify(libre));
  // mover una caja: el conector la sigue
  await p.keyboard.press("v"); await p.keyboard.press("Escape"); const b0 = (await geo(cx.id, "s1", "s4")).b;
  await arrastra(p, c.x + 10, c.y + 10, c.x + 160, c.y + 110, 8); await p.waitForTimeout(100);
  gm = await geo(cx.id, "s1", "s4");
  ok("al mover la caja, el conector la sigue", gm && Math.hypot(gm.b.x - b0.x, gm.b.y - b0.y) > 40 && gm.db > 0 && gm.db < 12, gm && `${gm.db.toFixed(1)} px del borde`);
  // seleccionar el conector: menú negro, color, más grueso
  ok("el conector se puede tocar", !!gm?.clic); await p.mouse.click(...gm.clic); await p.waitForTimeout(100);
  const ms = pane.locator(".msel"); ok("menú negro al elegir el conector", await ms.isVisible() && await p.evaluate(id => document.querySelector(`.pane g[data-id="${id}"]`).classList.contains("gsel"), cx.id));
  await ms.locator('[data-m="col"]').click(); await ms.locator('[data-m="c"]').nth(1).click(); ok("color del conector desde el menú", (await cxs()).find(t => t.id === cx.id).c === "#f2b705");
  const w0 = (await cxs()).find(t => t.id === cx.id).w; await ms.locator('[data-m="mas"]').click(); ok("«Más grande» engorda el conector", Math.abs((await cxs()).find(t => t.id === cx.id).w / w0 - 1.25) < .001);
  await p.screenshot({ path: `${OUT}/escritorio-conector-menu.png` });
  await ms.locator('[data-m="borrar"]').click(); ok("borrar el conector desde el menú", !(await cxs()).some(t => t.id === cx.id));
  await p.keyboard.press("Meta+z"); ok("⌘Z lo devuelve", (await cxs()).some(t => t.id === cx.id));
  // borrar una caja se lleva sus conectores; deshacer los recupera
  await p.keyboard.press("Escape"); const c2 = await caja("s4"); await p.mouse.click(c2.x + 10, c2.y + 10); await p.keyboard.press("Backspace"); await p.waitForTimeout(100);
  ok("borrar una caja borra sus conectores", !(await st(p)).items.some(t => t.id === "s4") && (await cxs()).length === 0, `${(await cxs()).length} conectores`);
  await p.keyboard.press("Meta+z"); await p.waitForTimeout(100); ok("⌘Z devuelve caja y conectores", (await cxs()).length === 2 && !!(await geo(cx.id, "s1", "s4")));
  // duplicar dos cajas unidas: el conector va con ellas
  await p.keyboard.press("Escape"); const a3 = await caja("s1"), c3 = await caja("s4");
  await p.mouse.click(a3.x + 20, a3.y + 20); await p.keyboard.down("Shift"); await p.mouse.click(c3.x + 10, c3.y + 10); await p.keyboard.up("Shift");
  const ids0 = new Set((await st(p)).items.map(t => t.id)); await p.keyboard.press("Meta+d"); await p.waitForTimeout(100);
  const nuevos = (await st(p)).items.filter(t => !ids0.has(t.id)), ncx = nuevos.find(t => t.t === "cx");
  ok("duplicar dos cajas unidas lleva su conector", nuevos.length === 4 && ncx && nuevos.some(t => t.id === ncx.a) && nuevos.some(t => t.id === ncx.b), `${nuevos.length} nuevos`);
  await p.keyboard.press("Meta+z"); ok("⌘Z deshace el duplicado", (await st(p)).items.length === ids0.size);
  // copiar al otro lienzo
  await p.mouse.click(a3.x + 20, a3.y + 20); await p.keyboard.down("Shift"); await p.mouse.click(c3.x + 10, c3.y + 10); await p.keyboard.up("Shift"); await p.keyboard.press("Meta+c");
  await p.locator("#lz li").nth(1).click(); await p.waitForTimeout(500); const pane2 = await p.locator(".pane").first().boundingBox(); await p.mouse.click(pane2.x + pane2.width * .5, pane2.y + pane2.height * .75); await p.keyboard.press("Meta+v"); await p.waitForTimeout(300);
  const id2 = (await st(p, "ideas"))?.items || [], cx2 = id2.filter(t => t.t === "cx");
  // van los dos: el que las une y el que sale suelto de s4
  ok("copiar dos cajas unidas a otro lienzo lleva sus conectores", cx2.length === 2 && cx2.every(t => id2.some(x => x.id === t.a) && (t.b === null || id2.some(x => x.id === t.b))) && cx2.some(t => t.b), `${cx2.length} conectores`);
  ok("el conector pegado se dibuja", await p.evaluate(id => !!document.querySelectorAll(".pane")[0].querySelector(`g[data-id="${id}"] path.cxl`), cx2[0]?.id)); await p.locator("#lz li").nth(0).click(); await p.waitForTimeout(500);
  // lienzo viejo sin ids: se les da uno al abrir
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("ejemplos-lienzo-cena")); delete s.items.find(t => t.id === "s6").id; localStorage.setItem("ejemplos-lienzo-cena", JSON.stringify(s)); });
  await p.reload(); await p.waitForTimeout(900); await pane.locator(".it").first().click(); await p.keyboard.press("ArrowRight");
  ok("migración: todo item tiene id", (await st(p)).items.every(t => t.id));
  // minimapa
  ok("minimapa cerrado de inicio", await pane.locator(".mapa").isHidden());
  await pane.locator('[data-z="mapa"]').click(); await p.waitForTimeout(100);
  ok("botón abre el minimapa", await pane.locator(".mapa").isVisible() && await p.evaluate(() => localStorage.getItem("lienzo-mapa")) === "1");
  const mb = await pane.locator(".mapa").boundingBox(); ok("minimapa de 180×120 abajo a la derecha", Math.abs(mb.width - 180) < 1 && Math.abs(mb.height - 120) < 1 && mb.x + mb.width > bbR(await pane.boundingBox()) - 20, JSON.stringify(mb));
  const img = () => pane.locator(".mapa canvas").evaluate(c => c.toDataURL());
  const v0 = await st(p), i0 = await img(); await p.mouse.click(mb.x + 15, mb.y + 15); await p.waitForTimeout(300); const v1 = await st(p);
  ok("clic en el minimapa mueve la vista", Math.abs(v1.x - v0.x) > 20 || Math.abs(v1.y - v0.y) > 20, `${v0.x.toFixed(0)},${v0.y.toFixed(0)} → ${v1.x.toFixed(0)},${v1.y.toFixed(0)}`);
  ok("el minimapa se repinta al mover la vista", await img() !== i0);
  await arrastra(p, mb.x + 30, mb.y + 60, mb.x + 120, mb.y + 60, 8); await p.waitForTimeout(300); const v2 = await st(p);
  ok("arrastrar en el minimapa lleva la vista (a la derecha)", v2.x < v1.x - 20, `${v1.x.toFixed(0)} → ${v2.x.toFixed(0)}`);
  await p.screenshot({ path: `${OUT}/escritorio-minimapa.png` });
  const i1 = await img(); const pb = await pane.boundingBox(); await arrastra(p, pb.x + pb.width * .5, pb.y + pb.height * .5, pb.x + pb.width * .3, pb.y + pb.height * .4, 5); await p.waitForTimeout(900);
  ok("mover el lienzo actualiza el minimapa", await img() !== i1);
  ok("sin animación continua", await p.evaluate(() => new Promise(ok => { let n = 0; const raf = requestAnimationFrame; window.requestAnimationFrame = f => { n++; return raf(f); }; setTimeout(() => { window.requestAnimationFrame = raf; ok(n === 0); }, 600); })));
  await p.reload(); await p.waitForTimeout(900); ok("se recuerda abierto al volver", await pane.locator(".mapa").isVisible());
  await pane.locator('[data-z="mapa"]').click(); ok("el botón lo cierra", await pane.locator(".mapa").isHidden() && await p.evaluate(() => localStorage.getItem("lienzo-mapa")) === "0");
  await pane.locator('[data-z="mapa"]').click();
  await p.context().close();
}

// ── 2. iPad (lápiz y dedo por CDP) ──
{
  const { p, cdp } = await pagina({ width: 1180, height: 820 }, true), pane = p.locator(".pane").first(), bb = await pane.boundingBox();
  const lapiz = async (pts) => { await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: pts[0][0], y: pts[0][1], button: "left", buttons: 1, clickCount: 1, pointerType: "pen" });
    for (const [x, y] of pts.slice(1)) await cdp.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y, button: "left", buttons: 1, pointerType: "pen" });
    const [x, y] = pts.at(-1); await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", buttons: 0, clickCount: 1, pointerType: "pen" }); };
  const dedo = async (pts, espera = 0) => { await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: pts[0][0], y: pts[0][1] }] }); if (espera) await p.waitForTimeout(espera);
    for (const [x, y] of pts.slice(1)) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y }] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); };
  const raya = (x0, y0, x1, y1, k = 12) => Array.from({ length: k + 1 }, (_, i) => [x0 + (x1 - x0) * i / k, y0 + (y1 - y0) * i / k]);
  const ntr = () => p.evaluate(() => document.querySelectorAll(".pane:first-child svg g").length); const tr0 = await ntr(); await dedo(raya(bb.x + bb.width * .3, bb.y + 500, bb.x + bb.width * .6, bb.y + 520)); await p.waitForTimeout(1200);
  ok("sin lápiz visto, el dedo en «mover» mueve el lienzo", await ntr() === tr0);
  await lapiz(raya(bb.x + bb.width * .2, bb.y + 600, bb.x + bb.width * .6, bb.y + 640)); await p.waitForTimeout(100);
  ok("el lápiz dibuja aunque esté en «mover»", await ntr() === tr0 + 1);
  ok("se recuerda que hay lápiz", await p.evaluate(() => localStorage.getItem("lienzo-lapiz")) === "1");
  await p.locator('[data-h="lapiz"]').click(); const x0 = (await st(p)).x;
  await dedo(raya(bb.x + bb.width * .4, bb.y + 400, bb.x + bb.width * .7, bb.y + 450)); await p.waitForTimeout(1300);
  ok("con lápiz visto, el dedo no dibuja: mueve", await ntr() === tr0 + 1 && Math.abs((await st(p)).x - x0) > 50);
  ok("aparece el botón «Dibujar con el dedo»", await p.locator('[data-h="dedo"]').isVisible());
  await p.locator('[data-h="selec"]').click(); await p.locator('[data-h="mover"]').click();
  // tocar con el dedo elige y sale el menú; pulsación larga añade al grupo
  await p.keyboard.press("Shift+Digit1"); await p.waitForTimeout(200);
  const a = await pane.locator('.it[data-id="s1"]').boundingBox(), c = await pane.locator('.it[data-id="s4"]').boundingBox();
  await dedo([[a.x + 20, a.y + 20]]); await p.waitForTimeout(150); ok("tocar con el dedo elige y sale el menú", await pane.locator(".msel").isVisible());
  await dedo([[c.x + 20, c.y + 15]], 550); await p.waitForTimeout(150);
  ok("pulsación larga añade al grupo", await p.evaluate(() => document.querySelectorAll(".pane .gsel").length) === 2);
  await p.screenshot({ path: `${OUT}/ipad-grupo.png` });
  // la goma con lápiz respeta su modo
  await p.locator('[data-h="borrar"]').click(); const ids1 = new Set((await st(p)).items.map(t => t.id)), largo1 = (await st(p)).items.filter(t => t.t === "tr").map(t => t.d.length).reduce((a, b) => a + b, 0);
  await lapiz(raya(bb.x + bb.width * .2, bb.y + 560, bb.x + bb.width * .6, bb.y + 680)); const it2 = (await st(p)).items;
  ok("lápiz en «goma» borra (no dibuja)", !it2.some(t => t.t === "tr" && !ids1.has(t.id) && t.d.includes("Q")), `${it2.length} cosas`);
  await p.locator('[data-h="mover"]').click(); await p.screenshot({ path: `${OUT}/ipad.png` });
  // conector con el dedo y minimapa en el iPad
  await p.keyboard.press("Shift+Digit1"); await p.waitForTimeout(200); await p.locator('[data-h="conector"]').click();
  const a1 = await pane.locator('.it[data-id="s1"]').boundingBox(), a4 = await pane.locator('.it[data-id="s4"]').boundingBox();
  await dedo(raya(a1.x + a1.width / 2, a1.y + a1.height / 2, a4.x + a4.width / 2, a4.y + a4.height / 2)); await p.waitForTimeout(150);
  ok("iPad: conector con el dedo", (await st(p)).items.some(t => t.t === "cx" && t.a === "s1" && t.b === "s4"));
  await pane.locator('[data-z="mapa"]').click(); await p.waitForTimeout(150); ok("iPad: minimapa visible", await pane.locator(".mapa").isVisible());
  await p.locator('[data-h="mover"]').click(); await p.screenshot({ path: `${OUT}/ipad-minimapa.png` });
  await p.context().close();
}

// ── 3. Móvil ──
for (const w of [390, 360]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 844 }, hasTouch: true, isMobile: true }), p = await ctx.newPage();
  p.on("pageerror", e => errores.push(e.message)); p.on("console", m => m.type() === "error" && errores.push(m.text()));
  await p.goto(U); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(900);
  const h = await p.evaluate(() => { const h = document.querySelector(".herr"), r = h.getBoundingClientRect(); return { sw: h.scrollWidth, cw: h.clientWidth, l: r.left, r: r.right }; });
  ok(`móvil ${w}: la barra cabe sin desbordar`, h.sw <= h.cw && h.l >= 0 && h.r <= w, JSON.stringify(h));
  for (const k of ["mover", "lapiz", "texto", "audio", "iconos"]) ok(`móvil ${w}: ${k} a la vista`, await p.locator(`.herr [data-h="${k}"]`).isVisible());
  await p.screenshot({ path: `${OUT}/movil-${w}.png` });
  await p.locator('[data-h="mas"]').tap(); await p.waitForTimeout(100); await p.screenshot({ path: `${OUT}/movil-${w}-mas.png` });
  ok(`móvil ${w}: «Más» trae resaltador, nota y formas`, await p.locator('.pop [data-h="resaltar"]').isVisible() && await p.locator('.pop [data-h="nota"]').isVisible() && await p.locator(".pop [data-forma]").count() === 3);
  ok(`móvil ${w}: «Más» trae el conector`, await p.locator('.pop [data-h="conector"]').isVisible());
  await p.locator('.pop [data-h="nota"]').tap(); ok(`móvil ${w}: «Más» enseña la herramienta activa`, await p.locator('[data-h="mas"][aria-pressed="true"]').count() === 1);
  const bb = await p.locator(".pane").first().boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + 300); await p.waitForTimeout(200); await p.keyboard.type("Nota en el móvil");
  await p.touchscreen.tap(bb.x + 30, bb.y + bb.height - 120); await p.waitForTimeout(200);
  const r = await p.locator(".pane .it.nt").first().boundingBox(); await p.touchscreen.tap(r.x + 20, r.y + r.height - 20); await p.waitForTimeout(200);
  const m = await p.locator(".pane .msel").first().boundingBox(); ok(`móvil ${w}: menú dentro de la pantalla`, m && m.x >= 0 && m.x + m.width <= w, JSON.stringify(m));
  await p.screenshot({ path: `${OUT}/movil-${w}-nota.png` });
  await p.locator('[data-h="color"]').tap(); await p.waitForTimeout(100); await p.screenshot({ path: `${OUT}/movil-${w}-color.png` });
  await p.locator('[data-h="color"]').tap(); await p.locator('.pane >> nth=0 >> [data-z="mapa"]').tap(); await p.waitForTimeout(200);
  const mm = await p.locator(".pane >> nth=0 >> .mapa").boundingBox(), hh = await p.locator(".herr").boundingBox(), zz = await p.locator(".pane >> nth=0 >> .zoom").boundingBox(), nn = await p.locator(".pane >> nth=0 >> .nombre").boundingBox();
  ok(`móvil ${w}: el minimapa no tapa la barra`, mm && !solapa(mm, hh) && mm.x + mm.width <= w, JSON.stringify(mm));
  ok(`móvil ${w}: el zoom no pisa el nombre`, !solapa(zz, nn), `${JSON.stringify(zz)} ${JSON.stringify(nn)}`);
  await p.screenshot({ path: `${OUT}/movil-${w}-minimapa.png` });
  await ctx.close();
}
ok("sin errores de consola", !errores.length, errores.join(" | "));
await b.close(); console.log(fallos ? fallos + " FALLOS" : "Todo bien");
