import { chromium } from "playwright-core"; import fs from "node:fs";
const s = fs.readFileSync("icon.svg", "utf8").replace('rx="112" ', ""); // cuadrado: iOS redondea solo
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 180, height: 180 } });
await p.setContent(`<body style="margin:0">${s.replace("<svg ", '<svg width="180" height="180" ')}</body>`); await p.screenshot({ path: "apple-touch-icon.png" }); await b.close();
