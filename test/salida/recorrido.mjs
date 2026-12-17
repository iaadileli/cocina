import { chromium } from "playwright-core";
import { recetas, utensilios } from "../../ejemplos/datos.js";
import { TEC } from "../../ejemplos/tecnicas.js";
const B = process.argv[2] || "http://localhost:8765/index.html";
const b = await chromium.launch({ channel: "chromium" }); const out = [];
for (const [nombre, vp] of [["escritorio", { width: 1400, height: 900 }], ["móvil", { width: 390, height: 844 }]]) {
  const p = await b.newPage({ viewport: vp }); const errs = []; p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type() === "error" && errs.push(m.text()));
  await p.goto(B + "#/notas"); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(600);
  const rutas = ["notas", "recetas", "aprender", "tecnica", "vacio", "calc", "compra", "cocina", "utensilios",
    ...recetas.map(r => "recetas/" + r.id), ...utensilios.map(u => "utensilios/" + u.id), ...TEC.tecnicas.map(t => "tecnica/" + t.id)];
  for (const r of rutas) {
    errs.length = 0; await p.evaluate(h => { location.hash = h; }, "#/" + r); await p.waitForTimeout(r.includes("/") ? 60 : 350);
    const info = await p.evaluate(() => {
      const m = document.querySelector("#main"), w = document.documentElement.clientWidth;
      const anchos = [...document.querySelectorAll("#main *")].filter(e => { const x = e.getBoundingClientRect(); return x.width > 0 && x.right > w + 2 && getComputedStyle(e).position !== "fixed"; }).slice(0, 3).map(e => e.tagName.toLowerCase() + "." + (e.className || "").toString().split(" ")[0] + " " + Math.round(e.getBoundingClientRect().right));
      const links = [...document.querySelectorAll('#main a[href^="#/"]')].map(a => a.getAttribute("href"));
      return { txt: (m?.innerText || "").length, anchos, links, scrollX: document.documentElement.scrollWidth > w + 2 };
    });
    const prob = [];
    if (errs.length) prob.push("errores: " + errs.join(" | ").slice(0, 200));
    if (info.txt < 80) prob.push("casi vacía (" + info.txt + " car.)");
    if (info.scrollX) prob.push("desborda en horizontal: " + info.anchos.join(", "));
    if (prob.length) out.push(`[${nombre}] #/${r}: ${prob.join(" · ")}`);
    for (const l of info.links) { const [s, id] = l.slice(2).split("/"); if (!id) continue;
      const ok = s === "recetas" ? recetas.some(x => x.id === id) : s === "utensilios" ? utensilios.some(x => x.id === id) : s === "tecnica" ? TEC.tecnicas.some(x => x.id === id) : true;
      if (!ok) out.push(`[${nombre}] #/${r}: enlace roto ${l}`); }
  }
  await p.close();
}
console.log([...new Set(out)].join("\n") || "sin problemas"); await b.close();
