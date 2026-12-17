import { chromium } from "playwright-core"; import { MIOS3 } from "../../herramientas/mios-iconos-3.mjs";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
const svg = (d, n) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
await p.setContent(`<body style="font:12px system-ui;margin:10px;background:#fff;display:flex;flex-wrap:wrap;gap:6px">${Object.entries(MIOS3).map(([k, d]) => `<div style="width:120px;text-align:center;border:1px solid #ddd;padding:6px">${svg(d, 80)}<div style="display:flex;justify-content:center;gap:6px">${svg(d, 24)}${k}</div></div>`).join("")}</body>`);
await p.screenshot({ path: process.argv[2], fullPage: true }); await b.close();
