import { chromium } from "playwright-core"; import { svgIcono } from "../../ejemplos/iconos.js"; import { MIOS2 } from "../../herramientas/mios-iconos-2.mjs";
const ids = Object.keys(MIOS2).map(k => "m-" + k); const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
for (let i = 0; i < ids.length; i += 40) { await p.setContent(`<body style="font:12px system-ui;margin:10px;background:#fff;display:flex;flex-wrap:wrap;gap:6px">${ids.slice(i, i + 40).map(id => `<div style="width:128px;text-align:center;border:1px solid #ddd;padding:6px">${svgIcono(id, 72)}<div>${id.slice(2)}</div></div>`).join("")}</body>`);
  await p.screenshot({ path: `test/salida/ejemplos/nuevos-${i / 40}.png`, fullPage: true }); }
await b.close();
