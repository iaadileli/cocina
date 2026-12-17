// Buscador de todo (⌘K, «/» o el botón «Buscar» de arriba): recetas, técnicas, sous vide, utensilios, lienzos, comidas,
// calculadoras y acciones («Comida nueva», «Temporizador de 10 min»…). Flechas para moverse, Intro para abrir, Esc para cerrar.
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export const CSS_PALETA = `
#paleta{position:fixed;inset:0;z-index:80;background:rgba(17,17,17,.35);display:flex;justify-content:center;align-items:flex-start;padding:max(8vh,16px) 12px 12px}
#paleta[hidden]{display:none}
.pal{width:min(680px,100%);max-height:min(640px,84svh);display:flex;flex-direction:column;background:var(--fondo,#f2f2ef);border:2px solid #111;box-shadow:8px 8px 0 #111}
.pal input{flex:none;border:0;border-bottom:2px solid #111;background:#fff;font:600 24px/1.2 inherit;padding:16px 18px;outline:0;letter-spacing:-.01em}
.pal ul{list-style:none;margin:0;padding:4px 0 10px;overflow:auto;overscroll-behavior:contain}
.pal h5{margin:12px 18px 4px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#8c8c8c}
.pal li{display:flex;align-items:baseline;gap:10px;padding:8px 18px;cursor:pointer}
.pal li b{font-size:17px;letter-spacing:-.01em;flex:1;min-width:0}
.pal li small{font-size:12px;color:#8c8c8c;white-space:nowrap}
.pal li i{width:9px;height:9px;flex:none;align-self:center;background:var(--c,#111)}
.pal li[aria-selected=true]{background:#111;color:#fff}.pal li[aria-selected=true] small{color:#ccc}
.pal li button{border:1.5px solid currentColor;background:none;color:inherit;font:700 12px inherit;padding:2px 8px;cursor:pointer;flex:none}
.pal .nada{padding:14px 18px;color:#8c8c8c}
@media (pointer:coarse){.pal .pie-p{display:none!important}}
.pal .pie-p{flex:none;border-top:1px solid #d6d6d2;padding:7px 18px;font-size:12px;color:#8c8c8c;display:flex;gap:14px;flex-wrap:wrap}
.pal kbd{font:600 11px inherit;border:1px solid #bbb;padding:0 4px;background:#fff;color:#111}
`;

// fuente(): [{ g: grupo, t: título, s: detalle, c: color, ir: "#/…" | run: fn, extra?: {txt, run} , k?: texto extra para buscar }]
// dinamicas(q): acciones que dependen de lo escrito
export function montarPaleta({ fuente, dinamicas = () => [], orden = [] }) {
  const caja = document.createElement("div"); caja.id = "paleta"; caja.hidden = true;
  caja.innerHTML = `<div class="pal" role="dialog" aria-label="Buscar en la cocina"><input type="search" placeholder="Busca una receta, técnica, carne, comida… o escribe «10 min»" aria-label="Buscar" autocomplete="off"><ul role="listbox"></ul>
    <div class="pie-p"><span><kbd>↑</kbd> <kbd>↓</kbd> moverse</span><span><kbd>Intro</kbd> abrir</span><span><kbd>Esc</kbd> cerrar</span></div></div>`;
  document.body.appendChild(caja);
  const inp = caja.querySelector("input"), ul = caja.querySelector("ul"); let res = [], sel = 0, base = null;
  const buscar = () => {
    const q = norm(inp.value.trim()), ps = q.split(/\s+/).filter(Boolean); base ||= fuente();
    let xs;
    if (!ps.length) xs = base.filter(x => x.inicio);
    else xs = base.map(x => { const t = norm(x.t), todo = t + " " + norm(x.s) + " " + norm(x.k); if (!ps.every(p => todo.includes(p))) return null;
      const pt = (t.startsWith(q) ? 0 : t.split(/[\s(,]+/).some(w => w.startsWith(ps[0])) ? 1 : ps.every(p => t.includes(p)) ? 2 : 3) + (orden.indexOf(x.g) + 1) * .01; return { ...x, pt }; }).filter(Boolean).sort((a, b) => a.pt - b.pt);
    const din = dinamicas(inp.value.trim()); xs = [...din.filter(x => !x.fin), ...xs.slice(0, 60), ...din.filter(x => x.fin)];
    // agrupado, respetando el orden de aparición de cada grupo
    const gs = []; xs.forEach(x => { let g = gs.find(g => g.g === x.g); if (!g) gs.push(g = { g: x.g, xs: [] }); if (g.xs.length < (ps.length ? 12 : 8)) g.xs.push(x); });
    res = gs.flatMap(g => g.xs); sel = Math.min(sel, Math.max(0, res.length - 1));
    let i = 0; ul.innerHTML = gs.map(g => `<h5>${esc(g.g)}</h5>` + g.xs.map(x => `<li role="option" data-i="${i}" aria-selected="${i++ === sel}" style="--c:${x.c || "#111"}"><i></i><b>${esc(x.t)}</b>${x.s ? `<small>${esc(x.s)}</small>` : ""}${x.extra ? `<button data-extra>${esc(x.extra.txt)}</button>` : ""}</li>`).join("")).join("") || `<p class="nada">Nada con «${esc(inp.value)}». Prueba con otra palabra.</p>`;
  };
  const mover = d => { if (!res.length) return; sel = (sel + d + res.length) % res.length; ul.querySelectorAll("li").forEach(li => li.setAttribute("aria-selected", +li.dataset.i === sel)); ul.querySelector(`li[data-i="${sel}"]`)?.scrollIntoView({ block: "nearest" }); };
  const elegir = (x, extra) => { if (!x) return; cerrar(() => { if (extra && x.extra) return x.extra.run(); if (x.run) return x.run(); if (x.ir) location.hash = x.ir; }); };
  function abrir(txt = "") { base = null; if (caja.hidden) { try { history.pushState({ ...(history.state || {}), pal: 1 }, ""); } catch (e) {} } caja.hidden = false; inp.value = txt; sel = 0; buscar(); inp.focus(); inp.setSelectionRange(txt.length, txt.length); }
  // «atrás» cierra el buscador (se apunta una página al abrir y se quita al cerrar, antes de ir a ningún sitio)
  function cerrar(luego) { if (typeof luego !== "function") luego = null; caja.hidden = true;
    if (history.state?.pal) { let hecho = false; const sigue = () => { if (hecho) return; hecho = true; removeEventListener("popstate", sigue); luego?.(); }; addEventListener("popstate", sigue); setTimeout(sigue, 250); try { history.back(); } catch (e) { sigue(); } } else luego?.(); }
  addEventListener("popstate", () => { if (!caja.hidden && !history.state?.pal) caja.hidden = true; });
  inp.addEventListener("input", () => { sel = 0; buscar(); });
  inp.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); mover(1); } else if (e.key === "ArrowUp") { e.preventDefault(); mover(-1); }
    else if (e.key === "Enter") { e.preventDefault(); elegir(res[sel], e.metaKey || e.ctrlKey); } else if (e.key === "Escape") cerrar(); });
  ul.addEventListener("click", e => { const li = e.target.closest("li"); if (li) elegir(res[+li.dataset.i], !!e.target.closest("[data-extra]")); });
  ul.addEventListener("pointermove", e => { const li = e.target.closest("li"); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; ul.querySelectorAll("li").forEach(l => l.setAttribute("aria-selected", +l.dataset.i === sel)); } });
  caja.addEventListener("pointerdown", e => { if (e.target === caja) cerrar(); });
  addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); caja.hidden ? abrir() : cerrar(); return; }
    if (e.key === "/" && caja.hidden && !e.target.closest?.("input,textarea,select,[contenteditable=true],[contenteditable=plaintext-only]")) { e.preventDefault(); abrir(); }
    if (e.key === "Escape" && !caja.hidden) cerrar(); });
  return { abrir, cerrar };
}
