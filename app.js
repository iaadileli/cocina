// Cocina tailandesa: rutas por hash, intentos en localStorage (y en la cuenta, vía nube.js).
import { REGIONES, RUTA, PLATOS, RECETAS, DESPENSA } from "./datos.js";

const LS = "cocina-th-v1", PRE = "cocina-th-";
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const R = Object.fromEntries(RECETAS.map(r => [r.id, r]));
const REG = Object.fromEntries(REGIONES.map(r => [r.id, r]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const fechaES = f => { const [a, m, d] = String(f).split("-"); return d ? `${+d}-${["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"][m - 1]}-${a}` : f; };

// ── Almacén: intentos {tipo:"intento"} y recetas dominadas {tipo:"dominada"} ──
const txt = (v, n) => typeof v === "string" && v.length <= n;
function check(o) {
  if (!o || typeof o !== "object" || typeof o.id !== "string" || !o.id || o.id.length > 80) return null;
  if (o.creado != null && typeof o.creado !== "number") return null;
  if (o.tipo === "intento") {
    if (!R[o.receta] || !/^\d{4}-\d{2}-\d{2}$/.test(o.fecha) || !txt(o.salio ?? "", 4000) || !txt(o.cambiar ?? "", 4000)) return null;
    const nota = Number(o.nota) || 0; if (nota < 0 || nota > 5) return null;
    return { id: o.id, tipo: "intento", receta: o.receta, fecha: o.fecha, nota, salio: o.salio ?? "", cambiar: o.cambiar ?? "", creado: o.creado || 0 };
  }
  if (o.tipo === "dominada") {
    if (!R[o.receta] || o.id !== "dom-" + o.receta) return null;
    return { id: o.id, tipo: "dominada", receta: o.receta, valor: o.valor === true, creado: o.creado || 0 };
  }
  return null;
}
function local() { try { const a = JSON.parse(localStorage.getItem(LS) || "[]"); return Array.isArray(a) ? a.map(check).filter(Boolean) : []; } catch (e) { return []; } }
function saveLocal(a) { try { localStorage.setItem(LS, JSON.stringify(a)); return ""; } catch (e) { return "No se ha podido guardar en este navegador."; } }
let docs = local();
const guardar = o => { o.creado = Date.now(); docs = docs.filter(x => x.id !== o.id).concat(o); const e = saveLocal(docs); window.nube?.cambio(); return e; };
const TB = "cocina-th-borradas";
const borrar = id => {
  docs = docs.filter(x => x.id !== id); saveLocal(docs);
  try { const t = JSON.parse(localStorage.getItem(TB) || "{}"); t[id] = Date.now(); localStorage.setItem(TB, JSON.stringify(t)); } catch (e) {}
  window.nube?.cambio();
};
const intentosDe = id => docs.filter(x => x.tipo === "intento" && x.receta === id).sort((a, b) => b.fecha.localeCompare(a.fecha) || b.creado - a.creado);
const dominada = id => docs.some(x => x.tipo === "dominada" && x.receta === id && x.valor);
function estado(id) {
  if (dominada(id)) return `<span class="est d">Dominada</span>`;
  const n = intentosDe(id).length;
  return n ? `<span class="est t">${n} ${n === 1 ? "intento" : "intentos"}</span>` : `<span class="est p">Sin probar</span>`;
}

// ── Vistas ──
const tarjeta = r => `<a class="rec" href="#r/${r.id}"><div><div class="th" lang="th">${esc(r.th)}</div><div class="rom">${esc(r.rom)}</div><div class="es">${esc(r.es)}</div></div>${estado(r.id)}</a>`;
const recetasDe = reg => RECETAS.filter(r => r.region === reg);

function idsRegion(reg) {
  if (PLATOS[reg]) return [...new Set(PLATOS[reg].flatMap(p => p.recetas || []))];
  return recetasDe(reg).filter(r => r.tipo !== "guia").map(r => r.id);
}

function vRuta() {
  return `<p class="intro">El orden que te propongo. Cada paso abre su parte: recetas, estado y tus intentos.</p><div class="ruta">${RUTA.map(p => {
    const ids = idsRegion(p.region), hechas = ids.filter(dominada).length, prob = ids.filter(i => intentosDe(i).length || dominada(i)).length;
    const pend = PLATOS[p.region] ? PLATOS[p.region].filter(x => !x.recetas).length : 0;
    return `<a class="paso" href="#region/${p.region}"><b class="n">${p.paso}</b><div><h3>${esc(p.titulo)}<span class="th" lang="th">${esc(REG[p.region].th)}</span></h3><p>${esc(p.txt)}</p>
      <div class="barra" aria-hidden="true"><i style="width:${ids.length ? Math.round(100 * prob / ids.length) : 0}%"></i></div></div>
      <div class="prog">${prob}/${ids.length} probadas<br>${hechas} dominadas${pend ? `<br><span style="color:var(--mute)">${pend} por escribir</span>` : ""}</div></a>`;
  }).join("")}</div>`;
}

function vRegion(reg) {
  const g = REG[reg]; if (!g) return vRuta();
  let h = `<a class="volver" href="#ruta">‹ Ruta</a><h2><span class="th" lang="th" style="color:var(--chi)">${esc(g.th)}</span> · ${esc(g.nombre)}</h2><p class="intro">${esc(g.intro)}</p>`;
  if (PLATOS[reg]) {
    h += PLATOS[reg].map(p => `<div class="plato"><div class="th" lang="th">${esc(p.th)}</div><div class="rom">${esc(p.rom)}</div><div class="es">${esc(p.es)}</div>
      <div class="ls">${p.recetas ? p.recetas.map(id => `<a class="chip" href="#r/${id}">${esc(R[id].es)} ${estado(id)}</a>`).join("") : `<span class="est f">Receta por escribir</span>`}</div></div>`).join("");
  } else h += `<div class="lista">${recetasDe(reg).map(tarjeta).join("")}</div>`;
  return h;
}

function vRecetas(filtro) {
  const f = REG[filtro] ? filtro : "";
  const lista = RECETAS.filter(r => !f || r.region === f);
  return `<p class="intro">Todas las recetas escritas. Las que aún no tienen receta están en cada región de la Ruta.</p>
    <div class="chips" role="group" aria-label="Filtrar por región"><a class="chip" href="#recetas" aria-pressed="${!f}">Todas</a>${REGIONES.map(g => `<a class="chip" href="#recetas/${g.id}" aria-pressed="${f === g.id}">${esc(g.nombre)}</a>`).join("")}</div>
    <div class="lista">${lista.map(tarjeta).join("")}</div>`;
}

const origenTag = r => r.origen === "chat" ? `<span class="tag chat">Del chat · ${esc(r.fecha)}</span>`
  : r.origen === "mixta" ? `<span class="tag chat">Del chat (ingredientes) · ${esc(r.fecha)}</span>` : `<span class="tag nueva">Escrita para esta web · revisada</span>`;

function vReceta(id, editando) {
  const r = R[id]; if (!r) return `<p class="empty">No existe esa receta.</p>`;
  const g = REG[r.region];
  let h = `<article class="receta"><a class="volver" href="#region/${r.region}">‹ ${esc(g.nombre)}</a>
    <div class="cab"><div class="th" lang="th">${esc(r.th)}</div><div class="rom">${esc(r.rom)}</div><h1>${esc(r.es)}</h1></div>
    <div class="meta">${origenTag(r)}${r.para ? `<span class="tag">Para ${esc(r.para)}</span>` : ""}${r.tipo === "guia" ? "" : estado(r.id)}</div>
    <p class="intro">${esc(r.intro)}</p>${r.nota ? `<p class="intro"><i>${esc(r.nota)}</i></p>` : ""}`;
  if (r.tipo === "guia") {
    h += `<div class="guia">${r.secciones.map(s => `<h2>${esc(s.t)}</h2><ul>${s.l.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div></article>`;
    return h;
  }
  h += `<h2>Ingredientes</h2><ul>${r.ing.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <h2>Cómo se hace</h2><ol>${r.pasos.map(x => `<li><span>${esc(x)}</span></li>`).join("")}</ol>
    ${r.claves?.length ? `<div class="claves"><h2 style="margin-top:4px">Claves</h2><ul>${r.claves.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
    <div class="acciones"><button type="button" class="btn pri" data-a="nuevo">Apuntar un intento</button>
    <button type="button" class="btn ${dominada(id) ? "ok" : ""}" data-a="dominar" aria-pressed="${dominada(id)}">${dominada(id) ? "✓ Dominada" : "Marcar como dominada"}</button></div>`;
  if (editando) h += formIntento(id, editando === "nuevo" ? null : docs.find(x => x.id === editando));
  const ints = intentosDe(id);
  h += `<h2>Tus intentos</h2>${ints.length ? ints.map(fichaIntento).join("") : `<p class="empty">Todavía ninguno. Cuando la hagas, apunta cómo salió y qué cambiarías.</p>`}</article>`;
  return h;
}

const estrellas = n => n ? "★".repeat(n) + "☆".repeat(5 - n) : "";
const fichaIntento = (o, conReceta) => `<div class="int" data-id="${esc(o.id)}"><div class="f"><span>${fechaES(o.fecha)} ${conReceta ? `· <a href="#r/${o.receta}">${esc(R[o.receta].es)}</a>` : ""}</span><span class="v" aria-label="${o.nota} de 5">${estrellas(o.nota)}</span></div>
  ${o.salio ? `<p><b>Cómo salió</b>${esc(o.salio)}</p>` : ""}${o.cambiar ? `<p><b>Qué cambiaría</b>${esc(o.cambiar)}</p>` : ""}
  <div class="acts"><a class="btn sm" href="#r/${o.receta}/editar/${encodeURIComponent(o.id)}">Editar</a><button type="button" class="btn sm" data-a="borrar" data-id="${esc(o.id)}">Borrar</button></div></div>`;

function formIntento(id, o) {
  const v = o || { fecha: hoy(), nota: 0, salio: "", cambiar: "" };
  return `<form class="intento" data-receta="${id}" data-id="${o ? esc(o.id) : ""}">
    <div><label for="i-fecha">Fecha</label><input id="i-fecha" type="date" value="${esc(v.fecha)}" required></div>
    <div><label for="i-salio">¿Cómo salió?</label><textarea id="i-salio" placeholder="Punto de sal, ácido, picante, textura…">${esc(v.salio)}</textarea></div>
    <div><label for="i-cambiar">¿Qué cambiarías la próxima vez?</label><textarea id="i-cambiar" placeholder="Menos caldo, más lima, otro corte…">${esc(v.cambiar)}</textarea></div>
    <div><span class="lbl" style="font-size:14px;font-weight:600">¿Qué tal estaba?</span><div class="estrellas" role="group" aria-label="Valoración">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-pressed="${n <= v.nota}" aria-label="${n} de 5">★</button>`).join("")}</div></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" type="submit">Guardar intento</button><a class="btn" href="#r/${id}">Cancelar</a></div></form>`;
}

function vIntentos() {
  const a = docs.filter(x => x.tipo === "intento").sort((x, y) => y.fecha.localeCompare(x.fecha) || y.creado - x.creado);
  return `<p class="intro">Todo lo que has cocinado, lo último primero. Para apuntar uno nuevo, abre su receta.</p>${a.length ? a.map(o => fichaIntento(o, true)).join("") : `<p class="empty">Aún no hay intentos.</p>`}`;
}

function vDespensa() {
  return `<div class="desp"><p class="intro">Solo lo confirmado. Lo que no está seguro va marcado: dime si lo tienes y lo quito o lo confirmo.</p>${DESPENSA.map(g => `<h2>${esc(g.grupo)}</h2><ul>${g.items.map(i => `<li>${esc(i.n)}${i.duda ? `<span class="duda">sin confirmar</span>` : ""}${i.c ? `<span>${esc(i.c)}</span>` : ""}</li>`).join("")}</ul>`).join("")}</div>`;
}

// ── Router ──
let editando = null;
function render() {
  const [v, a, b, c] = (location.hash.slice(1) || "ruta").split("/").map(decodeURIComponent);
  let html, tab = v;
  if (v === "region") { html = vRegion(a); tab = a === "salsas" ? "salsas" : "ruta"; }
  else if (v === "salsas") html = vRegion("salsas");
  else if (v === "recetas") html = vRecetas(a);
  else if (v === "r") { editando = b === "nuevo" ? "nuevo" : b === "editar" ? c : null; html = vReceta(a, editando); tab = R[a]?.region === "salsas" ? "salsas" : "recetas"; }
  else if (v === "intentos") html = vIntentos();
  else if (v === "despensa") html = vDespensa();
  else { html = vRuta(); tab = "ruta"; }
  $("#vista").innerHTML = html;
  for (const l of document.querySelectorAll("nav a")) if (l.getAttribute("href") === "#" + tab) l.setAttribute("aria-current", "page"); else l.removeAttribute("aria-current");
  document.title = (v === "r" && R[a] ? R[a].es + " · " : "") + "Cocina tailandesa";
}
let ultimo = "";
addEventListener("hashchange", () => { const base = location.hash.split("/").slice(0, 2).join("/"); render(); if (base !== ultimo) scrollTo(0, 0); ultimo = base; });

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (b) {
    const id = location.hash.split("/")[1];
    if (b.dataset.a === "nuevo") { location.hash = `#r/${id}/nuevo`; setTimeout(() => $("#i-salio")?.focus(), 30); }
    else if (b.dataset.a === "dominar") { const k = "dom-" + id; guardar({ id: k, tipo: "dominada", receta: id, valor: !dominada(id) }); render(); }
    else if (b.dataset.a === "borrar") { if (b.dataset.seguro) { borrar(b.dataset.id); render(); } else { b.dataset.seguro = "1"; b.textContent = "¿Seguro? Pulsa otra vez"; } }
  }
  const s = e.target.closest(".estrellas button"); if (s) { const n = +s.dataset.n, act = s.getAttribute("aria-pressed") === "true" && !s.nextElementSibling?.matches("[aria-pressed=true]"); for (const x of s.parentNode.children) x.setAttribute("aria-pressed", !act && +x.dataset.n <= n); }
});
document.addEventListener("submit", e => {
  const f = e.target.closest("form.intento"); if (!f) return; e.preventDefault();
  const receta = f.dataset.receta, nota = f.querySelectorAll(".estrellas [aria-pressed=true]").length;
  const o = { id: f.dataset.id || "i-" + uid(), tipo: "intento", receta, fecha: $("#i-fecha").value || hoy(), nota, salio: $("#i-salio").value.trim(), cambiar: $("#i-cambiar").value.trim() };
  const err = guardar(o); location.hash = `#r/${receta}`; if (err) alert(err);
});

$("#sin-cuenta").addEventListener("click", () => { try { sessionStorage.setItem("cocina-th-sin-cuenta", "1"); } catch (e) {} delete document.documentElement.dataset.entrada; scrollTo(0, 0); });

// Lo que usa nube.js
window.cocinaAPI = { local: () => docs, saveLocal: a => { docs = a; return saveLocal(a); }, check, refrescar() { docs = local(); if (!document.querySelector("form.intento")) render(); },
  vaciar() { try { localStorage.removeItem(LS); } catch (e) {} docs = []; render(); } };

render(); ultimo = location.hash.split("/").slice(0, 2).join("/");

// Versión nueva: ventana centrada que borra la copia guardada y recarga.
if ("serviceWorker" in navigator) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (habia) $("#nuevaVersion").showModal?.(); });
}
$("#actualizar").addEventListener("click", async () => {
  if (navigator.onLine) try { for (const k of await caches.keys()) if (k.startsWith(PRE)) await caches.delete(k); } catch (e) {}
  location.reload();
});
