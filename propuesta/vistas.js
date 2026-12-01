// ── PROPUESTA: vistas nuevas (se monta en app.js con montar.py) ──
// Colores por cocina: el color del plato manda en toda la web.
const COLOR = { "Tailandia": "#13804a", "Japón": "#2b4ea2", "España": "#c0392b", "Italia": "#d9822b", "Perú": "#c99700", "Reino Unido": "#6b4fa0",
  "Bélgica": "#8a5a2b", "China": "#a61e4d", "Grecia": "#1b8fb3", "": "#6f6a64" };
const cocinaDe = r => r.general ? (r.cocina || "") : "Tailandia";
const colorDe = r => COLOR[cocinaDe(r)] || COLOR[""];
const TEC = { "crudo-acido": "Marinado en ácido", "curado-sal": "Curado en sal", salmuera: "Salmuera", fermentacion: "Fermentación", encurtido: "Encurtido",
  "sous-vide": "Sous vide", guiso: "Guiso", cocido: "Cocido", vapor: "Vapor", fritura: "Fritura", wok: "Wok", plancha: "Plancha y sartén", horno: "Horno",
  brasa: "Brasa", emulsion: "Emulsión", mortero: "Mortero", tostado: "Tostado en seco", extraccion: "Extracción (café, té, dashi)", "sin-coccion": "Sin cocción" };
const BASE = { pollo: "Pollo", cerdo: "Cerdo", ternera: "Ternera", pato: "Pato", pescado: "Pescado", marisco: "Marisco", huevo: "Huevo", tofu: "Tofu",
  legumbres: "Legumbres", arroz: "Arroz", fideos: "Fideos y pasta", verduras: "Verduras", fruta: "Fruta", cafe: "Café", te: "Té", condimento: "Salsas y condimentos" };
const TIEMPO = { rapida: "Menos de 30 min", media: "30–90 min", larga: "Más de hora y media", dias: "Días o semanas" };
const et = r => ETIQUETAS[r.id] || { tecnicas: [], base: [], tiempo: "" };
const PLATOS_RECETA = RECETAS.filter(r => r.tipo !== "guia");
const hecha = id => dominada(id) || intentosDe(id).length > 0;

// Agrupar por un eje: cocina, técnica, base o tiempo → [{ id, nombre, color, recetas }]
function grupos(eje) {
  const m = new Map(), add = (id, nom, r, color) => { if (!m.has(id)) m.set(id, { id, nombre: nom, color, recetas: [] }); m.get(id).recetas.push(r); };
  for (const r of PLATOS_RECETA) {
    if (eje === "cocina") add(cocinaDe(r) || "otras", cocinaDe(r) || "Sin país", r, colorDe(r));
    else if (eje === "tiempo") { const t = et(r).tiempo; if (t) add(t, TIEMPO[t], r); }
    else for (const x of et(r)[eje === "tecnica" ? "tecnicas" : "base"] || []) add(x, (eje === "tecnica" ? TEC : BASE)[x] || x, r);
  }
  const orden = eje === "tiempo" ? Object.keys(TIEMPO) : null;
  return [...m.values()].sort((a, b) => orden ? orden.indexOf(a.id) - orden.indexOf(b.id) : b.recetas.length - a.recetas.length || a.nombre.localeCompare(b.nombre, "es"));
}
const EJES = { cocina: "Cocina", tecnica: "Técnica", base: "Ingrediente", tiempo: "Tiempo" };

// Una receta en lista: barra de su color, nombre, de qué va y en qué punto estás
const fila = r => { const e = et(r), sub = [cocinaDe(r), e.tecnicas?.[0] && TEC[e.tecnicas[0]], e.tiempo && TIEMPO[e.tiempo]].filter(Boolean).join(" · ");
  return `<a class="fila" href="#r/${r.id}" style="--c:${colorDe(r)}"><span class="fila-t">${esc(nombre(r))}${r.th ? ` <span class="th" lang="th">${esc(r.th)}</span>` : ""}</span><span class="fila-s">${esc(sub)}</span>${estadoMini(r.id)}</a>`; };
const estadoMini = id => dominada(id) ? `<span class="em d" title="Dominada">✓</span>` : intentosDe(id).length ? `<span class="em t" title="Cocinada">${intentosDe(id).length}</span>` : "";

// El mosaico: una casilla por receta, agrupadas por cocina; clara = sin probar, llena = cocinada, ✓ = dominada
function mosaico() {
  return `<div class="mosaico">${grupos("cocina").map(g => `<div class="mg" style="--c:${g.color}"><span class="mg-n">${esc(g.nombre)} <b>${g.recetas.filter(r => hecha(r.id)).length}/${g.recetas.length}</b></span><div class="mg-t">${
    g.recetas.map(r => `<a href="#r/${r.id}" class="tes ${dominada(r.id) ? "d" : hecha(r.id) ? "h" : ""}" title="${esc(nombre(r))}" aria-label="${esc(nombre(r))}"></a>`).join("")}</div></div>`).join("")}</div>`;
}

function vInicio() {
  const total = PLATOS_RECETA.length, coc = PLATOS_RECETA.filter(r => hecha(r.id)).length, dom = PLATOS_RECETA.filter(r => dominada(r.id)).length;
  const ult = docs.filter(x => x.tipo === "intento").sort((a, b) => b.fecha.localeCompare(a.fecha) || b.creado - a.creado).slice(0, 3);
  const nuevas = notas().filter(n => !n.estado);
  const ids = [...new Set(RUTA.flatMap(p => idsRegion(p.region)))], th = { n: ids.length, h: ids.filter(hecha).length };
  const tecs = grupos("tecnica"), max = Math.max(...tecs.map(g => g.recetas.length));
  return `<section class="portada"><h1>Tu cocina</h1><p class="cifras"><b>${total}</b> recetas · <b>${coc}</b> cocinadas · <b>${dom}</b> dominadas</p>${mosaico()}
      <p class="leyenda"><i class="tes"></i> sin probar <i class="tes h"></i> cocinada <i class="tes d"></i> dominada</p></section>
    <section class="bloque"><h2>Para seguir</h2><div class="seguir">
      <a class="tarjeta ruta" href="#tailandia" style="--c:${COLOR.Tailandia}"><span class="th" lang="th">ครัวไทย</span><b>Ruta de Tailandia</b><span>${th.h} de ${th.n} recetas cocinadas</span><span class="barra"><i style="width:${th.n ? 100 * th.h / th.n : 0}%"></i></span></a>
      <a class="tarjeta" href="#cuaderno"><b>${nuevas.length ? `${nuevas.length} ${nuevas.length === 1 ? "nota nueva" : "notas nuevas"}` : "Cuaderno"}</b><span>${nuevas[0] ? esc((nuevas[0].texto || "Nota de audio").slice(0, 80)) : "Apunta ideas, dudas o recetas nuevas, por escrito o de viva voz."}</span></a>
      ${ult.length ? `<div class="tarjeta"><b>Lo último que cocinaste</b>${ult.map(o => `<a href="#r/${o.receta}">${esc(nombre(R[o.receta]))} <span>${fechaES(o.fecha)}</span></a>`).join("")}</div>` : `<a class="tarjeta" href="#recetas"><b>Lo último que cocinaste</b><span>Aún nada apuntado. Cuando cocines algo, abre su receta y apunta el intento.</span></a>`}
    </div></section>
    <section class="bloque"><h2>Por técnica</h2><div class="barras">${tecs.map(g => `<a href="#g/tecnica/${g.id}"><span>${esc(g.nombre)}</span><span class="bb"><i style="width:${100 * g.recetas.length / max}%"></i></span><b>${g.recetas.length}</b></a>`).join("")}</div></section>
    <section class="bloque"><h2>Por ingrediente</h2><div class="chips">${grupos("base").map(g => `<a class="chip" href="#g/base/${g.id}">${esc(g.nombre)} <b>${g.recetas.length}</b></a>`).join("")}</div></section>`;
}

// Recetas: un buscador y la colección ordenada por el eje que elijas
let eje = "cocina";
const listaRecetas = () => {
  const q = sinTildes(busca.trim());
  if (q) { const l = PLATOS_RECETA.filter(r => textoDe(r).includes(q)); return l.length ? `<div class="filas">${l.map(fila).join("")}</div>` : `<p class="empty">Ninguna receta con «${esc(busca)}».</p>`; }
  return grupos(eje).map(g => `<section class="grupo" style="--c:${g.color || "var(--ink)"}"><a class="grupo-cab" href="#g/${eje}/${encodeURIComponent(g.id)}"><h2>${esc(g.nombre)}</h2><span>${g.recetas.length} ›</span></a><div class="filas">${g.recetas.map(fila).join("")}</div></section>`).join("");
};
function vRecetas(a) {
  if (EJES[a]) eje = a;
  return `<h1 class="tit">Recetas</h1><div class="buscar"><label for="buscar" class="sr">Buscar receta</label><input id="buscar" type="search" placeholder="Buscar: matcha, lima, cerdo, wok…" value="${esc(busca)}" autocomplete="off"></div>
    <div class="seg" role="group" aria-label="Ordenar por">${Object.entries(EJES).map(([k, v]) => `<a href="#recetas/${k}" aria-pressed="${eje === k}">${v}</a>`).join("")}</div>
    <div id="lista-recetas">${listaRecetas()}</div>`;
}

// Página de un grupo: una técnica, un ingrediente, una cocina o un tiempo
function vGrupo(e, id) {
  const g = grupos(e).find(x => x.id === id); if (!g) return `<p class="empty">No hay nada aquí.</p>`;
  const h = g.recetas.filter(r => hecha(r.id)).length;
  return `<a class="volver" href="#recetas/${e}">‹ ${EJES[e]}</a><header class="cab-grupo" style="--c:${g.color || "var(--ink)"}"><span class="eyebrow">${EJES[e]}</span><h1>${esc(g.nombre)}</h1>
    <p>${g.recetas.length} ${g.recetas.length === 1 ? "receta" : "recetas"} · ${h} cocinadas</p></header><div class="filas">${g.recetas.map(fila).join("")}</div>`;
}

// Aprender: las rutas
function vAprender() {
  const ids = [...new Set(RUTA.flatMap(p => idsRegion(p.region)))], h = ids.filter(hecha).length;
  const jp = PLATOS_RECETA.filter(r => cocinaDe(r) === "Japón").length, fer = grupos("tecnica").find(g => g.id === "fermentacion")?.recetas.length || 0;
  return `<h1 class="tit">Aprender</h1><p class="intro">Rutas con orden: qué aprender primero y qué viene después. Cada paso abre sus recetas.</p>
    <a class="ruta-grande" href="#tailandia" style="--c:${COLOR.Tailandia}"><span class="th" lang="th">ครัวไทย</span><h2>Tailandia entera</h2><p>Bases, salsas y las cuatro regiones, en ${RUTA.length} pasos.</p>
      <span class="barra"><i style="width:${ids.length ? 100 * h / ids.length : 0}%"></i></span><span class="pie">${h} de ${ids.length} recetas cocinadas</span></a>
    <h2 class="sub-h">Rutas que se pueden montar con lo que ya tienes</h2>
    <div class="seguir"><a class="tarjeta" href="#g/cocina/Japón" style="--c:${COLOR["Japón"]}"><b>Japón</b><span>${jp} recetas en tu cocina; la ruta, por escribir.</span></a>
      <a class="tarjeta" href="#g/tecnica/fermentacion"><b>Fermentos</b><span>${fer} recetas; la ruta, por escribir.</span></a></div>`;
}

// Cuaderno: notas e intentos juntos
function vCuaderno(a) {
  const tab = a === "intentos" ? "intentos" : "notas";
  return `<h1 class="tit">Cuaderno</h1><div class="seg" role="group" aria-label="Cuaderno"><a href="#cuaderno" aria-pressed="${tab === "notas"}">Notas</a><a href="#cuaderno/intentos" aria-pressed="${tab === "intentos"}">Intentos</a></div>
    ${tab === "notas" ? vNotas() : vIntentos()}`;
}

// En la receta: sus etiquetas (enlazan a su grupo) y las recetas que se le parecen
const tagsEt = r => { const e = et(r);
  return `${r.general ? "" : ""}${(e.tecnicas || []).map(t => `<a class="tag" href="#g/tecnica/${t}">${esc(TEC[t] || t)}</a>`).join("")}${(e.base || []).map(b => `<a class="tag" href="#g/base/${b}">${esc(BASE[b] || b)}</a>`).join("")}${e.tiempo ? `<a class="tag" href="#g/tiempo/${e.tiempo}">${TIEMPO[e.tiempo]}</a>` : ""}`; };
function relacionadas(r) {
  const e = et(r), l = PLATOS_RECETA.filter(x => x.id !== r.id).map(x => { const f = et(x);
    return [x, (f.tecnicas || []).filter(t => (e.tecnicas || []).includes(t)).length * 2 + (f.base || []).filter(b => (e.base || []).includes(b)).length * 3 + (cocinaDe(x) === cocinaDe(r) ? 1 : 0)]; })
    .filter(([, p]) => p >= 3).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([x]) => x);
  return l.length ? `<section class="rel"><h2>Se parecen</h2><div class="filas">${l.map(fila).join("")}</div></section>` : "";
}
