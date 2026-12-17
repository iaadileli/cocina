import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage(); const err = []; p.on("pageerror", e => err.push(e.message));
const casos = [["masa", { h: -100 }], ["salmuera", { pct: 40 }], ["salmuera", { tengo: 600 }], ["cura", { carne: -2000 }], ["equilibrio", { ali: -400 }], ["temperatura", { c: "" }], ["molde", { a2: -5 }], ["medidas", {}], ["salmuera", { pct: 100 }]];
for (const [k, vs] of casos) { await p.goto("about:blank"); await p.goto("http://localhost:8765/index.html#/calc/" + k); await p.waitForTimeout(250);
  if (k === "salmuera" && vs.pct === 40) await p.click('[data-c="modo"][value="agua"]');
  if (k === "medidas") { await p.selectOption('[data-c="u"]', "ml"); }
  for (const [c, v] of Object.entries(vs)) await p.fill(`[data-c="${c}"]`, String(v));
  const t = (await p.locator("#cr").innerText() + " " + await p.locator("#cr2").innerText().catch(() => "")).replace(/\s+/g, " ");
  console.log(k, JSON.stringify(vs), "→", t.slice(0, 120) || "(vacío)", /NaN|∞|Infinity/.test(t) ? "  ✗ RARO" : ""); }
console.log("errores:", err); await b.close();
