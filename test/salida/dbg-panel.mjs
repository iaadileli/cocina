import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 1180, height: 820 } });
await p.goto("http://localhost:8765/#/notas/cena"); await p.waitForTimeout(900);
if (await p.locator('[data-h="iconos"]').count()) await p.click('[data-h="iconos"]'); await p.waitForTimeout(400);
await (await p.$(".pnl-ic")).screenshot({ path: "/private/tmp/claude-1594544871/s/389364954381/scratchpad/ico/panel.png" }); await b.close();
