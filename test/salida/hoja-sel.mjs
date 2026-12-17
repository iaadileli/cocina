import { chromium } from "playwright-core"; import { svgIcono } from "../../ejemplos/iconos.js";
const ids = process.argv[3].split(","); const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 1400, height: 600 } });
await p.setContent(`<body style="font:12px system-ui;margin:10px;background:#fff;display:flex;flex-wrap:wrap;gap:6px">${ids.map(id => `<div style="width:128px;text-align:center;border:1px solid #ddd;padding:6px">${svgIcono(id, 72)}<div>${id}</div></div>`).join("")}</body>`);
await p.screenshot({ path: process.argv[2], fullPage: true }); await b.close();
