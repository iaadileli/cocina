import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage();
await p.goto("http://localhost:8765/index.html#/cocina"); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(400);
await p.click('[data-pick="desp"] input'); await p.keyboard.type("Pimentón de la Vera"); await p.waitForTimeout(200);
console.log(await p.locator('[data-pick="desp"] ul').innerText());
await p.keyboard.press("Enter"); await p.waitForTimeout(300);
console.log(await p.evaluate(() => localStorage.getItem("n-cocina")));
await b.close();
