// MODO GUÍA — la web se explica a sí misma.
// Motor genérico: no sabe nada de esta web. Se le da el contenido (piezas, páginas, tareas, problemas) y pinta encima.
// Al encenderlo, la página se pone en NEGATIVO (lo claro, oscuro; lo oscuro, del color de la guía) y lo que se
// explica en cada momento se ve con sus colores de verdad, como recortado. Todo sigue funcionando debajo.
//
//   import { montarGuia } from "./guia.js";
//   const guia = montarGuia({ datos, clave: "mi-web",
//     luz: () => "#e2412d",          // color de la guía en cada momento (p. ej., el de la sección); si es oscuro, se aclara
//     velos: "#buscador",            // velos oscuros de la web: con la guía se quitan (si no, el negativo los vuelve claros y se pierde el fondo negro)
//     oscuros: "#pantalla-negra",    // partes oscuras de la web: se invierten antes, para que en el negativo también queden sobre negro
//     encima: "#buscador:not([hidden])", // ventanas de la web que, abiertas, tienen que verse: el panel se pliega solo a la pestaña y vuelve al cerrarlas
//     buscarWeb: { t: "en las recetas", ir: txt => abrirBuscador(txt) } }); // el buscador de la guía ofrece también buscar el texto en la web
//   // cualquier botón con data-guia la enciende y apaga; también la tecla «?»
//
// El formato de `datos` está explicado en GUIA.md.
//
// Cómo está hecho el negativo: capas fijas encima de todo con mix-blend-mode
// (saturación → gris; diferencia con blanco → invierte; sobreexponer → sube los grises; multiplicar por el color → duotono).
// El hueco es un clip-path evenodd. Las capas tienen que ser hijas directas de <body>, sin nada que cree un
// contexto de apilamiento entre medias (por eso .gu es display:contents).

const Z = 2147482000;
const CSS = `
.gu{display:contents}
.gu-neg{position:fixed;inset:0;pointer-events:none;z-index:${Z}}
.gu-n1{background:#808080;mix-blend-mode:saturation}.gu-n2{background:#fff;mix-blend-mode:difference}.gu-n3{background:#4d4d4d;mix-blend-mode:color-dodge}.gu-n4{background:var(--gu-neg,var(--gu-luz));mix-blend-mode:multiply}
.gu-entra .gu-neg,.gu-sale .gu-neg{transition:clip-path .45s cubic-bezier(.6,0,.2,1)}
.gu-tapa{position:fixed;inset:0;z-index:${Z + 1};background:transparent}
.gu-marco,.gu-ojo{position:fixed;left:0;top:0;pointer-events:none;z-index:${Z + 2};box-sizing:border-box}
.gu-marco{border:3px solid var(--gu-luz);box-shadow:0 0 0 3px var(--gu-tinta)}
.gu-marco.nuevo{animation:gu-latido .9s ease-out 2}
@keyframes gu-latido{0%{box-shadow:0 0 0 3px var(--gu-tinta),0 0 0 3px var(--gu-luz)}100%{box-shadow:0 0 0 3px var(--gu-tinta),0 0 0 18px transparent}}
.gu-ojo{border:2px dashed var(--gu-luz)}
.gu-card{position:fixed;z-index:${Z + 3};box-sizing:border-box;background:var(--gu-papel);color:var(--gu-tinta);border:2px solid var(--gu-tinta);border-top:8px solid var(--gu-luz);
  font-family:inherit;font-size:15px;line-height:1.45;font-weight:400;letter-spacing:0;box-shadow:6px 6px 0 rgba(0,0,0,.55);text-align:left}
.gu-card *{box-sizing:border-box}
.gu-card button,.gu-card input{font-family:inherit;color:inherit;cursor:pointer}
.gu-k{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#5c5c57}
.gu-k .gu-kt{min-width:0}.gu-k .gu-kn{white-space:nowrap;margin-left:auto}
.gu-x{border:0;background:none;font-size:24px;line-height:1;padding:6px 10px;margin:-8px -10px -8px 0;color:var(--gu-tinta);min-width:40px;min-height:40px}
.gu-card h2{margin:6px 0 4px;font-size:21px;line-height:1.1;letter-spacing:-.015em;font-weight:800}
.gu-card p{margin:0 0 8px}
.gu-haz{border-left:4px solid var(--gu-luz);padding:2px 0 2px 9px;font-weight:600}
.gu-nota{background:#fff3c4;border:2px solid var(--gu-tinta);padding:6px 9px;font-weight:600;margin:0 0 8px}
.gu-nota button{margin-top:6px}
.gu-hazlo{display:flex;gap:8px;align-items:center;background:var(--gu-tinta);color:var(--gu-luz);padding:8px 10px;font-weight:700;margin:4px 0 8px}
.gu-hazlo i{width:10px;height:10px;border-radius:50%;background:var(--gu-luz);flex:none;animation:gu-pulso 1s ease-in-out infinite alternate}
@keyframes gu-pulso{to{opacity:.25}}
.gu-ok{background:#2f9e44;color:#fff}.gu-ok i{display:none}
.gu-barra{display:flex;gap:3px;margin:10px 0}.gu-barra i{flex:1;height:5px;background:#d6d6d2}.gu-barra i.si{background:var(--gu-tinta)}
.gu-bs{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.gu-b{border:2px solid var(--gu-tinta);background:#fff;padding:8px 13px;font-weight:700;font-size:15px;min-height:40px}
.gu-b.pri{background:var(--gu-tinta);color:var(--gu-papel)}
.gu-b:disabled{opacity:.35;cursor:default}
.gu-l{border:0;background:none;padding:8px 2px;font-weight:600;text-decoration:underline;color:#4a4a46;font-size:15px}
.gu-burb{width:min(380px,calc(100vw - 24px));padding:10px 14px 12px}
.gu-burb.empuja{animation:gu-empuja .4s}
.gu-ficha{width:340px;max-height:calc(100svh - 32px);overflow:auto;padding:10px 14px 12px;overscroll-behavior:contain}
.gu-ficha h2{font-size:22px;margin:2px 0 6px;line-height:1.15}.gu-ficha p{margin:0 0 8px}
.gu-ficha .gu-toc{font-size:14px;background:#efeee9;border-left:4px solid var(--gu-luz);padding:6px 9px;margin:0 0 8px}
.gu-ficha h3{margin:12px 0 4px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#5c5c57;border-top:2px solid var(--gu-tinta);padding-top:7px}
.gu-ficha ul{list-style:none;margin:0;padding:0}.gu-ficha li button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #dddcd6;background:none;padding:7px 0;font:inherit;font-size:14px;color:inherit;cursor:pointer}
.gu-ficha li button b{display:block;font-size:15px}.gu-ficha li button:hover b{text-decoration:underline}
.gu-ficha .gu-sub{display:block;color:#55554f;font-size:13px}
@keyframes gu-empuja{0%,100%{transform:none}30%{transform:translateY(-6px)}60%{transform:translateY(3px)}}
.gu-panel{right:16px;bottom:16px;width:390px;max-height:calc(100svh - 176px);overflow:auto;padding:0 16px 14px;overscroll-behavior:contain}
.gu-panel>.gu-k{position:sticky;top:0;z-index:1;background:var(--gu-papel);padding:10px 0 4px;margin:0 -2px}
.gu-panel h2{display:flex;align-items:center;gap:9px;font-size:30px;margin:0 0 6px}.gu-panel h2 i{width:13px;height:13px;background:var(--gu-luz);outline:2px solid var(--gu-tinta);flex:none}
.gu-panel h3{margin:16px 0 6px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#5c5c57;border-top:2px solid var(--gu-tinta);padding-top:8px}
.gu-intro{font-size:14px;color:#3d3d3a}
.gu-q{width:100%;border:2px solid var(--gu-tinta);background:#fff;padding:9px 11px;font-size:16px;font-weight:600;margin:4px 0 2px;outline:0;cursor:text!important}
.gu-q:focus{box-shadow:0 0 0 3px var(--gu-luz)}
.gu-pag{margin-bottom:10px}.gu-pag b{font-size:19px;letter-spacing:-.01em}.gu-pag p{font-size:14px;margin:2px 0 0}
.gu-acc{display:grid;gap:8px}
.gu-acc .gu-b{display:flex;align-items:center;gap:10px;text-align:left;padding:9px 12px}
.gu-acc .gu-b svg{flex:none}
.gu-acc .gu-b small{display:block;font-weight:500;font-size:12.5px;opacity:.8}
.gu-ts{list-style:none;margin:0;padding:0}
.gu-ts button{display:grid;grid-template-columns:22px 1fr;gap:6px;width:100%;border:0;border-bottom:1px solid #d6d6d2;background:none;padding:9px 0;text-align:left;font-weight:700;font-size:15px;align-items:baseline}
.gu-ts button:hover{background:#fff}
.gu-ts button i{font-style:normal;color:#77776f;font-weight:800}.gu-ts button.hecha i{color:#2f9e44}
.gu-ts small{display:block;font-weight:500;font-size:12.5px;color:#5c5c57}
.gu-mas{border-top:2px solid var(--gu-tinta);margin-top:16px}
.gu-mas summary{cursor:pointer;list-style:none;padding:10px 0 6px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#5c5c57;display:flex;justify-content:space-between}
.gu-mas summary::-webkit-details-marker{display:none}.gu-mas summary::after{content:"+";font-size:16px;line-height:1}.gu-mas[open] summary::after{content:"−"}
.gu-seguir{margin-top:12px}
.gu-nada{font-size:14px;color:#4a4a46;padding:8px 0}
.gu-pie{margin-top:12px;font-size:12.5px;color:#4a4a46}
.gu-nov{display:flex;align-items:center;gap:7px;margin:16px 0 0 auto;border:1px solid #111;background:#fff;color:#111;font:inherit;font-size:13px;font-weight:700;padding:5px 10px;cursor:pointer}
.gu-nov i{width:10px;height:10px;border-radius:50%;background:#c9c9c3}.gu-nov.hay i{background:#c8321f}
.gu-nv{padding:10px 0;border-bottom:1px solid #d6d6d2}.gu-nv.nuevo{border-left:4px solid #c8321f;padding-left:10px}
.gu-nv b{font-size:15px}.gu-nv p{margin:3px 0 6px;font-size:13.5px;line-height:1.4;color:#3d3d3a}.gu-novs .gu-dia{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:#77776f;margin:14px 0 0}
.gu-novs a.gu-b{display:inline-block;text-decoration:none}
.gu-pie kbd{font:inherit;font-weight:700;border:1px solid #c9c9c3;padding:0 4px;background:#fff}
.gu-pill{border-top-width:2px;padding:8px 14px;font-weight:800;display:flex;gap:8px;align-items:center;cursor:pointer;min-height:42px}
.gu-pill i{width:10px;height:10px;background:var(--gu-luz);outline:2px solid var(--gu-tinta)}
/* verde lima neón: un color que no usa ninguna sección de la web, para que el interruptor destaque en todas */
.gu-int{display:flex;align-items:center;gap:14px;width:390px;min-height:56px;padding:8px 14px;cursor:pointer;font-family:inherit;background:#c6ff00;color:#111;border:2px solid #111;box-shadow:0 0 0 3px #c6ff00,0 6px 18px rgba(0,0,0,.35)}
.gu-int[hidden]{display:none}
.gu-int span{flex:1;min-width:0}.gu-int b{display:block;font-size:16px;font-weight:800;line-height:1.2}.gu-int small{display:block;font-size:12.5px;line-height:1.3;margin-top:2px}
.gu-int i{flex:none;width:54px;height:30px;border:2px solid #111;position:relative;background:transparent;box-sizing:border-box}
.gu-int i::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;background:#111;transition:left .15s}
.gu-int[aria-checked=true] i{background:#111}.gu-int[aria-checked=true] i::after{left:27px;background:#c6ff00}
.gu-int.mini{width:auto;min-height:46px;gap:10px}.gu-int.mini small{display:none}.gu-int.mini b{font-size:14px}.gu-int.mini i{width:44px;height:26px}.gu-int.mini i::after{width:16px;height:16px}.gu-int.mini[aria-checked=true] i::after{left:21px}
.gu-int:focus-visible{outline:3px solid #c6ff00;outline-offset:5px}
@media (max-width:760px){
  .gu-panel{left:8px;right:8px;bottom:max(8px,env(safe-area-inset-bottom));width:auto;max-height:60svh}
  .gu-int:not(.mini){left:8px;width:auto}
  .gu-burb{left:8px!important;right:8px;width:auto}
  .gu-ficha{max-height:46svh}
}
@media (prefers-reduced-motion:reduce){.gu-entra .gu-neg,.gu-sale .gu-neg{transition:none}.gu-marco.nuevo,.gu-hazlo i,.gu-burb.empuja{animation:none}}
`;

const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const VACIAS = new Set("como para que una uno unos unas los las del con por mis sus esta este esto eso hay donde puedo quiero hago hacer hace cual cuando".split(" "));
const llano = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
// «a, b:is(c, d)» → ["a", "b:is(c, d)"]
function partir(sel) { const r = []; let d = 0, cur = ""; for (const ch of sel || "") { if (ch === "(" || ch === "[") d++; if (ch === ")" || ch === "]") d--; if (ch === "," && !d) { r.push(cur.trim()); cur = ""; } else cur += ch; } if (cur.trim()) r.push(cur.trim()); return r; }
// visible = ocupa sitio, no está oculto y no lo tapa una ventana fija de la web (p. ej., una pantalla encima de todo)
function fijo(el) { for (let e = el; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).position === "fixed") return e; return null; }
function visible(el) {
  if (!el || !el.isConnected || el.closest(".gu,[hidden]")) return false; const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
  const cs = getComputedStyle(el); if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity < 0.05) return false;
  const x = Math.min(Math.max(r.left + r.width / 2, 1), innerWidth - 1), y = Math.min(Math.max(r.top + Math.min(r.height / 2, 20), 1), innerHeight - 1);
  if (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return true; // fuera de la vista: se verá al desplazar
  const h = document.elementsFromPoint(x, y).find(e => !e.closest(".gu"));
  if (!h || el.contains(h) || h.contains(el)) return true;
  const f = fijo(h); if (!f || f.contains(el)) return true;
  const fr = f.getBoundingClientRect(); return fr.width * fr.height < innerWidth * innerHeight * 0.5; // solo tapa de verdad una ventana grande (no una barra)
}
function buscar(sel) { for (const alt of partir(sel)) { let xs; try { xs = document.querySelectorAll(alt); } catch { continue; } for (const el of xs) if (visible(el)) return el; } return null; }
const ICO = {
  ver: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>',
  dedo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a2 2 0 0 1 4 0v6m0-1a2 2 0 0 1 4 0v2m0-1a2 2 0 0 1 4 0v4a7 7 0 0 1-7 7h-1a7 7 0 0 1-6-3.5L4.2 14a2 2 0 0 1 3.3-2.2L9 13.5"/></svg>'
};

export function montarGuia(o) {
  const D = o.datos, P = D.piezas || {}, col = { luz: "#f2b705", tinta: "#111", papel: "#f7f7f4", ...o.colores };
  // el color de la guía, legible sobre negro: si es oscuro, se mezcla con blanco hasta que se lee
  const prueba = document.createElement("i");
  function claro(c, min = 0.2) {
    prueba.style.color = ""; prueba.style.color = c; if (!prueba.style.color) return col.luz;
    document.body.append(prueba); let [r, g, b] = getComputedStyle(prueba).color.match(/[\d.]+/g).map(Number); prueba.remove();
    const L = () => [r, g, b].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    for (let k = 0; k < 14 && L() < min; k++) [r, g, b] = [r, g, b].map(v => v + (255 - v) * 0.15);
    return `rgb(${[r, g, b].map(Math.round).join(",")})`;
  }
  let luzVista = "";
  function ponerLuz() { const c0 = (o.luz && o.luz()) || col.luz, c = claro(c0); if (c !== luzVista) { luzVista = c; raiz.style.setProperty("--gu-luz", c); raiz.style.setProperty("--gu-neg", claro(c0, o.contraste ?? 0.36)); } } // el negativo, algo más claro que el color: el texto gris de la web se sigue leyendo
  const clave = "guia-" + (o.clave || "web"), mov = () => innerWidth <= 760, quieto = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  let on = false, modo = "panel", seq = null, tgt = null, tgtSel = "", tgtCon = "", zonaAct = null, plegado = false, auto = false, ojoEl = null, raf = 0, ultimo = "~", espera = null, hechoClic = false, tPoll = 0, fin = null, q = "", seguro = false;
  const hechas = new Set(JSON.parse(localStorage.getItem(clave + "-hechas") || "[]"));
  const guardaHecha = id => { hechas.add(id); localStorage.setItem(clave + "-hechas", JSON.stringify([...hechas])); };

  const st = document.createElement("style"); st.textContent = CSS
    + (o.velos ? `html.guia :is(${o.velos}){background:transparent!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}` : "")
    + (o.oscuros ? `html.guia :is(${o.oscuros}){filter:invert(1)}` : "");
  document.head.append(st);
  const raiz = document.createElement("div"); raiz.className = "gu"; raiz.hidden = true;
  raiz.style.cssText = `--gu-luz:${col.luz};--gu-tinta:${col.tinta};--gu-papel:${col.papel}`;
  raiz.innerHTML = `<div class="gu-neg gu-n1"></div><div class="gu-neg gu-n2"></div><div class="gu-neg gu-n3"></div><div class="gu-neg gu-n4"></div><div class="gu-tapa" hidden></div><div class="gu-marco" hidden></div><div class="gu-ojo" hidden></div>
    <section class="gu-card gu-burb" role="region" aria-label="Paso de la guía" hidden aria-live="polite"></section><section class="gu-card gu-panel" role="dialog" aria-label="Guía" tabindex="-1" hidden></section><button class="gu-card gu-pill" hidden aria-label="Abrir la guía"><i></i>Guía</button><button class="gu-card gu-int" role="switch" aria-checked="false" data-gu="seguro" hidden></button><section class="gu-card gu-ficha" role="region" aria-label="Explicación" hidden aria-live="polite"></section>`;
  document.body.append(raiz);
  const $ = s => raiz.querySelector(s), negs = [...raiz.querySelectorAll(".gu-neg")], tapa = $(".gu-tapa"), marco = $(".gu-marco"), ojo = $(".gu-ojo"), burb = $(".gu-burb"), panel = $(".gu-panel"), pill = $(".gu-pill"), intr = $(".gu-int"), ficha = $(".gu-ficha");

  // ── página actual y piezas ──
  // `cuando` (un selector visible) sirve para lo que no tiene ruta propia, como una ventana encima de todo
  const pagina = () => (D.paginas || []).find(p => p.cuando ? !!buscar(p.cuando) : new RegExp(p.ruta).test(location.hash)) || null;
  const pagPorId = id => (D.paginas || []).find(p => p.id === id);
  let pgVista = "", tPg = 0;
  const pieza = k => P[k] ? { k, ...P[k] } : null;
  const texto = v => (mov() && v.txtMovil) || v.txt || "";

  // ── recorte (el hueco por el que se ve la página normal) ──
  function recorte(r) {
    const W = innerWidth, H = innerHeight;
    const cp = r ? `path(evenodd, "M0 0H${W}V${H}H0Z M${r.x} ${r.y}H${r.x + r.w}V${r.y + r.h}H${r.x}Z")` : "none";
    negs.forEach(n => n.style.clipPath = cp); tapa.style.clipPath = cp;
  }
  function caja(el, pad = 6) {
    const b = el.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const x = Math.max(2, Math.round(b.left - pad)), y = Math.max(2, Math.round(b.top - pad));
    return { x, y, w: Math.max(0, Math.min(W - 2, Math.round(b.right + pad)) - x), h: Math.max(0, Math.min(H - 2, Math.round(b.bottom + pad)) - y) };
  }
  // lo señalado + lo que despliega: lo que cuelga flotando junto a un campo (su lista de sugerencias) y lo que diga `con`
  function zona() {
    if (!tgt || !visible(tgt)) return null;
    const xs = [tgt];
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(tgt.tagName)) xs.push(...[...tgt.parentElement.children].filter(e => e !== tgt && /absolute|fixed/.test(getComputedStyle(e).position) && visible(e)));
    if (tgtCon) for (const alt of partir(tgtCon)) document.querySelectorAll(alt).forEach(e => visible(e) && xs.push(e));
    const bs = xs.map(e => caja(e)), x = Math.min(...bs.map(b => b.x)), y = Math.min(...bs.map(b => b.y));
    return { x, y, w: Math.max(...bs.map(b => b.x + b.w)) - x, h: Math.max(...bs.map(b => b.y + b.h)) - y };
  }
  function bucle() {
    raf = requestAnimationFrame(bucle);
    if (tgt && !tgt.isConnected && tgtSel) tgt = buscar(tgtSel); // la web repinta: se vuelve a buscar
    const r = zonaAct = zona(), k = r ? `${r.x},${r.y},${r.w},${r.h},${innerWidth},${innerHeight}` : `-,${innerWidth},${innerHeight}`;
    ponerInt();
    if (k !== ultimo) { ultimo = k; recorte(r && r.h > 0 ? r : null); marco.hidden = !r || r.h <= 0; if (r) Object.assign(marco.style, { transform: `translate(${r.x}px,${r.y}px)`, width: r.w + "px", height: r.h + "px" }); colocar(); if (!pill.hidden) apartar(pill); }
    if (o.encima && modo === "panel") { // una ventana de la web se abre: la guía se hace pestaña, sin irse; al cerrarla, vuelve
      const hay = [...document.querySelectorAll(o.encima)].some(e => e.getClientRects().length);
      if (hay && !ficha.hidden) cerrarFicha();
      if (!hay) forzado = false;
      if (hay && !plegado && !forzado) { plegado = auto = true; verPanel(); } else if (!hay && auto) { auto = plegado = false; verPanel(); }
    }
    if (performance.now() - tPg > 600) { tPg = performance.now(); ponerLuz(); if (!ficha.hidden && fichaEl && (!fichaEl.isConnected || !fichaEl.getClientRects().length)) { // lo explicado ya no está: si la web lo ha repintado, se vuelve a buscar
        const e = !fichaEl.isConnected && ficha._k && reencontrar(); if (e) fichaEl = ojoEl = e; else { fichaEl = ojoEl = null; ojo.hidden = true; } } /* si no está, la explicación se queda: se cierra con la × */ const id = pagina()?.id || "";
      if (id !== pgVista) { pgVista = id; if (modo === "panel" && !plegado) verPanel(); if (!pill.hidden) apartar(pill); } } // cambió lo que se ve sin cambiar la ruta
    if (ojoEl) { const b = caja(ojoEl, 3); Object.assign(ojo.style, { transform: `translate(${b.x}px,${b.y}px)`, width: b.w + "px", height: b.h + "px" }); }
  }
  // ¿hay algo de la web que se pueda tocar en ese rectángulo? (para no tapar botones con la pestaña o el aviso)
  // (cuántos puntos caen en algo que se toca; una superficie enorme, como un lienzo, no cuenta)
  function ocupado(x, y, w, h) {
    const toc = "a,button,input,select,textarea,summary,label,[role=button],[data-h],[tabindex]", grande = innerWidth * innerHeight * 0.25; let n = 0;
    for (const fx of [0.08, 0.3, 0.5, 0.7, 0.92]) for (const fy of [0.2, 0.5, 0.8]) {
      const e = document.elementsFromPoint(x + w * fx, y + h * fy).find(e => !e.closest(".gu"))?.closest(toc);
      if (e) { const r = e.getBoundingClientRect(); if (r.width * r.height < grande) n++; }
    }
    return n;
  }
  // coloca la pestaña «Guía» en el primer sitio libre
  function apartar(el, ancho) {
    const W = innerWidth, H = innerHeight, m = 8, w = ancho ? Math.min(W - 2 * m, 460) : el.offsetWidth, h = el.offsetHeight;
    const sitios = ancho ? [[(W - w) / 2, H - h - 16], [(W - w) / 2, mov() ? 120 : 70], [(W - w) / 2, H / 2 - h / 2]]
      : [[W - w - 16, H - h - 16], [16, H - h - 16], [W - w - m, H * 0.45], [m, H * 0.45], [W - w - m, mov() ? 120 : 70]];
    const s = sitios.map(z => [z, ocupado(z[0], z[1], w, h)]).sort((a, b) => a[1] - b[1])[0][0]; // el más libre (a igualdad, el primero)
    Object.assign(el.style, { left: Math.round(s[0]) + "px", top: Math.round(s[1]) + "px", width: ancho ? w + "px" : "" });
  }
  // la burbuja: en el móvil, abajo (o arriba si lo señalado está abajo); en grande, junto a lo señalado
  function colocar() {
    if (burb.hidden) return;
    const bh = burb.offsetHeight, bw = burb.offsetWidth, W = innerWidth, H = innerHeight, m = 12;
    const r = !marco.hidden ? zonaAct : null;
    let x, y;
    if (mov() || !r) {
      const abajo = !r || r.y + r.h / 2 < H * 0.52;
      x = 8; y = abajo ? H - bh - 8 : 8;
      if (!r && !mov()) { x = W - bw - 16; y = H - bh - 16; }
      if (r && abajo && r.y + r.h > y - 6 && r.y > bh + 20) y = 8; // taparía lo señalado: arriba
    } else {
      // si hay que hacer algo, al lado (debajo suele aparecer lo que se despliega); si no, debajo
      const ladoY = Math.min(Math.max(m, r.y), H - bh - m), cx = Math.min(Math.max(m, r.x), W - bw - m);
      const sitios = [[cx, r.y + r.h + m, r.y + r.h + m + bh < H], [cx, r.y - m - bh, r.y - m - bh > 0], [r.x + r.w + m, ladoY, r.x + r.w + m + bw < W], [r.x - m - bw, ladoY, r.x - m - bw > 0]];
      if (espera || seq?.pasos[seq.i]?.espera) sitios.push(...sitios.splice(0, 2));
      const s = sitios.find(z => z[2]); if (s) [x, y] = s; else { x = W - bw - m; y = H - bh - m; }
    }
    burb.style.left = x + "px"; burb.style.top = Math.max(8, y) + "px";
  }
  function señalar(el, sel = "", con = "") {
    tgt = el; tgtSel = sel; tgtCon = con; ultimo = "~"; // «~» obliga a repintar el recorte en el siguiente fotograma (también para quitarlo)
    if (!el) return;
    marco.classList.remove("nuevo"); void marco.offsetWidth; marco.classList.add("nuevo");
    const b = el.getBoundingClientRect(), H = innerHeight, cab = mov() ? 110 : 90, sitio = mov() ? H * 0.5 : H - 40;
    if (fijo(el)) return; // lo que está fijo en la pantalla ya se ve: desplazar haría saltar la página
    if (b.top < cab - 30 || b.bottom > sitio) { // a la vista, y en el móvil por encima de la burbuja
      el.style.scrollMarginTop = cab + "px"; el.scrollIntoView({ block: mov() || b.height > H * 0.6 ? "start" : "center", inline: "nearest", behavior: quieto() ? "auto" : "smooth" });
    }
    if (b.left < 0 || b.right > innerWidth) el.scrollIntoView({ block: "nearest", inline: "center" });
  }

  // ── encender / apagar ──
  function encender(desde) {
    if (on) return; on = true; ponerLuz(); raiz.hidden = false; document.documentElement.classList.add("guia");
    document.querySelectorAll("[data-guia]").forEach(b => b.setAttribute("aria-pressed", "true"));
    const r = desde?.getBoundingClientRect?.(), cx = r ? r.left + r.width / 2 : innerWidth - 40, cy = r ? r.top + r.height / 2 : 20, R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 10;
    negs.forEach(n => n.style.clipPath = `circle(0px at ${cx}px ${cy}px)`); void raiz.offsetWidth;
    if (!quieto()) { raiz.classList.add("gu-entra"); requestAnimationFrame(() => negs.forEach(n => n.style.clipPath = `circle(${R}px at ${cx}px ${cy}px)`)); }
    setTimeout(() => { raiz.classList.remove("gu-entra"); ultimo = "~"; cancelAnimationFrame(raf); bucle(); }, quieto() ? 0 : 470);
    plegado = sessionStorage.getItem(clave + "-plegado") === "1";
    verPanel(); if (!plegado) panel.focus({ preventScroll: true });
  }
  function apagar() {
    if (!on) return; cerrarFicha(); terminar(false); on = false; seguro = false; pintaInt(); cancelAnimationFrame(raf); tgt = null; ojoEl = null;
    document.documentElement.classList.remove("guia");
    document.querySelectorAll("[data-guia]").forEach(b => b.setAttribute("aria-pressed", "false"));
    const b = document.querySelector("[data-guia]")?.getBoundingClientRect(), cx = b ? b.left + b.width / 2 : innerWidth - 40, cy = b ? b.top + b.height / 2 : 20;
    const foco = raiz.contains(document.activeElement) || document.activeElement === document.body;
    [burb, panel, pill, intr, marco, ojo, tapa].forEach(e => e.hidden = true);
    if (foco) document.querySelector("[data-guia]")?.focus({ preventScroll: true });
    if (quieto()) { raiz.hidden = true; return; }
    const R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 10;
    negs.forEach(n => n.style.clipPath = `circle(${R}px at ${cx}px ${cy}px)`); void raiz.offsetWidth; raiz.classList.add("gu-sale");
    requestAnimationFrame(() => negs.forEach(n => n.style.clipPath = `circle(0px at ${cx}px ${cy}px)`));
    setTimeout(() => { raiz.classList.remove("gu-sale"); if (!on) raiz.hidden = true; }, 470);
  }

  // ── el interruptor «Explícame sin que se active»: fuera del panel, pegado encima (o encima de la pestaña si está plegado) ──
  function pintaInt() { intr.setAttribute("aria-checked", String(seguro)); intr.innerHTML = `<span><b>Explícame sin que se active</b><small>${seguro ? "Encendido: toca lo que quieras, no se activa nada" : "Apagado: lo que tocas funciona como siempre"}</small></span><i></i>`; }
  function ponerInt() {
    const ref = on && modo === "panel" ? (!panel.hidden ? panel : !pill.hidden ? pill : null) : null;
    if (!ref) { if (!intr.hidden) intr.hidden = true; return; }
    if (intr.hidden) { intr.hidden = false; if (!intr.firstChild) pintaInt(); }
    const mini = ref === pill; if (intr.classList.contains("mini") !== mini) intr.classList.toggle("mini", mini);
    const r = ref.getBoundingClientRect(), h = intr.offsetHeight, w = intr.offsetWidth;
    const b = r.top - 8 - h >= 4 ? innerHeight - r.top + 8 : Math.max(8, innerHeight - r.bottom - 8 - h); // encima; si no cabe, debajo
    const d = mov() && !mini ? 8 : Math.max(8, Math.min(innerWidth - r.right, innerWidth - w - 8)), k = b + "|" + d;
    if (k !== intr._k) { intr._k = k; intr.style.bottom = b + "px"; intr.style.right = d + "px"; }
  }
  // ── el panel ──
  const fila = t => `<li><button data-gu-tarea="${esc(t.id)}" class="${hechas.has(t.id) ? "hecha" : ""}"><i>${hechas.has(t.id) ? "✓" : "→"}</i><span>${esc(t.t)}${t.para ? `<small>${esc(t.para)}</small>` : ""}</span></button></li>`;
  const filaPb = (x, i) => `<li><button data-gu-problema="${i}"><i>?</i><span>${esc(x.t)}</span></button></li>`;
  function verPanel() { verPanel0(); if (!ficha.hidden) { if (mov() && !panel.hidden) { panelAntes = true; panel.hidden = true; pill.hidden = false; apartar(pill); } ponerFicha(); } }
  function verPanel0() {
    modo = "panel"; burb.hidden = true; tapa.hidden = true; ojoEl = fichaEl; ojo.hidden = !fichaEl; señalar(null);
    if (plegado) { panel.hidden = true; pill.hidden = false; apartar(pill); return; }
    pill.hidden = true; panel.hidden = false;
    const pg = pagina(); pgVista = pg?.id || ""; const n = pg ? (pg.recorrido || []).filter(k => P[k] && (buscar(P[k].sel) || (P[k].abrir && buscar(P[k].abrir)))).length : 0;
    const primera = !localStorage.getItem(clave + "-vista"); localStorage.setItem(clave + "-vista", "1");
    const ts = D.tareas || [], aqui = ts.filter(t => (t.en || []).includes(pg?.id) || (t.portada && !hechas.has(t.id) && !pg?.cuando)), resto = ts.filter(t => !aqui.includes(t));
    const sg = JSON.parse(sessionStorage.getItem(clave + "-seguir") || "null"), tSg = sg && ts.find(t => t.id === sg.id);
    panel.innerHTML = `<div class="gu-k"><span>Modo guía</span><span><button class="gu-x" data-gu="plegar" aria-label="Plegar la guía" title="Plegar">–</button><button class="gu-x" data-gu="salir" aria-label="Salir de la guía" title="Salir">×</button></span></div>
      <h2><i></i>Guía</h2>
      ${primera ? `<p class="gu-intro">${fmt(D.intro || "La web se ha puesto en negativo: así sabes que estás en la guía. Todo sigue funcionando. Ve donde quieras y aquí te explico lo que ves.")}</p>` : ""}
      <input class="gu-q" type="search" placeholder="¿Qué necesitas? Escribe aquí…" aria-label="Buscar en la guía" value="${esc(q)}" enterkeyhint="search">
      <div class="gu-res">${resultados()}</div>`;
    panel.scrollTop = 0;
    function resultados() {
      if (q.trim()) return buscarGuia(q);
      return `${tSg ? `<div class="gu-seguir"><button class="gu-b pri" data-gu="seguir" style="width:100%;text-align:left">Seguir con «${esc(tSg.t)}» →</button></div>` : ""}
      ${pg ? `<h3>Estás en</h3><div class="gu-pag"><b>${esc(pg.nombre)}</b><p>${fmt(pg.resumen)}</p></div>` : ""}
      <div class="gu-acc">
        ${n ? `<button class="gu-b pri" data-gu="recorrido">${ICO.ver}<span>Enséñame esta página<small>${n === 1 ? "1 paso" : n + " pasos"}, a tu ritmo</small></span></button>` : ""}
      </div>
      ${aqui.length ? `<h3>Aquí puedes</h3><ul class="gu-ts">${aqui.map(fila).join("")}</ul>` : ""}
      ${resto.length ? `<details class="gu-mas"${aqui.length ? "" : " open"}><summary>Todo lo que puedes hacer (${ts.length})</summary><ul class="gu-ts">${resto.map(fila).join("")}</ul></details>` : ""}
      ${(D.problemas || []).length ? `<details class="gu-mas"><summary>Algo no va</summary><ul class="gu-ts">${D.problemas.map(filaPb).join("")}</ul></details>` : ""}
      ${(D.novedades || []).length ? `<button class="gu-nov${D.novedades[0].f > (localStorage.getItem(clave + "-nov") || "") ? " hay" : ""}" data-gu="novedades"><i></i>Últimos cambios</button>` : ""}
      <p class="gu-pie">Si te tapo algo, pliégame con <b>–</b>. Para salir: la <b>×</b>${matchMedia("(hover:hover)").matches ? `, la tecla <kbd>Esc</kbd>` : ""} o el mismo botón <b>?</b> con el que entraste.</p>`;
    }
    panel._res = resultados;
  }
  // últimos cambios de la web, del más nuevo al más viejo; «Enséñamelo» lleva a la pieza
  function verNovedades() { const ns = D.novedades || [], visto = localStorage.getItem(clave + "-nov") || ""; if (ns[0]) localStorage.setItem(clave + "-nov", ns[0].f);
    const dia = f => new Date(f.slice(0, 10) + "T12:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" }); let ant = "";
    panel.querySelector(".gu-res").innerHTML = `<button class="gu-l" data-gu="nov-volver">← Volver a la guía</button><h3>Últimos cambios</h3><div class="gu-novs">${ns.map(n => { const d = dia(n.f), h = d !== ant ? `<p class="gu-dia">${esc(d)}</p>` : ""; ant = d;
      return `${h}<div class="gu-nv${n.f > visto ? " nuevo" : ""}"><b>${esc(n.t)}</b><p>${fmt(n.txt)}</p>${n.pieza && P[n.pieza] ? `<button class="gu-b" data-gu-pieza="${esc(n.pieza)}">Enséñamelo →</button>` : n.ir ? `<a class="gu-b" href="${esc(n.ir)}">Llévame →</a>` : ""}</div>`; }).join("")}</div>`; panel.scrollTop = 0; }
  // buscador de la guía: tareas, problemas y piezas (lo de esta página primero)
  function buscarGuia(txt) {
    const todas = llano(txt).split(/\s+/).filter(w => w.length > 1), utiles = todas.filter(w => !VACIAS.has(w)), ws = utiles.length ? utiles : todas; if (!ws.length) return "";
    const da = (...s) => { const t = llano(s.join(" ")); return ws.filter(w => t.includes(w)).length; };
    const pg = pagina()?.id;
    const ts = (D.tareas || []).map(t => [t, da(t.t, t.para, t.claves)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    const pb = (D.problemas || []).map((x, i) => [x, i, da(x.t, x.txt, x.claves)]).filter(x => x[2]).sort((a, b) => b[2] - a[2]);
    const pz = Object.entries(P).map(([k, v]) => [k, v, da(v.t, v.txt, v.claves) * 2 + da(v.t) + (v.ruta === pg ? 1 : 0)]).filter(x => x[2] > 1).sort((a, b) => b[2] - a[2]).slice(0, 8);
    const web = o.buscarWeb ? `<ul class="gu-ts"><li><button data-gu="web"><i>⌕</i><span>Buscar «${esc(txt.trim())}» ${esc(o.buscarWeb.t)}<small>Con el buscador de la web; la guía se queda aquí</small></span></button></li></ul>` : "";
    if (!ts.length && !pb.length && !pz.length) return web + `<p class="gu-nada">En la guía no hay nada con «${esc(txt)}». ${web ? "Arriba puedes buscarlo en la web. " : ""}Prueba con otra palabra, o toca en la web lo que no entiendas: te digo qué es.</p>`;
    return web + `${ts.length ? `<h3>Paso a paso</h3><ul class="gu-ts">${ts.map(fila).join("")}</ul>` : ""}
      ${pb.length ? `<h3>Algo no va</h3><ul class="gu-ts">${pb.map(([x, i]) => filaPb(x, i)).join("")}</ul>` : ""}
      ${pz.length ? `<h3>Dónde está</h3><ul class="gu-ts">${pz.map(([k, v]) => `<li><button data-gu-pieza="${esc(k)}"><i>◎</i><span>${esc(v.t)}<small>${esc(v.ruta === "*" ? "Arriba, en todas las páginas" : pagPorId(v.ruta)?.nombre || "")}</small></span></button></li>`).join("")}</ul>` : ""}`;
  }

  // ── secuencias: recorrido de una página o tarea guiada ──
  function empezar(s) { cerrarFicha(); seq = { ...s, i: s.i || 0, donde: {} }; modo = "paso"; panel.hidden = true; pill.hidden = true; ojo.hidden = true; ojoEl = null; q = ""; paso(); }
  function terminar(alPanel = true) {
    clearInterval(tPoll); espera = null; clearTimeout(fin);
    seq = null; señalar(null); burb.hidden = true; tapa.hidden = true;
    if (alPanel && on) verPanel();
  }
  function resolver(p) { // paso → { el, sel, con, t, txt, haz }
    const pz = p.pieza ? pieza(p.pieza) : null, sel = p.sel || pz?.sel || "";
    let el = sel ? buscar(sel) : null;
    const abrir = p.abrir || pz?.abrir;
    if (!el && abrir) { const a = buscar(abrir); if (a) { a.tagName === "DETAILS" ? (a.open = true) : a.click(); el = buscar(sel); } }
    // en una tarea, el texto del paso ya dice qué hacer: el «Pruébalo» de la pieza sobraría
    return { el, sel, con: p.con || pz?.con || "", t: p.t || pz?.t || "", txt: p.txt || (pz ? texto(pz) : ""), haz: p.haz ?? (p.txt ? "" : pz?.haz || "") };
  }
  // la página en la que se hace el paso i: la que tenía cuando se enseñó, o la del último «ir»
  // (si antes hubo un paso que te hacía cambiar de página, no se sabe: null)
  function irDe(i) {
    if (seq.donde[i]) return seq.donde[i];
    for (let j = i - 1; j >= 0; j--) { const x = seq.pasos[j]; if (x.ir) return x.ir; if (x.espera?.ruta) return null; if (seq.donde[j]) return seq.donde[j]; }
    return null;
  }
  const nombreDe = h => (D.paginas || []).find(p => p.ruta && new RegExp(p.ruta).test(h))?.nombre || "su página";
  function paso(intento = 0) {
    if (!seq) return; clearInterval(tPoll); espera = null; hechoClic = false; clearTimeout(fin);
    const p = seq.pasos[seq.i]; if (!p) return final();
    if (p.ir) { if (location.hash !== p.ir) { location.hash = p.ir; tHash = performance.now(); } seq.i++; setTimeout(() => paso(), 350); return; }
    if (seq.tipo === "tarea") sessionStorage.setItem(clave + "-seguir", JSON.stringify({ id: seq.id, i: seq.i }));
    if (seq.volver) { seq.volver = false; const ir = irDe(seq.i); // al ir atrás, vuelve a la página de ese paso
      if (ir && location.hash !== ir) { location.hash = ir; setTimeout(() => paso(), 350); return; } }
    const r = resolver(p);
    const otraPag = irDe(seq.i) && location.hash !== irDe(seq.i); // si estás en otra página no hay nada que esperar
    if (!r.el && (r.sel || p.pieza) && intento < (performance.now() - tHash < 2500 ? 8 : 2) && !otraPag) { setTimeout(() => paso(intento + 1), 300); return; } // la web aún está pintando
    const ok = !!p.espera && cumple(p.espera), ir = irDe(seq.i), lejos = !ok && !r.el && ir && location.hash !== ir;
    if (!r.el && !p.espera && !lejos && (r.sel || p.pieza) && seq.tipo !== "pieza") { seq.i++; return paso(); } // no está en esta pantalla: se salta
    if (r.el) seq.donde[seq.i] = location.hash;
    señalar(r.el, r.sel, r.con); tapa.hidden = !!p.espera || !r.el;
    const pasos = seq.pasos.filter(x => !x.ir), total = pasos.length, num = seq.pasos.slice(0, seq.i + 1).filter(x => !x.ir).length;
    const atras = seq.atras; seq.atras = false;
    burb.hidden = false; burb.classList.remove("empuja");
    burb.innerHTML = `<div class="gu-k"><span class="gu-kt">${esc(seq.t)}</span><span class="gu-kn">${num} de ${total}</span><button class="gu-x" data-gu="terminar" aria-label="Terminar" title="Terminar">×</button></div>
      ${r.t ? `<h2>${esc(r.t)}</h2>` : ""}<p>${fmt(r.txt)}</p>
      ${lejos ? `<div class="gu-nota">Esto está en <b>${esc(nombreDe(ir))}</b> y ahora estás en otra página.<br><button class="gu-b pri" data-gu="llevame">Llévame</button></div>`
        : p.espera ? `<div class="gu-hazlo ${ok ? "gu-ok" : ""}"><i></i><span>${ok ? "✓ Hecho" : fmt(r.haz || "Cuando lo hagas, la guía sigue sola.")}</span></div>`
        : r.haz ? `<p class="gu-haz">${fmt(r.haz)}</p>` : ""}
      ${!r.el && !lejos && r.sel ? `<p class="gu-haz">Ahora mismo no está en la pantalla${seq.tipo === "pieza" ? ": puede que solo salga en otro tamaño de pantalla o después de abrir algo" : ""}.</p>` : ""}
      <div class="gu-barra">${Array.from({ length: total }, (_, k) => `<i class="${k < num ? "si" : ""}"></i>`).join("")}</div>
      <div class="gu-bs"><button class="gu-b" data-gu="atras" ${!seq.pasos.slice(0, seq.i).some(x => !x.ir) ? "disabled" : ""}>← Atrás</button>
        ${p.espera && !ok ? `<button class="gu-l" data-gu="sig">Saltar este paso</button>` : `<button class="gu-b pri" data-gu="sig">${num === total ? "Terminar" : "Siguiente →"}</button>`}</div>`;
    ultimo = "~"; colocar(); requestAnimationFrame(colocar);
    if ((!p.espera || ok) && !mov()) burb.querySelector('[data-gu="sig"]')?.focus({ preventScroll: true });
    if (ok && !atras) { fin = setTimeout(() => { if (seq) { seq.i++; paso(); } }, 1200); return; } // ya estaba hecho: sigue sola (si vuelves atrás, no)
    if (p.espera && !ok && r.el) { espera = { ...p.espera }; tPoll = setInterval(() => { if (cumple(espera)) hecho(); }, 250); }
  }
  function cumple(e) {
    if (!e) return true;
    if (e.ruta) return new RegExp(e.ruta).test(location.hash);
    if (e.existe) return !!buscar(e.existe);
    if (e.clic) return hechoClic;
    return false;
  }
  function hecho() { clearInterval(tPoll); espera = null; const h = burb.querySelector(".gu-hazlo"); if (h) { h.classList.add("gu-ok"); h.querySelector("span").textContent = "✓ Hecho"; } clearTimeout(fin); fin = setTimeout(() => { if (seq) { seq.i++; paso(); } }, 900); }
  function final() {
    const t = seq.tipo === "tarea"; señalar(null); tapa.hidden = true; burb.hidden = false;
    if (t) { guardaHecha(seq.id); sessionStorage.removeItem(clave + "-seguir"); }
    burb.innerHTML = `<div class="gu-k"><span class="gu-kt">${esc(seq.t)}</span><button class="gu-x" data-gu="terminar" aria-label="Cerrar">×</button></div>
      <h2>${t ? "Hecho" : "Ya está"}</h2><p>${fmt(seq.fin || (t ? "Ya sabes hacerlo. Puedes repetirlo cuando quieras desde la guía." : "Eso es todo lo de esta página. Si algo no te queda claro, tócalo: te digo qué es."))}</p>
      <div class="gu-bs"><button class="gu-b" data-gu="salir">Salir de la guía</button><button class="gu-b pri" data-gu="fin">Volver a la guía</button></div>`;
    ultimo = "~"; colocar(); if (!mov()) burb.querySelector('[data-gu="fin"]').focus({ preventScroll: true });
  }
  // una pieza suelta (desde el buscador de la guía): si está en otra página, te lleva
  function irAPieza(k) {
    const v = P[k]; if (!v) return;
    const url = v.ruta && v.ruta !== "*" && pagina()?.id !== v.ruta ? pagPorId(v.ruta)?.url : "";
    empezar({ tipo: "pieza", id: k, t: v.t, fin: "Si quieres saber más, toca lo que no entiendas: te digo qué es.", pasos: [...(url ? [{ ir: url }] : []), { pieza: k }] });
  }
  function problema(i) {
    const x = D.problemas[i]; if (!x) return;
    empezar({ tipo: "problema", id: "pb" + i, t: "Algo no va", pasos: [...(x.ir ? [{ ir: x.ir }] : []), x.pieza ? { pieza: x.pieza, t: x.t, txt: x.txt } : { t: x.t, txt: x.txt }] });
  }

  // ── qué pieza es lo que se ha tocado ──
  // la pieza más concreta que contiene el elemento tocado (si dos casan con el mismo, gana la de esta página)
  function piezaDe(el) {
    const pg = pagina()?.id; let mejor = null;
    for (const [k, v] of Object.entries(P)) for (const alt of [...partir(v.sel), ...partir(v.con)]) { // `con`: lo que se despliega de esa pieza también es suyo
      let m; try { m = el.closest(alt); } catch { continue; } if (!m || m.closest(".gu")) continue;
      const deAqui = !v.ruta || v.ruta === "*" || v.ruta === pg;
      if (!mejor || (mejor.m !== m && mejor.m.contains(m)) || (mejor.m === m && deAqui && !mejor.deAqui)) mejor = { k, m, deAqui };
      break;
    }
    return mejor;
  }

  // ── la ficha: con la guía abierta, todo funciona y, al tocar algo, al lado de la guía sale qué es y qué tiene dentro ──
  let fichaEl = null, panelAntes = null, forzado = false, tHash = 0;
  const hayEncima = () => !!o.encima && [...document.querySelectorAll(o.encima)].some(e => e.getClientRects().length);
  const primera = t => { const f = String(t || "").split(/(?<=[.!?])\s/)[0]; return f.length > 110 ? f.slice(0, 108) + "…" : f; };
  function rotulo(el, hasta) { // el nombre de lo que se ha tocado, tal como lo ve quien usa la web
    for (let e = el; e && e !== document.body && e !== hasta?.parentElement; e = e.parentElement) {
      const t = e.getAttribute?.("aria-label") || e.getAttribute?.("title") || e.getAttribute?.("alt") || e.getAttribute?.("placeholder");
      if (t) return t.replace(/\s*\([^)]{1,8}\)\s*$/, "").trim(); // «Lápiz (L)» → «Lápiz»
      if (e.matches?.("button,a,summary,label,li,[role=button],[role=option]")) { const x = ([...e.childNodes].map(n => (n.textContent || "").trim()).find(Boolean) || "").split("\n")[0].trim() || (e.innerText || "").trim().split("\n")[0]; if (x && x.length <= 50) return x; }
      if (e === hasta) break;
    }
    return "";
  }
  function piezasDentro(m, k0) { // las opciones que hay dentro de lo tocado (solo las que se ven ahora)
    const pg = pagina()?.id, r = [];
    for (const [k, v] of Object.entries(P)) {
      if (k === k0 || (v.ruta && v.ruta !== "*" && v.ruta !== pg)) continue;
      for (const alt of partir(v.sel)) { let xs; try { xs = m.querySelectorAll(alt); } catch { continue; } const e = [...xs].find(visible); if (e && e !== m) { r.push([k, v, e]); break; } }
    }
    return r.slice(0, 14);
  }
  function verFicha(el, x = piezaDe(el), tocado = false) {
    const v = x ? P[x.k] : null, pg = pagina(), m = x?.m || el, toc = rotulo(el, x?.m);
    if (!v && !toc && !seguro) return cerrarFicha();
    if (!ficha.hidden && fichaEl === m && ficha._toc === toc) return; ficha._toc = toc; const haz = v?.haz && !(tocado && m === el.closest("button,a,summary,input,select,textarea,[role=button]")); // mismo sitio (p. ej., dibujando): no se repinta
    const padre = m.parentElement ? piezaDe(m.parentElement) : null, subs = v ? piezasDentro(m, x.k) : [];
    ficha._opc = subs.map(s => s[2]); ficha._padre = padre?.m || null;
    ficha.innerHTML = `<div class="gu-k"><span>${v ? "Esto es" : "Has tocado"}</span><button class="gu-x" data-gu="cfich" aria-label="Cerrar esta explicación" title="Cerrar">×</button></div>
      ${v && toc && llano(toc) !== llano(v.t) && !llano(v.t).includes(llano(toc)) && !llano(toc).includes(llano(v.t))
        ? `<h2>${esc(toc)}</h2><p class="gu-toc">Es parte de <b>«${esc(v.t)}»</b>. Te cuento qué es:</p>` : `<h2>${esc(v ? v.t : toc || pg?.nombre || "Esta parte")}</h2>`}
      ${v ? `<p>${fmt(texto(v))}</p>${haz ? `<p class="gu-haz">${fmt(v.haz)}</p>` : ""}` : `<p>No tengo una explicación propia para esto${pg ? `; está en ${esc(pg.nombre)}` : ""}.</p>`}
      ${subs.length ? `<h3>Lo que hay dentro (${subs.length})</h3><ul>${subs.map(([k, w], i) => `<li><button data-gu-opc="${i}"><b>${esc(w.t)}</b><span class="gu-sub">${esc(primera(texto(w)))}</span></button></li>`).join("")}</ul>` : ""}
      ${padre ? `<h3>Forma parte de</h3><ul><li><button data-gu="fpadre"><b>${esc(P[padre.k].t)}</b><span class="gu-sub">${esc(primera(texto(P[padre.k])))}</span></button></li></ul>` : ""}
      ${seguro ? `<p class="gu-nota gu-seg">No se ha activado: solo te lo explico.<br><button class="gu-b" data-gu="seguro">Volver a usar la web</button></p>` : ""}`;
    ficha._k = x?.k || null; ficha._txt = (m.innerText || "").trim().slice(0, 60); // para volver a encontrarlo si la web lo repinta
    ficha.hidden = false; ficha.scrollTop = 0; fichaEl = m; ojoEl = m; ojo.hidden = false;
    if (mov() && !panel.hidden) { panelAntes = true; panel.hidden = true; pill.hidden = false; } // en el móvil, el panel deja sitio
    ponerFicha();
  }
  function ponerFicha() {
    if (ficha.hidden) return;
    ficha.style.width = ""; ficha.style.bottom = "";
    if (!mov() && !panel.hidden) { const r = panel.getBoundingClientRect(), w = ficha.offsetWidth;
      if (r.left - w - 12 >= 8) { Object.assign(ficha.style, { left: Math.round(r.left - w - 12) + "px", top: Math.round(Math.max(8, Math.min(r.top, innerHeight - ficha.offsetHeight - 8))) + "px" }); return; } }
    if (mov()) { // en el móvil, en la mitad contraria a donde has tocado
      const h = ficha.offsetHeight, arriba = (ficha._y ?? 0) > innerHeight / 2;
      Object.assign(ficha.style, { left: "8px", width: (innerWidth - 16) + "px", top: Math.round(arriba ? Math.min(140, Math.max(8, innerHeight / 2 - h - 8)) : innerHeight - h - 8) + "px" });
    } else apartar(ficha);
    if (!pill.hidden) apartar(pill);
  }
  function reencontrar() {
    const v = P[ficha._k], xs = [];
    for (const alt of [...partir(v.sel), ...partir(v.con)]) { try { xs.push(...[...document.querySelectorAll(alt)].filter(e => e.getClientRects().length && !e.closest(".gu"))); } catch {} }
    return xs.find(e => (e.innerText || "").trim().slice(0, 60) === ficha._txt) || null;
  }
  function cerrarFicha() { if (ficha.hidden) return; ficha.hidden = true; fichaEl = null; ojoEl = null; ojo.hidden = true; if (panelAntes && !plegado && modo === "panel") { panel.hidden = false; pill.hidden = true; } panelAntes = null; }

  // ── eventos ──
  const dentro = e => e.target.closest?.(".gu");
  // con «Explícame sin que se active» encendido, los toques no llegan a la web: solo se explican (el desplazamiento sí funciona)
  const quieta = e => on && modo === "panel" && seguro && !dentro(e) && !e.target.closest?.("[data-guia]");
  for (const ev of ["pointerdown", "mousedown", "touchstart"]) addEventListener(ev, e => {
    if (!quieta(e)) return; e.stopPropagation(); if (ev === "mousedown") e.preventDefault();
  }, { capture: true, passive: false });
  addEventListener("click", e => {
    if (!on) return;
    if (quieta(e)) { e.preventDefault(); e.stopPropagation(); ficha._y = e.clientY || e.target.getBoundingClientRect?.().top || 0; verFicha(e.target); return; }
    if (modo === "panel" && !dentro(e) && !e.target.closest("[data-guia]")) { const el = e.target, x = piezaDe(el); ficha._y = e.clientY || el.getBoundingClientRect?.().top || 0; setTimeout(() => on && modo === "panel" && verFicha(el, x, true), 60); } // la web hace lo suyo; la guía, además, lo explica
    if (tgt && espera?.clic && tgt.contains(e.target)) hechoClic = true;
  }, true);
  addEventListener("pointermove", e => {
    if (!quieta(e) || e.pointerType !== "mouse") { if (ojoEl && ojoEl !== fichaEl && modo === "panel") { ojoEl = fichaEl; ojo.hidden = !ojoEl; } return; }
    const x = piezaDe(e.target); ojoEl = x ? x.m : fichaEl; ojo.hidden = !ojoEl || ojoEl === tgt;
  }, true);
  // en un recorrido, tocar fuera no hace nada: se avisa
  tapa.addEventListener("click", () => {
    if (!seq || burb.hidden) return; burb.classList.remove("empuja"); void burb.offsetWidth; burb.classList.add("empuja");
    if (!burb.querySelector(".gu-fuera")) burb.querySelector(".gu-barra")?.insertAdjacentHTML("beforebegin", `<p class="gu-nota gu-fuera">Mientras te enseño esto, la página está quieta. Sigue con «Siguiente», o pulsa la × para volver a usarla.</p>`);
    colocar();
  });
  panel.addEventListener("input", e => { if (!e.target.matches(".gu-q")) return; q = e.target.value; panel.querySelector(".gu-res").innerHTML = q.trim() ? buscarGuia(q) : panel._res(); });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-guia]"); if (b && !dentro(e)) { e.preventDefault(); on ? apagar() : encender(b); return; }
    const op = e.target.closest(".gu-ficha [data-gu-opc]"); if (op) { const el = ficha._opc[+op.dataset.guOpc]; if (el?.isConnected) { el.scrollIntoView({ block: "nearest" }); verFicha(el); } return; }
    const g = e.target.closest(".gu [data-gu], .gu [data-gu-tarea], .gu [data-gu-problema], .gu [data-gu-pieza], .gu-pill"); if (!g) return;
    if (g.classList.contains("gu-pill")) { forzado = true; plegado = auto = false; sessionStorage.removeItem(clave + "-plegado"); return verPanel(); }
    if (g.dataset.guTarea) { const t = (D.tareas || []).find(x => x.id === g.dataset.guTarea); if (t) { sessionStorage.removeItem(clave + "-seguir"); empezar({ tipo: "tarea", ...t }); } return; }
    if (g.dataset.guProblema) return problema(+g.dataset.guProblema);
    if (g.dataset.guPieza) return irAPieza(g.dataset.guPieza);
    const a = g.dataset.gu;
    if (a === "salir") return apagar();
    if (a === "novedades") return verNovedades();
    if (a === "nov-volver") return verPanel();
    if (a === "plegar") { plegado = true; sessionStorage.setItem(clave + "-plegado", "1"); return verPanel(); }
    if (a === "recorrido") { const pg = pagina(); if (pg) empezar({ tipo: "recorrido", id: pg.id, t: pg.nombre, pasos: pg.recorrido.filter(k => P[k]).map(k => ({ pieza: k })) }); return; }
    if (a === "cfich") return cerrarFicha();
    if (a === "fpadre") return ficha._padre && verFicha(ficha._padre);
    if (a === "web") return o.buscarWeb.ir(q.trim());
    if (a === "seguir") { const sg = JSON.parse(sessionStorage.getItem(clave + "-seguir") || "null"), t = sg && (D.tareas || []).find(x => x.id === sg.id); if (t) { empezar({ tipo: "tarea", ...t, i: sg.i }); seq.volver = true; } return; }
    if (a === "seguro") { seguro = !seguro; pintaInt(); ficha.querySelector(".gu-seg")?.remove(); if (!seguro) { ojoEl = fichaEl; ojo.hidden = !ojoEl; } return; }
    if (a === "terminar" || a === "fin") return terminar(true);
    if (a === "llevame") { const ir = irDe(seq.i); if (ir) location.hash = ir; setTimeout(() => paso(), 400); return; }
    if (a === "sig") { clearTimeout(fin); seq.i++; return paso(); }
    if (a === "atras") { clearTimeout(fin); do seq.i--; while (seq.i > 0 && seq.pasos[seq.i].ir); seq.volver = true; seq.atras = true; return paso(); }
  });
  addEventListener("keydown", e => {
    const t = e.target, escribe = t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
    if (e.key === "?" && !escribe && !e.metaKey && !e.ctrlKey) { e.preventDefault(); on ? apagar() : encender(document.querySelector("[data-guia]")); return; }
    if (!on) return;
    // Esc: si escribes en la web (o en su buscador), es para la web; si no, la guía da un paso atrás
    if (e.key === "Escape" && !(escribe && !dentro(e)) && !(modo === "panel" && hayEncima())) { e.preventDefault(); e.stopPropagation(); if (modo !== "panel") terminar(true); else if (!ficha.hidden) cerrarFicha(); else apagar(); return; }
    if (modo === "paso" && !escribe && seq && !espera) {
      if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); burb.querySelector('[data-gu="sig"]')?.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); burb.querySelector('[data-gu="atras"]:not(:disabled)')?.click(); }
    }
  }, true);
  addEventListener("hashchange", () => setTimeout(() => {
    if (!on) return;
    if (modo === "panel") return verPanel();
    if (modo === "paso" && seq?.tipo === "recorrido" && pagina()?.id !== seq.id) return terminar(true); // te has ido a otra página
    if (modo === "paso" && (seq?.tipo === "pieza" || seq?.tipo === "problema") && performance.now() - tHash > 1500) return terminar(true);
    if (modo === "paso" && seq?.tipo === "tarea" && espera && (!tgt || !visible(tgt))) paso(); // te has ido de donde había que hacerlo: se avisa
  }, 400));
  addEventListener("resize", () => { ultimo = "~"; if (on && !ficha.hidden) ponerFicha(); });
  addEventListener("hashchange", () => setTimeout(() => on && ponerLuz(), 30)); // el color de la nueva sección, enseguida

  return { encender, apagar, activa: () => on, estado: () => ({ modo, tarea: seq?.id || "", i: seq?.i ?? -1, pagina: pagina()?.id || "" }) };
}
