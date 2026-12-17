import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chromium" });
const p = await b.newPage({ viewport: { width: 1180, height: 820 } });
await p.goto("http://localhost:8765/index.html#/notas"); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
console.log(await p.evaluate(() => { const pa = document.querySelector('.pane g[data-id="s5"] path.tr'), l = pa.getTotalLength(), q = pa.getPointAtLength(l/2), m = pa.getScreenCTM(), x=q.x*m.a+m.e, y=q.y*m.d+m.f; return [x,y, document.elementsFromPoint(x,y).slice(0,4).map(e=>e.tagName+"."+e.getAttribute("class")), getComputedStyle(pa.parentNode.previousElementSibling||pa).pointerEvents, getComputedStyle(document.querySelector('.pane svg')).pointerEvents]; }));
await b.close();
