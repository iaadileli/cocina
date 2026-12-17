// node test/salida/hoja-color.mjs <modulo.mjs> <índices de categoría, p. ej. 1,3,4> <salida.png> [antes]
// Pinta las categorías con los dibujos del módulo (los que no estén, con el dibujo actual, marcados con ·). Con «antes», pinta solo los actuales.
import { chromium } from "playwright-core"; import path from "node:path";
const [mod, cats, out, antes] = process.argv.slice(2);
const m = await import("../../ejemplos/iconos.js"), C = antes ? {} : (await import(path.resolve(mod) + "?" + Date.now())).COLOR;
const svg = (id, t) => `<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${C[id] ?? m.ICONOS[id] ?? ""}</svg>`;
let html = `<body style="margin:0;background:#f7f7f4;font:600 12px system-ui;color:#111;padding:10px">`;
for (const i of cats.split(",").map(Number)) { const [n, xs] = m.CATEGORIAS[i];
  html += `<h3 style="margin:10px 0 4px">${i} · ${n}</h3><div style="display:grid;grid-template-columns:repeat(8,112px);gap:6px">` + xs.map(([id, nom]) => `<div style="text-align:center">${svg(id, 72)}<div>${C[id] ? "" : "· "}${nom}</div><div style="display:flex;justify-content:center;gap:6px;margin-top:2px">${svg(id, 28)}<span style="color:#2340a8">${svg(id, 28)}</span></div></div>`).join("") + `</div>`; }
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 960, height: 400 } }); await p.setContent(html + "</body>"); await p.screenshot({ path: out, fullPage: true }); await b.close();
