// node test/salida/hoja-iconos.mjs <categoría-índice> <salida.png> [ids separados por coma]
import { chromium } from "playwright-core";
const [ci = "0", out = "/private/tmp/claude-1594544871/s/389364954381/scratchpad/ico/hoja.png", ids] = process.argv.slice(2);
const m = await import("../../ejemplos/iconos.js?" + Date.now());
const xs = ids ? ids.split(",").map(i => [i, i]) : m.CATEGORIAS[+ci][1];
const html = `<body style="margin:0;background:#f7f7f4;font:600 12px system-ui;display:grid;grid-template-columns:repeat(7,130px);gap:6px;padding:10px">${xs.map(([id, n]) => `<div style="text-align:center;color:#111"><div style="color:#111">${m.svgIcono(id, +(process.env.T || 84))}</div>${n}</div>`).join("")}</body>`;
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 950, height: 400 } }); await p.setContent(html); await p.screenshot({ path: out, fullPage: true }); await b.close();
