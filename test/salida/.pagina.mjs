
import { recetas, utensilios, aprender, quiero, esc, inl, sinTilde } from "./ejemplos/datos.js";
import { lienzos, nuevoLienzo, borrarLienzo, montarNotas } from "./ejemplos/lienzo.js";
import * as C from "./ejemplos/compra.js";
import { TEC } from "./ejemplos/tecnicas.js";
import { SV } from "./ejemplos/sousvide.js";
import * as F from "./ejemplos/fermentos.js";
import { BALDWIN } from "./ejemplos/baldwin.js";
import { montarRelojes, nuevoReloj, tiempoDe, RE_TIEMPOS, durTxt, despierta, CSS_RELOJ } from "./ejemplos/reloj.js";
import { montarPaleta, CSS_PALETA } from "./ejemplos/paleta.js";
import * as MED from "./medios.js";
import { JAPON } from "./ejemplos/itinerario-japon.js";
import { ARROCES } from "./ejemplos/itinerario-arroces.js";
import { TAILANDIA } from "./ejemplos/itinerario-tailandia.js";
import { DIBUJOS } from "./ejemplos/dibujos-sushi.js";
import { montarGuia } from "./ejemplos/guia.js";
import { GUIA_COCINA } from "./ejemplos/guia-cocina.js";
let guia = null; // modo guía (botón «?» de la cabecera)
const $ = s => document.querySelector(s);
document.head.insertAdjacentHTML("beforeend", `<style>${CSS_RELOJ}${CSS_PALETA}</style>`);
const SEC = [["notas", "Notas"], ["recetas", "Recetas"], ["aprender", "Aprender"], ["tecnica", "Técnica"], ["vacio", "Sous vide"], ["calc", "Calculadoras"], ["compra", "Cenas"], ["cocina", "Mi cocina"]];
const RUTAS = [...SEC.map(([k]) => k), "utensilios"]; // Utensilios cuelga de Mi cocina
const todas = [...recetas.map(r => ({ ...r, s: "recetas" })), ...utensilios.map(u => ({ ...u, s: "utensilios" }))];
const inicial = t => sinTilde(t)[0].toUpperCase();
let q = "", notas = null;
function cab(s) {
  $("#cab").innerHTML = `<a class="m" href="#/">Cocina</a><nav>${SEC.map(([k, n]) => `<a href="#/${k}" ${(s === "utensilios" ? "cocina" : s) === k ? 'aria-current="true"' : ""}><i></i>${n}</a>`).join("")}</nav><button id="q" class="buscar" data-buscar aria-label="Buscar en toda la cocina"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><span>Buscar</span><kbd>⌘K</kbd></button><div class="cab-d"><button class="guia-b" data-guia aria-label="Modo guía: la web te explica cada cosa" aria-pressed="${!!guia?.activa()}" title="Modo guía (tecla ?)">?</button><div id="nube"></div></div>`; window.nubeN?.pintar();
  const nav = $("#cab nav"), a = $("#cab nav a[aria-current]"); if (nav && a && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2;
}
const n2 = i => String(i + 1).padStart(2, "0");
// ── Notas: la portada ──
function pintarNotas(id) {
  const ls = lienzos(), act = id && ls.some(l => l.id === id) ? id : ls[0].id;
  if (!notas) {
    const ancho = matchMedia("(min-width:821px)").matches;
    $("#main").innerHTML = `<section class="notas"><aside class="col-n"><h1><i></i>Notas</h1><div class="lzs"><p class="k">Lienzos</p><ul class="lz" id="lz"></ul><button class="nuevo" id="nuevo" style="margin-top:10px">+ Lienzo nuevo</button></div>
      ${ancho ? `<div><p class="k">Herramientas</p><div id="barra-l"></div></div><div class="bloq-ic"><p class="k">Iconos · arrástralos al lienzo</p><div id="iconos-l" style="flex:1;min-height:0;display:flex;flex-direction:column"></div></div>` : ""}
      </aside><div class="lienzo" id="lienzo"></div></section>`;
    notas = montarNotas($("#lienzo"), [act, ls.find(l => l.id !== act)?.id], () => lista(notas.activo()),
      { colores: ["#111111", "#f2b705", "#8c8c8c"], ...(ancho ? { barra: $("#barra-l"), iconos: $("#iconos-l") } : {}) });
  } else if (notas.activo() !== act) notas.abrir(act);
  lista(act);
}
let porBorrar = null; // lienzo que pide confirmación (se confirma en la propia fila, sin ventanas)
function lista(act) { const l = $("#lz"); if (l) l.innerHTML = lienzos().map((x, i) => x.id === porBorrar
  ? `<li class="conf"><span>¿Borrar «${esc(x.nombre)}» con todo lo que tiene?</span><button data-borrar-si="${x.id}">Borrar</button><button data-borrar-no>No</button></li>`
  : `<li><a href="#/notas/${x.id}" ${x.id === act ? 'aria-current="true"' : ""}><b>${n2(i)}</b>${esc(x.nombre)}</a><button class="bz" data-borrar="${x.id}" aria-label="Borrar ${esc(x.nombre)}" title="Borrar lienzo">×</button></li>`).join("");
  (l?.querySelector(".conf") || l?.querySelector("[aria-current]"))?.scrollIntoView({ inline: "start", block: "nearest" }); }
// ── Etiquetas para filtrar: las del cuaderno (origen y tipo) + las que se sacan del texto de cada receta ──
const NOMBRE = { tailandia: "Tailandia", isan: "Isan", "centro-y-bangkok": "Centro y Bangkok", norte: "Norte", sur: "Sur", "japón": "Japón", china: "China", "españa": "España", italia: "Italia", grecia: "Grecia", "bélgica": "Bélgica", "reino-unido": "Reino Unido", "perú": "Perú", "méxico": "México",
  salsas: "Salsas", bases: "Bases", carnes: "Carnes", "pescados-y-mariscos": "Pescados y mariscos", verduras: "Verduras", "legumbres-y-tofu": "Legumbres y tofu", huevos: "Huevos", arroces: "Arroces", pastas: "Pastas", "caldos-y-sopas": "Caldos y sopas", fermentos: "Fermentos", "conservas-y-curados": "Conservas y curados", bebidas: "Bebidas", propuesta: "Por probar" };
const GRUPOS = [["Origen", ["tailandia", "isan", "centro-y-bangkok", "norte", "sur", "japón", "china", "españa", "italia", "grecia", "bélgica", "reino-unido", "perú", "méxico"]],
  ["Tipo", ["salsas", "bases", "carnes", "pescados-y-mariscos", "verduras", "legumbres-y-tofu", "huevos", "arroces", "pastas", "caldos-y-sopas", "fermentos", "conservas-y-curados", "bebidas", "propuesta"]]];
const LLEVA = [["Picante", /\b(chiles?|guindillas?|ají|prik|nam prik|piparras?|chile en polvo)\b/], ["Cerdo", /\b(cerdo|presa|panceta|costilla|manteca de cerdo)\b/], ["Pollo", /\b(pollo|picantones|contramuslos?|mollejas)\b/], ["Pato", /\b(pato|magret)\b/],
  ["Ternera", /\b(ternera|vacuno|añojo|vaca|babilla)\b/], ["Pescado", /\b(bonito|rodaballo|anchoas?|bocarte|atún|ventresca|pescado blanco)\b/], ["Marisco", /\b(gambas?|almejas|berberechos|galeras)\b/],
  ["Arroz", /\barroz\b/], ["Fideos y pasta", /\b(fideos?|soba|spaghetti)\b/], ["Huevo", /\b(huevos?|yemas?)\b/], ["Coco", /\bcoco\b/], ["Tofu", /\btofu\b/], ["Lima", /\blimas?\b/], ["Hierba limón", /hierba limón/], ["Jengibre", /jengibre/], ["Ajo", /\bajo\b/]];
const COMO = [["Mortero", /mortero|majad|krok|machac|molcajete|suribachi/], ["Remojo o reposo largo", /remojo|toda la noche|horas|días|reposar/], ["Al vacío o bolsa zip", /vacío|bolsa zip|sous|baja temperatura/], ["Frito", /\bfreír|fríe|fritura|aceite para freír/], ["A la brasa", /brasa|carbón|parrilla|asad/]];
const etiquetas = new Map();
// las expresiones se aplican sin tildes
[...LLEVA, ...COMO].forEach(x => x[1] = new RegExp(sinTilde(x[1].source), "u"));
recetas.forEach(r => { const ing = sinTilde(r.titulo + " " + r.ing.map(i => i.txt).join(" ")).replace(/salsa de pescado|salsa pescado/g, ""), todo = sinTilde([r.titulo, ...r.intro, ...r.ing.map(i => i.txt), ...r.pasos.map(p => p.t + " " + p.min + " " + p.txt)].join(" ")), et = new Set(r.tags);
  LLEVA.forEach(([n, re]) => re.test(ing) && et.add("l:" + n)); COMO.forEach(([n, re]) => re.test(todo) && et.add("c:" + n)); etiquetas.set(r.id, et); });
GRUPOS.unshift(["Tuyas", ["t:Favoritas", "t:Ya hechas", "t:Con nota tuya"]]);
GRUPOS.push(["Lleva", LLEVA.map(x => "l:" + x[0])], ["Cómo se hace", COMO.map(x => "c:" + x[0])]);
let filAbierto = false; const fil = new Set(), pasa = (x, f = fil) => x.s !== "recetas" || [...f].every(k => k === "t:Favoritas" ? esFav(x.id) : k === "t:Ya hechas" ? historial(x.id).length : k === "t:Con nota tuya" ? !!mis.notas[x.id]?.trim() : etiquetas.get(x.id)?.has(k));
function filtros(base) {
  const caja = $("#filtros"); if (!caja) return; const sc = caja.scrollTop;
  caja.classList.toggle("plegado", !filAbierto); caja.innerHTML = `<div class="cab-f"><button class="fil-t" data-fz-abrir aria-expanded="${filAbierto}">Filtrar${fil.size ? ` (${fil.size})` : ""}</button>${fil.size ? `<button data-fz-limpiar>Quitar filtros</button>` : ""}</div>` + GRUPOS.map(([g, ks]) => { const hay = ks.map(k => [k, base.filter(x => pasa(x, new Set([...fil, k]))).length]).filter(([k, n]) => n || fil.has(k));
    return hay.length ? `<h4>${g}</h4><div class="fgr">${hay.map(([k, n]) => `<button class="fz" data-fz="${esc(k)}" aria-pressed="${fil.has(k)}" ${!n && !fil.has(k) ? "disabled" : ""}><b>${esc(NOMBRE[k] || k.slice(2))}</b><small>${n} ${n === 1 ? "receta" : "recetas"}</small></button>`).join("")}</div>` : ""; }).join("");
  caja.scrollTop = sc;
}
// ── Índice A–Z ──
function indice(s) {
  const base = todas.filter(x => (!s || x.s === s) && (!q || sinTilde(x.titulo).includes(sinTilde(q)))), xs = base.filter(x => pasa(x)), por = {};
  xs.forEach(x => (por[inicial(x.titulo)] ||= []).push(x));
  $("#main").innerHTML = `<div class="ret"><div class="letras">${s === "utensilios" ? `<p class="vuelta"><a href="#/cocina">← Mi cocina</a><b>Utensilios</b></p>` : ""}${"ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("").map(l => `<a href="#l-${l}" class="${por[l] ? "hay" : ""}" data-l="${l}">${l}</a>`).join("")}${q ? `<button class="qchip" data-qfuera>«${esc(q)}» ×</button>` : ""}<span style="margin-left:auto;color:var(--gris);font-weight:500">${xs.length} ${s === "utensilios" ? (xs.length === 1 ? "utensilio" : "utensilios") : xs.length === 1 ? "receta" : "recetas"}</span></div>
    <div class="indice">${Object.keys(por).sort((a, b) => a.localeCompare(b, "es")).map(l => `<section class="bloque" id="l-${l}"><b>${l}</b><ul>${por[l].map(x => `<li><a href="#/${x.s}/${x.id}" data-f="${x.s}/${x.id}"><span>${esFav(x.id) ? '<em class="estr">★</em> ' : ""}${esc(x.titulo)}</span><small>${esc(x.pais || "")}</small></a></li>`).join("")}</ul></section>`).join("") || `<p style="margin-top:30px">${q ? `Nada con «${esc(q)}»` : "Ninguna receta cumple todo a la vez"}.</p>`}</div>
    ${s === "recetas" ? `<aside class="filtros" id="filtros" aria-label="Filtros"></aside>` : `<aside class="ficha" id="ficha"></aside>`}</div>`;
  if (s === "recetas") filtros(base); else ficha(xs[0]);
}
function ficha(x) {
  const f = $("#ficha"); if (!f) return; if (!x) { f.innerHTML = ""; return; }
  const segs = x.pasos.reduce((m, p) => m + (tiempoDe(p.min)?.seg || 0), 0), enH = segs >= 7200, min = enH ? nd(Math.round(segs / 1800) / 2) : Math.round(segs / 60); // suma con unidades: «1 h» son 60 min, no 1
  f.innerHTML = `<div class="tj"><small>${x.s === "recetas" ? "Receta" : "Utensilio"}${x.pais ? " · " + esc(x.pais) : ""}</small><h2>${esc(x.titulo)}</h2>
    <div class="nums"><div><b>${x.ing.length || x.uso.length}</b>${x.ing.length ? "ingredientes" : "usos"}</div><div><b>${x.pasos.length}</b>pasos</div><div><b>${min || "—"}</b>${min ? (enH ? "horas" : min === 1 ? "minuto" : "minutos") : "sin tiempo"}</div></div>
    ${x.intro[0] ? `<p>${inl(x.intro[0])}</p>` : ""}</div>`;
}
// bajo «Añadir a la cena»: historia del plato y la versión tradicional frente a esta
function saberHTML(x) {
  if (!x.historia && !x.tradicional) return "";
  return `<div class="saber">${x.historia ? `<details class="tj" open><summary><small>Historia</small></summary><p>${inl(x.historia)}</p></details>` : ""}
    ${x.tradicional?.texto ? `<details class="tj"><summary><small>La tradicional y esta</small></summary><p>${inl(x.tradicional.texto)}</p>${x.tradicional.diferencias?.length ? `<h4>En esta receta</h4><ul>${x.tradicional.diferencias.map(d => `<li>${inl(d)}</li>`).join("")}</ul>` : `<p class="nota">Esta receta sigue la versión tradicional.</p>`}</details>` : ""}</div>`;
}
function receta(x) {
  const esR = x.s === "recetas", m = marcasDe(x.id), corto = x.titulo.split(/[:(]/)[0].trim();
  $("#main").innerHTML = `<article class="ret rec"><div class="cab"><div class="meta"><a href="#/${x.s}">← ${esR ? "Recetas" : "Utensilios"}</a>${x.s === "utensilios" ? ` · <a href="#/cocina">Mi cocina</a>` : ""}<br>${esc(x.pais || "")}${x.sale && !C.porRaciones(x) ? "<br>" + esc(x.sale) : ""}</div><h1>${esc(x.titulo)}</h1>
      ${esR ? `<div class="acc-r">${x.pasos.length ? `<button class="cocinar" data-cocinar="${x.id}"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>Cocinar paso a paso</button>` : ""}<button class="fav" data-fav="${x.id}" aria-pressed="${esFav(x.id)}">${esFav(x.id) ? "★ Favorita" : "☆ Favorita"}</button>${paraCena(x) ? (cenaAbierta()?.platos.some(p => p.id === x.id) ? `<button data-acompra>✓ En «${esc(cenaAbierta().nombre)}» · ver</button>` : cenaAbierta() ? `<button data-acompra>+ Añadir a «${esc(cenaAbierta().nombre)}»</button>` : `<button data-acompra>+ Añadir a una cena nueva</button>`) : ""}<button data-aaprender="${x.id}">+ Quiero aprenderla</button>${F.esLarga(x) ? (coc.fermentos.some(f => !f.terminado && f.receta === x.id) ? `<a class="bt-a" href="#/cocina">✓ En marcha · ver</a>` : `<button data-enmarcha="${x.id}">+ Ponerla en marcha</button>`) : ""}<span class="a-ok" id="a-cmp-ok"></span></div>${ultimaVez(x)}` : ""}
      ${x.intro[0] ? `<p class="intro">${inl(x.intro.join(" "))}</p>` : ""}${x.explica ? `<dl class="explica"><dt>Qué es</dt><dd>${inl(x.explica.que)}</dd><dt>A qué sabe</dt><dd>${inl(x.explica.sabor)}</dd><dt>Con qué</dt><dd>${inl(x.explica.con)}</dd></dl>` : ""}</div>
    ${x.ing.length ? `<div class="ing" id="ing" data-id="${x.id}">${esR ? ingHTML(x) : `<h3>Ingredientes</h3><ul>${x.ing.map(i => `<li><b>${esc(i.cant)}</b><span>${inl(i.txt)}</span></li>`).join("")}</ul>`}</div>` : ""}
    <div class="pas">${x.pasos.length ? `<h3>Elaboración${esR ? ` <span class="pista-t">Toca un paso para tacharlo · toca un tiempo para poner un temporizador</span>` : ""}</h3><ol>${x.pasos.map((p, i) => { const t = tiempoDe(p.min);
        return `<li class="${m.pas.has(i) ? "ok" : ""}" ${esR ? `data-pasoh="${i}"` : ""}><b>${n2(i)}</b><div>${p.t ? `<strong>${inl(p.t)}${p.min && !(esR && tiempoDe(p.txt)?.seg >= 20) ? " — " + (t && t.seg >= 20 ? `<button class="tmp" data-tmp="${t.seg}|${esc(corto + " · " + p.t)}">${esc(p.min)}</button>` : esc(p.min)) : ""}</strong>` : ""}<p>${esR ? conTiempos(inl(p.txt), corto + " · paso " + (i + 1)) : inl(p.txt)}</p></div></li>`; }).join("")}</ol>` : ""}
    ${x.uso.length ? `<h3>Uso</h3><ol>${x.uso.map((u, i) => `<li><b>${n2(i)}</b><div><p>${inl(u)}</p></div></li>`).join("")}</ol>` : ""}</div>
    ${x.claves.length ? `<div class="claves tj"><small>Claves</small><ul>${x.claves.map(c => `<li>${inl(c)}</li>`).join("")}</ul></div>` : ""}
    ${esR ? `<div class="mis-n"><h3>Tus notas</h3><textarea data-mnota="${x.id}" rows="4" placeholder="Lo que cambiarías, con qué marca, cuánto picante… Se guarda solo.">${esc(mis.notas[x.id] || "")}</textarea></div>` : ""}</article>`;
}
// ── Buscador de platos con resultados a la vista (en vez del desplegable del navegador, que en el iPad casi no se ve) ──
const PICKS = {
  cena: { ph: "Añadir un plato: escribe curry, tacos, salsa…", lista: () => recetas.filter(paraCena), elegir: r => { const ok = anadirPlato(cenaSel(), r.id); compra(); pickCallado = true; $('[data-pick="cena"] input')?.focus(); pickCallado = false; avisoBreve((ok ? "Añadido: " : "Ya estaba: ") + r.titulo); } },
  aprender: { ph: "Quiero aprender… (escribe un plato)", lista: () => recetas, elegir: r => anadirAprender(r.titulo, r.id), libre: t => anadirAprender(t, "") },
  calc: { ph: "Busca la receta…", lista: () => recetas, elegir: r => { calcRec = r.id; $('[data-pick="calc"] input').value = r.titulo; calcTodo("rec"); $('[data-c="tengo"]')?.focus(); } },
  desp: { ph: "Añadir: sal de Añana, kapi, harina de maíz…", lista: () => ingNombres().filter(n => !enDespensa(C.clave(n))).map(n => ({ id: n, titulo: n })), elegir: r => anadirDesp(r.titulo, true), libre: t => anadirDesp(t, true) }
};
const pickHTML = (k, val = "") => `<div class="pick" data-pick="${k}"><input data-pickq placeholder="${esc(PICKS[k].ph)}" value="${esc(val)}" autocomplete="off" aria-label="${esc(PICKS[k].ph)}"><ul class="pick-r" hidden></ul></div>`;
let pickRes = [], pickSel = 0, pickCallado = false;
// Lo que se borra se puede recuperar durante unos segundos: «Borrado · Deshacer» (sin preguntar antes)
function borrado(o, guardar, txt) { const antes = JSON.stringify(o); return () => { document.querySelector(".aviso-b.des")?.remove();
  const n = document.createElement("div"); n.className = "aviso-b des"; n.setAttribute("role", "status"); n.innerHTML = `<span>${esc(txt)}</span><button>Deshacer</button>`; document.body.appendChild(n);
  const t = setTimeout(() => n.remove(), 8000);
  n.querySelector("button").onclick = () => { clearTimeout(t); n.remove(); for (const k of Object.keys(o)) delete o[k]; Object.assign(o, JSON.parse(antes)); guardar(); ruta(); avisoBreve("Recuperado"); }; }; }
function avisoBreve(t) { document.querySelectorAll(".aviso-b:not(.des)").forEach(x => x.remove()); const n = document.createElement("div"); n.setAttribute("role", "status"); n.className = "aviso-b"; n.textContent = t; document.body.appendChild(n); setTimeout(() => n.remove(), 2200); }
function pickPintar(inp) {
  const box = inp.closest("[data-pick]"), P = PICKS[box.dataset.pick], q = sinTilde(inp.value.trim()).toLowerCase(), base = P.lista(), ul = box.querySelector("ul");
  let xs = q ? base.map(r => { const t = sinTilde(r.titulo).toLowerCase(), todo = sinTilde(r.titulo + " " + (r.pais || "") + " " + (r.sub || "") + " " + (r.tipo || "")).toLowerCase();
      return q.split(/\s+/).every(p => todo.includes(p)) ? { r, pt: t.startsWith(q) ? 0 : t.includes(q) ? 1 : 2 } : null; }).filter(Boolean).sort((a, b) => a.pt - b.pt).map(o => o.r)
    : [...base.filter(r => esFav(r.id)), ...base.filter(r => !esFav(r.id))];
  pickRes = xs.slice(0, 8); pickSel = 0;
  const libre = P.libre && q && !pickRes.some(r => sinTilde(r.titulo).toLowerCase() === q);
  const li0 = `<li data-pi="libre" aria-selected="true" class="libre"><b>Añadir «${esc(inp.value.trim())}»</b><small>${box.dataset.pick === "aprender" ? "sin receta" : "tal cual"}</small></li>`;
  ul.innerHTML = (libre ? li0 : "") + pickRes.map((r, i) => `<li data-pi="${i}" aria-selected="${!libre && i === 0}"><b>${esc(r.titulo)}</b><small>${esc([r.pais, esFav(r.id) ? "★ favorita" : ""].filter(Boolean).join(" · "))}</small></li>`).join("")
    + (!pickRes.length && !libre ? `<li class="nada"><small>Nada con ese nombre.</small></li>` : "");
  ul.hidden = false;
}
function pickElegir(inp, i) { const box = inp.closest("[data-pick]"), P = PICKS[box.dataset.pick];
  if (i === "libre") { const t = inp.value.trim(); inp.value = ""; box.querySelector("ul").hidden = true; return P.libre?.(t); }
  const r = pickRes[i]; if (!r) return; if (box.dataset.pick !== "calc") inp.value = ""; box.querySelector("ul").hidden = true; P.elegir(r); }
document.addEventListener("focusin", e => { if (e.target.matches?.("[data-pickq]") && !pickCallado && (e.target.value || e.target.closest('[data-pick="cena"]'))) pickPintar(e.target); });
document.addEventListener("focusout", e => { if (e.target.matches?.("[data-pickq]")) setTimeout(() => { const ul = e.target.closest("[data-pick]")?.querySelector("ul"); if (ul && document.activeElement !== e.target) ul.hidden = true; }, 180); });
document.addEventListener("pointerdown", e => { const li = e.target.closest(".pick-r li[data-pi]"); if (!li) return; e.preventDefault(); const inp = li.closest("[data-pick]").querySelector("input"); pickElegir(inp, li.dataset.pi === "libre" ? "libre" : +li.dataset.pi); });
document.addEventListener("keydown", e => { const inp = e.target; if (!inp.matches?.("[data-pickq]")) return; const ul = inp.closest("[data-pick]").querySelector("ul"), lis = [...ul.querySelectorAll("li[data-pi]")];
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (ul.hidden) return pickPintar(inp); const ix = lis.findIndex(l => l.getAttribute("aria-selected") === "true"), n = (ix + (e.key === "ArrowDown" ? 1 : -1) + lis.length) % lis.length;
    lis.forEach((l, k) => l.setAttribute("aria-selected", k === n)); pickSel = lis[n]?.dataset.pi === "libre" ? "libre" : +lis[n]?.dataset.pi; lis[n]?.scrollIntoView({ block: "nearest" }); }
  else if (e.key === "Enter") { e.preventDefault(); const s = lis.find(l => l.getAttribute("aria-selected") === "true"); if (s) pickElegir(inp, s.dataset.pi === "libre" ? "libre" : +s.dataset.pi); }
  else if (e.key === "Escape") ul.hidden = true; });

// ── Lo tuyo de cada receta: favoritas y notas (se guarda en tu cuenta) ──
const MK = "n-mis-recetas";
const leerMis = () => { try { const o = JSON.parse(localStorage.getItem(MK)); if (o && typeof o === "object") return { ...o, fav: Array.isArray(o.fav) ? o.fav : [], notas: o.notas && typeof o.notas === "object" ? o.notas : {} }; } catch (e) {} return { fav: [], notas: {} }; };
const mis = leerMis();
const guardarM = () => { try { localStorage.setItem(MK, JSON.stringify(mis)); window.nubeN?.marcar(MK); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };
const esFav = id => mis.fav.includes(id);
// las veces que la has hecho, sacadas de tus cenas ya hechas
const historial = id => cmp.cenas.filter(c => c.hecha && c.platos.some(p => p.id === id)).sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""));
function ultimaVez(x) { const h = historial(x.id); if (!h.length) return ""; const c = h[0], p = c.platos.find(p => p.id === x.id), VAL = { "muy-bien": "gustó mucho", bien: "gustó", regular: "regular" };
  return `<p class="ultima"><b>${h.length === 1 ? "La hiciste" : `La has hecho ${h.length} veces; la última,`} el ${fechaCorta(c.fecha)}</b> en «${esc(c.nombre)}», para ${c.comensales}${[p.val && VAL[p.val], p.sobro && (p.sobro === "nada" ? "no sobró nada" : "sobró " + p.sobro)].filter(Boolean).map(t => ", " + t).join("")}.</p>`; }
// los tiempos del texto («5 min», «1 h») se vuelven botones de temporizador
const conTiempos = (html, nombre) => html.replace(RE_TIEMPOS, m => { const t = tiempoDe(m); return t && t.seg >= 20 && t.seg <= 86400 ? `<button class="tmp" data-tmp="${t.seg}|${esc(nombre)}" title="Temporizador de ${esc(m)}">${m}</button>` : m; });
const marcas = {}; // ingredientes y pasos tachados mientras cocinas (solo en esta visita)
const marcasDe = id => marcas[id] ||= { ing: new Set(), pas: new Set() };

// ── Modo cocinar: un paso a la vez, en grande, con los temporizadores a mano y la pantalla encendida. De una receta o de toda una cena ──
let ck = null;
let ckIng = null; const ckIngAbierto = () => ckIng ?? matchMedia("(min-width:821px)").matches;
document.addEventListener("toggle", e => { if (e.target.classList?.contains("ck-ing")) ckIng = e.target.open; }, true);
// la cena entera: cada plato con las cantidades de la cena (comensales y parte), no las de la receta suelta
function cocinarCena() { const c = cenaSel(), ps = c.platos.filter(p => !p.otro && !p.hecho && rec(p.id)?.pasos.length); if (ps.length) cocinar(ps.map(p => p.id), 0, Object.fromEntries(ps.map(p => [p.id, C.factor(rec(p.id), p, c.comensales)]))); }
function cocinar(ids, n = 0, fs = null) { try { history.pushState({ n: history.state?.n, ck: 1 }, ""); } catch (e) {} ck = { ids, r: 0, n, fs }; ckVuelve = document.activeElement; $("#cab").inert = true; $("#main").inert = true; document.body.classList.add("cocinando"); despierta(true); pintarCk(); $("#cocinar .sig")?.focus(); }
addEventListener("popstate", () => { if (ck && !history.state?.ck) cerrarCk(); });
function cerrarCk() { if (history.state?.ck) { try { history.back(); } catch (e) {} } vozOff(false); ck = null; document.body.classList.remove("cocinando"); despierta(false); $("#cocinar")?.remove(); $("#cab").inert = false; $("#main").inert = false; if (ckVuelve?.isConnected) ckVuelve.focus({ preventScroll: true }); ckVuelve = null; }
let ckVuelve = null;
function pintarCk() {
  let el = $("#cocinar"); if (!el) { el = document.createElement("div"); el.id = "cocinar"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Modo cocinar"); el.setAttribute("aria-modal", "true"); document.body.appendChild(el); }
  const x = rec(ck.ids[ck.r]), N = x.pasos.length, p = x.pasos[ck.n], m = marcasDe(x.id), base = C.racionesBase(x), f = ck.fs?.[x.id] ?? (escala[x.id] == null ? 1 : base ? escala[x.id] / base : escala[x.id]);
  const t = p && tiempoDe(p.min);
  el.innerHTML = `<div class="ck-a">${ck.ids.length > 1 ? `<div class="ck-tabs">${ck.ids.map((id, i) => `<button data-ckr="${i}" aria-pressed="${i === ck.r}">${esc(rec(id).titulo.split(/[:(]/)[0])}</button>`).join("")}</div>` : `<b class="ck-tit">${esc(x.titulo.split(/[:(]/)[0].trim())}</b>`}<span class="ck-der">${SR ? `<button data-ckvoz aria-pressed="${!!voz}" title="Te lee los pasos; dile «siguiente», «atrás», «repite», «ingredientes» o «temporizador 5 minutos»">${voz ? "● Escuchando" : "Voz"}</button>` : ""}<button data-guia aria-label="Modo guía: la web te explica cada cosa" title="Modo guía (tecla ?)">?</button><button data-ckfuera>Cerrar ✕</button></span></div>
    ${voz ? `<p class="ck-ayuda">${oido ? `He oído <b class="ck-oido">«${esc(oido)}»</b> · ` : ""}Di «siguiente», «atrás», «repite», «ingredientes» o «temporizador 5 minutos»${vocesEs().length > 1 ? ` · <label class="ck-vsel">Voz <select data-ckvozsel>${vocesEs().map(v => `<option ${v === mejorVoz() ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>` : ""}</p>` : ""}
    <div class="ck-c"><details class="ck-ing" ${ckIngAbierto() ? "open" : ""}><summary><h3>Ingredientes${f !== 1 ? ` · ×${nd(f)}` : ""}</h3></summary><ul>${x.ing.map((i, k) => filaIng(x, i, f, k, m.ing.has(k))).join("")}</ul></details>
      <div class="ck-p" aria-live="polite" aria-atomic="true">${p ? `<small>Paso ${ck.n + 1} de ${N}${p.t ? " · " + inl(p.t) : ""}</small><p class="ck-txt">${conTiempos(inl(p.txt), x.titulo.split(/[:(]/)[0] + " · paso " + (ck.n + 1))}</p>
        ${t && t.seg >= 20 ? `<button class="ck-tmp" data-tmp="${t.seg}|${esc(x.titulo.split(/[:(]/)[0] + " · " + (p.t || "paso " + (ck.n + 1)))}">Temporizador · ${esc(p.min)}</button>` : ""}` : `<p class="ck-txt">Esta receta no tiene pasos.</p>`}</div></div>
    <div class="ck-b"><button data-ckpaso="-1" ${ck.n === 0 ? "disabled" : ""}>← Anterior</button><div class="ck-barra">${x.pasos.map((_, i) => `<i class="${i < ck.n ? "si" : i === ck.n ? "ya" : ""}" data-ckn="${i}"></i>`).join("")}</div>
      ${ck.n < N - 1 ? `<button class="sig" data-ckpaso="1">Siguiente →</button>` : ck.r < ck.ids.length - 1 ? `<button class="sig" data-ckr="${ck.r + 1}">Siguiente plato →</button>` : `<button class="sig" data-ckfuera>¡Hecho!</button>`}</div>`;
  if (conTeclado && !el.contains(document.activeElement)) el.querySelector(".sig")?.focus({ preventScroll: true });
  const clave = ck.r + ":" + ck.n; if (voz && leido !== clave) { leido = clave; leerPaso(); }
}
addEventListener("keydown", e => { if (!ck || e.target.closest?.("input,textarea")) return; const x = rec(ck.ids[ck.r]);
  if (e.key === "ArrowRight" || (e.key === " " && !e.target.closest?.("button,summary,a,select"))) { e.preventDefault(); if (ck.n < x.pasos.length - 1) { ck.n++; pintarCk(); } else if (ck.r < ck.ids.length - 1) { ck.r++; ck.n = 0; pintarCk(); } }
  if (e.key === "ArrowLeft") { if (ck.n > 0) { ck.n--; pintarCk(); } } if (e.key === "Escape") cerrarCk(); });
let ckX = null; // deslizar el dedo a izquierda o derecha cambia de paso
addEventListener("pointerdown", e => { if (ck && e.target.closest(".ck-p")) ckX = { x: e.clientX, y: e.clientY }; });
addEventListener("pointerup", e => { if (!ck || !ckX) return; const dx = e.clientX - ckX.x, dy = e.clientY - ckX.y; ckX = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { const x = rec(ck.ids[ck.r]); ck.n = Math.max(0, Math.min(x.pasos.length - 1, ck.n + (dx < 0 ? 1 : -1))); pintarCk(); } });

// ── Aprender: lo que quieres cocinar mejor, con tus intentos (se guarda en tu cuenta) ──
const AK = "n-aprender";
const MES = { ene: 1, feb: 2, mar: 3, abr: 4, may: 5, jun: 6, jul: 7, ago: 8, sep: 9, oct: 10, nov: 11, dic: 12 };
const leerApr = () => { try { const o = JSON.parse(localStorage.getItem(AK)); if (Array.isArray(o?.platos)) { o.platos = o.platos.filter(p => p && p.id); o.platos.forEach(p => { p.intentos = Array.isArray(p.intentos) ? p.intentos : []; }); return o; } } catch (e) {}
  const f = t => { const [d, m] = t.split(" "); return `2026-${String(MES[m] || 1).padStart(2, "0")}-${d.padStart(2, "0")}`; };
  return { ejemplo: true, platos: [...aprender.map(a => ({ id: a.id, titulo: a.titulo, receta: a.receta, meta: a.meta, intentos: a.intentos.map(t => ({ f: f(t.fecha), nota: t.nota, texto: t.texto })) })),
    ...quiero.filter(x => !x.hecho).map((x, i) => ({ id: "q" + i, titulo: x.t, receta: recetas.find(r => sinTilde(r.titulo) === sinTilde(x.t))?.id || "", meta: "", intentos: [] }))] }; };
const apr = leerApr();
const guardarA = () => { try { delete apr.ejemplo; localStorage.setItem(AK, JSON.stringify(apr)); window.nubeN?.marcar(AK); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };
let apForm = null, apNota = 0;
function anadirAprender(titulo, receta) { titulo = titulo.trim(); if (!titulo) return; const ya = apr.platos.find(p => receta ? p.receta === receta : sinTilde(p.titulo) === sinTilde(titulo));
  if (!ya) apr.platos.unshift({ id: Date.now().toString(36), titulo, receta, meta: "", intentos: [] }); guardarA(); if (document.body.dataset.s === "aprender") { seccion(); avisoBreve(ya ? "Ya estaba: " + titulo : "Apuntado en «Por estrenar»: " + titulo); } return !ya; }
const hoyISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
function formIntento(p) { return `<div class="tj ap-form"><small>Intento ${n2(p.intentos.length)}</small><div class="ap-n"><span>¿Qué tal salió?</span>${[1, 2, 3, 4, 5].map(k => `<button data-apnota="${k}" aria-pressed="${k === apNota}">${k}</button>`).join("")}</div>
  <label>Fecha <input type="date" data-apfecha value="${hoyISO()}"></label><textarea data-aptexto rows="3" placeholder="Qué cambiaste y cómo salió. Lo que harías distinto la próxima vez."></textarea>
  <div class="ap-bs"><button class="si" data-apguardar="${p.id}">Guardar intento</button><button data-apcancel>Cancelar</button></div></div>`; }
function seccion() {
  const conRec = id => recetas.some(r => r.id === id);
  const practicando = apr.platos.filter(a => a.intentos.length && !a.ya), estrenar = apr.platos.filter(a => !a.intentos.length), sale = apr.platos.filter(a => a.ya);
  const tarjetaInt = (a, t, i) => `<div class="tj"><small>Intento ${n2(i)} · ${fechaCorta(t.f)}<button class="ap-x" data-apborrarint="${a.id}|${i}" aria-label="Borrar este intento">×</button></small><b>${t.nota} / 5</b><div class="barra-n">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= t.nota ? "si" : ""}"></i>`).join("")}</div>${t.texto ? `<span>${esc(t.texto)}</span>` : ""}</div>`;
  const plato = a => `<section class="ap"><h2>${esc(a.titulo)}<small>${esc(a.meta || "")}</small></h2>
    <div class="ver">${conRec(a.receta) ? `<a class="tj" href="#/recetas/${a.receta}"><small>Receta</small><b>Ver la receta →</b></a>` : `<div class="tj no"><small>Receta</small><b>Sin receta todavía</b></div>`}
      <div class="ap-acc"><button data-apya="${a.id}">${a.ya ? "Volver a practicar" : "✓ Ya me sale"}</button><button data-apquitar="${a.id}">Quitar</button></div></div>
    <div class="ints">${a.intentos.map((t, i) => tarjetaInt(a, t, i)).join("")}${apForm === a.id ? formIntento(a) : a.ya ? "" : `<button class="tj ap-mas" data-apint="${a.id}"><small>Nuevo</small><b>+ Apuntar intento</b><span>Nota, qué cambiaste y cómo salió</span></button>`}</div></section>`;
  $("#main").innerHTML = `<div class="ret sec">${pestanasAp("platos")}<h1><i></i>Aprender</h1><p class="sub">Lo que quieres cocinar mejor. Apunta cada intento con una nota del 1 al 5 y qué cambiaste: así ves cómo mejoras. ${apr.ejemplo ? "Ahora ves datos de ejemplo: bórralos o cámbialos cuando quieras." : ""}</p>
    <div class="ap-add">${pickHTML("aprender")}</div>
    <h3 class="est">Practicando <small>${practicando.length}</small></h3>${practicando.map(plato).join("") || `<p class="pie">Cuando apuntes el primer intento de un plato, pasa aquí.</p>`}
    <h3 class="est">Por estrenar <small>${estrenar.length}</small></h3>
    ${estrenar.filter(a => apForm === a.id).map(plato).join("")}
    <div class="qu">${estrenar.filter(a => apForm !== a.id).map(a => `<div class="tj ${conRec(a.receta) ? "" : "sin"}"><small>Por estrenar${conRec(a.receta) ? " · con receta" : ""}<button class="ap-x" data-apquitar="${a.id}" aria-label="Quitar ${esc(a.titulo)}">×</button></small><b>${esc(a.titulo)}</b>${a.meta ? `<span>${esc(a.meta)}</span>` : ""}
      <span class="ir">${conRec(a.receta) ? `<a href="#/recetas/${a.receta}">Ver la receta →</a>` : "Sin receta todavía"}</span><button class="ap-pri" data-apint="${a.id}">+ Primer intento</button></div>`).join("")}</div>
    ${sale.length ? `<h3 class="est">Ya me sale <small>${sale.length}</small></h3>${sale.map(plato).join("")}` : ""}</div>`;
  if (apForm) $(".ap-form textarea")?.focus();
}
// ── Itinerarios: caminos largos de aprendizaje (Japón, arroces valencianos, Tailandia), con tus pruebas en casa ──
const ITIN = [JAPON, ARROCES, TAILANDIA];
const itDe = pid => (apr.itin ||= {})[pid] ||= { p: [], ya: false };
const itVer = pid => apr.itin?.[pid] || { p: [], ya: false };
let itForm = null;
const pestanasAp = a => `<nav class="ap-tabs"><a href="#/aprender" ${a === "platos" ? 'aria-current="page"' : ""}>Mis platos</a><a href="#/aprender/itinerarios" ${a === "itin" ? 'aria-current="page"' : ""}>Itinerarios</a></nav>`;
const cuentaIt = it => { const ps = it.etapas.flatMap(e => e.practicas); return { n: ps.length, ya: ps.filter(p => itVer(p.id).ya).length, pruebas: ps.reduce((s, p) => s + itVer(p.id).p.length, 0), sig: ps.find(p => !itVer(p.id).ya) }; };
const barraIt = (ya, n) => `<div class="it-barra" role="img" aria-label="${ya} de ${n}"><i style="width:${n ? Math.round(ya / n * 100) : 0}%"></i></div>`;
function itinerarios(id) {
  const it = ITIN.find(x => x.id === id);
  if (!it) {
    $("#main").innerHTML = `<div class="ret sec it">${pestanasAp("itin")}<h1><i></i>Itinerarios</h1><p class="sub">Caminos por etapas para aprender una cocina en casa, de lo básico a lo fino. Apunta cada prueba y marca lo que ya te sale.</p>
      <div class="it-lista">${ITIN.map(x => { const c = cuentaIt(x); return `<a class="tj it-tj" href="#/aprender/itinerarios/${x.id}"><small>${x.etapas.length} etapas · ${c.n} prácticas</small><b>${esc(x.nombre)}</b><span>${esc(x.lema)}</span>${barraIt(c.ya, c.n)}<span class="it-c">${c.ya} de ${c.n} ya te salen · ${c.pruebas} ${c.pruebas === 1 ? "prueba" : "pruebas"}${c.sig ? ` · Ahora: <b>${inl(c.sig.t)}</b>` : ""}</span></a>`; }).join("")}</div></div>`;
    return;
  }
  const c = cuentaIt(it);
  const prac = (p, et) => { const v = itVer(p.id), r = p.receta && rec(p.receta), ts = (p.tecnicas || []).map(t => TEC.tecnicas.find(y => y.id === t)).filter(Boolean), es = c.sig?.id === p.id;
    return `<details class="it-p${v.ya ? " ya" : ""}${es ? " sig" : ""}" id="it-${p.id}" ${es || itForm === p.id ? "open" : ""}><summary><span class="it-ok">${v.ya ? "✓" : ""}</span><b>${inl(p.t)}</b><small>${es ? "Ahora · " : ""}${esc(p.coste || "")}${v.p.length ? ` · ${v.p.length} prueba${v.p.length > 1 ? "s" : ""}` : ""}</small></summary>
      <div class="it-d"><p class="it-que">${inl(p.que || "")}</p>${p.como ? `<p>${inl(p.como)}</p>` : ""}
        ${p.fijate?.length ? `<h4>En qué fijarte</h4><ul>${p.fijate.map(f => `<li>${inl(f)}</li>`).join("")}</ul>` : ""}
        ${p.dibujo && DIBUJOS[p.dibujo] ? (d => `<figure class="it-dib"><figcaption>${esc(d.titulo)}</figcaption><ol>${d.pasos.map(x => `<li>${x.svg}<span>${esc(x.txt)}</span></li>`).join("")}</ol>${d.pie ? `<small>${esc(d.pie)}</small>` : ""}</figure>`)(DIBUJOS[p.dibujo]) : ""}
        ${p.seguridad ? `<p class="nota"><b>Seguridad.</b> ${inl(p.seguridad)}</p>` : ""}
        ${r || ts.length ? `<p class="it-ln">${r ? `<a href="#/recetas/${r.id}">Receta: ${esc(r.titulo)} →</a>` : ""}${ts.map(t => `<a href="#/tecnica/${t.id}">Técnica: ${esc(t.nombre)} →</a>`).join("")}</p>` : ""}
        <div class="ints">${v.p.map((t, i) => `<div class="tj"><small>Prueba ${n2(i)} · ${fechaCorta(t.f)}<button class="ap-x" data-itborrar="${p.id}|${i}" aria-label="Borrar esta prueba">×</button></small><b>${t.nota} / 5</b><div class="barra-n">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= t.nota ? "si" : ""}"></i>`).join("")}</div>${t.texto ? `<span>${esc(t.texto)}</span>` : ""}</div>`).join("")}
          ${itForm === p.id ? `<div class="tj ap-form"><small>Prueba ${n2(v.p.length)}</small><div class="ap-n"><span>¿Qué tal salió?</span>${[1, 2, 3, 4, 5].map(k => `<button data-apnota="${k}" aria-pressed="${k === apNota}">${k}</button>`).join("")}</div>
            <label>Fecha <input type="date" data-itfecha value="${hoyISO()}"></label><textarea data-ittexto rows="3" placeholder="Qué hiciste, qué salió bien y qué harías distinto."></textarea>
            <div class="ap-bs"><button class="si" data-itguardar="${p.id}">Guardar prueba</button><button data-itcancel>Cancelar</button></div></div>` : `<button class="tj ap-mas" data-itint="${p.id}"><small>Nueva</small><b>+ Apuntar prueba</b><span>Nota, qué hiciste y cómo salió</span></button>`}</div>
        <div class="ap-acc"><button data-itya="${p.id}">${v.ya ? "Volver a practicar" : "✓ Ya me sale"}</button></div></div></details>`; };
  $("#main").innerHTML = `<div class="ret sec it">${pestanasAp("itin")}<a class="volver" href="#/aprender/itinerarios">← Itinerarios</a><h1><i></i>${esc(it.nombre)}</h1><p class="sub">${inl(it.intro)}</p>
    <div class="it-res">${barraIt(c.ya, c.n)}<span>${c.ya} de ${c.n} prácticas ya te salen · ${c.pruebas} ${c.pruebas === 1 ? "prueba apuntada" : "pruebas apuntadas"}</span></div>
    ${it.etapas.map((e, i) => { const ya = e.practicas.filter(p => itVer(p.id).ya).length; return `<section class="it-e"><h2><span>${n2(i)}</span>${inl(e.titulo)}<small>${ya} / ${e.practicas.length}</small></h2>
      <p class="it-obj"><b>Al acabar:</b> ${inl(e.objetivo || "")}</p>${e.txt ? `<p class="it-txt">${inl(e.txt)}</p>` : ""}
      ${e.practicas.map(p => prac(p, e)).join("")}
      ${e.fuentes?.length ? `<p class="fu">Fuentes: ${e.fuentes.map(f => { const m = String(f).match(/^(.*?):?\s*(https?:\/\/\S+)$/); return m ? `<a href="${esc(m[2])}" target="_blank" rel="noopener">${esc(m[1] || new URL(m[2]).hostname)}</a>` : esc(f); }).join(" · ")}</p>` : ""}</section>`; }).join("")}</div>`;
  if (itForm) $(".it .ap-form textarea")?.focus();
}
function itClic(e) { const d = k => e.target.closest(`[data-${k}]`)?.dataset; let v; const id = location.hash.split("/")[3];
  if ((v = d("itint"))) { itForm = v.itint; apNota = 0; itinerarios(id); return true; }
  if (d("itcancel")) { itForm = null; itinerarios(id); return true; }
  if ((v = d("itguardar"))) { if (!apNota) { $(".ap-n span").textContent = "Elige una nota del 1 al 5:"; $(".ap-n").classList.add("falta"); return true; }
    const x = itDe(v.itguardar); x.p.push({ f: $("[data-itfecha]").value || hoyISO(), nota: apNota, texto: $("[data-ittexto]").value.trim() }); x.p.sort((a, b) => a.f.localeCompare(b.f)); itForm = null; guardarA(); itinerarios(id); return true; }
  if ((v = d("itborrar"))) { const [pid, i] = v.itborrar.split("|"), fin = borrado(apr, guardarA, "Prueba borrada"); itDe(pid).p.splice(+i, 1); guardarA(); itinerarios(id); fin(); return true; }
  if ((v = d("itya"))) { const x = itDe(v.itya); x.ya = !x.ya; guardarA(); itinerarios(id); document.getElementById("it-" + v.itya)?.scrollIntoView({ block: "nearest" }); return true; }
  return false; }

function aprenderClic(e) { const d = k => e.target.closest(`[data-${k}]`)?.dataset; let v;
  if ((v = d("apint"))) { apForm = v.apint; apNota = 0; seccion(); return true; }
  if (d("apcancel")) { apForm = null; seccion(); return true; }
  if ((v = d("apnota"))) { apNota = +v.apnota; document.querySelectorAll("[data-apnota]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.apnota === apNota)); return true; }
  if ((v = d("apguardar"))) { const p = apr.platos.find(x => x.id === v.apguardar); if (!apNota) { $(".ap-n span").textContent = "Elige una nota del 1 al 5:"; $(".ap-n").classList.add("falta"); return true; }
    p.intentos.push({ f: $("[data-apfecha]").value || hoyISO(), nota: apNota, texto: $("[data-aptexto]").value.trim() }); p.intentos.sort((a, b) => a.f.localeCompare(b.f)); apForm = null; guardarA(); seccion(); return true; }
  if ((v = d("apborrarint"))) { const [id, i] = v.apborrarint.split("|"), p = apr.platos.find(x => x.id === id), fin = borrado(apr, guardarA, "Intento borrado"); p.intentos.splice(+i, 1); guardarA(); seccion(); fin(); return true; }
  if ((v = d("apya"))) { const p = apr.platos.find(x => x.id === v.apya); p.ya = !p.ya; guardarA(); seccion(); return true; }
  if ((v = d("apquitar"))) { const fin = borrado(apr, guardarA, "Plato quitado de Aprender"); apr.platos = apr.platos.filter(x => x.id !== v.apquitar); guardarA(); seccion(); fin(); return true; }
  return false; }

// ── Compra: cenas (varios platos + comensales) → lista de la compra ──
const CK = "n-compra";
const leerCmp = () => { try { const o = JSON.parse(localStorage.getItem(CK)); if (Array.isArray(o?.cenas) && o.cenas.length) { o.cenas = o.cenas.filter(c => c && c.id); o.cenas.forEach(c => { c.platos = Array.isArray(c.platos) ? c.platos : []; c.tengo = Array.isArray(c.tengo) ? c.tengo : []; c.comensales = +c.comensales > 0 ? +c.comensales : 4; }); if (o.cenas.length) return o; } } catch (e) {}
  return { sel: "ej", cenas: [{ id: "ej", nombre: "Cena tailandesa (ejemplo)", comensales: 4, tengo: [],
    platos: [{ id: "curry-verde-tailandes", parte: 1 / 2 }, { id: "som-tum", parte: 1 / 2 }, { id: "arroz-jazmin", parte: 1 }, { id: "jaew", parte: 1 }] }] }; };
const cmp = leerCmp();
const guardarC = () => { try { localStorage.setItem(CK, JSON.stringify(cmp)); window.nubeN?.marcar(CK); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };
const cenaSel = () => cmp.cenas.find(c => c.id === cmp.sel) || cmp.cenas[0];
// la cena a la que se añaden platos desde una receta: la elegida si sigue abierta; si ya está hecha, la próxima que no lo esté
const cenaAbierta = () => { const c = cenaSel(); return c && !c.hecha ? c : cmp.cenas.filter(x => !x.hecha).sort((a, b) => (a.fecha || "9").localeCompare(b.fecha || "9"))[0] || null; };
const rec = id => recetas.find(r => r.id === id);
const nd = x => String(Math.round(x * 100) / 100).replace(".", ",");
const fr = v => ({ 1: "1", 0.5: "½", 0.25: "¼", 0.13: "⅛" }[Math.round(v * 100) / 100] ?? (Math.abs(v - 1 / 3) < .01 ? "⅓" : Math.abs(v - 1 / 6) < .01 ? "⅙" : Math.abs(v - 1 / 12) < .01 ? "1/12" : nd(v)));
// qué parte de la cena haces tú: toda, la mitad, un cuarto o «llevo un plato» (un plato entre varios: ⅓ de ración por persona)
// lo que no es un plato para llevar a una cena: bebidas, fermentos y preparaciones que sirven para otras recetas
const NO_CENA = new Set(["ajo-frito", "khao-khua", "prik-pon", "kapi-tostado", "tamarindo", "thua-nao-tostado", "judias-mungo", "nam-tok-lengua", "garbanzos-cocidos", "tare-yakitori", "ponzu-casera", "salsa-gyudon", "tsuyu-zaru-soba"]);
const paraCena = r => r && !NO_CENA.has(r.id) && !["bebidas", "fermentos"].includes(r.tipo);
const APORTO = [[1, "Toda la cena"], [1 / 2, "La mitad"], [1 / 4, "Un cuarto"], ["plato", "Llevo un plato"]];
const aporteF = c => c.aporto === "plato" ? 1 / 3 : (c.aporto ?? 1);
const PAS = ["Verdura, fruta y hierbas", "Carne", "Pescado y marisco", "Huevos y lácteos", "Asiático", "Despensa"];
function nuevaCena(nombre = "Cena nueva") { const c = { id: Date.now().toString(36), nombre, comensales: 4, tengo: [], platos: [] }; cmp.cenas.unshift(c); cmp.sel = c.id; guardarC(); return c; }
// platos que cuentan para repartir: los tuyos por raciones (salvo salsas) y los que traen otros
const esFuerte = p => p.otro || (C.porRaciones(rec(p.id) || {}) && rec(p.id)?.tipo !== "salsas");
// al cambiar cuántos platos hay, recoloca la parte de los que no has tocado a mano
function repartir(c) { const n = c.platos.filter(esFuerte).length, F = aporteF(c);
  c.platos.forEach(p => { if (p.otro || p.parte == null || p.aMano) return; p.parte = rec(p.id)?.tipo === "salsas" ? F : F * C.parteSugerida(n); }); }
function anadirPlato(c, id) {
  const r = rec(id); if (!r || c.platos.some(p => p.id === id)) return false;
  c.platos.push(C.porRaciones(r) ? { id, parte: 1 } : { id, tandas: 1 });
  repartir(c); guardarC(); return true;
}
function repartoTxt(c) {
  const n = c.platos.filter(esFuerte).length, F = aporteF(c), cada = F * C.parteSugerida(n || 1);
  const que = c.aporto === "plato" ? "Llevas un plato a una cena con más platos: se cuenta ⅓ de ración por persona" : F === 1 ? "Haces toda la cena" : `Haces ${F === 0.5 ? "la mitad" : "un cuarto"} de la cena`;
  const sal = c.platos.some(p => p.parte != null && rec(p.id)?.tipo === "salsas") ? ` Las salsas, ${F === 1 ? "una ración" : fr(F) + " de ración"} por persona.` : "";
  return `${que}${n > 1 ? ` con ${n} platos tuyos: ${fr(cada)} de cada uno por persona` : n === 1 && c.aporto !== "plato" ? `: ${F === 1 ? "una ración entera" : fr(cada) + " de ración"} por persona` : ""}.${sal} Cámbialo en cada plato si quieres.`;
}
function anadirOtro(c, nombre, quien) { nombre = nombre.trim(); if (!nombre) return; c.platos.push({ otro: nombre, quien: quien.trim() }); repartir(c); guardarC(); }
// si al redibujar un campo pierde el foco y lanza «change», ese segundo dibujo espera a que acabe el primero
let pintandoC = false;
function compra() { if (pintandoC) { setTimeout(compra); return; } pintandoC = true; try { compra0(); } finally { pintandoC = false; } }
function compra0() {
  const c = cenaSel(), L = C.listaCompra(c, rec), tengo = new Set(tengoDe(c, L)), rep = reponer(L);
  const linea = l => { const ok = tengo.has(l.clave), dsp = enDespensa(l.clave), nota = [dsp?.e === "hay" ? "en tu despensa" : dsp?.e === "poco" ? "queda poco en tu despensa" : "", ...l.notas.filter(n => n.length < 45)].filter(Boolean).join("; ");
    return `<label class="art ${ok ? "ok" : ""}"><input type="checkbox" data-tengo="${esc(l.clave)}" ${ok ? "checked" : ""}><b>${esc(C.cantLinea(l)) || "—"}</b><span>${esc(l.nombre)}${l.opcional ? ` <em>opcional</em>` : ""}${nota ? ` <i>${esc(nota)}</i>` : ""}<small>${l.de.map(t => esc(t.split(/ [(:]/)[0])).join(" · ")}</small></span></label>`; };
  const hoy = hoyISO(), sinValorar = cmp.cenas.filter(x => !x.hecha && x.fecha && x.fecha < hoy && x.platos.length);
  const mios = c.platos.filter(p => !p.otro && rec(p.id));
  $("#main").innerHTML = `<div class="ret sec cmp"><h1><i></i>Cenas</h1>
    <p class="sub">Elige los platos y cuántos vais a ser: la lista de la compra y el plan del día salen solos.</p>
    ${sinValorar.map(x => `<div class="valora"><span>¿Qué tal fue <b>${esc(x.nombre)}</b> (${fechaCorta(x.fecha)})?</span><button data-cvalorar="${x.id}">Apuntarlo</button></div>`).join("")}
    <div class="cenas"><span class="k">Próximas</span>${cmp.cenas.filter(x => !x.hecha).sort((a, b) => (a.fecha || "9").localeCompare(b.fecha || "9")).map(chipCena(c)).join("")}<button class="nueva" data-cnueva>+ Otra cena</button></div>
    ${cmp.cenas.some(x => x.hecha) ? `<div class="cenas pasadas"><span class="k">Ya hechas</span>${cmp.cenas.filter(x => x.hecha).sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")).map(chipCena(c)).join("")}</div>` : ""}
    <section class="cena">
      <input class="cn-nom" data-cnom value="${esc(c.nombre)}" aria-label="Nombre de la cena">
      <div class="fecha-c"><label>Fecha <input type="date" data-cfecha value="${esc(c.fecha || "")}"></label><label>Hora <input type="time" data-chora value="${esc(c.hora || "")}"></label><button class="hecha" data-checha aria-pressed="${!!c.hecha}">${c.hecha ? "✓ Hecha" : "¿Ya la hicisteis?"}</button></div>
      <div class="aporto"><small>Qué haces tú</small>${APORTO.map(([v, n]) => `<button data-aporto="${v}" aria-pressed="${(c.aporto ?? 1) === v || String(c.aporto ?? 1) === String(v)}">${n}</button>`).join("")}</div>
      <div class="pers grande"><small>Comensales</small><button data-pers="-1" aria-label="Uno menos">−</button><b>${c.comensales}</b><button data-pers="1" aria-label="Uno más">+</button>${L.length ? `<button class="ir-lista" data-irlista>Lista de la compra (${L.filter(l => !tengo.has(l.clave)).length + rep.length}) ↓</button>` : ""}</div>
      ${c.hecha ? `<p class="pie cerrada">Cena hecha: ya no se le añaden platos. Si la marcaste sin querer, toca «✓ Hecha».</p>` : `<div class="anadir">${pickHTML("cena")}</div>`}
      <ol class="platos">${c.platos.map((p, i) => { if (p.otro) return `<li class="pl otro"><div class="pl-c"><span><b>${esc(p.otro)}</b><small>${p.quien ? "lo trae " + esc(p.quien) : "lo trae otra persona"} · no entra en tu lista</small></span><button class="x" data-quitar="${i}" aria-label="Quitar ${esc(p.otro)}">×</button></div></li>`;
        const r = rec(p.id); if (!r) return ""; const base = C.racionesBase(r), f = C.factor(r, p, c.comensales);
        return `<li class="pl ${p.hecho ? "hecho" : ""}"><div class="pl-c"><a href="#/recetas/${r.id}">${esc(r.titulo)}</a><span class="pl-b"><button class="ya" data-yahecho="${i}" aria-pressed="${!!p.hecho}">${p.hecho ? "✓ Ya lo tengo hecho" : "Ya lo tengo hecho"}</button><button class="x" data-quitar="${i}" aria-label="Quitar ${esc(r.titulo)}">×</button></span></div>${p.hecho ? `<p class="calc">Ya lo tienes hecho: no entra en la lista de la compra.</p>` : ""}
        ${base ? `<div class="partes"><small>Cada uno come</small>${C.PARTES.map(([v, n]) => `<button data-parte="${i}:${v}" aria-pressed="${Math.abs((p.parte ?? 1) - v) < .01}">${n}</button>`).join("")}</div>
          <p class="calc">${c.comensales} × ${fr(p.parte ?? 1)} = <b>${nd(c.comensales * (p.parte ?? 1))} raciones</b> · la receta da ${nd(base)} → <b>×${nd(f)}</b></p>${pista(c, p)}`
        : `<div class="partes"><small>Tandas</small><button data-tandas="${i}:-1">−</button><b class="nt">${p.tandas ?? 1}</b><button data-tandas="${i}:1">+</button></div>
          <p class="calc">No va por comensales: cada tanda da ${esc(r.sale || "lo que dice la receta")}.</p>`}
        ${c.hecha ? `<div class="memo"><span><small>¿Qué tal?</small>${[["muy-bien", "Muy bien"], ["bien", "Bien"], ["regular", "Regular"]].map(([k, n]) => `<button data-cval="${i}:${k}" aria-pressed="${p.val === k}">${n}</button>`).join("")}</span><span><small>Sobró</small>${[["nada", "Nada"], ["algo", "Algo"], ["mucho", "Mucho"]].map(([k, n]) => `<button data-csob="${i}:${k}" aria-pressed="${p.sobro === k}">${n}</button>`).join("")}</span></div>` : ""}</li>`; }).join("") || `<li class="vacia">Todavía no hay platos. Búscalos aquí arriba o añádelos desde cualquier receta.</li>`}</ol>
      <details class="otro-d"><summary>+ Un plato que trae otra persona</summary><div class="otro-n"><input data-onom placeholder="Qué trae (postre, vino…)"><input data-oquien placeholder="Quién"><button data-otro>Añadir</button></div></details>
      ${c.platos.some(p => p.parte != null) ? `<p class="reparto">${repartoTxt(c)}</p>` : ""}
      ${mios.length ? planHTML(c) : ""}
      ${c.hecha ? `<div class="como-fue"><label>Quién vino <input data-cinv value="${esc(c.invitados || "")}" placeholder="Nombres…"></label><label>Cómo fue <textarea data-cnota rows="3" placeholder="Lo que quieras recordar para la próxima">${esc(c.nota || "")}</textarea></label></div>` : ""}
      <div class="cn-acc">${mios.some(p => !p.hecho && rec(p.id).pasos.length) ? `<button class="si" data-ccocinar>▶ Cocinar la cena</button>` : ""}${c.platos.length ? `<button data-crepetir>Repetir esta cena</button>` : ""}${c.fecha ? `<button data-cics>Añadir al calendario</button>` : ""}<button class="borrar-c" data-cborrar>Borrar esta cena</button></div>
    </section>
    <section class="lista" id="lista-c"><div class="cab-l"><b>Lista de la compra</b><span>${L.filter(l => !tengo.has(l.clave)).length + rep.length} por comprar</span>${L.length || rep.length ? `<button class="si" data-cdirecto title="Una lista que se actualiza sola en el móvil de cada uno: lo que marca uno lo ven los demás">${misListas()[c.id] ? "Lista en directo ↗" : "Compartir en directo"}</button>` : ""}${L.length || rep.length ? (navigator.share ? `<button data-compartir>Enviar como texto</button>` : `<button data-copiar>Copiar como texto</button>`) : ""}</div>
      ${L.some(l => tengo.has(l.clave)) ? `<label class="ocultar"><input type="checkbox" data-cocultar ${cmp.ocultar ? "checked" : ""}> Ocultar lo que ya tengo (${L.filter(l => tengo.has(l.clave)).length})</label>` : ""}
      ${L.length ? PAS.map(g => { const xs = L.filter(l => l.pasillo === g && !(cmp.ocultar && tengo.has(l.clave))); if (!xs.length) return "";
        return `<h4>${g}</h4>${[...xs.filter(l => !tengo.has(l.clave)), ...xs.filter(l => tengo.has(l.clave))].map(linea).join("")}`; }).join("")
      : `<p class="pie">La lista sale cuando añadas platos.</p>`}
      ${rep.length ? `<h4>Reponer de la despensa</h4>${rep.map(d => `<label class="art"><input type="checkbox" data-repuesto="${esc(d.k)}"><b></b><span>${esc(d.n)} <i>${d.e === "no" ? "se acabó" : "queda poco"}</i><small>Márcalo al comprarlo y vuelve a «Hay» en Mi cocina</small></span></label>`).join("")}` : ""}
      <p class="pie">Si algo sale en dos líneas, es que dos recetas lo llaman distinto. Las piezas se redondean hacia arriba.</p>
    </section></div>`;
}
// lo que en la despensa está en «Queda poco» o «Se acabó» y no sale ya en la lista
const reponer = L => coc.despensa.filter(d => d.e !== "hay" && !L.some(l => l.clave === d.k));
// plan del día: con la hora de la cena, cuándo empezar cada plato sumando los tiempos de sus pasos
function minsDe(r) { let seg = 0; const largos = []; r.pasos.forEach(p => { if (/\b\d+\s*(d[ií]as?|semanas?|mes(es)?)\b|toda la noche/i.test(p.t + " " + p.min)) { largos.push(p); return; } const t = tiempoDe(p.min) || (tiempoDe(p.txt)?.seg < 6 * 3600 ? tiempoDe(p.txt) : null); if (!t) return; if (t.seg >= 6 * 3600) largos.push(p); else seg += t.seg; }); return { seg, largos }; }
const minTxt = seg => { const m = Math.round(seg / 60), h = Math.floor(m / 60); return h ? `${h} h${m % 60 ? " " + (m % 60) + " min" : ""}` : `${m} min`; };
const hhmm = ms => new Date(ms).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
function planHTML(c) {
  const ps = c.platos.filter(p => !p.otro && !p.hecho && rec(p.id)).map(p => ({ r: rec(p.id), ...minsDe(rec(p.id)) }));
  if (!ps.length) return "";
  if (!c.hora) return `<p class="plan-h">Pon la <b>hora</b> de la cena y verás a qué hora empezar cada plato.</p>`;
  const [h, m] = c.hora.split(":").map(Number), cena = new Date(2000, 0, 1, h, m).getTime();
  const filas = ps.map(o => ({ ...o, ini: cena - o.seg * 1000 })).sort((a, b) => (a.seg ? a.ini : 9e15) - (b.seg ? b.ini : 9e15));
  const vispera = ps.flatMap(o => o.largos.map(p => ({ r: o.r, p })));
  return `<div class="plan"><h4>Plan del día</h4>${vispera.length ? `<p class="vis"><b>Antes:</b> ${vispera.map(({ r, p }) => `${esc(r.titulo.split(/[:(]/)[0])}: ${esc(p.t || "")} (${esc(p.min)})`).join(" · ")}</p>` : ""}
    <ol>${filas.filter(o => o.seg).map(o => `<li><b>${hhmm(o.ini)}</b><span>Empieza <a href="#/recetas/${o.r.id}">${esc(o.r.titulo.split(/[:(]/)[0])}</a> <small>${minTxt(o.seg)} de pasos</small></span></li>`).join("")}<li><b>${c.hora}</b><span>A la mesa</span></li>${filas.some(o => !o.seg) ? `<li class="sin-t"><b>—</b><span>Sin tiempos en la receta: ${filas.filter(o => !o.seg).map(o => `<a href="#/recetas/${o.r.id}">${esc(o.r.titulo.split(/[:(]/)[0])}</a>`).join(", ")}</span></li>` : ""}</ol>
    <p class="pie">Suma los tiempos de los pasos, con esperas y reposos. Lo que lleva más de 6 h va aparte, en «Antes».</p></div>`;
}
function icsCena(c) { const f = c.fecha.replace(/-/g, ""), pl = c.platos.map(p => p.otro || rec(p.id)?.titulo).filter(Boolean).join(", "), e = s => s.replace(/[,;\\]/g, m => "\\" + m);
  const ini = c.hora ? `DTSTART:${f}T${c.hora.replace(":", "")}00\r\nDURATION:PT3H` : `DTSTART;VALUE=DATE:${f}`;
  const t = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//cocina//ES\r\nBEGIN:VEVENT\r\nUID:${c.id}@cocina\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z\r\n${ini}\r\nSUMMARY:${e(c.nombre)}\r\nDESCRIPTION:${e(c.comensales + " comensales. " + pl)}\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/calendar" })); a.download = (c.nombre || "cena").replace(/[^\wáéíóúñ -]/gi, "") + ".ics"; a.click(); }
// lo que ya tienes: lo marcado a mano + lo que hay en la despensa (salvo que lo desmarques)
function tengoDe(c, L) { return L.map(l => l.clave).filter(k => (c.tengo || []).includes(k) || (enDespensa(k)?.e === "hay" && !(c.comprar || []).includes(k))); }
const fechaCorta = f => f ? new Date(f + "T12:00").toLocaleDateString("es-ES", { day: "numeric", month: "short" }) : "";
const chipCena = c => x => `<button data-csel="${x.id}" aria-pressed="${x.id === c.id}">${esc(x.nombre)}${x.fecha ? `<small> · ${fechaCorta(x.fecha)}</small>` : ""}</button>`;
// lo que pasó con este plato en cenas anteriores
function pista(c, p) {
  const prev = cmp.cenas.filter(x => x.hecha && x.id !== c.id && (x.fecha || "") <= (c.fecha || "9999")).sort((a, b) => (b.fecha || "").localeCompare(a.fecha || ""))
    .map(x => ({ x, q: x.platos.find(q => q.id === p.id) })).find(o => o.q && (o.q.sobro || o.q.val));
  if (!prev) return "";
  const { x, q } = prev, VAL = { "muy-bien": "gustó mucho", bien: "gustó", regular: "regular" };
  return `<p class="pista">El ${fechaCorta(x.fecha)} (${x.comensales} pers., ${fr(q.parte ?? 1)} cada uno): ${[q.val && VAL[q.val], q.sobro && (q.sobro === "nada" ? "no sobró nada" : "sobró " + q.sobro)].filter(Boolean).join(", ")}${q.sobro === "mucho" ? ". Quizá menos esta vez." : q.sobro === "nada" && q.val === "muy-bien" ? ". Quizá un poco más." : "."}</p>`;
}
function textoCompra() { const c = cenaSel(), L = C.listaCompra(c, rec), t = new Set(tengoDe(c, L));
  const rp = reponer(L);
  return (`${c.nombre} · ${c.comensales} comensales${(c.aporto ?? 1) !== 1 || c.platos.some(p => p.otro) ? " (solo lo que hago yo)" : ""}\n` + PAS.map(g => { const xs = L.filter(l => l.pasillo === g && !t.has(l.clave)); return xs.length ? `\n${g}\n` + xs.map(l => `- ${C.cantLinea(l) ? C.cantLinea(l) + " " : ""}${l.nombre}`).join("\n") : ""; }).join("\n") + (rp.length ? `\n\nReponer\n` + rp.map(d => "- " + d.n).join("\n") : "")).replace(/\n{3,}/g, "\n\n"); }
// ── Lista de la compra compartida en directo (como AnyList o Bring!): lo que marca una persona lo ven las demás al momento ──
const LSK = "n-listas"; // {idCena: código de su lista compartida}
const misListas = () => { try { return JSON.parse(localStorage.getItem(LSK)) || {}; } catch (e) { return {}; } };
const guardarListas = o => { try { localStorage.setItem(LSK, JSON.stringify(o)); window.nubeN?.marcar(LSK); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };
const idArt = k => "k" + (sinTilde(k).toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 60) || Math.random().toString(36).slice(2));
function articulosDe(c) { const L = C.listaCompra(c, rec), t = new Set(tengoDe(c, L)), it = {}, o = Date.now();
  L.filter(l => !t.has(l.clave)).forEach((l, i) => { it[idArt(l.clave)] = { t: `${C.cantLinea(l) ? C.cantLinea(l) + " " : ""}${l.nombre}`, g: l.pasillo, k: l.clave, ok: false, o: o + i }; });
  reponer(L).forEach((d, i) => { it[idArt(d.k)] ??= { t: d.n, g: "Reponer", k: d.k, ok: false, o: o + 500 + i }; });
  return it; }
function enDirecto() { const c = cenaSel(); if (!c) return;
  if (!window.nubeN?.conectado()) { avisoBreve("Para compartir en directo, entra con tu cuenta de Google"); $('#nube [data-nube="entrar"]')?.click(); return; }
  const ls = misListas(); if (!ls[c.id]) { ls[c.id] = window.nubeN.lista.crear(c.nombre + (c.fecha ? " · " + fechaCorta(c.fecha) : ""), articulosDe(c)); guardarListas(ls); }
  location.hash = "#/lista/" + ls[c.id]; }
let lv = null; // la lista abierta: {id, d (doc o null si no existe), parar}
function listaVivo(id) {
  if (lv?.id !== id) { lv?.parar?.(); lv = { id }; }
  if (!lv.parar && window.nubeN?.conectado()) lv.parar = window.nubeN.lista.escuchar(id, (d, pend) => { lv.d = d; lv.pend = pend; if (location.hash.startsWith("#/lista/")) pintarLV(); }, e => { lv.d = null; lv.err = e.code; lv.parar = null; if (location.hash.startsWith("#/lista/")) pintarLV(); });
  pintarLV();
}
addEventListener("nube-usuario", () => { if (lv) { lv.parar?.(); lv.parar = null; lv.d = undefined; } if (location.hash.startsWith("#/lista/")) setTimeout(ruta, 0); });
const urlLista = id => location.origin + location.pathname + "#/lista/" + id;
function pintarLV() {
  const m = $("#main"), d = lv.d, cab0 = `<a class="volver" href="#/compra">← Cenas</a><h1><i></i>Lista compartida</h1>`;
  const nuevo = $("[data-lvnuevo]"), escrito = nuevo?.value || "", foco = document.activeElement === nuevo;
  if (!window.nubeN?.conectado()) return m.innerHTML = `<div class="ret sec lv">${cab0}<p class="sub">Es una lista de la compra en directo: lo que marca una persona lo ven las demás al momento, cada una en su móvil. Para verla, entra con tu cuenta de Google.</p><button class="nueva" data-nube="entrar">Entrar con Google</button></div>`;
  if (d === undefined) return m.innerHTML = `<div class="ret sec lv">${cab0}<p class="sub">Abriendo la lista…</p></div>`;
  if (!d) return m.innerHTML = `<div class="ret sec lv">${cab0}<p class="sub">Esta lista no existe o ya no se comparte. Pide a quien te la mandó que te pase el enlace otra vez.</p></div>`;
  const xs = Object.entries(d.it || {}).map(([id, v]) => ({ id, ...v })).filter(x => !x.x).sort((a, b) => (a.o || 0) - (b.o || 0));
  const gs = [...new Set([...PAS, "Reponer", ...xs.map(x => x.g || "Añadido")])].filter(g => xs.some(x => (x.g || "Añadido") === g));
  const falta = xs.filter(x => !x.ok).length, hechos = xs.filter(x => x.ok), ls = misListas(), cid = Object.keys(ls).find(k => ls[k] === lv.id), c = cid && cmp.cenas.find(x => x.id === cid);
  m.innerHTML = `<div class="ret sec lv">${cab0}<p class="sub"><b>${esc(d.nombre || "")}</b> · <span class="vivo">${lv.pend ? "Guardando…" : "En directo"}</span> · ${falta ? `${falta} por comprar` : xs.length ? "¡Todo comprado!" : "Vacía"}</p>
    <div class="lv-acc"><button class="si" data-lvcompartir>Mandar el enlace</button>${c ? `<button data-lvsync>Añadir lo que falte de la cena</button>` : ""}${hechos.length ? `<button data-lvdesp>Lo comprado, a la despensa</button><button data-lvlimpiar>Quitar lo comprado (${hechos.length})</button>` : ""}</div>
    <form class="lv-n" data-lvform><input data-lvnuevo placeholder="Añadir: pan, limas, hielo…" aria-label="Añadir a la lista" autocomplete="off"><button>Añadir</button></form>
    <section class="lista">${gs.map(g => { const ys = xs.filter(x => (x.g || "Añadido") === g); return `<h4>${esc(g)}</h4>${[...ys.filter(x => !x.ok), ...ys.filter(x => x.ok)].map(x => `<label class="art${x.ok ? " ok" : ""}"><input type="checkbox" data-lvok="${esc(x.id)}" ${x.ok ? "checked" : ""}><b></b><span>${esc(x.t)}</span></label>`).join("")}`; }).join("") || `<p class="pie">No hay nada. Añade cosas aquí arriba.</p>`}</section>
    <p class="pie">Quien tenga el enlace y entre con su cuenta de Google ve esta lista y puede marcar y añadir. Funciona sin cobertura en el súper: lo que marques se manda al volver la red.</p></div>`;
  const n2 = $("[data-lvnuevo]"); if (n2) { n2.value = escrito; if (foco) n2.focus(); }
}
function lvClic(e) { const d = k => e.target.closest(`[data-${k}]`); if (!lv?.d) return false;
  const xs = Object.entries(lv.d.it || {}).map(([id, v]) => ({ id, ...v })).filter(x => !x.x);
  if (d("lvcompartir")) { const u = urlLista(lv.id); if (navigator.share) navigator.share({ title: "Lista de la compra", text: lv.d.nombre, url: u }).catch(() => {}); else navigator.clipboard?.writeText(u).then(() => avisoBreve("Enlace copiado: mándalo por WhatsApp o donde quieras")).catch(() => {}); return true; }
  if (d("lvlimpiar")) { window.nubeN.lista.poner(lv.id, Object.fromEntries(xs.filter(x => x.ok).map(x => [x.id, { x: true }]))); return true; }
  if (d("lvsync")) { const ls = misListas(), cid = Object.keys(ls).find(k => ls[k] === lv.id), c = cmp.cenas.find(x => x.id === cid); if (!c) return true;
    const ya = lv.d.it || {}, nuevos = Object.fromEntries(Object.entries(articulosDe(c)).filter(([id]) => !ya[id] || ya[id].x).map(([id, v]) => [id, { ...v, x: false }]));
    if (Object.keys(nuevos).length) window.nubeN.lista.poner(lv.id, nuevos); avisoBreve(Object.keys(nuevos).length ? (Object.keys(nuevos).length === 1 ? "Añadida 1 cosa" : `Añadidas ${Object.keys(nuevos).length} cosas`) : "No falta nada: ya estaba todo"); return true; }
  if (d("lvdesp")) { let n = 0; xs.filter(x => x.ok).forEach(x => { const k = x.k || C.clave(x.t); if (!k) return; const y = enDespensa(k); if (y) { if (y.e !== "hay") { y.e = "hay"; n++; } } else { coc.despensa.push({ k, n: x.t.replace(/^[\d½¼¾.,–\s-]+(?:(?:kg|g|ml|l)(?![a-záéíóúñ])|ud\.?|×)?\s*(?:de\s+)?/i, "").replace(/^./, s => s.toUpperCase()), e: "hay" }); n++; } });
    coc.despensa.sort((a, b) => a.n.localeCompare(b.n, "es")); guardarK(); avisoBreve(n ? `${n} ${n === 1 ? "cosa" : "cosas"}, a la despensa como «Hay»` : "Ya estaba todo en la despensa"); return true; }
  return false; }
document.addEventListener("change", e => { const t = e.target; if (t.dataset?.lvok != null && lv) window.nubeN.lista.poner(lv.id, { [t.dataset.lvok]: { ok: t.checked } }); });
document.addEventListener("submit", e => { if (!e.target.matches?.("[data-lvform]")) return; e.preventDefault(); const i = $("[data-lvnuevo]"), t = i.value.trim(); if (!t || !lv) return;
  i.value = ""; window.nubeN.lista.poner(lv.id, { ["a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)]: { t: t.charAt(0).toUpperCase() + t.slice(1), g: "Añadido", k: C.clave(t), ok: false, o: Date.now() } }); i.focus(); });

// ── Sous vide: tus fotos del punto, junto a la temperatura a la que lo hiciste (como las de Joule o Anova, pero tuyas) ──
const SVF = "n-sv-fotos";
const leerSVF = () => { try { const o = JSON.parse(localStorage.getItem(SVF)); if (o?.fotos) return o; } catch (e) {} return { fotos: {}, borradas: [] }; };
const svf = leerSVF();
const guardarSVF = () => { try { localStorage.setItem(SVF, JSON.stringify(svf)); window.nubeN?.marcar(SVF); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };
const urlFoto = new Map();
async function verFoto(img) { const id = img.dataset.svimg; if (urlFoto.has(id)) { img.src = urlFoto.get(id); return; }
  const b = await MED.leer(id).catch(() => null) || await window.nubeN?.bajar(id); if (!b) { img.closest(".svft")?.classList.add("falta"); return; }
  const u = URL.createObjectURL(b); urlFoto.set(id, u); img.src = u; }
const fotosPunto = (x, i) => { const xs = (svf.fotos[x.id] || []).filter(f => f.p === i);
  return `<div class="svfs">${xs.map(f => `<button class="svft" data-svver="${x.id}|${f.id}" aria-label="Ver tu foto del ${esc(f.f)}"><img data-svimg="${f.id}" alt=""></button>`).join("")}<label class="svadd" title="Haz una foto al cortarlo y quedará aquí, con su temperatura">+ Foto<input type="file" accept="image/*" data-svfoto="${x.id}|${i}" hidden></label></div>`; };
function hidratarFotos() { document.querySelectorAll("img[data-svimg]:not([src])").forEach(verFoto); }
document.addEventListener("change", async e => { const t = e.target; if (t.dataset?.svfoto == null || !t.files?.[0]) return;
  const [eid, p] = t.dataset.svfoto.split("|"), id = "sv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  try { const r = await MED.reducirFoto(t.files[0], 1400); await MED.guardar(id, r.blob); } catch (er) { avisoBreve("No se ha podido guardar la foto"); return; }
  (svf.fotos[eid] ||= []).push({ id, p: +p, f: hoyISO() }); guardarSVF(); vacio(eid); avisoBreve("Foto guardada"); });
function svVer(eid, id) { const x = SV.entradas.find(y => y.id === eid), f = (svf.fotos[eid] || []).find(y => y.id === id); if (!x || !f) return;
  const p = (x.punto || [])[f.p], el = document.createElement("div"); el.id = "svver"; el.setAttribute("role", "dialog");
  el.innerHTML = `<figure><img data-svimg="${id}" alt=""><figcaption><b>${esc(x.nombre)}</b> · ${p ? `${esc(p.punto ? p.punto + " · " : "")}${nd(p.t)} °C · ${esc(p.tiempo || "")}` : ""} · ${new Date(f.f + "T12:00").toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}</figcaption></figure><div><button data-svborrar="${eid}|${id}">Borrar la foto</button><button class="si" data-svcerrar>Cerrar</button></div>`;
  document.body.appendChild(el); hidratarFotos(); }
function svClic(e) { const d = k => e.target.closest(`[data-${k}]`)?.dataset; let v;
  if ((v = d("svver"))) { svVer(...v.svver.split("|")); return true; }
  if (d("svcerrar") || e.target.id === "svver") { $("#svver")?.remove(); return true; }
  if ((v = d("svborrar"))) { const [eid, id] = v.svborrar.split("|"); svf.fotos[eid] = (svf.fotos[eid] || []).filter(f => f.id !== id); if (!svf.fotos[eid].length) delete svf.fotos[eid];
    svf.borradas = [...new Set([...(svf.borradas || []), id])]; guardarSVF(); MED.borrar(id); window.nubeN?.borrarMedio(id); $("#svver")?.remove(); vacio(eid); return true; }
  return false; }
addEventListener("keydown", e => { if (e.key === "Escape" && $("#svver")) $("#svver").remove(); });

// ── Voz en el modo cocinar: te lee cada paso y le dices «siguiente», «atrás», «repite», «ingredientes», «temporizador 5 minutos»… ──
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let voz = null, oido = "", leido = "";
const plano = h => { const d = document.createElement("div"); d.innerHTML = h; return d.textContent.replace(/\s+/g, " ").trim(); };
// La voz del dispositivo, eligiendo la mejor: Ximena (natural, en Microsoft Edge), luego las «naturales», «premium» o «mejoradas» que tenga instaladas.
const vocesEs = () => { const vs = window.speechSynthesis?.getVoices() || [], es = vs.filter(v => /^es(-|_)ES/i.test(v.lang)); return (es.length ? es : vs.filter(v => /^es/i.test(v.lang))).filter(v => !/eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name)); };
window.speechSynthesis?.addEventListener?.("voiceschanged", () => { if (ck && voz) pintarCk(); });
function mejorVoz() { const c = vocesEs(), elegida = localStorage.getItem("voz-nombre");
  return c.find(v => v.name === elegida) || c.find(v => /ximena/i.test(v.name)) || c.find(v => /natural|neural|premium|mejorad|enhanced/i.test(v.name)) || c.find(v => /google/i.test(v.name)) || c.find(v => /m[oó]nica/i.test(v.name)) || c[0]; }
function decir(t) { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "es-ES"; u.rate = 0.95; const v = mejorVoz(); if (v) u.voice = v; speechSynthesis.speak(u); }
function leerPaso() { if (!ck) return; const x = rec(ck.ids[ck.r]), p = x.pasos[ck.n]; if (!p) return decir("Esta receta no tiene pasos.");
  decir(`Paso ${ck.n + 1} de ${x.pasos.length}. ${p.t ? plano(inl(p.t)) + ". " : ""}${plano(inl(p.txt))}`); }
function leerIng() { if (!ck) return; const x = rec(ck.ids[ck.r]); decir("Ingredientes: " + x.ing.map(i => plano(`${i.cant || ""} ${inl(i.txt)}`)).join(". ")); }
function vozOn() { if (!SR || voz) return; const r = new SR(); r.lang = "es-ES"; r.continuous = true; r.interimResults = false;
  r.onresult = e => { if (window.speechSynthesis?.speaking) return; const t = e.results[e.results.length - 1][0].transcript.toLowerCase().trim(); oido = t; ordenVoz(t); };
  r.onend = () => { if (voz?.r === r && ck) setTimeout(() => { try { r.start(); } catch (er) {} }, 250); };
  r.onerror = e => { if (/not-allowed|service-not-allowed|audio-capture/.test(e.error)) { voz = null; avisoBreve("Sin permiso para el micrófono: dalo en los ajustes del navegador."); if (ck) pintarCk(); } };
  voz = { r }; try { r.start(); } catch (er) {} leido = ""; pintarCk(); }
function vozOff(pintar = true) { const r = voz?.r; voz = null; oido = ""; try { r?.stop(); } catch (er) {} window.speechSynthesis?.cancel(); if (pintar && ck) pintarCk(); }
const NUM = { un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, quince: 15, veinte: 20, treinta: 30, cuarenta: 40 };
function ordenVoz(t) { if (!ck) return; t = sinTilde(t);
  const x = rec(ck.ids[ck.r]), p = x.pasos[ck.n];
  if (/\b(temporizador|alarma|avisame|pon)\b/.test(t)) {
    const n = t.replace(/\bmedia hora\b/, "30 min").replace(/\bhora y media\b/, "90 min").replace(/\b(un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|quince|veinte|treinta|cuarenta)\b/g, w => NUM[w]).replace(/minutos?/, "min").replace(/horas?/, "h").replace(/segundos?/, "s");
    const q = tiempoDe(n) || (/temporizador/.test(t) && tiempoDe(p?.min));
    if (q) { nuevoReloj(`${x.titulo.split(/[:(]/)[0]} · ${q.txt}`, q.seg); decir("Temporizador de " + q.txt.replace(/\bmin\b/, "minutos").replace(/\bh\b/, "horas").replace(/\bs\b/, "segundos")); }
    else decir("¿De cuánto? Di, por ejemplo: temporizador cinco minutos."); return pintarCk(); }
  if (/\b(siguiente|sigue|adelante|vale|hecho|listo|ya esta)\b/.test(t)) return ckMover(1);
  if (/\b(atras|anterior|vuelve|antes)\b/.test(t)) return ckMover(-1);
  if (/\bingrediente/.test(t)) { leerIng(); return pintarCk(); }
  if (/\b(repite|lee|otra vez|que|como)\b/.test(t)) { leido = ""; return pintarCk(); }
  if (/\b(cierra|salir|terminar|termina|para de escuchar|callate)\b/.test(t)) { vozOff(); return; }
  pintarCk(); }
function ckMover(dir) { if (!ck) return; const x = rec(ck.ids[ck.r]);
  if (dir > 0) { if (ck.n < x.pasos.length - 1) ck.n++; else if (ck.r < ck.ids.length - 1) { ck.r++; ck.n = 0; } else { decir("¡Hecho! Que aproveche."); return pintarCk(); } }
  else if (ck.n > 0) ck.n--; pintarCk(); }

// en la receta: cuántos sois, y los ingredientes recalculados
const escala = {};
function filaIng(x, i, f, k, ok) { const at = `data-ingk="${x.id}|${k}" class="${ok ? "ok" : ""}"`;
  if (f === 1) return `<li ${at}><b>${esc(i.cant)}</b><span>${inl(i.txt)}</span></li>`;
  if (!C.leerCant(i.cant) && C.varias(i.txt)) return `<li ${at}><b></b><span>${inl(i.txt)} <small class="sin-esc">(sin recalcular: multiplica por ${nd(f)})</small></span></li>`;
  const c = C.leerCant(i.cant); if (c) return `<li ${at}><b>${esc(C.fmt(c, f))}</b><span>${inl(i.txt)}</span></li>`;
  const y = C.leerIng(i); return y.cant ? `<li ${at}><b>${esc(C.fmt(y.cant, f))}</b><span>${inl(i.txt.replace(/^([^:\d]{2,40}:\s*)?[\d½¼¾.,–\s-]+(?:(?:kg|g|ml|l)(?![a-záéíóúñ]))?\s*(?:(?:cucharadas?|cucharaditas?|manojos?|puñados?|tazas?|latas?|ramas?|ramitas?|pizcas?|vasos?)(?![a-záéíóúñ]))?\s*(?:\([^)]*\))?\s*(?:de\s+)?/i, "$1"))}</span></li>` : `<li ${at}><b></b><span>${inl(i.txt)}</span></li>`; }
function ingHTML(x) {
  const base = C.racionesBase(x), n = escala[x.id], f = n == null ? 1 : base ? n / base : n, m = marcasDe(x.id);
  const cab = base ? `<div class="pers"><small>Para</small><button data-rp="-1" aria-label="Uno menos">−</button><b>${n ?? (Number.isInteger(base) ? base : esc(x.sale))}</b><button data-rp="1" aria-label="Uno más">+</button><small>${n == null ? (/raci/i.test(x.sale) ? "" : base === 1 ? "persona" : "personas") : n === 1 ? "persona" : "personas"}</small></div>`
    : `<div class="pers"><small>Tandas</small><button data-rp="-1">−</button><b>${n ?? 1}</b><button data-rp="1">+</button></div>`;
  return `<h3>Ingredientes</h3>${cab}${f !== 1 ? `<p class="aviso-e">Recalculado ×${nd(f)}. Lo que no lleva cantidad, a ojo.</p>` : ""}<ul>${x.ing.map((i, k) => filaIng(x, i, f, k, m.ing.has(k))).join("")}</ul><p class="pie">Toca un ingrediente para tacharlo cuando lo tengas listo.</p>${saberHTML(x)}`;
}
function compraClic(e) {
  const t = e.target, d = k => t.closest(`[data-${k}]`)?.dataset;
  let v;
  if ((v = d("hecho"))) { const [fid, k] = v.hecho.split("|"), f = coc.fermentos.find(x => x.id === fid); if (f && !f.hechos.includes(k)) f.hechos.push(k); guardarK(); aviso(); if (document.body.dataset.s === "cocina") miCocina(); return true; }
  if ((v = d("fnuevo"))) { const ini = $("#f-inicio")?.value ? new Date($("#f-inicio").value) : new Date(); coc.fermentos.unshift(F.nuevo(F.PLANTILLAS.find(p => p.id === v.fnuevo), ini)); guardarK(); miCocina(); aviso(); return true; }
  if ((v = d("enmarcha"))) { const x = rec(v.enmarcha); if (x) { coc.fermentos.unshift(F.nuevo(F.deReceta(x))); guardarK(); aviso(); const b = $("[data-enmarcha]"); if (b) b.outerHTML = `<a class="bt-a" href="#/cocina">✓ En marcha · ver</a>`; avisoBreve("En marcha en Mi cocina: " + x.titulo); } return true; }
  if (d("fotro")) { const n = $("#f-nombre")?.value.trim(), dias = Math.max(1, Math.min(730, Math.round(+$("#f-dias")?.value || 0))); if (!n) { $("#f-nombre")?.focus(); return true; }
    const ini = $("#f-inicio")?.value ? new Date($("#f-inicio").value) : new Date(); coc.fermentos.unshift(F.nuevo(F.propio(n, dias), ini)); guardarK(); miCocina(); aviso(); return true; }
  if ((v = d("fterminar"))) { const f = coc.fermentos.find(x => x.id === v.fterminar); f.terminado = new Date().toISOString(); guardarK(); miCocina(); aviso(); return true; }
  if ((v = d("fquitar"))) { const fin = borrado(coc, guardarK, "Quitado de «En marcha»"); coc.fermentos = coc.fermentos.filter(x => x.id !== v.fquitar); guardarK(); miCocina(); aviso(); fin(); return true; }
  if ((v = d("dest"))) { const [k, e] = v.dest.split("|"); enDespensa(k).e = e; guardarK(); miCocina(); return true; }
  if ((v = d("dquitar"))) { const fin = borrado(coc, guardarK, "Quitado de la despensa"); coc.despensa = coc.despensa.filter(x => x.k !== v.dquitar); guardarK(); miCocina(); fin(); return true; }
  if ((v = d("cval"))) { const [i, x] = v.cval.split(":"), p = cenaSel().platos[i]; p.val = p.val === x ? "" : x; guardarC(); compra(); return true; }
  if ((v = d("csob"))) { const [i, x] = v.csob.split(":"), p = cenaSel().platos[i]; p.sobro = p.sobro === x ? "" : x; guardarC(); compra(); return true; }
  if ((v = d("yahecho"))) { const p = cenaSel().platos[+v.yahecho]; p.hecho = !p.hecho; guardarC(); compra(); return true; }
  if ((v = d("aporto"))) { const c = cenaSel(); c.aporto = v.aporto === "plato" ? "plato" : +v.aporto; c.platos.forEach(p => delete p.aMano); repartir(c); guardarC(); compra(); return true; }
  if (d("otro")) { anadirOtro(cenaSel(), $("[data-onom]").value, $("[data-oquien]").value); compra(); $("[data-onom]").focus(); return true; }
  if (d("checha")) { const c = cenaSel(); c.hecha = !c.hecha; if (c.hecha && !c.fecha) c.fecha = hoyISO(); guardarC(); compra(); return true; }
  if ((v = d("nivel"))) { fNivel = v.nivel; tecnica(); return true; }
  if ((v = d("gv"))) { gV = v.gv; vacio(); $("[data-qv]").focus(); return true; }
  if ((v = d("csel"))) { cmp.sel = v.csel; guardarC(); compra(); return true; }
  if (d("cnueva")) { nuevaCena(); compra(); $(".cn-nom").select(); return true; }
  if (d("cborrar")) { const fin = borrado(cmp, guardarC, `Cena «${cenaSel().nombre}» borrada`); setTimeout(fin, 0); cmp.cenas = cmp.cenas.filter(c => c.id !== cenaSel().id); if (!cmp.cenas.length) nuevaCena(); cmp.sel = cmp.cenas[0].id; guardarC(); compra(); return true; }
  if ((v = d("pers"))) { const c = cenaSel(); c.comensales = Math.max(1, Math.min(60, c.comensales + +v.pers)); guardarC(); compra(); return true; }
  if ((v = d("parte"))) { const [i, x] = v.parte.split(":"); const pl = cenaSel().platos[i]; pl.parte = +x; pl.aMano = true; guardarC(); compra(); return true; }
  if ((v = d("tandas"))) { const [i, x] = v.tandas.split(":"), p = cenaSel().platos[i]; p.tandas = Math.max(1, (p.tandas ?? 1) + +x); guardarC(); compra(); return true; }
  if ((v = d("quitar"))) { const c = cenaSel(), fin = borrado(cmp, guardarC, "Plato quitado de la cena"); c.platos.splice(+v.quitar, 1); repartir(c); guardarC(); compra(); fin(); return true; }
  if (d("copiar")) { navigator.clipboard?.writeText(textoCompra()).then(() => { const b = $("[data-copiar]"); if (b) b.textContent = "Copiada ✓"; }).catch(() => {}); return true; }
  if ((v = d("rp"))) { const x = rec($("#ing").dataset.id), base = C.racionesBase(x), n = escala[x.id] ?? (base ? Math.round(base) : 1);
    escala[x.id] = Math.max(1, Math.min(60, n + +v.rp)); if (base && escala[x.id] === base) delete escala[x.id]; if (!base && escala[x.id] === 1) delete escala[x.id]; $("#ing").innerHTML = ingHTML(x); return true; }
  if (d("acompra")) { const x = rec($("#ing").dataset.id), ab = cenaAbierta(); if (ab?.platos.some(p => p.id === x.id)) { cmp.sel = ab.id; guardarC(); location.hash = "#/compra"; return true; } const c = ab || nuevaCena(); cmp.sel = c.id; const ok = anadirPlato(c, x.id);
    if (escala[x.id] && C.porRaciones(x) && c.platos.length === 1) { c.comensales = escala[x.id]; c.platos[0].parte = 1; guardarC(); }
    $("#a-cmp-ok").innerHTML = (ok ? "Añadida. " : "Ya estaba. ") + `<a href="#/compra">Ver la cena →</a>`; return true; }
  return false;
}
// ── Técnica: catálogo por categorías; cada técnica tiene su ficha ──
let fNivel = "", qT = "", qV = "", gV = "";
const NIVEL = { base: "Básica", media: "Media", avanzada: "Avanzada" };
function tecnica(id) {
  const t = id && TEC.tecnicas.find(x => x.id === id);
  if (t) return fichaTec(t);
  const pasa = x => (!fNivel || x.nivel === fNivel) && (!qT || sinTilde([x.nombre, x.otros, x.que].join(" ")).includes(sinTilde(qT)));
  $("#main").innerHTML = `<div class="ret sec tec"><h1><i></i>Técnica</h1><p class="sub">${TEC.tecnicas.length} técnicas para aprender, de lo básico a lo fino. Cada una dice qué es, cómo se hace, el error típico y con qué receta practicarla.</p>
    <div class="tec-f"><input data-qt placeholder="Buscar una técnica…" value="${esc(qT)}" aria-label="Buscar técnica">${["", "base", "media", "avanzada"].map(n => `<button data-nivel="${n}" aria-pressed="${fNivel === n}">${n ? NIVEL[n] : "Todas"}</button>`).join("")}</div>
    <div id="tec-l" class="tec-l">${tecLista(pasa)}</div></div>`;
}
function tecLista(pasa) {
  const html = TEC.categorias.map(c => { const xs = TEC.tecnicas.filter(x => x.categoria === c && pasa(x)); if (!xs.length) return "";
    return `<section class="tcat"><h2>${esc(c)} <small>${xs.length}</small></h2><div class="tgr">${xs.map(x => `<a class="tj tt" href="#/tecnica/${x.id}"><small>${NIVEL[x.nivel] || ""}${((n) => n ? ` · ${n} receta${n > 1 ? "s" : ""}` : "")((x.practica || []).filter(rec).length)}</small><b>${esc(x.nombre)}</b>${x.otros ? `<span>${esc(x.otros)}</span>` : ""}</a>`).join("")}</div></section>`; }).join("");
  return html || `<p class="pie">Nada con ese nombre.</p>`;
}
function fichaTec(t) {
  const rs = (t.practica || []).map(rec).filter(Boolean);
  $("#main").innerHTML = `<article class="ret rec"><div class="cab"><div class="meta"><a href="#/tecnica">← Técnica</a><br>${esc(t.categoria)}<br>Dificultad: ${esc((NIVEL[t.nivel] || "").toLowerCase())}</div><h1>${esc(t.nombre)}</h1><p class="intro">${t.otros ? `<span class="otros">${esc(t.otros)}</span> ` : ""}${inl(t.que)}</p></div>
    <div class="ing"><h3>Practícala con</h3>${rs.length ? rs.map(r => `<a class="tj" href="#/recetas/${r.id}" style="margin-bottom:8px"><small>Receta</small><b>${esc(r.titulo)}</b></a>`).join("") : `<p class="pie">Ninguna receta la usa todavía.</p>`}${t.utensilio ? `<h3 style="margin-top:22px">Con</h3><p>${esc(t.utensilio)}</p>` : ""}<button class="tj a-cmp" data-tecapr="${t.id}"><small>Aprender</small><b>Quiero practicarla</b><span>Se apunta en Aprender, para anotar tus intentos</span></button><p class="a-ok" id="a-cmp-ok"></p></div>
    <div class="pas"><h3>Cómo se hace</h3><ol>${t.como.map((c, i) => `<li><b>${n2(i)}</b><div><p>${inl(c)}</p></div></li>`).join("")}</ol></div>
    ${t.clave ? `<div class="claves tj"><small>La clave</small><ul><li>${inl(t.clave)}</li></ul></div>` : ""}</article>`;
}
// ── Sous vide: buscar «lengua» y tener la temperatura, el tiempo y cómo acabarla ──
function vacio(id) {
  const pasa = x => (!gV || x.grupo === gV) && (!qV || sinTilde(x.nombre + " " + x.grupo).includes(sinTilde(qV)));
  const grupos = [...new Set(SV.entradas.map(x => x.grupo))];
  $("#main").innerHTML = `<div class="ret sec sv"><h1><i></i>Sous vide</h1><p class="sub">Temperatura, tiempo y acabado de ${SV.entradas.length} alimentos, con sus fuentes. Si las fuentes no coinciden, salen todas.</p>
    <div class="sv-b"><input data-qv placeholder="Lengua, presa, huevo, pulpo…" value="${esc(qV)}" aria-label="Buscar en la tabla">
      <div class="sv-g"><button data-gv="" aria-pressed="${!gV}">Todo</button>${grupos.map(g => `<button data-gv="${esc(g)}" aria-pressed="${gV === g}">${esc(g)}</button>`).join("")}</div></div>
    <div class="sv-t" id="sv-t">${svFilas(pasa, id)}</div>
    <aside class="sv-r"><a class="tj" href="#/calc/pasteurizar"><small>Calculadora</small><b>¿Cuánto para pasteurizar?</b><span>Por grosor y temperatura (tablas de Baldwin)</span></a><h3>Reglas que no se saltan</h3>${SV.reglas.map((r, i) => `<details class="tj regla"><summary><small>${n2(i)}</small><b>${esc(r.titulo || "")}</b></summary><span>${inl(r.texto || "")}</span></details>`).join("")}</aside></div>`;
  if (id) document.getElementById("sv-" + id)?.scrollIntoView({ block: "center" });
  hidratarFotos();
}
const svTmp = (x, p) => { const t = tiempoDe(p?.tiempo); return t && t.seg >= 60 ? `<button class="tmp" data-tmp="${t.seg}|${esc(x.nombre + " a " + nd(p.t) + " °C")}">Temporizador ${esc(t.txt)}</button>` : ""; };
function svFilas(pasa, abierto) {
  const xs = SV.entradas.filter(pasa);
  return xs.length ? xs.map(x => { const pts = x.punto || [], t0 = pts[0];
    return `<details class="svf" id="sv-${x.id}" ${x.id === abierto || xs.length === 1 ? "open" : ""}><summary><b class="nm">${esc(x.nombre)}<small>${esc(x.grupo)}</small></b>
      <span class="gr">${pts.length > 1 ? `${nd(Math.min(...pts.map(p => p.t)))}–${nd(Math.max(...pts.map(p => p.t)))}` : t0 ? nd(t0.t) : ""}<i>°C</i></span><span class="ti">${pts.length > 1 ? "según el punto" : esc(t0?.tiempo || "")}</span></summary>
      <div class="svd">${pts.length > 1 ? `<div class="pts">${pts.map((p, i) => `<div class="tj"><small>${esc(p.punto || "")}</small><b>${nd(p.t)} °C</b><span>${esc(p.tiempo)}</span>${svTmp(x, p)}${fotosPunto(x, i)}</div>`).join("")}</div>` : ""}
        ${pts.length === 1 ? svTmp(x, t0) + fotosPunto(x, 0) : ""}${x.antes ? `<p><b>Antes.</b> ${inl(x.antes)}</p>` : ""}${x.acabado ? `<p><b>Para acabar.</b> ${inl(x.acabado)}</p>` : ""}${x.nota ? `<p class="nota"><b>Ojo.</b> ${inl(x.nota)}</p>` : ""}
        ${x.fuentes?.length ? `<p class="fu">Fuentes: ${x.fuentes.map(f => { const m = String(f).match(/^(.*?):?\s*(https?:\/\/\S+)$/); return m ? `<a href="${esc(m[2])}" target="_blank" rel="noopener">${esc(m[1] || new URL(m[2]).hostname)}</a>` : esc(f); }).join(" · ")}</p>` : ""}</div></details>`; }).join("")
    : `<p class="pie">No está en la tabla. Prueba con otro nombre.</p>`;
}

// ── Mi cocina: lo tuyo (fermentos en marcha, despensa, utensilios). Se guarda en este navegador. ──
const KK = "n-cocina";
const leerCoc = () => { try { const o = JSON.parse(localStorage.getItem(KK)); if (o && typeof o === "object" && Array.isArray(o.fermentos)) return { ocultos: {}, ...o, fermentos: o.fermentos.filter(f => f && Array.isArray(f.pasos) && f.inicio), despensa: Array.isArray(o.despensa) ? o.despensa.filter(d => d && d.k) : [] }; } catch (e) {}
  return { fermentos: [], despensa: [], ocultos: {} }; };
const coc = leerCoc();
const guardarK = () => { try { localStorage.setItem(KK, JSON.stringify(coc)); window.nubeN?.marcar(KK); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };
const fechaC = ms => new Date(ms).toLocaleDateString("es-ES", { day: "numeric", month: "short" }) + " " + new Date(ms).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
// Aviso arriba en cada página: lo que toca hoy de los fermentos en marcha
function aviso() {
  const el = $("#aviso"); if (!el) return;
  const xs = coc.fermentos.flatMap(f => F.toca(f).map(o => ({ f, o })));
  if (!xs.length || document.body.dataset.s === "cocina") { el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = `<div class="ret"><b class="k">Hoy toca</b><div class="av-l">${xs.slice(0, 3).map(({ f, o }) => `<span class="av"><a href="#/cocina"><b>${esc(f.nombre)}</b> · ${esc(o.t)}</a><button data-hecho="${f.id}|${o.clave}" aria-label="Hecho">Hecho</button></span>`).join("")}${xs.length > 3 ? `<a class="mas" href="#/cocina">y ${xs.length - 3} más →</a>` : ""}</div></div>`;
}
function fermentoHTML(f) {
  const tq = F.toca(f), px = F.proximo(f), r = f.receta && rec(f.receta), pr = F.progreso(f);
  return `<article class="fer tj ${f.terminado ? "fin" : ""}"><div class="fer-c"><div><small>${f.terminado ? "Terminado" : "En marcha desde " + esc(fechaC(Date.parse(f.inicio)))}</small><b>${esc(f.nombre)}</b></div><button class="x" data-fquitar="${f.id}" aria-label="Quitar ${esc(f.nombre)}">×</button></div>
    <div class="barra-p"><i style="width:${Math.round(pr * 100)}%"></i></div>${f.terminado ? "" : (() => { const dia = Math.max(1, Math.ceil((Date.now() - Date.parse(f.inicio)) / 864e5)), de = Math.max(1, Math.ceil((f.fin || 24) / 24)); return `<p class="dia">${dia > de ? `Lleva ${dia} días (eran ${de})` : `Día ${dia} de ${de}`}</p>`; })()}
    ${tq.length ? `<ul class="tq">${tq.map(o => `<li><span>${esc(o.t)}<small>${o.repite ? "hoy" : F.cuandoTxt(o.cuando)}</small></span><button data-hecho="${f.id}|${o.clave}">Hecho</button></li>`).join("")}</ul>` : f.terminado ? "" : `<p class="nada">Hoy no toca nada.</p>`}
    ${px ? `<p class="px">Lo siguiente, ${esc(F.cuandoTxt(px.cuando))}: ${esc(px.t)}</p>` : ""}
    <div class="fer-p">${r ? `<a href="#/recetas/${r.id}">Ver la receta →</a>` : ""}${f.terminado ? "" : `<button data-fterminar="${f.id}">Terminar</button>`}</div></article>`;
}
function miCocina() {
  const des = coc.despensa, grupos = ["hay", "poco", "no"], NOM = { hay: "Hay", poco: "Queda poco", no: "Se acabó" };
  const vivos = coc.fermentos.filter(f => !f.terminado), hechos = coc.fermentos.filter(f => f.terminado);
  $("#main").innerHTML = `<div class="ret sec mc"><h1><i></i>Mi cocina</h1><p class="sub">Lo que tienes en marcha, tu despensa y los utensilios.</p>
    <section class="mc-f"><h2>En marcha <small>${vivos.length}</small></h2>
      <div class="fers">${vivos.map(fermentoHTML).join("") || `<p class="pie">Nada en marcha. Pon algo en marcha aquí debajo.</p>`}</div>
      <div class="empezar"><span class="k">Poner en marcha</span>${F.PLANTILLAS.map(p => `<button data-fnuevo="${p.id}">${esc(p.nombre)}</button>`).join("")}<label class="cuando">desde <input type="datetime-local" id="f-inicio" value="${new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16)}"></label></div>
      <div class="empezar otro"><span class="k">Otra cosa</span><input id="f-nombre" placeholder="Qué es: kimchi, lomo en sal…" aria-label="Nombre de lo que pones en marcha" maxlength="60"><label class="cuando">dura <input type="number" id="f-dias" value="7" min="1" max="730" inputmode="numeric" aria-label="Días que dura"> días</label><button data-fotro>Poner en marcha</button></div>
      <p class="pie">Los pasos y los tiempos salen de las recetas. También puedes poner en marcha una receta desde su página, con «+ Ponerla en marcha». Al entrar en la web, arriba te sale lo que toca hoy.</p>
      ${hechos.length ? `<details class="hechos"><summary>Terminados (${hechos.length})</summary><div class="fers">${hechos.map(fermentoHTML).join("")}</div></details>` : ""}</section>
    <section class="mc-d"><h2>Despensa <small>${des.filter(d => d.e !== "no").length}</small></h2>
      <div class="anadir">${pickHTML("desp")}</div>
      ${des.some(d => d.e !== "hay") ? `<p class="pie">Lo que está en «Queda poco» o «Se acabó» sale en la lista de la compra de tus cenas, en «Reponer de la despensa».</p>` : ""}
      ${des.length ? grupos.map(g => { const xs = des.filter(d => d.e === g); return xs.length ? `<h4>${NOM[g]}</h4><ul class="desp">${xs.map(d => `<li><span>${esc(d.n)}</span><span class="dst">${grupos.map(e => `<button data-dest="${esc(d.k)}|${e}" aria-pressed="${d.e === e}">${NOM[e]}</button>`).join("")}<button class="x" data-dquitar="${esc(d.k)}" aria-label="Quitar">×</button></span></li>`).join("")}</ul>` : ""; }).join("")
        : `<p class="pie">Vacía. Lo que pongas como «Hay» sale ya marcado como «lo tengo» en la lista de la compra de tus cenas.</p>`}
      ${frecuentes().length ? `<div class="sug"><span class="k">Lo que más usan las recetas</span>${frecuentes().map(n => `<button data-dsug="${esc(n)}">+ ${esc(n)}</button>`).join("")}</div>` : ""}</section>
    <section class="mc-u"><a class="tj" href="#/utensilios"><small>${utensilios.length} fichas</small><b>Utensilios</b><span>Cuchillos, piedras, morteros, hierro, brasa…</span></a></section></div>`;
}
// los ingredientes que más se repiten en tus recetas (para añadirlos a la despensa de un toque)
let _frec; function frecuentes() { if (!_frec) { const m = new Map(); // por clave de compra: «diente de ajo» y «dientes de ajo» cuentan juntos
    recetas.forEach(r => { const vistos = new Set(); r.ing.forEach(i => { const x = C.leerIng(i); if (x.entera) return; const n = x.nombre.split(/[,(—]/)[0].trim(), k = C.clave(n); if (!k || vistos.has(k) || n.length > 28 || /^agua\b/i.test(n)) return; vistos.add(k); const e = m.get(k) || { n, c: 0 }; e.c++; if (n.length < e.n.length) e.n = n; m.set(k, e); }); });
    _frec = [...m].filter(([, e]) => e.c >= 4).sort((a, b) => b[1].c - a[1].c).map(([k, e]) => ({ k, n: e.n.charAt(0).toUpperCase() + e.n.slice(1) })); }
  return _frec.filter(x => !enDespensa(x.k)).map(x => x.n).slice(0, 14); }
let _ing; function ingNombres() { if (_ing) return _ing; const m = new Map(); recetas.forEach(r => r.ing.forEach(i => { const x = C.leerIng(i); if (x.entera) return; const k = C.clave(x.nombre); if (k && !m.has(k) && x.nombre.length < 40) m.set(k, x.nombre.split(/[,(—]/)[0].trim()); })); return _ing = [...m.values()].sort((a, b) => a.localeCompare(b, "es")); }
function anadirDesp(nombre, enfocar) { nombre = nombre.trim(); if (!nombre) return; const k = C.clave(nombre); if (!k || coc.despensa.some(d => d.k === k)) return; coc.despensa.push({ k, n: nombre.charAt(0).toUpperCase() + nombre.slice(1), e: "hay" }); coc.despensa.sort((a, b) => a.n.localeCompare(b.n, "es")); guardarK(); miCocina(); if (enfocar) $('[data-pick="desp"] input')?.focus(); }
const enDespensa = k => coc.despensa.find(d => d.k === k);

// ── Calculadoras: una pregunta a la vez. A la izquierda, las preguntas agrupadas; a la derecha, una sola calculadora grande con la respuesta en una frase ──
const CALCS = [
  { k: "salmuera", g: "¿Cuánta sal?", t: "Salmuera", d: "Sal para un % de salmuera, o a qué % está la tuya" },
  { k: "equilibrio", g: "¿Cuánta sal?", t: "Salmuera de equilibrio", d: "Para encurtir y fermentar: no puede pasarse" },
  { k: "seco", g: "¿Cuánta sal?", t: "Sal en seco", d: "Un % del peso: lactofermentar, salar, koji" },
  { k: "cura", g: "¿Cuánta sal?", t: "Sal de cura", d: "Cuánto nitrito llevas" },
  { k: "pasteurizar", g: "¿Cuánto tiempo?", t: "Pasteurizar al vacío", d: "Tiempo según grosor y temperatura" },
  { k: "escalar", g: "¿Cuánto de cada cosa?", t: "Escalar por lo que tienes", d: "Tengo 300 g de pollo: ¿cuánto de lo demás?" },
  { k: "masa", g: "¿Cuánto de cada cosa?", t: "Masa de pan o pizza", d: "Harina, agua, sal y levadura por porcentajes" },
  { k: "molde", g: "¿Cuánto de cada cosa?", t: "Cambiar de molde", d: "Otro tamaño de molde o bandeja" },
  { k: "temperatura", g: "Convertir", t: "°C y °F", d: "Grados de un sistema al otro" },
  { k: "medidas", g: "Convertir", t: "Tazas, onzas, cucharadas", d: "Medidas americanas a ml y g" }
];
let calcK = "salmuera";
const campo = (k, et, v, u = "", ex = "") => `<label class="cf"><span>${et}</span><input data-c="${k}" type="number" inputmode="decimal" step="any" value="${v}" ${ex}>${u ? `<i>${u}</i>` : ""}</label>`;
const chips = (k, xs) => `<div class="cchips">${xs.map(([v, n]) => `<button data-cpre="${k}=${v}">${n}</button>`).join("")}</div>`;
const plegado = (t, html) => `<details class="cexp"><summary>${t}</summary>${html}</details>`;
const CALC_HTML = {
  salmuera: () => `${campo("agua", "Agua", 1000, "g")}${campo("pct", "Salmuera al", 5, "%")}${chips("pct", [[2, "2 %"], [3.5, "3,5 %"], [5, "5 %"], [8, "8 %"], [10, "10 %"]])}
    <div class="cmodo"><label><input type="radio" name="sm" data-c="modo" value="total" checked> % sobre el total (sal + agua)</label><label><input type="radio" name="sm" data-c="modo" value="agua"> % sobre el agua («50 g por litro»)</label></div>
    <div class="cres" id="cr"></div>${campo("tengo", "¿Ya echaste sal? Pon los gramos y verás a qué % está", "", "g")}<p class="cinv" id="cr2"></p>
    ${plegado("Cómo se calcula", `<p>Sobre el total: sal = agua × % ÷ (100 − %). Sobre el agua: sal = agua × %. La diferencia es pequeña al 2 % y grande al 10 %: mira cómo lo cuenta tu receta. Hacia el 26 % el agua ya no admite más sal: es salmuera saturada.</p>`)}`,
  equilibrio: () => `${campo("ali", "Alimento", 500, "g")}${campo("agua", "Agua", 500, "g")}${campo("pct", "Sal al", 2, "%")}${chips("pct", [[2, "2 %"], [2.5, "2,5 %"], [3, "3 %"], [3.5, "3,5 %"]])}<div class="cres" id="cr"></div>
    ${plegado("Cómo funciona", `<p>La sal se reparte entre el alimento y el agua hasta que todo queda al mismo %. Se calcula sobre el peso de los dos juntos, así que nunca puede quedar más salado de lo que pones. Pesa el tarro lleno (sin la tapa y descontando el tarro) para no adivinar el agua.</p>`)}`,
  seco: () => `${campo("peso", "Peso", 1000, "g")}${campo("pct", "Sal al", 2, "%")}${chips("pct", [[1, "1 %"], [1.5, "1,5 %"], [2, "2 %"], [3, "3 %"]])}<div class="cres" id="cr"></div>
    ${plegado("Para qué", `<p>Lactofermentar en seco, salar con antelación, nuka o koji: el % que diga tu receta, sobre el peso del alimento. Es para sal común, nunca para sal de cura.</p>`)}`,
  cura: () => `${campo("carne", "Carne", 2000, "g")}${campo("agua", "Agua de la salmuera", 0, "g")}${campo("cura", "Sal de cura", 5, "g")}${campo("pct", "Nitrito según la etiqueta", 6.25, "%")}${chips("pct", [[6.25, "n.º 1 · 6,25 %"], [0.6, "nitrificada UE · 0,6 %"]])}<div class="cres" id="cr"></div>
    <p class="cav">Esto solo hace la cuenta. La dosis tiene que salir de una receta fiable. Mira <a href="#/tecnica/curado-nitrito">Curar con nitrito</a>.</p>
    ${plegado("Lo que conviene saber", `<p>La n.º 1 (Prague Powder) lleva un 6,25 % de nitrito sódico; la sal nitrificada europea, mucho menos (lo habitual, un 0,4–0,6 %): no se cambian una por otra en la misma cantidad. Mira la etiqueta; la sal rosa del Himalaya no lleva nitrito. La referencia de la UE (Reglamento 2023/2108, para la industria) son 80 mg/kg añadidos <b>como ion nitrito</b>. Con agua, la cifra es lo que habría por kilo si todo se igualara, no lo que acaba en la carne (la salmuera se tira).</p>`)}`,
  pasteurizar: () => `<label class="cf"><span>Qué</span><select data-c="tipo"><option value="carne">Carne (vacuno, cerdo, cordero)</option><option value="aves">Aves</option><option value="pescado-magro">Pescado magro</option><option value="pescado-graso">Pescado graso</option></select></label>
    ${campo("mm", "Grosor (lo más gordo)", 25, "mm", 'min="5" max="70" step="5"')}${chips("mm", [[10, "1 cm"], [25, "2,5 cm"], [40, "4 cm"], [50, "5 cm"]])}<label class="cf"><span>Baño a</span><select data-c="t"></select><i>°C</i></label><div class="cres" id="cr"></div>
    ${plegado("Condiciones de la tabla", `<p>Tablas de Baldwin para reducir <i>Listeria</i> (y <i>Salmonella</i> en aves; <i>Salmonella</i> y <i>E. coli</i> en carne) a niveles seguros, desde nevera (5 °C), nunca desde congelado; bolsa sumergida y sin solapar; grosor = la parte más gruesa. Pescado: solo de aleta, no marisco. Si la carne va en adobo ácido, el tiempo puede tener que doblarse. Pasteurizar no esteriliza: si no se come ya, enfría en agua con hielo y guarda por debajo de 3 °C un máximo de 3–4 semanas. Ver <a href="#/vacio">Sous vide</a>.</p>`)}`,
  escalar: () => `<div class="cf"><span>Receta</span>${pickHTML("calc", calcRec ? rec(calcRec)?.titulo : "")}</div><label class="cf"><span>Ingrediente</span><select data-c="ing"></select></label>${campo("tengo", "Tengo", "", '<b id="cx-u"></b>')}<div class="cres" id="cr"></div>`,
  masa: () => `${campo("n", "Piezas (bolas, panes)", 4)}${campo("peso", "Peso de cada una", 250, "g")}${campo("h", "Hidratación", 65, "% de la harina")}${chips("h", [[60, "60 %"], [65, "65 %"], [70, "70 %"], [75, "75 %"], [80, "80 %"]])}${campo("sal", "Sal", 2.5, "% de la harina")}${campo("lev", "Levadura", 0.3, "% de la harina")}
    <div class="cres" id="cr"></div>${plegado("Cómo se cuenta", `<p>En panadería todo va en % de la harina (la harina es el 100 %). Masa total = harina × (100 + agua % + sal % + levadura %) ÷ 100. Pon los % de tu receta: los de aquí son solo para empezar. Con masa madre, cuenta su harina y su agua dentro de las totales.</p>`)}`,
  molde: () => `<div class="cmol"><div><h4>El de la receta</h4><label class="cf"><span>Forma</span><select data-c="f1"><option value="r">Redondo</option><option value="c">Rectangular</option></select></label>${campo("a1", "Diámetro o largo", 22, "cm")}${campo("b1", "Ancho (si es rectangular)", 22, "cm")}</div>
    <div><h4>El tuyo</h4><label class="cf"><span>Forma</span><select data-c="f2"><option value="r">Redondo</option><option value="c" selected>Rectangular</option></select></label>${campo("a2", "Diámetro o largo", 30, "cm")}${campo("b2", "Ancho (si es rectangular)", 20, "cm")}</div></div><div class="cres" id="cr"></div>
    ${plegado("Cómo se calcula", `<p>Por la superficie del fondo, para que quede del mismo grosor: redondo = π × radio²; rectangular = largo × ancho. El tiempo de horno cambia poco si el grosor es el mismo; si queda más gordo, más tiempo y algo menos de temperatura.</p>`)}`,
  temperatura: () => `${campo("c", "Celsius", 63, "°C")}${campo("f", "Fahrenheit", "", "°F")}${chips("c", [[54, "54 °C"], [63, "63 °C"], [100, "100 °C"], [180, "180 °C"], [220, "220 °C"]])}<div class="cres" id="cr"></div>`,
  medidas: () => `${campo("n", "Cantidad", 1)}<label class="cf"><span>De</span><select data-c="u">${Object.entries(MEDIDAS).map(([k, m]) => `<option value="${k}">${m.n}</option>`).join("")}</select></label><div class="cres" id="cr"></div>
    ${plegado("De dónde salen", `<p>Medidas americanas: taza 236,6 ml, onza líquida 29,57 ml, cucharada 14,79 ml, cucharadita 4,93 ml; onza 28,35 g y libra 453,6 g. Una cucharada española de medir son 15 ml. El peso de una cucharada o una taza depende de qué sea: harina 120 g la taza, azúcar 198 g la taza, sal fina de mesa 18 g la cucharada, Diamond Crystal 8 g, Morton kosher 16 g, según la <a href="https://www.kingarthurbaking.com/learn/ingredient-weight-chart" target="_blank" rel="noopener">tabla de King Arthur</a>.</p>`)}`
};
const MEDIDAS = { taza: { n: "Taza (EE. UU.)", ml: 236.59 }, cs: { n: "Cucharada", ml: 14.79 }, cc: { n: "Cucharadita", ml: 4.93 }, floz: { n: "Onza líquida (fl oz)", ml: 29.57 }, ml: { n: "Mililitros", ml: 1 }, oz: { n: "Onza (peso)", g: 28.35 }, lb: { n: "Libra", g: 453.59 }, g: { n: "Gramos", g: 1 } };
const POR_TAZA = [["Agua", 236.6], ["Harina de trigo", 120], ["Azúcar blanco", 198]], POR_CS = [["Agua", 14.8], ["Sal fina de mesa", 18], ["Sal Morton kosher", 16], ["Sal Diamond Crystal", 8]];
let calcRec = "";
function calculadoras(k) {
  if (CALCS.some(c => c.k === k)) calcK = k; const c = CALCS.find(c => c.k === calcK), gs = [...new Set(CALCS.map(c => c.g))];
  $("#main").innerHTML = `<div class="ret sec calcs"><h1><i></i>Calculadoras</h1><p class="sub">Elige qué quieres saber. Cambia cualquier número y la respuesta se rehace sola.</p>
    <nav class="cnav" aria-label="Calculadoras">${gs.map(g => `<h4>${g}</h4>${CALCS.filter(x => x.g === g).map(x => `<a href="#/calc/${x.k}" ${x.k === calcK ? 'aria-current="true"' : ""}><b>${x.t}</b><small>${x.d}</small></a>`).join("")}`).join("")}</nav>
    <section class="cbox" data-calc="${c.k}"><small class="cg">${c.g}</small><h2>${c.t}</h2><p class="cd">${c.d}</p>${CALC_HTML[c.k]()}</section></div>`;
  calcTodo("ini");
  if (matchMedia("(max-width:820px)").matches) $(".cnav [aria-current]")?.scrollIntoView({ inline: "center", block: "nearest" });
}
const num1 = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("es-ES");
const v = sel => parseFloat(($(sel)?.value || "").replace(",", ".")) || 0;
const cv = k => v(`[data-c="${k}"]`);
const frac = s => { const m = String(s).match(/(\d+)?\s*([½¼¾])?\s*(h|min)/); if (!m) return 0; const n = (+m[1] || 0) + ({ "½": .5, "¼": .25, "¾": .75 }[m[2]] || 0); return Math.round(n * (m[3] === "h" ? 3600 : 60)); };
function calcTodo(origen) {
  const R = $("#cr"); if (!R) return; const k = calcK;
  if (k === "salmuera") { const a = cv("agua"), p = cv("pct"), sobreAgua = $('[data-c="modo"]:checked')?.value === "agua";
    const sal = sobreAgua ? a * p / 100 : a * p / (100 - p);
    R.innerHTML = (sobreAgua ? p > 36 : p > 26.4) ? `<p class="frase">Pasa del ${sobreAgua ? "36 % sobre el agua" : "26 %"}: el agua no disuelve tanta sal. La saturada son unos <b>${num1(a * 0.36, 0)} g</b> de sal en ${num1(a, 0)} g de agua.</p>`
      : p > 0 && p < 100 && a > 0 ? `<p class="frase">Echa <b>${num1(sal)} g de sal</b> en ${num1(a, 0)} g de agua.</p><p class="cmas">Salmuera al ${num1(p)} % ${sobreAgua ? "sobre el agua" : "del total"} · ${num1(a + sal, 0)} g en total${!sobreAgua ? ` · ${num1(a * p / 100)} g si tu receta lo cuenta sobre el agua` : ""}</p>` : "";
    const t = cv("tengo"); $("#cr2").innerHTML = t > 0 && a > 0 && t / a > 0.36 ? `Con ${num1(t)} g en ${num1(a, 0)} g de agua no se disuelve toda: el agua admite unos ${num1(a * 0.36, 0)} g y queda saturada, hacia el 26 %.` : t > 0 && a > 0 ? `Con ${num1(t)} g en ${num1(a, 0)} g de agua está al <b>${num1(t / (a + t) * 100, 2)} %</b> del total (${num1(t / a * 100, 2)} % sobre el agua).` : ""; }
  if (k === "equilibrio") { const s = (cv("ali") + cv("agua")) * cv("pct") / 100; R.innerHTML = s > 0 && cv("ali") > 0 && cv("agua") >= 0 && cv("pct") > 0 ? `<p class="frase">Echa <b>${num1(s)} g de sal</b>.</p><p class="cmas">${num1(cv("ali"), 0)} g de alimento + ${num1(cv("agua"), 0)} g de agua = ${num1(cv("ali") + cv("agua"), 0)} g, todo al ${num1(cv("pct"))} %.</p>` : ""; }
  if (k === "seco") { const s = cv("peso") * cv("pct") / 100; R.innerHTML = cv("peso") > 0 && cv("pct") > 0 ? `<p class="frase">Echa <b>${num1(s)} g de sal</b> a ${num1(cv("peso"), 0)} g.</p>` : ""; }
  if (k === "cura") { const tot = (cv("carne") + cv("agua")) / 1000, mg = cv("cura") * cv("pct") * 10;
    R.innerHTML = cv("carne") > 0 && cv("agua") >= 0 && cv("cura") > 0 && cv("pct") > 0 ? `<p class="frase">Llevas <b>${num1(mg / tot * 46 / 69, 0)} mg/kg</b> de nitrito (como ion nitrito, lo que compara la UE).</p><p class="cmas">${num1(mg / tot, 0)} mg/kg como nitrito sódico · ${num1(mg, 0)} mg de nitrito sódico en total · referencia UE, en general: 80 mg/kg añadidos.</p>` : ""; }
  if (k === "pasteurizar") { const T = BALDWIN[$('[data-c="tipo"]').value], ts = $('[data-c="t"]');
    if (origen !== "t") { const prev = +ts.value; ts.innerHTML = T.temps.map(t => `<option value="${t}" ${t === (T.temps.includes(prev) ? prev : T.temps.includes(60) ? 60 : T.temps[0]) ? "selected" : ""}>${t}</option>`).join(""); }
    const g = cv("mm"), mm = Math.max(5, Math.ceil(g / 5) * 5), i = T.temps.indexOf(+ts.value), x = g > 0 && g <= 70 && T.filas[mm]?.[i];
    R.innerHTML = x ? `<p class="frase">Déjalo <b>${esc(x)}</b> en total a ${ts.value} °C.</p><p class="cmas">Para ${mm} mm${mm !== g ? " (redondeado hacia arriba)" : ""}, contando desde que lo metes frío.</p>${tmpBtn(frac(x), "Pasteurizar " + mm + " mm a " + ts.value + " °C")}` : `<p class="cmas">${g > 70 ? "Fuera de la tabla: llega hasta 70 mm. Más grueso, no hay tiempo fiable aquí." : "Escribe el grosor en mm."}</p>`; }
  if (k === "temperatura") { const vacio = $(`[data-c="${origen === "f" ? "f" : "c"}"]`).value.trim() === ""; if (vacio && origen !== "ini") { $(`[data-c="${origen === "f" ? "c" : "f"}"]`).value = ""; R.innerHTML = ""; return; } if (origen === "f") $('[data-c="c"]').value = (Math.round((cv("f") - 32) * 5 / 9 * 10) / 10); else $('[data-c="f"]').value = (Math.round((cv("c") * 9 / 5 + 32) * 10) / 10);
    R.innerHTML = `<p class="frase"><b>${num1(cv("c"))} °C</b> = <b>${num1(cv("f"))} °F</b></p>`; }
  if (k === "masa") { const n = cv("n"), p = cv("peso"), tot = 100 + cv("h") + cv("sal") + cv("lev"), har = n * p * 100 / tot;
    R.innerHTML = n > 0 && p > 0 && cv("h") >= 0 && cv("sal") >= 0 && cv("lev") >= 0 ? `<p class="frase"><b>${num1(har, 0)} g de harina</b> y <b>${num1(har * cv("h") / 100, 0)} g de agua</b>.</p><table class="ctab"><tr><td>Harina</td><td>100 %</td><td>${num1(har, 0)} g</td></tr><tr><td>Agua</td><td>${num1(cv("h"))} %</td><td>${num1(har * cv("h") / 100, 0)} g</td></tr><tr><td>Sal</td><td>${num1(cv("sal"))} %</td><td>${num1(har * cv("sal") / 100)} g</td></tr><tr><td>Levadura</td><td>${num1(cv("lev"), 2)} %</td><td>${num1(har * cv("lev") / 100)} g</td></tr><tr><th>Masa</th><th>${num1(tot)} %</th><th>${num1(n * p, 0)} g</th></tr></table>` : ""; }
  if (k === "molde") { const ar = (f, a, b) => f === "r" ? Math.PI * (a / 2) ** 2 : a * b, pos = (f, a, b) => a > 0 && (f === "r" || b > 0), f1 = $('[data-c="f1"]').value, f2 = $('[data-c="f2"]').value, s1 = pos(f1, cv("a1"), cv("b1")) ? ar(f1, cv("a1"), cv("b1")) : 0, s2 = pos(f2, cv("a2"), cv("b2")) ? ar(f2, cv("a2"), cv("b2")) : 0;
    document.querySelectorAll('[data-c="b1"],[data-c="b2"]').forEach(x => x.closest("label").hidden = $(`[data-c="f${x.dataset.c.slice(1)}"]`).value === "r");
    R.innerHTML = s1 > 0 && s2 > 0 ? `<p class="frase">Multiplica la receta: <b>×${num1(s2 / s1, 2)}</b>.</p><p class="cmas">El de la receta: ${num1(s1, 0)} cm² · el tuyo: ${num1(s2, 0)} cm². Con «Escalar por lo que tienes» o el +/− de cada receta lo recalculas todo.</p>` : ""; }
  if (k === "medidas") { const n = cv("n"), m = MEDIDAS[$('[data-c="u"]').value];
    R.innerHTML = n > 0 && m.g === 1 ? `<p class="frase"><b>${num1(n)} g</b> = ${num1(n / 28.35, 2)} oz = ${num1(n / 453.59, 3)} lb</p>` : n > 0 ? (m.ml ? `${m.ml === 1 ? `<p class="frase">Con <b>${num1(n)} ml</b>:</p>` : `<p class="frase">${num1(n, 2)} × ${m.n} = <b>${num1(n * m.ml)} ml</b></p>`}<table class="ctab">${POR_TAZA.map(([q, g]) => `<tr><td>${q}</td><td>${num1(n * m.ml / 236.59 * g)} g</td></tr>`).join("")}${POR_CS.slice(1).map(([q, g]) => `<tr><td>${q}</td><td>${num1(n * m.ml / 14.79 * g)} g</td></tr>`).join("")}</table><p class="cmas">Lo que pesa depende de qué sea: arriba, lo de las tablas de King Arthur.</p>`
      : `<p class="frase">${num1(n, 2)} × ${m.n} = <b>${num1(n * m.g)} g</b></p>`) : ""; }
  if (k === "escalar") { const r = rec(calcRec), si = $('[data-c="ing"]');
    if (origen === "ini" || origen === "rec") si.innerHTML = r ? r.ing.map((i, k) => ({ i, k, c: C.leerIng(i) })).filter(x => x.c.cant).map(x => `<option value="${x.k}">${esc(x.c.nombre.split(/[,(—]/)[0])} — ${esc(C.fmt(x.c.cant))}</option>`).join("") : "";
    const ing = r && r.ing[+si.value], c = ing && C.leerIng(ing).cant; $("#cx-u").textContent = c ? (c.u === "×" ? "piezas" : c.u === "cs" ? "cucharadas" : c.u === "cc" ? "cucharaditas" : c.u) : "";
    const t = cv("tengo"), f = c && t ? t / ((c.a + c.b) / 2) : 0;
    R.innerHTML = f ? `<p class="frase">Haz la receta <b>×${num1(f, 2)}</b>.</p><ul class="cing">${r.ing.map(i => { const y = C.leerIng(i); return `<li><b>${y.cant ? esc(C.fmt(y.cant, f)) : "—"}</b> ${esc(y.nombre)}</li>`; }).join("")}</ul>` : `<p class="cmas">${r ? "Elige el ingrediente y di cuánto tienes." : "Busca la receta arriba."}</p>`; }
}
// botón para poner un temporizador con el resultado (pasteurizar)
const tmpBtn = (seg, nombre) => seg ? `<button class="tj ctmp" data-tmp="${seg}|${esc(nombre)}"><small>Temporizador</small><b>Empezar ${durTxt(seg)}</b></button>` : "";
// el título de la pestaña dice dónde estás (para el historial, los marcadores y los lectores de pantalla)
function ruta() { ruta0(); const s = document.body.dataset.s, h = s === "notas" ? "" : $("#main h1")?.innerText.replace(/\s+/g, " ").trim(), n = SEC.find(x => x[0] === (s === "utensilios" ? "cocina" : s))?.[1] || "";
  document.title = [h && h !== n ? h : "", s === "utensilios" && h !== "Utensilios" ? "Utensilios" : n, "Cocina"].filter(Boolean).join(" · "); }
const deco = t => { try { return decodeURIComponent(t); } catch (e) { return t; } };
function ruta0() {
  // enlace que crea una cena ya montada: #/nueva-cena?n=Nombre&c=4&f=2026-12-19&h=21:30&p=receta-1,receta-2
  // (lo usa quien prepara recetas desde fuera; abrirlo dos veces no la duplica)
  const mN = location.hash.match(/^#\/nueva-cena\?(.*)$/);
  if (mN) { const q = new URLSearchParams(mN[1]); let c = cmp.cenas.find(x => x.desde === mN[1]);
    const validos = (q.get("p") || "").split(",").map(x => x.trim().split(":")[0]).filter(id => rec(id));
    if (!c && !validos.length) { history.replaceState(null, "", "#/compra"); setTimeout(() => avisoBreve("El enlace no trae ninguna receta de esta web."), 300); }
    else if (!c) { c = nuevaCena((q.get("n") || "Cena nueva").slice(0, 80)); c.desde = mN[1];
      const n = parseInt(q.get("c"), 10); if (n > 0 && n < 100) c.comensales = n;
      if (/^\d{4}-\d\d-\d\d$/.test(q.get("f") || "") && !isNaN(Date.parse(q.get("f") + "T12:00"))) c.fecha = q.get("f"); if (/^([01]\d|2[0-3]):[0-5]\d$/.test(q.get("h") || "")) c.hora = q.get("h");
      // cada plato puede llevar «:parte» (de ración por persona: 1, 0.5, 1/4…); sin ella, se reparte solo
      const ps = (q.get("p") || "").split(",").map(x => x.trim()).filter(Boolean).map(x => { const [id, f] = x.split(":"), [n, d] = (f || "").split("/").map(Number); return { id, parte: f ? (d ? n / d : n) : null }; }).filter((o, i, a) => a.findIndex(x => x.id === o.id) === i);
      const malos = ps.filter(o => !anadirPlato(c, o.id)).map(o => o.id);
      ps.forEach(o => { const pl = c.platos.find(x => x.id === o.id); if (pl && pl.parte != null && o.parte > 0 && o.parte <= 4) { pl.parte = o.parte; pl.aMano = true; } }); repartir(c);
      guardarC(); setTimeout(() => avisoBreve(`Cena «${c.nombre}» creada con ${c.platos.length} ${c.platos.length === 1 ? "plato" : "platos"}.${malos.length ? ` No ${malos.length === 1 ? "está la receta" : "están las recetas"} «${malos.join("», «")}».` : ""}`), 300); }
    if (c) { cmp.sel = c.id; guardarC(); history.replaceState(null, "", "#/compra"); } }
  let [s0, id] = deco(location.hash.slice(2)).split("/");
  if (s0 === "quiero") s0 = "aprender"; // Quiero se unió a Aprender: los enlaces viejos siguen funcionando
  if (s0 === "cenas") s0 = "compra";
  if (s0 !== "lista" && lv) { lv.parar?.(); lv = null; }
  if (s0 === "lista" && id) { document.body.dataset.s = "compra"; cab("compra"); aviso(); if (ck) cerrarCk(); if (notas) { notas.destruir(); notas = null; } return listaVivo(id); }
  const s = RUTAS.includes(s0) ? s0 : "notas";
  document.body.dataset.s = s; cab(s); aviso(); if (ck) cerrarCk();
  if (s !== "notas" && notas) { notas.destruir(); notas = null; }
  if (s === "notas") return pintarNotas(id);
  const x = id && todas.find(t => t.s === s && t.id === id);
  if (x) return receta(x);
  if (s === "aprender" && id === "itinerarios") return itinerarios(deco(location.hash.slice(2)).split("/")[2]);
  if (s === "aprender") return seccion();
  if (s === "compra") return compra();
  if (s === "cocina") return miCocina();
  if (s === "calc") return calculadoras(id);
  if (s === "tecnica") return tecnica(id);
  if (s === "vacio") return vacio(id);
  indice(s);
}
// lo que se puede encontrar con el buscador de arriba (⌘K)
const COL = { notas: "var(--amarillo)", recetas: "var(--rojo)", aprender: "var(--verde)", tecnica: "var(--azul)", vacio: "var(--turquesa)", calc: "var(--naranja)", compra: "var(--violeta)", cocina: "var(--tinta)" };
const paleta = montarPaleta({
  orden: ["Acciones", "Secciones", "Recetas", "Técnica", "Sous vide", "Calculadoras", "Cenas", "Lienzos", "Utensilios"],
  fuente: () => [
    { g: "Acciones", t: "Cena nueva", s: "Cenas", c: COL.compra, inicio: true, k: "crear planificar", run: () => { nuevaCena(); location.hash = "#/compra"; ruta(); $(".cn-nom")?.select(); } },
    { g: "Acciones", t: "Lienzo nuevo", s: "Notas", c: COL.notas, inicio: true, k: "crear nota", run: () => { location.hash = "#/notas/" + nuevoLienzo(); } },
    ...(cenaSel()?.platos.some(p => !p.otro) ? [{ g: "Acciones", t: `Cocinar «${cenaSel().nombre}»`, s: "Modo cocinar", c: COL.compra, inicio: true, run: cocinarCena }] : []),
    ...SEC.map(([k, n]) => ({ g: "Secciones", t: n, c: COL[k], ir: "#/" + k, inicio: true })),
    ...recetas.map(r => ({ g: "Recetas", t: r.titulo, s: [r.pais, esFav(r.id) ? "★" : ""].filter(Boolean).join(" · "), k: r.sub + " " + (r.tipo || "") + " " + r.ing.map(i => i.txt).join(" ").slice(0, 300), c: COL.recetas, ir: "#/recetas/" + r.id, extra: paraCena(r) ? { txt: "+ A la cena", run: () => { anadirPlato(cenaSel(), r.id); location.hash = "#/compra"; } } : null })),
    ...TEC.tecnicas.map(t => ({ g: "Técnica", t: t.nombre, s: t.categoria, k: t.otros, c: COL.tecnica, ir: "#/tecnica/" + t.id })),
    ...SV.entradas.map(x => ({ g: "Sous vide", t: x.nombre, s: x.grupo + (x.punto?.[0] ? " · " + nd(x.punto[0].t) + " °C" : ""), c: COL.vacio, ir: "#/vacio/" + x.id })),
    ...CALCS.map(x => ({ g: "Calculadoras", t: x.t, s: x.d, c: COL.calc, ir: "#/calc/" + x.k, k: x.g })),
    ...cmp.cenas.map(x => ({ g: "Cenas", t: x.nombre, s: x.fecha ? fechaCorta(x.fecha) : "", c: COL.compra, run: () => { cmp.sel = x.id; guardarC(); location.hash = "#/compra"; ruta(); } })),
    ...lienzos().map(l => ({ g: "Lienzos", t: l.nombre, c: COL.notas, ir: "#/notas/" + l.id })),
    ...utensilios.map(u => ({ g: "Utensilios", t: u.titulo, c: COL.cocina, ir: "#/utensilios/" + u.id }))],
  dinamicas: q => { const xs = [], ts = (q.match(RE_TIEMPOS) || []).map(tiempoDe).filter(Boolean); let t = tiempoDe(q) || (/^\d+$/.test(q) ? tiempoDe(q + " min") : null);
    if (ts.length === 2 && ts[0].seg > ts[1].seg) t = { seg: ts[0].seg + ts[1].seg }; // «1 h 30 min»
    if (t && t.seg >= 10) xs.push({ g: "Acciones", t: `Temporizador de ${durTxt(t.seg)}`, s: "Empieza ya", c: COL.calc, run: () => nuevoReloj("Temporizador", t.seg) });
    if (q.length > 2) xs.push({ g: "Más", fin: true, t: `Ver las recetas con «${q}»`, s: "Índice A–Z", c: COL.recetas, run: () => { q0(q); } });
    if (q.length > 2 && !/^\d/.test(q)) xs.push({ g: "Más", fin: true, t: `Añadir «${q}» a la despensa`, s: "Mi cocina", c: COL.cocina, run: () => { location.hash = "#/cocina"; ruta(); anadirDesp(q); } });
    return xs; }
});
function q0(t) { q = t; location.hash = "#/recetas"; if (location.hash === "#/recetas") indice("recetas"); }
document.addEventListener("pointerover", e => { const a = e.target.closest("[data-f]"); if (a) ficha(todas.find(t => t.s + "/" + t.id === a.dataset.f)); });
function extrasClic(e) { const d = k => e.target.closest(`[data-${k}]`)?.dataset; let v;
  if (d("buscar")) { paleta.abrir(); return true; }
  if (d("qfuera")) { q = ""; indice(location.hash.includes("utensilios") ? "utensilios" : "recetas"); return true; }
  if (lvClic(e) || svClic(e)) return true;
  if (d("cdirecto")) { enDirecto(); return true; }
  if (d("ckvoz")) { voz ? vozOff() : vozOn(); return true; }
  if ((v = d("tmp"))) { e.stopPropagation(); const [seg, ...n] = v.tmp.split("|"); nuevoReloj(n.join("|"), +seg); const b = e.target.closest("[data-tmp]"); b.classList.add("puesto"); setTimeout(() => b.classList.remove("puesto"), 900); return true; }
  if ((v = d("cocinar"))) { cocinar([v.cocinar]); return true; }
  if (d("ckfuera")) { cerrarCk(); return true; }
  if ((v = d("ckpaso"))) { ck.n = Math.max(0, Math.min(rec(ck.ids[ck.r]).pasos.length - 1, ck.n + +v.ckpaso)); pintarCk(); return true; }
  if ((v = d("ckr"))) { ck.r = +v.ckr; ck.n = 0; pintarCk(); return true; }
  if ((v = d("ckn"))) { ck.n = +v.ckn; pintarCk(); return true; }
  if ((v = d("ingk"))) { const [id, k] = v.ingk.split("|"), m = marcasDe(id); m.ing.has(+k) ? m.ing.delete(+k) : m.ing.add(+k); document.querySelectorAll(`[data-ingk="${id}|${k}"]`).forEach(li => li.classList.toggle("ok", m.ing.has(+k))); return true; }
  if ((v = d("pasoh")) && !e.target.closest("a,button")) { const id = $("#ing")?.dataset.id || location.hash.split("/")[2], m = marcasDe(id), i = +v.pasoh; m.pas.has(i) ? m.pas.delete(i) : m.pas.add(i); e.target.closest("[data-pasoh]").classList.toggle("ok", m.pas.has(i)); return true; }
  if ((v = d("fav"))) { const id = v.fav; mis.fav = esFav(id) ? mis.fav.filter(x => x !== id) : [...mis.fav, id]; guardarM(); const b = e.target.closest("[data-fav]"); b.setAttribute("aria-pressed", esFav(id)); b.textContent = esFav(id) ? "★ Favorita" : "☆ Favorita"; return true; }
  if ((v = d("aaprender")) || (v = d("tecapr"))) { const r = v.aaprender ? rec(v.aaprender) : null, t = v.tecapr && TEC.tecnicas.find(x => x.id === v.tecapr);
    const nuevo = anadirAprender(r ? r.titulo : t.nombre, r ? r.id : (t.practica || []).find(rec) || ""); $("#a-cmp-ok").innerHTML = (nuevo ? "Apuntada. " : "Ya estaba. ") + `<a href="#/aprender">Ver Aprender →</a>`; return true; }
  if ((v = d("cvalorar"))) { cmp.sel = v.cvalorar; const c = cenaSel(); c.hecha = true; guardarC(); compra(); $(".memo")?.scrollIntoView({ block: "center" }); return true; }
  if (d("ccocinar")) { cocinarCena(); return true; }
  if (d("crepetir")) { const c = cenaSel(), n = { id: Date.now().toString(36), nombre: c.nombre.replace(/ \(ejemplo\)$/, ""), comensales: c.comensales, aporto: c.aporto, hora: c.hora, tengo: [], platos: c.platos.map(p => { const { hecho, val, sobro, ...r } = p; return structuredClone(r); }) };
    cmp.cenas.unshift(n); cmp.sel = n.id; guardarC(); compra(); $("[data-cfecha]")?.focus(); return true; }
  if (d("irlista")) { $("#lista-c")?.scrollIntoView({ behavior: "smooth" }); return true; }
  if (d("cics")) { icsCena(cenaSel()); return true; }
  if (d("compartir")) { navigator.share({ title: cenaSel().nombre, text: textoCompra() }).catch(() => {}); return true; }
  if ((v = d("dsug"))) { anadirDesp(v.dsug); return true; }
  if ((v = d("cpre"))) { const [k, x] = v.cpre.split("="), i = $(`[data-c="${k}"]`); if (i) { i.value = x; calcTodo(k); } return true; }
  if (itClic(e)) return true;
  return aprenderClic(e);
}
document.addEventListener("click", e => {
  const l = e.target.closest("[data-l]"); if (l) { e.preventDefault(); document.getElementById("l-" + l.dataset.l)?.scrollIntoView({ behavior: "smooth" }); }
  const z = e.target.closest("[data-fz]"); if (z) { const k = z.dataset.fz; fil.has(k) ? fil.delete(k) : fil.add(k); return indice("recetas"); }
  if (e.target.closest("[data-fz-limpiar]")) { fil.clear(); return indice("recetas"); }
  if (e.target.closest("[data-fz-abrir]")) { filAbierto = !filAbierto; const c = $("#filtros"); c.classList.toggle("plegado", !filAbierto); c.querySelector(".fil-t").setAttribute("aria-expanded", filAbierto); return; }
  if (e.target.id === "nuevo") location.hash = "#/notas/" + nuevoLienzo();
  if (extrasClic(e)) return;
  if (compraClic(e)) return;
  const bz = e.target.closest("[data-borrar]"); if (bz) { porBorrar = bz.dataset.borrar; return lista(notas?.activo()); }
  if (e.target.closest("[data-borrar-no]")) { porBorrar = null; return lista(notas?.activo()); }
  const si = e.target.closest("[data-borrar-si]");
  if (si) { porBorrar = null; const queda = borrarLienzo(si.dataset.borrarSi); if (notas) { notas.destruir(); notas = null; } history.replaceState(null, "", "#/notas/" + queda); pintarNotas(queda); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.ckvozsel != null) { localStorage.setItem("voz-nombre", t.value); decir("Así suena esta voz. Añade la cebolla y déjala hacerse hasta que esté tierna."); return; }
  if (t.dataset.tengo != null) { const c = cenaSel(), k = t.dataset.tengo; c.comprar ||= [];
    if (t.checked) { c.tengo = [...new Set([...c.tengo, k])]; c.comprar = c.comprar.filter(x => x !== k); } else { c.tengo = c.tengo.filter(x => x !== k); if (enDespensa(k)?.e === "hay") c.comprar.push(k); }
    guardarC(); compra(); }
  if (t.dataset.repuesto != null) { const d = enDespensa(t.dataset.repuesto); if (d) { d.e = "hay"; guardarK(); } compra(); }
  if (t.dataset.cocultar != null) { cmp.ocultar = t.checked; guardarC(); compra(); }
  if (t.dataset.cfecha != null) { cenaSel().fecha = t.value; guardarC(); compra(); }
  if (t.dataset.chora != null) { cenaSel().hora = t.value; guardarC(); compra(); }
  if (t.dataset.cinv != null) { cenaSel().invitados = t.value; guardarC(); }
  if (t.dataset.cnota != null) { cenaSel().nota = t.value; guardarC(); }
  if (t.dataset.cnom != null) { cenaSel().nombre = t.value.trim() || "Cena"; guardarC(); const ch = document.querySelector('.cenas [aria-pressed="true"]'); if (ch?.firstChild) ch.firstChild.textContent = cenaSel().nombre; }
});
document.addEventListener("keydown", e => { if (e.key !== "Enter") return; const t = e.target; if (t.dataset.onom != null || t.dataset.oquien != null) { anadirOtro(cenaSel(), $("[data-onom]").value, $("[data-oquien]").value); compra(); $("details.otro-d")?.setAttribute("open", ""); $("[data-onom]")?.focus(); } });
let tNota = 0;
document.addEventListener("input", e => { const t = e.target;
  if (t.matches("[data-pickq]")) { pickPintar(t); return; }
  if (t.dataset.cnota != null) { cenaSel().nota = t.value; guardarC(); return; }
  if (t.dataset.cinv != null) { cenaSel().invitados = t.value; guardarC(); return; }
  if (t.dataset.cnom != null) { cenaSel().nombre = t.value.trim() || "Cena"; guardarC(); return; }
  if (t.dataset.mnota != null) { mis.notas[t.dataset.mnota] = t.value; clearTimeout(tNota); tNota = setTimeout(() => { mis.notas[t.dataset.mnota] = t.value; guardarM(); }, 500); return; }
  if (t.closest(".calcs") && t.matches("input,select")) { calcTodo(t.dataset.c); return; }
  if (t.dataset.qt != null) { qT = t.value; const p = x => (!fNivel || x.nivel === fNivel) && (!qT || sinTilde([x.nombre, x.otros, x.que].join(" ")).includes(sinTilde(qT))); $("#tec-l").innerHTML = tecLista(p); return; }
  if (t.dataset.qv != null) { qV = t.value; $("#sv-t").innerHTML = svFilas(x => (!gV || x.grupo === gV) && (!qV || sinTilde(x.nombre + " " + x.grupo).includes(sinTilde(qV)))); hidratarFotos(); return; } });
// llega de tu cuenta algo cambiado en otro dispositivo: se recarga lo de aquí y se repinta (si estás escribiendo, espera a que acabes)
let tNube = 0, tecleo = 0;
addEventListener("input", () => { tecleo = Date.now(); }, true);
function deLaNube() {
  for (const [o, n] of [[cmp, leerCmp()], [coc, leerCoc()], [mis, leerMis()], [apr, leerApr()], [svf, leerSVF()]]) { for (const k of Object.keys(o)) delete o[k]; Object.assign(o, n); }
  repintarNube(); }
function repintarNube() { const a = document.activeElement; clearTimeout(tNube);
  if (Date.now() - tecleo < 3000 && a && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) { tNube = setTimeout(repintarNube, 1500); return; } // estás escribiendo: se repinta cuando pares
  if (ck) return; if (notas) { notas.destruir(); notas = null; } ruta(); }
addEventListener("nube-cambio", deLaNube);
// otra pestaña de esta web ha guardado algo: se relee, para que la última en guardar no pise a la otra
addEventListener("storage", e => { if ([CK, KK, AK, MK, SVF].includes(e.key)) deLaNube(); });
// el navegador no deja guardar más (sin sitio, o navegación privada): se dice, en vez de perderlo en silencio
let tSitio = 0; addEventListener("sin-sitio", () => { if (Date.now() - tSitio < 15000) return; tSitio = Date.now(); const n = document.createElement("div"); n.className = "aviso-b des"; n.setAttribute("role", "alert"); n.innerHTML = `<span>No queda sitio en este navegador: lo último no se ha guardado. Borra algún lienzo con muchas cosas o entra con tu cuenta.</span><button>Vale</button>`; n.querySelector("button").onclick = () => n.remove(); document.body.appendChild(n); });
addEventListener("pagehide", () => { clearTimeout(tNota); guardarM(); });
// Volver atrás te deja donde estabas: cada página del historial lleva un número y se recuerda su altura
const posY = {}; let numPag = history.state?.n ?? 0, yPrevio = 0; try { history.replaceState({ n: numPag }, ""); } catch (e) {}
addEventListener("scroll", () => { yPrevio = scrollY; }, { passive: true });
addEventListener("hashchange", () => { posY[numPag] = yPrevio; const vuelve = history.state?.n != null; if (vuelve) numPag = history.state.n; else { numPag = Math.max(numPag, ...Object.keys(posY).map(Number)) + 1; try { history.replaceState({ n: numPag }, ""); } catch (e) {} }
  if (!/^#\/(recetas|utensilios)$/.test(location.hash)) q = ""; ruta(); const y = vuelve ? posY[numPag] || 0 : 0; scrollTo(0, y); yPrevio = y;
  if (conTeclado) { const h1 = $("#main h1"); if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); } } });
// Teclado: si un repintado se lleva el control que tenía el foco, se le devuelve al mismo control ya repintado
let conTeclado = false; addEventListener("keydown", e => { if (e.key === "Tab" || e.key === "Enter" || e.key === " ") conTeclado = true; }, true); addEventListener("pointerdown", () => { conTeclado = false; }, true);
const firma = el => { if (!el) return ""; if (el.id) return "#" + CSS.escape(el.id); const a = [...el.attributes].find(a => a.name.startsWith("data-")); return a ? `${el.tagName.toLowerCase()}[${a.name}="${CSS.escape(a.value)}"]` : ""; };
const guardaFoco = e => { if (!conTeclado) return; const f = firma(e.target.closest?.("button,a,input,select,summary")); if (f) setTimeout(() => { if (document.activeElement === document.body) { try { document.querySelector(f)?.focus({ preventScroll: true }); } catch (er) {} } }, 0); };
document.addEventListener("click", guardaFoco, true); document.addEventListener("change", guardaFoco, true);
document.addEventListener("click", e => { if (!e.target.closest?.("[data-salto]")) return; e.preventDefault(); const h = $("#main h1") || $("#main a, #main button, #main input"); if (h) { if (h.tagName === "H1") h.tabIndex = -1; h.focus(); } }, true);
montarRelojes();
guia = montarGuia({ datos: GUIA_COCINA, clave: "cocina", luz: () => getComputedStyle(document.body).getPropertyValue("--acento"), velos: "#paleta", oscuros: "#cocinar, #svver", encima: "#paleta:not([hidden])", buscarWeb: { t: "en toda la cocina", ir: t => paleta.abrir(t) } }); window.guia = guia; // (las pruebas miran guia.estado())
ruta();
