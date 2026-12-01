# Monta propuesta/app.js a partir de ../app.js (la lógica de siempre) + vistas.js (la estructura nueva).
import re, pathlib
here = pathlib.Path(__file__).parent
s = (here.parent / "app.js").read_text()
def cambia(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:70]); s = s.replace(a, b)
cambia('from "./datos-tailandia.js";', 'from "../datos-tailandia.js";')
cambia('from "./recetas.js";', 'from "../recetas.js";\nimport { ETIQUETAS } from "./etiquetas.js";')
cambia('from "./audio.js";', 'from "../audio.js";')
# fuera la lista vieja (filtros y vRecetas): la sustituye vistas.js
i, j = s.index("// Filtros de la lista"), s.index("const cabTailandia")
viejo = s[i:j]
keep = "\n".join(l for l in viejo.splitlines() if l.startswith("const sinTildes") or l.startswith("const textoDe") or l.startswith("let busca"))
s = s[:i] + keep + "\n\n" + s[j:]
cambia('<a class="chip" href="#recetas/tailandia">Todas sus recetas</a>', '<a class="chip" href="#g/cocina/Tailandia">Todas sus recetas</a>')
# receta: color de su cocina, etiquetas arriba, parecidas abajo
cambia('let h = `<article class="receta">`;', 'let h = `<article class="receta" style="--c:${colorDe(r)}">`;')
cambia('h += `<a class="volver" href="#recetas/${r.cat}">‹ ${esc(CAT[r.cat]?.nombre || "Recetas")}</a><div class="cab"><h1>${esc(r.titulo)}</h1></div>',
       'h += `<div class="cab"><a class="volver" href="#recetas">‹ Recetas</a><div class="pais">${esc([r.cocina, CAT[r.cat]?.nombre].filter(Boolean).join(" · "))}</div><h1>${esc(r.titulo)}</h1></div>')
cambia('<div class="meta">${origenTag(r)}${r.cocina ? `<span class="tag">${esc(r.cocina)}</span>` : ""}${estado(r.id)}</div>', '<div class="meta">${tagsEt(r)}${origenTag(r)}${estado(r.id)}</div>')
cambia('h += `<a class="volver" href="#region/${r.region}">‹ ${esc(g.nombre)}</a>\n    <div class="cab">', 'h += `<div class="cab"><a class="volver" href="#region/${r.region}">‹ Tailandia · ${esc(g.nombre)}</a>')
cambia('<div class="meta">${origenTag(r)}${r.para ?', '<div class="meta">${tagsEt(r)}${origenTag(r)}${r.para ?')
cambia('return h + `</article>`;', 'return h + relacionadas(r) + `</article>`;')
# router nuevo
i, j = s.index("// ── Router ──"), s.index("let ultimo")
s = s[:i] + (here / "vistas.js").read_text() + '''
// ── Router ──
let editando = null;
function render() {
  if (grab) pararGrab();
  const [v, a, b, c] = (location.hash.slice(1) || "inicio").split("/").map(decodeURIComponent);
  let html, tab = v;
  if (v === "tailandia" || v === "ruta") { html = vRuta(); tab = "aprender"; }
  else if (v === "region") { html = vRegion(a); tab = "aprender"; }
  else if (v === "salsas") { html = vRegion("salsas"); tab = "aprender"; }
  else if (v === "aprender") html = vAprender();
  else if (v === "r") { editando = b === "nuevo" ? "nuevo" : b === "editar" ? c : null; html = vReceta(a, editando); tab = "recetas"; }
  else if (v === "g") { html = vGrupo(a, b); tab = "recetas"; }
  else if (v === "recetas") html = vRecetas(a);
  else if (v === "cuaderno") html = vCuaderno(a);
  else if (v === "intentos") { html = vCuaderno("intentos"); tab = "cuaderno"; }
  else if (v === "notas") { tab = "cuaderno"; if (a === "nueva" || a === "editar") html = vNotas(a, b); else { limpiarBorrador(); html = vCuaderno(); } }
  else if (v === "despensa") html = vDespensa();
  else { html = vInicio(); tab = "inicio"; }
  $("#vista").innerHTML = html;
  for (const l of document.querySelectorAll(".tabs a")) if (l.dataset.tab === tab) l.setAttribute("aria-current", "page"); else l.removeAttribute("aria-current");
  document.title = (v === "r" && R[a] ? nombre(R[a]) + " · " : "") + "Cocina";
}
''' + s[j:]
# sin service worker en la propuesta (comparte dominio con la web de verdad)
i = s.index("// Versión nueva:")
s = s[:i] + "// Propuesta: sin service worker.\n"
(here / "app.js").write_text(s)
print("ok", len(s.splitlines()), "líneas")
