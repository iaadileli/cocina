// La cena de palometa (cuatro técnicas + arroz + sopa) desde el enlace: una sola palometa, un solo arroz, la sopa entera.
import { chromium } from "playwright-core";
const base = process.argv[2] || "http://localhost:8765/index.html";
const b = await chromium.launch({ channel: "chromium" }); const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const err = []; p.on("pageerror", e => err.push(e.message));
let f = 0; const ok = (v, m) => { console.log((v ? "  ✓ " : "  ✗ ") + m); if (!v) f++; };
await p.goto(base + "#/nueva-cena?n=Sushi%20de%20palometa&c=4&f=2026-12-19&h=21:30&p=arroz-sushi:1,palometa-nigiri-natural:1/4,palometa-nigiri-aburi:1/4,palometa-nigiri-yubiki:1/4,palometa-nigiri-kobujime:1/4,sopa-palometa:1"); await p.waitForTimeout(1200);
const lista = await p.locator("#lista-c").innerText(); const l = t => lista.split("\n").filter(x => new RegExp(t, "i").test(x)).join(" / ");
const fila = t => (lista.match(new RegExp("([\\d½¼¾,.–]+ (?:×|g|ml|l)|—)\\s*" + t, "i")) || [""])[0].replace(/\s+/g, " ");
console.log("  " + ["Palometa roja", "Arroz japonés", "Salsa de soja\\n", "Kombu"].map(fila).join(" | "));
ok(/^1 × Palometa/.test(fila("Palometa roja")), "una sola palometa");
ok(/^400 g/.test(fila("Arroz japonés")), "el arroz entero: 400 g");
ok(/^60 ml/.test(fila("Salsa de soja\\n")), "soja sumada de las cuatro: 60 ml");
ok(/^20 g/.test(fila("Kombu")), "kombu: 10 g del kobujime (¼) + 10 g de la sopa");
await p.screenshot({ path: "/private/tmp/claude-1594544871/s/389364954381/scratchpad/rev/palometa-cena.png", fullPage: true });
ok(!err.length, "sin errores " + err.join(" | ")); console.log(f ? f + " FALLOS" : "Todo bien"); await b.close();
