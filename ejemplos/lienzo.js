// Lienzo infinito de puntos para Notas (común a los ejemplos D–H).
// Dos lienzos independientes, cada uno con su zoom (de 2 % a 4000 %) y su desplazamiento.
// Herramientas: mover, lápiz (con colores), texto, audio (con transcripción si el navegador la da), foto, borrar, deshacer.
// Todo se guarda en este navegador (localStorage + IndexedDB para audios y fotos).
import * as medios from "../medios.js";

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ZMIN = 0.02, ZMAX = 40, COLORES = ["#1c1a17", "#e2412d", "#2340a8", "#0e5a3c", "#f2b705"];
const I = {
  mover: "M12 3v18M3 12h18M12 3l-3 3m3-3l3 3M12 21l-3-3m3 3l3-3M3 12l3-3m-3 3l3 3M21 12l-3-3m3 3l-3 3",
  lapiz: "M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3",
  texto: "M5 6V4h14v2M12 4v16M9 20h6",
  audio: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4",
  foto: "M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  borrar: "M8 20h12M4 16l9-9 5 5-8 8H8z",
  deshacer: "M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10h-3",
  dos: "M3 4h8v16H3zM13 4h8v16h-8z", uno: "M4 4h16v16H4z",
  mas: "M12 5v14M5 12h14", menos: "M5 12h14", encajar: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  play: "M8 5v14l11-7z", pausa: "M7 5h4v14H7zM13 5h4v14h-4z"
};
const ico = k => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${I[k]}"/></svg>`;

const CSS = `
.nts{position:relative;height:100%;min-height:420px;display:flex;flex-direction:column;background:var(--l-papel,#fbfaf7)}
.nts .panes{flex:1;display:grid;grid-template-columns:1fr 1fr;min-height:0}
.nts.uno .panes{grid-template-columns:1fr}.nts.uno .pane+.pane{display:none}
.pane{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background-color:var(--l-papel,#fbfaf7);background-image:radial-gradient(var(--l-punto,#cfc9bf) 1.15px,transparent 1.35px);cursor:grab;outline:0}
.pane+.pane{border-left:1px solid var(--l-linea,#e2ddd3)}
.pane.activo{box-shadow:inset 0 0 0 2px var(--l-activo,#111)}
.nts.uno .pane.activo{box-shadow:none}
.pane[data-modo=lapiz]{cursor:crosshair}.pane[data-modo=texto]{cursor:text}.pane[data-modo=borrar]{cursor:cell}
.mundo{position:absolute;left:0;top:0;transform-origin:0 0}
.mundo svg{position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible}
.mundo .hit{stroke:transparent;fill:none;pointer-events:stroke}
.mundo path.tr{pointer-events:none}
.it{position:absolute;transform-origin:0 0;font:18px/1.4 var(--l-letra,system-ui);color:#1c1a17;white-space:pre-wrap;max-width:22em}
.it.tx{width:max-content;min-width:1em;padding:2px 4px;border-radius:4px}
.it.tx[contenteditable=true]{outline:2px solid var(--l-activo,#111);background:#fff;cursor:text;user-select:text;-webkit-user-select:text}
.it.au{display:flex;gap:12px;align-items:flex-start;width:300px;background:#fff;border:1.5px solid #1c1a17;border-radius:14px;padding:12px 14px;box-shadow:4px 4px 0 #1c1a17;white-space:normal}
.it.au button{flex:none;width:42px;height:42px;border-radius:50%;border:0;background:#e2412d;color:#fff;display:grid;place-items:center;cursor:pointer}
.it.au button svg{fill:currentColor}
.it.au b{display:block;font-size:14px}.it.au p{margin:4px 0 0;font-size:15px;line-height:1.4;color:#33302b}
.it.au .sin{color:#8a857c;font-style:italic}
.it.ft{background:#fff;padding:8px 8px 10px;box-shadow:0 8px 18px -8px rgba(0,0,0,.4);width:260px}
.it.ft img{display:block;width:100%;height:auto;pointer-events:none}
.pane .nombre{position:absolute;left:12px;top:10px;z-index:2;font:700 15px var(--l-letra,system-ui);background:color-mix(in srgb,var(--l-papel,#fbfaf7) 85%,transparent);padding:4px 10px;border-radius:8px;cursor:text;outline:0}
.pane .zoom{position:absolute;right:10px;top:10px;z-index:2;display:flex;align-items:center;gap:2px;background:#fff;border:1px solid #ddd8ce;border-radius:10px;padding:2px}
.pane .zoom button{width:34px;height:34px;border:0;background:none;border-radius:8px;display:grid;place-items:center;cursor:pointer;color:#1c1a17}
.pane .zoom button:hover{background:#f1eee8}
.pane .zoom span{font:600 12px system-ui;min-width:46px;text-align:center;font-variant-numeric:tabular-nums}
.herr{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:2px;background:#1c1a17;color:#fff;border-radius:16px;padding:5px;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);max-width:calc(100% - 20px);overflow-x:auto;scrollbar-width:none}
.herr button{flex:none;height:44px;min-width:44px;border:0;background:none;color:inherit;border-radius:11px;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;font:600 13px system-ui;cursor:pointer}
.herr button:hover{background:rgba(255,255,255,.1)}
.herr button[aria-pressed=true]{background:#fff;color:#1c1a17}
.herr button.rec{background:#e2412d;color:#fff}
.herr .sep{width:1px;height:26px;background:rgba(255,255,255,.2);margin:0 4px;flex:none}
.herr .lcol{width:22px;height:22px;min-width:0;padding:0;border-radius:50%;border:2px solid transparent;margin:0 2px}
.herr .lcol[aria-pressed=true]{border-color:#fff;background:var(--c)}
.herr .tl{display:none}
@media (min-width:900px){.herr .tl{display:inline}}
.transc{position:absolute;left:50%;bottom:calc(max(14px,env(safe-area-inset-bottom)) + 64px);transform:translateX(-50%);z-index:5;background:#fff;border:1.5px solid #1c1a17;border-radius:12px;padding:10px 14px;max-width:min(520px,calc(100% - 24px));font:15px/1.4 system-ui;box-shadow:4px 4px 0 #1c1a17}
.transc b{color:#e2412d}
@media (max-width:760px){.herr button{min-width:40px;padding:0 6px}.herr .sep{margin:0 1px}.nts .panes{grid-template-columns:1fr;grid-template-rows:1fr 1fr}.nts.uno .panes{grid-template-rows:1fr}.pane+.pane{border-left:0;border-top:1px solid var(--l-linea,#e2ddd3)}}
`;

// ── Lienzos guardados ──
const LK = "ejemplos-lienzos";
const chile = (k, ox, oy) => "M38 12 C33 4 24 6 26 14 M38 12 C68 18 86 52 76 84 C72 92 63 88 64 80 C70 56 56 34 34 25 C26 22 30 14 38 12 M38 12 C40 7 46 6 48 9".replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${(+a * k + ox).toFixed(1)} ${(+b * k + oy).toFixed(1)}`);
const cuenco = (k, ox, oy) => "M10 50 L90 50 C86 82 14 82 10 50 Z M24 50 C27 38 40 33 50 36 C61 31 74 38 76 50 M58 30 L92 6 M64 34 L96 14".replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${(+a * k + ox).toFixed(1)} ${(+b * k + oy).toFixed(1)}`);
const SEMILLAS = {
  cena: { nombre: "Cena mexicana", x: 30, y: 60, s: 1, items: [
    { id: "s1", t: "tx", x: 20, y: 0, k: 2.4, c: "#1c1a17", txt: "Cena mexicana" },
    { id: "s2", t: "tx", x: 24, y: 80, k: 1, c: "#1c1a17", txt: "Miércoles · 6 personas\n– Tacos de cochinita\n– Salsa verde con tomatillo asado\n– Guacamole al momento\n– Tortillas: ¿compradas o caseras?" },
    { id: "s3", t: "tr", d: chile(1.5, 330, 60), w: 3, c: "#e2412d" },
    { id: "s4", t: "tx", x: 300, y: 230, k: .85, c: "#2340a8", txt: "Pedir chiles secos:\nancho y guajillo" },
    { id: "s5", t: "tr", d: "M255 128 C285 120 300 150 318 182", w: 2, c: "#2340a8" },
    { id: "s6", t: "tx", x: 152, y: 262, k: .035, c: "#0e5a3c", txt: "Si haces zoom hasta aquí verás que el detalle pequeño también cabe: puedes escribir en miniatura dentro de un dibujo." }
  ] },
  ideas: { nombre: "Ideas sueltas", x: 30, y: 60, s: 1, items: [
    { id: "i1", t: "tx", x: 20, y: 0, k: 2.4, c: "#1c1a17", txt: "Ideas" },
    { id: "i2", t: "tx", x: 24, y: 84, k: 1, c: "#1c1a17", txt: "Tortilla: cebolla más confitada\ny menos huevo batido." },
    { id: "i3", t: "tr", d: cuenco(1.6, 40, 170), w: 3, c: "#1c1a17" },
    { id: "i4", t: "tx", x: 220, y: 210, k: .9, c: "#e2412d", txt: "¿El tare de yakitori\ncomo base de un ramen?" }
  ] }
};
export function lienzos() { try { const l = JSON.parse(localStorage.getItem(LK)); if (Array.isArray(l) && l.length) return l; } catch (e) {} const l = [{ id: "cena", nombre: "Cena mexicana" }, { id: "ideas", nombre: "Ideas sueltas" }]; localStorage.setItem(LK, JSON.stringify(l)); return l; }
export function nuevoLienzo(nombre = "Lienzo nuevo") { const l = lienzos(), id = uid(); l.unshift({ id, nombre }); localStorage.setItem(LK, JSON.stringify(l)); return id; }
const leerL = id => { try { const s = JSON.parse(localStorage.getItem("ejemplos-lienzo-" + id)); if (s?.items) return s; } catch (e) {} return structuredClone(SEMILLAS[id] || { nombre: lienzos().find(x => x.id === id)?.nombre || "Lienzo", x: 40, y: 60, s: 1, items: [] }); };
const guardarL = (id, st) => { try { localStorage.setItem("ejemplos-lienzo-" + id, JSON.stringify(st)); const l = lienzos(), e = l.find(x => x.id === id); if (e && e.nombre !== st.nombre) { e.nombre = st.nombre; localStorage.setItem(LK, JSON.stringify(l)); } } catch (e) {} };

// ── Montar ──
export function montarNotas(cont, ids, alCambiar = () => {}) {
  if (!document.getElementById("css-lienzo")) { const s = document.createElement("style"); s.id = "css-lienzo"; s.textContent = CSS; document.head.appendChild(s); }
  const movil = matchMedia("(max-width:760px)").matches;
  cont.innerHTML = `<div class="nts ${movil ? "uno" : ""}"><div class="panes"></div><div class="herr" role="toolbar" aria-label="Herramientas"></div></div><input type="file" accept="image/*" hidden>`;
  const raiz = cont.firstElementChild, fileIn = cont.querySelector("input[type=file]");
  let modo = "mover", color = COLORES[0], activo = 0, grab = null;
  const panes = [0, 1].map(i => crearPane(i, ids[i] || lienzos()[i]?.id || lienzos()[0].id));

  function crearPane(i, id) {
    const el = document.createElement("div"); el.className = "pane"; el.tabIndex = 0; raiz.querySelector(".panes").appendChild(el);
    const P = { i, id, el, st: leerL(id), hist: [] };
    el.innerHTML = `<div class="mundo"><svg></svg></div><div class="nombre" contenteditable="plaintext-only" spellcheck="false"></div>
      <div class="zoom"><button data-z="menos" aria-label="Alejar">${ico("menos")}</button><span></span><button data-z="mas" aria-label="Acercar">${ico("mas")}</button><button data-z="encajar" aria-label="Ver todo">${ico("encajar")}</button></div>`;
    P.mundo = el.querySelector(".mundo"); P.svg = el.querySelector("svg");
    el.querySelector(".nombre").addEventListener("input", e => { P.st.nombre = e.target.textContent.trim() || "Lienzo"; guardarL(P.id, P.st); alCambiar(); });
    el.querySelector(".nombre").addEventListener("pointerdown", e => e.stopPropagation());
    el.querySelector(".zoom").addEventListener("pointerdown", e => e.stopPropagation());
    el.querySelector(".zoom").addEventListener("click", e => { const b = e.target.closest("[data-z]"); if (!b) return; const r = el.getBoundingClientRect();
      if (b.dataset.z === "encajar") encajar(P); else zoomEn(P, r.width / 2, r.height / 2, b.dataset.z === "mas" ? 2 : .5); });
    pintarItems(P); vista(P); escuchar(P);
    return P;
  }
  function abrir(i, id) { const P = panes[i]; P.id = id; P.st = leerL(id); P.hist = []; pintarItems(P); vista(P); }

  // vista: posición, zoom y rejilla de puntos (que se multiplica o se divide para no saturar)
  function vista(P) {
    const { x, y, s } = P.st; P.mundo.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    let g = 24 * s; while (g < 14) g *= 4; while (g > 90) g /= 4;
    P.el.style.backgroundSize = `${g}px ${g}px`; P.el.style.backgroundPosition = `${x % g}px ${y % g}px`;
    P.el.querySelector(".zoom span").textContent = (s >= 10 ? Math.round(s) * 100 : Math.round(s * 100)) + " %";
    const n = P.el.querySelector(".nombre"); if (document.activeElement !== n) n.textContent = P.st.nombre;
  }
  const urls = {};
  function pintarItems(P) {
    const tr = P.st.items.filter(t => t.t === "tr"), otros = P.st.items.filter(t => t.t !== "tr");
    P.svg.innerHTML = tr.map(t => `<g data-id="${t.id}"><path class="hit" d="${t.d}" stroke-width="18" vector-effect="non-scaling-stroke"/><path class="tr" d="${t.d}" stroke="${t.c}" stroke-width="${t.w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("");
    P.mundo.querySelectorAll(".it").forEach(n => n.remove());
    P.mundo.insertAdjacentHTML("beforeend", otros.map(t => {
      const st = `left:${t.x}px;top:${t.y}px;transform:scale(${t.k})`;
      if (t.t === "tx") return `<div class="it tx" data-id="${t.id}" style="${st};color:${t.c}">${esc(t.txt)}</div>`;
      if (t.t === "au") return `<div class="it au" data-id="${t.id}" style="${st}"><button data-play="${t.id}" aria-label="Escuchar">${ico("play")}</button><div><b>Audio · ${Math.floor(t.dur / 60)}:${String(Math.round(t.dur % 60)).padStart(2, "0")}</b>${t.txt ? `<p>${esc(t.txt)}</p>` : `<p class="sin">Sin transcripción en este navegador</p>`}</div></div>`;
      if (t.t === "ft") return `<div class="it ft" data-id="${t.id}" style="${st}"><img alt=""></div>`;
      return "";
    }).join(""));
    otros.filter(t => t.t === "ft").forEach(async t => { urls[t.id] ??= await medios.leer(t.id).then(b => b && URL.createObjectURL(b)).catch(() => null); const im = P.mundo.querySelector(`[data-id="${t.id}"] img`); if (im && urls[t.id]) im.src = urls[t.id]; });
  }
  const guardar = P => { guardarL(P.id, P.st); };
  const antes = P => { P.hist.push(JSON.stringify(P.st.items)); if (P.hist.length > 60) P.hist.shift(); };
  const aMundo = (P, cx, cy) => { const r = P.el.getBoundingClientRect(); return { x: (cx - r.left - P.st.x) / P.st.s, y: (cy - r.top - P.st.y) / P.st.s, px: cx - r.left, py: cy - r.top }; };
  function zoomEn(P, px, py, f) { const s = Math.min(ZMAX, Math.max(ZMIN, P.st.s * f)), wx = (px - P.st.x) / P.st.s, wy = (py - P.st.y) / P.st.s; P.st.s = s; P.st.x = px - wx * s; P.st.y = py - wy * s; vista(P); clearTimeout(P.tg); P.tg = setTimeout(() => guardar(P), 300); }
  function encajar(P) {
    const r = P.el.getBoundingClientRect(), cajas = [...P.mundo.querySelectorAll(".it"), ...P.svg.querySelectorAll("path.tr")].map(n => n.getBoundingClientRect()).filter(b => b.width || b.height);
    if (!cajas.length) { P.st.x = 40; P.st.y = 60; P.st.s = 1; return vista(P); }
    const a = { l: Math.min(...cajas.map(b => b.left)), t: Math.min(...cajas.map(b => b.top)), r: Math.max(...cajas.map(b => b.right)), b: Math.max(...cajas.map(b => b.bottom)) };
    const w0 = { x: (a.l - r.left - P.st.x) / P.st.s, y: (a.t - r.top - P.st.y) / P.st.s, w: (a.r - a.l) / P.st.s, h: (a.b - a.t) / P.st.s };
    const s = Math.min(ZMAX, Math.max(ZMIN, Math.min((r.width - 80) / w0.w, (r.height - 150) / w0.h)));
    P.st.s = s; P.st.x = (r.width - w0.w * s) / 2 - w0.x * s; P.st.y = 56 + (r.height - 150 - w0.h * s) / 2 - w0.y * s; vista(P); guardar(P);
  }
  function editar(P, n) {
    n.contentEditable = "true"; n.focus(); const sel = getSelection(), rg = document.createRange(); rg.selectNodeContents(n); rg.collapse(false); sel.removeAllRanges(); sel.addRange(rg);
    n.addEventListener("blur", () => { n.contentEditable = "false"; const it = P.st.items.find(t => t.id === n.dataset.id); if (!it) return; const v = n.innerText.replace(/\n$/, "");
      if (!v.trim()) { P.st.items = P.st.items.filter(t => t !== it); n.remove(); } else it.txt = v; guardar(P); }, { once: true });
  }

  function escuchar(P) {
    const el = P.el, dedos = new Map(); let gesto = null;
    el.addEventListener("pointerdown", e => {
      if (e.target.closest("[contenteditable=true],[data-play]")) return;
      if (activo !== P.i) { activo = P.i; marcarActivo(); }
      el.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (dedos.size === 2) { // pellizco: zoom y desplazamiento con dos dedos, en cualquier herramienta
        if (gesto?.tipo === "trazo") { P.st.items.pop(); P.hist.pop(); pintarItems(P); }
        const [a, b] = [...dedos.values()]; gesto = { tipo: "pellizco", d0: Math.hypot(a.x - b.x, a.y - b.y), m0: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, s0: P.st.s, x0: P.st.x, y0: P.st.y }; return;
      }
      const w = aMundo(P, e.clientX, e.clientY), it = e.target.closest(".it"), g = e.target.closest("g[data-id]");
      if (modo === "lapiz") { antes(P); const t = { id: uid(), t: "tr", d: `M${w.x.toFixed(2)} ${w.y.toFixed(2)}`, w: 3 / P.st.s, c: color }; P.st.items.push(t); pintarItems(P); gesto = { tipo: "trazo", t, ult: w, path: P.svg.querySelector(`g[data-id="${t.id}"] path.tr`), hit: P.svg.querySelector(`g[data-id="${t.id}"] path.hit`) }; return; }
      if (modo === "borrar") { antes(P); gesto = { tipo: "goma" }; goma(P, e.clientX, e.clientY); return; }
      if (modo === "texto") { e.preventDefault(); if (it?.classList.contains("tx")) return editar(P, it); antes(P); const t = { id: uid(), t: "tx", x: w.x, y: w.y - 14 / P.st.s, k: 1 / P.st.s, c: color, txt: "" }; P.st.items.push(t); pintarItems(P); setTimeout(() => editar(P, P.mundo.querySelector(`[data-id="${t.id}"]`)), 0); return; }
      if (it) { const t = P.st.items.find(x => x.id === it.dataset.id); antes(P); gesto = { tipo: "item", t, n: it, x0: t.x, y0: t.y, cx: e.clientX, cy: e.clientY, movido: false }; return; }
      gesto = { tipo: "pan", cx: e.clientX, cy: e.clientY, x0: P.st.x, y0: P.st.y }; el.style.cursor = "grabbing";
    });
    el.addEventListener("pointermove", e => {
      if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (!gesto) return;
      if (gesto.tipo === "pellizco" && dedos.size >= 2) { const [a, b] = [...dedos.values()], d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, r = el.getBoundingClientRect();
        const s = Math.min(ZMAX, Math.max(ZMIN, gesto.s0 * d / gesto.d0)), wx = (gesto.m0.x - r.left - gesto.x0) / gesto.s0, wy = (gesto.m0.y - r.top - gesto.y0) / gesto.s0;
        P.st.s = s; P.st.x = m.x - r.left - wx * s; P.st.y = m.y - r.top - wy * s; vista(P); return; }
      if (gesto.tipo === "pan") { P.st.x = gesto.x0 + e.clientX - gesto.cx; P.st.y = gesto.y0 + e.clientY - gesto.cy; vista(P); return; }
      if (gesto.tipo === "item") { gesto.movido = true; gesto.t.x = gesto.x0 + (e.clientX - gesto.cx) / P.st.s; gesto.t.y = gesto.y0 + (e.clientY - gesto.cy) / P.st.s; gesto.n.style.left = gesto.t.x + "px"; gesto.n.style.top = gesto.t.y + "px"; return; }
      if (gesto.tipo === "trazo") { const w = aMundo(P, e.clientX, e.clientY), u = gesto.ult; if (Math.hypot(w.x - u.x, w.y - u.y) * P.st.s < 1.5) return;
        gesto.t.d += ` Q${u.x.toFixed(2)} ${u.y.toFixed(2)} ${((u.x + w.x) / 2).toFixed(2)} ${((u.y + w.y) / 2).toFixed(2)}`; gesto.ult = w; gesto.path.setAttribute("d", gesto.t.d); gesto.hit.setAttribute("d", gesto.t.d); return; }
      if (gesto.tipo === "goma") goma(P, e.clientX, e.clientY);
    });
    const fin = e => {
      dedos.delete(e.pointerId); el.style.cursor = "";
      if (!gesto) return;
      if (gesto.tipo === "pellizco") { if (dedos.size < 2) { gesto = null; guardar(P); } return; }
      if (gesto.tipo === "trazo" && !/Q/.test(gesto.t.d)) { gesto.t.d += ` L${(+gesto.ult.x + .01).toFixed(2)} ${gesto.ult.y.toFixed(2)}`; pintarItems(P); }
      if (gesto.tipo === "item" && !gesto.movido) P.hist.pop();
      if (gesto.tipo === "goma" && !gesto.borro) P.hist.pop();
      gesto = null; guardar(P);
    };
    el.addEventListener("pointerup", fin); el.addEventListener("pointercancel", fin);
    el.addEventListener("dblclick", e => { const it = e.target.closest(".it.tx"); if (it && modo === "mover") return editar(P, it); if (!it && !e.target.closest(".zoom,.nombre")) { const r = el.getBoundingClientRect(); zoomEn(P, e.clientX - r.left, e.clientY - r.top, 2); } });
    el.addEventListener("wheel", e => { e.preventDefault(); const r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomEn(P, e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * .012)); else { P.st.x -= e.deltaX; P.st.y -= e.deltaY; vista(P); clearTimeout(P.tg); P.tg = setTimeout(() => guardar(P), 300); } }, { passive: false });
    function goma(P, cx, cy) { for (const n of document.elementsFromPoint(cx, cy)) { const d = n.closest?.("[data-id]"); if (d && P.el.contains(d)) { P.st.items = P.st.items.filter(t => t.id !== d.dataset.id); d.remove(); gesto.borro = true; } } }
  }
  function marcarActivo() { panes.forEach(p => p.el.classList.toggle("activo", p.i === activo)); }

  // ── Barra de herramientas (flota: el zoom no le afecta) ──
  const herr = raiz.querySelector(".herr");
  let rec = null;
  function barra() {
    const b = (k, t, extra = "") => `<button data-h="${k}" aria-label="${t}" title="${t}" ${extra}>${ico(k)}<span class="tl">${t}</span></button>`;
    herr.innerHTML = ["mover", "lapiz", "texto", "borrar"].map(k => b(k, { mover: "Mover", lapiz: "Lápiz", texto: "Texto", borrar: "Goma" }[k], `aria-pressed="${modo === k}"`)).join("")
      + (modo === "lapiz" || modo === "texto" ? COLORES.map(c => `<button class="lcol" data-col="${c}" style="--c:${c};background:${c}" aria-label="Color" aria-pressed="${c === color}"></button>`).join("") : "")
      + `<span class="sep"></span>` + (rec ? `<button data-h="audio" class="rec">${ico("pausa")}<span>Parar ${Math.floor(rec.seg / 60)}:${String(rec.seg % 60).padStart(2, "0")}</span></button>` : b("audio", "Audio")) + b("foto", "Foto")
      + `<span class="sep"></span>` + b("deshacer", "Deshacer") + b(raiz.classList.contains("uno") ? "dos" : "uno", raiz.classList.contains("uno") ? "Dos lienzos" : "Un lienzo");
    panes.forEach(p => p.el.dataset.modo = modo);
  }
  herr.addEventListener("click", async e => {
    const c = e.target.closest("[data-col]"); if (c) { color = c.dataset.col; return barra(); }
    const h = e.target.closest("[data-h]")?.dataset.h; if (!h) return; const P = panes[activo];
    if (["mover", "lapiz", "texto", "borrar"].includes(h)) { modo = h; return barra(); }
    if (h === "deshacer") { const v = P.hist.pop(); if (v) { P.st.items = JSON.parse(v); pintarItems(P); guardar(P); } return; }
    if (h === "uno" || h === "dos") { raiz.classList.toggle("uno", h === "uno"); if (h === "uno") activo = 0; marcarActivo(); barra(); return; }
    if (h === "foto") return fileIn.click();
    if (h === "audio") return rec ? parar() : grabar();
  });
  fileIn.addEventListener("change", async () => { const f = fileIn.files?.[0]; fileIn.value = ""; if (!f) return; const P = panes[activo];
    try { const r = await medios.reducirFoto(f, 1400), id = "lf-" + uid(); await medios.guardar(id, r.blob); const c = centro(P); antes(P); P.st.items.push({ id, t: "ft", x: c.x - 130 / P.st.s, y: c.y - 100 / P.st.s, k: 1 / P.st.s }); pintarItems(P); guardar(P); } catch (err) {} });
  const centro = P => { const r = P.el.getBoundingClientRect(); return aMundo(P, r.left + r.width / 2, r.top + r.height / 2); };

  // audio: se graba con el micro y, a la vez, se transcribe (si el navegador tiene reconocimiento de voz)
  async function grabar() {
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { aviso("No puedo usar el micrófono: revisa el permiso."); return; }
    const mr = new MediaRecorder(st), trozos = []; mr.ondataavailable = e => e.data.size && trozos.push(e.data);
    rec = { mr, st, trozos, t0: Date.now(), seg: 0, txt: "", prov: "" }; mr.start();
    rec.tick = setInterval(() => { rec.seg = Math.round((Date.now() - rec.t0) / 1000); barra(); if (rec.seg >= 600) parar(); }, 1000);
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) try { const r = new SR(); r.lang = "es-ES"; r.continuous = true; r.interimResults = true;
      r.onresult = ev => { let fin = "", prov = ""; for (const x of ev.results) (x.isFinal ? (fin += x[0].transcript + " ") : (prov += x[0].transcript)); rec && (rec.txt = fin.trim(), rec.prov = prov, burbuja()); };
      r.onerror = () => {}; r.onend = () => { if (rec && rec.sr === r) try { r.start(); } catch (e) {} }; rec.sr = r; r.start(); } catch (e) {}
    burbuja(); barra();
  }
  function burbuja() { let b = raiz.querySelector(".transc"); if (!rec) return b?.remove(); if (!b) { b = document.createElement("div"); b.className = "transc"; raiz.appendChild(b); } b.innerHTML = `<b>● Grabando</b> ${esc(rec.txt)} <span style="color:#8a857c">${esc(rec.prov)}</span>`; }
  async function parar() {
    const r = rec; rec = null; clearInterval(r.tick); const sr = r.sr; r.sr = null; try { sr?.stop(); } catch (e) {}
    await new Promise(ok => { r.mr.onstop = ok; r.mr.stop(); }); r.st.getTracks().forEach(t => t.stop());
    const blob = new Blob(r.trozos, { type: r.mr.mimeType || "audio/webm" }), id = "la-" + uid(), P = panes[activo], c = centro(P);
    await medios.guardar(id, blob).catch(() => {});
    antes(P); P.st.items.push({ id, t: "au", x: c.x - 150 / P.st.s, y: c.y - 40 / P.st.s, k: 1 / P.st.s, dur: (Date.now() - r.t0) / 1000, txt: (r.txt + " " + r.prov).trim() }); pintarItems(P); guardar(P); burbuja(); barra();
  }
  let sonando = null;
  raiz.addEventListener("click", async e => { const b = e.target.closest("[data-play]"); if (!b) return;
    if (sonando) { sonando.a.pause(); sonando.b.innerHTML = ico("play"); if (sonando.id === b.dataset.play) { sonando = null; return; } }
    const blob = await medios.leer(b.dataset.play).catch(() => null); if (!blob) return aviso("Este audio no está en este navegador.");
    const a = new Audio(URL.createObjectURL(blob)); sonando = { a, b, id: b.dataset.play }; b.innerHTML = ico("pausa"); a.play(); a.onended = () => { b.innerHTML = ico("play"); sonando = null; }; });
  function aviso(t) { const n = document.createElement("div"); n.className = "transc"; n.textContent = t; raiz.appendChild(n); setTimeout(() => n.remove(), 2600); }

  marcarActivo(); barra();
  const ro = new ResizeObserver(() => panes.forEach(vista)); ro.observe(raiz);
  return { abrir: (id, i = activo) => abrir(i, id), activo: () => panes[activo].id, abiertos: () => panes.map(p => p.id), destruir: () => { ro.disconnect(); if (rec) parar(); } };
}
