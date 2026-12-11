// Contenido común de los ejemplos D–H con el aspecto del ejemplo B (Archivo estrecho y negro, colores a sangre pero en bandas pequeñas).
// Cada ejemplo solo cambia la navegación (menú → submenú → página); lo de dentro de la página sale de aquí.
import { recetas, utensilios, receta, aprender, quiero, notas, esc, inl, sinTilde } from "./datos.js";
export { recetas, utensilios, receta, aprender, quiero, notas, esc, inl, sinTilde };

export const COL = { inicio: "#f2b705", recetas: "#e2412d", aprender: "#0e5a3c", quiero: "#2340a8", notas: "#f2b705", utensilios: "#2b2b2b" };
export const SOBRE = { inicio: "#111", notas: "#111" };
export const PAISCOL = { "Tailandia": "#0e5a3c", "Japón": "#e2412d", "España": "#f2b705", "Italia": "#2340a8" };
export const SECS = [["inicio", "Hoy"], ["recetas", "Recetas"], ["aprender", "Aprender"], ["quiero", "Quiero"], ["notas", "Notas"], ["utensilios", "Utensilios"]];
const ICO = { inicio: "M4 11l8-7 8 7v9H4z", recetas: "M6 3h11v18H6zM10 8h4M10 12h4", aprender: "M12 4l9 5-9 5-9-5zM7 11.5V16c3 2.5 7 2.5 10 0v-4.5", quiero: "M5 12l4 4 10-10", notas: "M4 4h16v16H4zM8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01", utensilios: "M4 20L15 9M14 4c3-1 6 2 5 5l-3 1-3-3z", atras: "M15 5l-7 7 7 7", fuego: "M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-2 1-4 3-6 0 2 1 3 2 3 0-3 0-5 1-8z", hecho: "M5 12l4 4 10-10", mas: "M12 5v14M5 12h14", buscar: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" };
export const ico = (k, t = 20) => `<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const hoyTxt = () => { const d = new Date(); return `${d.getDate()} de ${MES[d.getMonth()]}`; };
export const est = n => "★".repeat(n) + `<span style="opacity:.28">${"★".repeat(5 - n)}</span>`;
export const grupos = (lista, f) => { const g = {}; lista.forEach(x => (g[f(x)] ||= []).push(x)); return Object.entries(g).sort((a, b) => b[1].length - a[1].length); };
export const grupoUt = u => /cuchill|usuba|yanagi|deba|nakiri|santoku|gyuto|petty|sujihiki|bunka|kiritsuke/i.test(u.titulo) ? "Cuchillos" : /piedra|afil|asentador|strop/i.test(u.titulo) ? "Afilado" : "Cacharros";
export function buscar(q) { q = sinTilde(q.trim()); if (!q) return []; return [...recetas.filter(x => sinTilde(x.titulo + " " + x.ing.map(i => i.txt).join(" ")).includes(q)).map(x => ({ s: "recetas", x })), ...utensilios.filter(x => sinTilde(x.titulo + " " + x.intro.join(" ")).includes(q)).map(x => ({ s: "utensilios", x }))]; }

export const CSS = `
:root{--blanco:#fff;--tinta:#111;--suave:#5c5a55;--linea:#e6e3dc;--azafran:#f2b705;--chile:#e2412d;--hoja:#0e5a3c;--anil:#2340a8;--l-letra:Archivo,system-ui,sans-serif}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#fff;color:var(--tinta);font:16px/1.55 Archivo,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
button,input,textarea{font:inherit;color:inherit}
a{color:inherit}
.gordo{font-family:Archivo;font-weight:900;font-variation-settings:"wdth" 62;letter-spacing:-.01em;line-height:.95}
.cab-c{background:var(--k);color:var(--s,#fff);padding:18px 28px 16px}
.cab-c .mig{font-size:13px;font-weight:600;opacity:.85;display:flex;gap:8px;flex-wrap:wrap;margin:0 0 6px}
.cab-c .mig a{text-decoration:none;border-bottom:1.5px solid currentColor}
.cab-c h1{font-size:clamp(34px,4.2vw,54px);margin:0}
.cab-c .sub{margin:6px 0 0;font-size:16px;opacity:.9}
.cab-c .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.cab-c .chips span{font-size:13px;font-weight:700;border:1.5px solid currentColor;border-radius:99px;padding:1px 10px}
.pag-c{padding:26px 28px 80px}
.intro-c{font-size:18px;max-width:62ch;margin:0 0 24px}
.cols-c{display:grid;grid-template-columns:minmax(220px,.9fr) minmax(0,1.6fr);gap:40px;align-items:start}
.h2-c{font-size:30px;margin:0 0 10px}
.ing-c{list-style:none;margin:0;padding:0}
.ing-c li{padding:8px 0;border-top:1px solid var(--linea);font-size:15.5px}
.ing-c b{font-weight:800;font-variant-numeric:tabular-nums;margin-right:6px}
.ing-c small{display:block;color:var(--suave);font-size:13px}
.pasos-c{list-style:none;margin:0;padding:0;counter-reset:p}
.pasos-c li{counter-increment:p;display:grid;grid-template-columns:52px 1fr;padding:0 0 18px}
.pasos-c li::before{content:counter(p);font:900 46px/.9 Archivo;font-variation-settings:"wdth" 62;color:var(--k)}
.pasos-c .tt{display:block;font-weight:800}
.pasos-c .min{font-weight:700;font-size:12px;background:var(--tinta);color:#fff;border-radius:99px;padding:1px 8px;margin-left:8px;white-space:nowrap}
.claves-c{background:#fbf3d4;padding:16px 20px;margin-top:24px;max-width:820px}
.claves-c ul{margin:0;padding-left:18px}.claves-c li{margin:0 0 8px;font-size:15px}
.btns-c{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 24px}
.btn-c{display:inline-flex;align-items:center;gap:8px;border:2px solid var(--tinta);background:#fff;border-radius:99px;padding:0 16px;height:42px;font-weight:700;font-size:14px;cursor:pointer;text-decoration:none}
.btn-c.lleno{background:var(--tinta);color:#fff}
.curva-c{position:relative;height:170px;max-width:760px;margin:0 0 20px}
.curva-c svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ints-c{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:20px}
.int-c{border-top:5px solid var(--k);padding-top:10px}
.int-c .f{font-size:32px}
.est-c{color:var(--azafran);letter-spacing:2px}
.aj-c{display:inline-block;font-size:12px;font-weight:700;border:1.5px solid var(--tinta);border-radius:99px;padding:0 9px;margin:6px 6px 0 0}
.lista-c{list-style:none;margin:0;padding:0;max-width:760px}
.lista-c li{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:2px solid var(--tinta);font-size:20px;font-weight:700}
.lista-c li.hecho span.t{text-decoration:line-through;color:#aaa}
.lista-c input{width:22px;height:22px;accent-color:var(--quiero,#2340a8)}
.lista-c .x{margin-left:auto;font-size:13px;font-weight:600;color:var(--suave)}
.hoy-c{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:32px}
.cap-c{width:100%;min-height:110px;border:2px solid var(--tinta);border-radius:0;padding:12px 14px;font-size:18px;resize:vertical;outline:0;box-shadow:5px 5px 0 var(--tinta);margin:0 0 14px;background:#fff}
.aviso-c{font-size:12px;color:var(--suave);margin-top:36px}
#cocina-c{position:fixed;inset:0;background:#111;color:#f4f2ee;z-index:50;display:none;grid-template-rows:auto minmax(0,1fr) auto;height:100%;padding:max(18px,env(safe-area-inset-top)) clamp(18px,6vw,90px) max(18px,env(safe-area-inset-bottom))}
#cocina-c.on{display:grid}
#cocina-c .arr{display:flex;justify-content:space-between;align-items:center;gap:12px;font-weight:700;color:#bbb}
#cocina-c .bar{height:4px;background:#2a2927;margin-top:12px}#cocina-c .bar i{display:block;height:100%;background:var(--chile)}
#cocina-c .paso{align-self:center;max-height:100%;overflow:auto;padding:14px 0;font:800 clamp(26px,4.4vw,52px)/1.2 Archivo;font-variation-settings:"wdth" 85;max-width:28ch}
#cocina-c .paso small{display:block;font:700 15px Archivo;color:var(--azafran);margin-bottom:12px}
#cocina-c .abj{display:flex;justify-content:space-between;gap:12px}
#cocina-c button{height:54px;padding:0 24px;border:0;border-radius:99px;background:#2a2927;color:#fff;font-weight:800;font-size:17px;cursor:pointer}
#cocina-c .sig{background:var(--chile)}
@media (max-width:760px){.cab-c{padding:14px 18px 12px}.pag-c{padding:20px 18px 90px}.cols-c{grid-template-columns:1fr;gap:24px}.pasos-c li{grid-template-columns:42px 1fr}}
`;
export function estilos() { if (document.getElementById("css-cont")) return; const s = document.createElement("style"); s.id = "css-cont"; s.textContent = CSS; document.head.appendChild(s);
  const c = document.createElement("div"); c.id = "cocina-c"; c.setAttribute("role", "dialog"); document.body.appendChild(c); }

// cabecera de color, pequeña
export const cabecera = (color, h, mig = "", sub = "", chips = [], sobre = "#fff") => `<header class="cab-c" style="--k:${color};--s:${sobre}">${mig ? `<p class="mig">${mig}</p>` : ""}<h1 class="gordo">${h}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}${chips.length ? `<div class="chips">${chips.map(c => `<span>${c}</span>`).join("")}</div>` : ""}</header>`;
const cap = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;

export function paginaReceta(r, s = "recetas", mig = "") {
  const k = s === "recetas" ? (PAISCOL[r.pais] || COL.recetas) : COL.utensilios, sobre = k === "#f2b705" ? "#111" : "#fff";
  return `<div style="--k:${k}">${cabecera(k, esc(r.titulo), mig, r.sub ? inl(r.sub) : "", [r.pais, r.sale && "Para " + esc(r.sale), r.pasos.length && r.pasos.length + " pasos"].filter(Boolean), sobre)}
  <div class="pag-c">${r.pasos.length ? `<div class="btns-c"><button class="btn-c lleno" data-cocina="${r.id}">${ico("fuego", 18)}Modo cocina</button><button class="btn-c">${ico("hecho", 18)}Lo he hecho hoy</button></div>` : ""}
    ${r.intro.map(p => `<p class="intro-c">${inl(p)}</p>`).join("")}
    ${r.ing.length || r.pasos.length ? `<div class="cols-c"><div><h2 class="h2-c gordo">Ingredientes</h2><ul class="ing-c">${r.ing.map(i => `<li>${i.cant ? `<b>${esc(i.cant)}</b>` : ""}${inl(i.txt)}${i.nota ? `<small>${inl(i.nota)}</small>` : ""}</li>`).join("")}</ul></div>
    <div><h2 class="h2-c gordo">Pasos</h2><ol class="pasos-c">${r.pasos.map(p => `<li><div>${p.t ? `<span class="tt">${inl(p.t)}${p.min ? `<span class="min">${esc(p.min)}</span>` : ""}</span>${inl(cap(p.txt))}` : inl(p.txt)}</div></li>`).join("")}</ol></div></div>` : ""}
    ${r.claves.length || r.uso.length ? `<div class="claves-c"><h2 class="h2-c gordo">${r.claves.length ? "Claves" : "Uso y cuidado"}</h2><ul>${[...r.claves, ...r.uso].map(c => `<li>${inl(c)}</li>`).join("")}</ul></div>` : ""}</div></div>`;
}
export function paginaAprender(a, mig = "") {
  const r = a.receta && receta(a.receta);
  return `<div style="--k:${COL.aprender}">${cabecera(COL.aprender, esc(a.titulo), mig, esc(a.meta), [a.intentos.length ? `${a.intentos.length} intentos` : "sin empezar"])}
  <div class="pag-c">${a.intentos.length ? `<div class="curva-c" data-curva="${a.id}"></div>` : ""}
    <div class="btns-c"><button class="btn-c lleno">${ico("mas", 18)}Apuntar un intento</button>${r ? `<a class="btn-c" href="#/recetas/${r.id}">${ico("recetas", 18)}Ver la receta</a>` : ""}</div>
    <div class="ints-c">${[...a.intentos].reverse().map((t, i) => `<div class="int-c"><div class="f gordo">${t.fecha}</div><div class="est-c">${est(t.nota)}</div><div>${t.aj.map(x => `<span class="aj-c">${esc(x)}</span>`).join("")}</div><p style="margin:6px 0 0">${esc(t.texto)}</p></div>`).join("") || `<p>Aún sin intentos. La receta para empezar te la preparo yo.</p>`}</div></div></div>`;
}
export function curvas(raiz = document) {
  raiz.querySelectorAll("[data-curva]").forEach(el => {
    const T = aprender.find(a => a.id === el.dataset.curva)?.intentos || [], W = el.clientWidth, H = el.clientHeight; if (!T.length || !W) return;
    const m = { l: 6, r: 30, t: 16, b: 30 }, x = i => m.l + i * (W - m.l - m.r) / Math.max(1, T.length - 1), y = n => m.t + (5 - n) * (H - m.t - m.b) / 5, P = T.map((t, i) => [x(i), y(t.nota)]);
    const d = P.map((p, i) => i ? `H${p[0]}V${p[1]}` : `M${p[0]} ${p[1]}`).join("");
    el.innerHTML = `<svg><path d="${d}H${W - m.r}V${H - m.b}H${m.l}Z" fill="var(--hoja)" opacity=".1"/><path d="${d}H${W - m.r}" fill="none" stroke="var(--hoja)" stroke-width="3.5"/>${P.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="var(--azafran)" stroke="var(--hoja)" stroke-width="2"/><text x="${p[0]}" y="${H - 6}" font-size="13" font-weight="700" fill="var(--suave)" text-anchor="${i ? i === P.length - 1 ? "end" : "middle" : "start"}">${T[i].fecha} · ${T[i].nota}★</text>`).join("")}</svg>`;
  });
}
export const paginaQuiero = () => `${cabecera(COL.quiero, "Quiero preparar", "", "Platos que aún no he hecho nunca. Márcalos al hacerlos.")}<div class="pag-c"><ul class="lista-c">${quiero.map((x, i) => `<li class="${x.hecho ? "hecho" : ""}"><input type="checkbox" data-q="${i}" ${x.hecho ? "checked" : ""} aria-label="Hecho"><span class="t">${esc(x.t)}</span><span class="x">${x.hecho ? "hecho" : "→ aprender"}</span></li>`).join("")}</ul></div>`;
export const paginaHoy = () => `${cabecera(COL.inicio, `Hoy, ${hoyTxt()}`, "", "", [], "#111")}<div class="pag-c"><div class="hoy-c">
  <div><textarea class="cap-c" placeholder="¿Qué has cocinado? ¿Qué se te ha ocurrido?"></textarea><div class="btns-c"><button class="btn-c lleno">Guardar en Notas</button><button class="btn-c">Quiero preparar</button><button class="btn-c">Aprender</button></div></div>
  <div><h2 class="h2-c gordo">Aprendiendo</h2><ul class="lista-c">${aprender.map(a => `<li><a href="#/aprender/${a.id}" style="text-decoration:none">${esc(a.titulo)}</a><span class="x">${a.intentos.length ? `<span class="est-c">${est(a.intentos.at(-1).nota)}</span>` : "sin empezar"}</span></li>`).join("")}</ul></div>
  <div><h2 class="h2-c gordo">Por estrenar</h2><ul class="lista-c">${quiero.filter(x => !x.hecho).slice(0, 4).map(x => `<li>${esc(x.t)}</li>`).join("")}</ul></div></div>
  <p class="aviso-c">Ejemplo de diseño: recetas y utensilios son los tuyos; intentos, lista de platos y lienzos de Notas son de muestra. Lo que hagas en Notas se guarda en este navegador.</p></div>`;

// modo cocina: un paso cada vez, letra grande
let ck = null;
function pintaCocina() { const r = receta(ck.id), p = r.pasos[ck.n], N = r.pasos.length, el = document.getElementById("cocina-c");
  el.innerHTML = `<div><div class="arr"><span>${esc(r.titulo)}</span><button data-ccer style="height:40px">Cerrar</button></div><div class="bar"><i style="width:${(ck.n + 1) / N * 100}%"></i></div></div>
  <div class="paso"><small>Paso ${ck.n + 1} de ${N}${p.min ? ` · ${esc(p.min)}` : ""}</small>${p.t ? `${inl(p.t)}. ${inl(cap(p.txt))}` : inl(p.txt)}</div>
  <div class="abj"><button data-cpaso="-1" ${ck.n ? "" : 'disabled style="opacity:.3"'}>Anterior</button><button class="sig" data-cpaso="1">${ck.n === N - 1 ? "Terminado" : "Siguiente"}</button></div>`; }
document.addEventListener("click", e => {
  const c = e.target.closest("[data-cocina]"); if (c) { ck = { id: c.dataset.cocina, n: 0 }; pintaCocina(); document.getElementById("cocina-c").classList.add("on"); return; }
  if (e.target.closest("[data-ccer]")) return document.getElementById("cocina-c").classList.remove("on");
  const p = e.target.closest("[data-cpaso]"); if (p) { const n = ck.n + +p.dataset.cpaso; if (n >= receta(ck.id).pasos.length) return document.getElementById("cocina-c").classList.remove("on"); ck.n = Math.max(0, n); pintaCocina(); }
});
document.addEventListener("change", e => { const q = e.target.closest("[data-q]"); if (q) { quiero[+q.dataset.q].hecho = q.checked; q.closest("li").classList.toggle("hecho", q.checked); } });
addEventListener("keydown", e => { const el = document.getElementById("cocina-c"); if (!el?.classList.contains("on")) return; if (e.key === "ArrowRight") el.querySelector('[data-cpaso="1"]').click(); if (e.key === "ArrowLeft") el.querySelector('[data-cpaso="-1"]').click(); if (e.key === "Escape") el.classList.remove("on"); });

// ── Menú → submenú → página (los datos; cada ejemplo los pinta a su manera) ──
import { lienzos, nuevoLienzo, montarNotas } from "./lienzo.js";
export { lienzos, nuevoLienzo, montarNotas };
export const NOMBRE = { inicio: "Hoy", recetas: "Recetas", aprender: "Aprender a cocinar", quiero: "Quiero preparar", notas: "Notas", utensilios: "Utensilios y técnica" };
export function ruta() { const [, s = "inicio", id = ""] = location.hash.split("/"); return { s: SECS.some(x => x[0] === s) ? s : "inicio", id: decodeURIComponent(id) }; }
export function submenu(s, id) {
  if (s === "recetas") return grupos(recetas, r => r.pais || "Otras").map(([g, rs]) => ({ g, color: PAISCOL[g] || "#888", items: rs.map(r => ({ href: `#/recetas/${r.id}`, t: r.titulo, x: r.tipo.replace(/-/g, " "), act: r.id === id })) }));
  if (s === "utensilios") return grupos(utensilios, grupoUt).map(([g, us]) => ({ g, color: "#2b2b2b", items: us.map(u => ({ href: `#/utensilios/${u.id}`, t: u.titulo, act: u.id === id })) }));
  if (s === "aprender") return [{ g: "", items: aprender.map(a => ({ href: `#/aprender/${a.id}`, t: a.titulo, x: a.intentos.length ? "★".repeat(a.intentos.at(-1).nota) : "sin empezar", act: a.id === id })) }];
  if (s === "notas") return [{ g: "Lienzos", items: lienzos().map(l => ({ href: `#/notas/${l.id}`, t: l.nombre, act: l.id === id })) }];
  return null;
}
// la página de la derecha (Notas se monta aparte con montarNotas)
export function pagina(s, id) {
  const mig = `<a href="#/${s}">${NOMBRE[s]}</a>`;
  if (s === "recetas") { const r = receta(id); return r ? paginaReceta(r, s, mig + (r.pais ? `<span>${r.pais}</span>` : "")) : portadaSeccion(s); }
  if (s === "utensilios") { const u = utensilios.find(x => x.id === id); return u ? paginaReceta(u, s, mig + `<span>${grupoUt(u)}</span>`) : portadaSeccion(s); }
  if (s === "aprender") { const a = aprender.find(x => x.id === id); return a ? paginaAprender(a, mig) : portadaSeccion(s); }
  if (s === "quiero") return paginaQuiero();
  return paginaHoy();
}
// lo que se ve en la página cuando aún no has elegido nada del submenú
export function portadaSeccion(s) {
  const n = { recetas: recetas.length, utensilios: utensilios.length, aprender: aprender.length }[s];
  const sub = { recetas: `${n} recetas · ${grupos(recetas, r => r.pais || "Otras").slice(0, 4).map(([g, x]) => `${x.length} de ${g}`).join(" · ")}`, utensilios: `${n} páginas: cuchillos, afilado y cacharros`, aprender: "Lo que quiero dominar, intento a intento" }[s];
  return `${cabecera(COL[s], NOMBRE[s], "", sub, [], SOBRE[s] || "#fff")}<div class="pag-c"><p class="intro-c" style="color:var(--suave)">Elige ${s === "aprender" ? "una lección" : "una página"} en la lista.</p></div>`;
}
