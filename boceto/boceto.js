// Boceto del cuaderno físico. Usa lo que ya hay (paginas-base.js) y guarda lo tuyo SOLO en este navegador
// (es un boceto para ver si la idea va bien; sin cuenta ni nube todavía).
import { BASE } from "../paginas-base.js";
import * as medios from "../medios.js";

const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const hoy = () => { const d = new Date(); return `${d.getDate()} de ${["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][d.getMonth()]}`; };
const movil = () => matchMedia("(max-width:760px)").matches;

// ── Lo guardado ──
const CLAVE = "boceto-cuaderno-v1";
const inicial = { notas: [], quiero: [], pins: {}, aprender: [{ id: "arroz-glutinoso", titulo: "Arroz glutinoso al vapor", base: "b-t-arroz-glutinoso", preguntas: ["b-p-arroz-glutinoso-sin-huad", "b-p-arroz-glutinoso-mango-sticky-rice"], intentos: [] }] };
let E; try { E = { ...inicial, ...JSON.parse(localStorage.getItem(CLAVE) || "{}") }; } catch (e) { E = { ...inicial }; }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch (e) {} };

// ── Texto con formato ligero (como en las páginas de antes) ──
function inl(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, "$1<i>$2</i>"); }
function md(t) {
  const out = []; let lista = null, par = [];
  const cp = () => { if (par.length) { out.push(`<p>${par.join("<br>")}</p>`); par = []; } };
  const c = () => { cp(); if (lista) { out.push(`</${lista}>`); lista = null; } };
  for (const raw of String(t).split("\n")) {
    const l = raw.trimEnd(); let m;
    if (!l.trim() || /^(#\p{L}[\p{L}\p{N}_-]*\s*)+$/u.test(l.trim())) { c(); continue; }   // líneas de solo #etiquetas: fuera
    if ((m = l.match(/^##\s+(.*)/))) { c(); out.push(`<h4>${inl(m[1])}</h4>`); continue; }
    if ((m = l.match(/^#\s+(.*)/))) { c(); out.push(`<h3>${inl(m[1])}</h3>`); continue; }
    if ((m = l.match(/^\s*[-*•]\s+(.*)/))) { cp(); if (lista !== "ul") { c(); out.push("<ul>"); lista = "ul"; } out.push(`<li>${inl(m[1])}</li>`); continue; }
    if ((m = l.match(/^\s*(\d+)[.)]\s+(.*)/))) { cp(); if (lista !== "ol") { c(); out.push(`<ol start="${+m[1]}">`); lista = "ol"; } out.push(`<li>${inl(m[2])}</li>`); continue; }
    if ((m = l.match(/^>\s?(.*)/))) { c(); out.push(`<p class="margen">${inl(m[1])}</p>`); continue; }
    if (lista) c(); par.push(inl(l));
  }
  c(); return out.join("");
}
const tituloDe = t => (String(t).split("\n").find(x => x.trim()) || "").replace(/^#+\s*/, "").trim();
const B = Object.fromEntries(BASE.map(b => [b.id, b]));
// Página de antes partida en dos: a la izquierda lo de arriba (ingredientes…); a la derecha desde «Pasos» (o desde «Uso»)
function partir(texto) {
  const ls = String(texto).split("\n"), i = ls.findIndex((l, k) => k > 0 && /^##\s+(Pasos|Uso|Cómo lo uso|Claves)/.test(l));
  return i > 0 ? [ls.slice(0, i).join("\n"), ls.slice(i).join("\n")] : [texto, ""];
}

// ── Dibujos de bolígrafo ──
const DIB = {
  batidor: "M50 96 L50 62 M50 62 C28 48 30 10 50 6 C70 10 72 48 50 62 M50 62 C40 46 41 16 50 6 C59 16 60 46 50 62 M44 92 L56 92",
  sarten: "M8 52 C8 76 66 76 66 52 C66 42 8 42 8 52 Z M66 54 L95 46 M20 52 C30 47 44 47 54 52",
  chile: "M38 12 C33 4 24 6 26 14 M38 12 C68 18 86 52 76 84 C72 92 63 88 64 80 C70 56 56 34 34 25 C26 22 30 14 38 12 M38 12 C40 7 46 6 48 9",
  cuenco: "M10 50 L90 50 C86 82 14 82 10 50 Z M24 50 C27 38 40 33 50 36 C61 31 74 38 76 50 M58 30 L92 6 M64 34 L96 14 M36 86 L64 86",
  olla: "M18 46 L82 46 L78 88 L22 88 Z M10 46 L90 46 M8 56 L18 56 M82 56 L92 56 M32 36 C27 28 36 22 31 12 M50 36 C45 28 54 22 49 12 M68 36 C63 28 72 22 67 12",
  hoja: "M18 86 C18 42 58 14 92 10 C90 46 62 82 18 86 Z M18 86 C38 62 58 40 80 22 M44 66 L40 52 M58 50 L52 38",
  cuchillo: "M6 74 L62 42 C76 34 90 32 95 36 C82 48 72 56 62 60 L14 84 Z M6 74 L14 84 M20 70 L26 80",
  cuchara: "M30 92 L44 46 M44 46 C36 40 34 22 44 12 C54 4 66 14 60 30 C58 38 52 46 44 46 M72 92 L64 40 M56 10 L60 38 C61 42 68 42 68 38 L72 8 M64 10 L66 38"
};
const dibujo = (n, css) => `<div class="dibujo" style="${css}"><svg viewBox="0 0 100 100"><path d="${DIB[n]}"/></svg></div>`;
const hash = s => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function dibujosDe(clave) {
  const ns = Object.keys(DIB), h = hash(clave), a = ns[h % ns.length], r = (h % 17) - 8;
  return movil() ? dibujo(a, `right:50px;top:calc(env(safe-area-inset-top) + 56px);width:46px;height:46px;transform:rotate(${r}deg)`)
    : dibujo(a, `left:6px;top:150px;width:52px;height:52px;transform:rotate(${r}deg)`) + dibujo(ns[(h >> 5) % ns.length], `left:5px;bottom:110px;width:54px;height:54px;transform:rotate(${-r}deg)`);
}

// ── Secciones y páginas ──
const SEC = [
  { id: "recetas", nombre: "Mis recetas", corto: "Recetas", color: "#a8424f" },
  { id: "aprender", nombre: "Aprender a cocinar", corto: "Aprender", color: "#c0861c" },
  { id: "quiero", nombre: "Quiero preparar", corto: "Quiero", color: "#5d8657" },
  { id: "notas", nombre: "Mis notas", corto: "Notas", color: "#6a5a86" },
  { id: "utensilios", nombre: "Utensilios y técnica", corto: "Utensilios", color: "#3d6d8d" }
];
const RECETAS = BASE.filter(b => b.id.startsWith("b-r-") || (b.id.startsWith("b-t-") && /#receta\b/.test(b.texto))).sort((a, b) => tituloDe(a.texto).localeCompare(tituloDe(b.texto), "es"));
const UTENS = BASE.filter(b => b.id.startsWith("b-e-")).sort((a, b) => tituloDe(a.texto).localeCompare(tituloDe(b.texto), "es"));
let P = [];
function construir() {
  P = [{ k: "inicio" }];
  P.push({ k: "recetas", sec: "recetas" }, ...RECETAS.map(b => ({ k: "r:" + b.id, sec: "recetas", b })));
  P.push({ k: "aprender", sec: "aprender" }, ...E.aprender.map(a => ({ k: "a:" + a.id, sec: "aprender", a })));
  P.push({ k: "quiero", sec: "quiero" }, { k: "notas", sec: "notas" });
  P.push({ k: "utensilios", sec: "utensilios" }, ...UTENS.map(b => ({ k: "u:" + b.id, sec: "utensilios", b })));
}
const pos = k => P.findIndex(p => p.k === k);
const enlace = (k, t) => { const n = pos(k); return `<li><button type="button" class="ir" data-ir="${esc(k)}"><span class="t">${t}</span><span class="p"></span><span class="n">${n}</span></button></li>`; };
const mitades = a => { const m = Math.ceil(a.length / 2); return [a.slice(0, m), a.slice(m)]; };

function vista(p) {
  const S = SEC.find(s => s.id === p.sec);
  const titulo = (t, sub) => `<h1 class="tit">${t}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}`;
  if (p.k === "inicio") {
    // La primera hoja: hoy, apuntar algo al vuelo y mandarlo a su sitio; a la derecha, lo último y el índice.
    const ult = E.notas[E.notas.length - 1], pend = E.quiero.filter(q => !q.hecho).slice(0, 4);
    const ints = E.aprender.flatMap(a => a.intentos.map(t => ({ a, t }))).slice(-2).reverse();
    return `<div class="dos"><div><h1 class="hoyes">Hoy, ${hoy()}</h1>
      <form data-f="rapida" style="margin-top:var(--L)"><textarea class="campo" name="t" placeholder="¿Qué has cocinado? ¿Qué se te ha ocurrido? ¿Qué quieres probar?" style="min-height:calc(var(--L)*4)" required></textarea>
        <div class="destino"><span>guardar en →</span><button class="boton" name="a" value="nota">Notas</button><button class="boton" name="a" value="quiero">Quiero preparar</button><button class="boton" name="a" value="aprender">Aprender</button></div></form>
      ${ult ? `<div class="posit"><div class="f">${esc(ult.fecha)}</div>${esc(ult.t).replace(/\n/g, "<br>")}</div>` : ""}
      ${ints.length ? `<p class="sub" style="margin-top:var(--L)">Últimos intentos</p><ul class="lista">${ints.map(({ a, t }) => enlace("a:" + a.id, `${esc(a.titulo)} <span class="mano">· ${esc(t.fecha)} ${"★".repeat(t.nota || 0)}</span>`)).join("")}</ul>` : ""}</div>
      <div style="margin-top:calc(var(--L)*${movil() ? 1 : 3})"><p class="sub">En este cuaderno</p><ul class="lista">${SEC.map(s => enlace(s.id, `<span style="color:${s.color}">●</span> ${s.nombre}`)).join("")}</ul>
      ${pend.length ? `<p class="sub" style="margin-top:var(--L)">Pendiente de probar</p><ul class="lista">${pend.map(q => `<li class="mano">☐ ${esc(q.t)}</li>`).join("")}</ul>` : ""}</div></div>`;
  }
  if (p.k === "recetas" || p.k === "utensilios") {
    const lista = p.k === "recetas" ? RECETAS : UTENS, pre = p.k === "recetas" ? "r:" : "u:";
    const [a, b] = mitades(lista);
    return `<div class="dos"><div>${titulo(S.nombre, `${lista.length} páginas`)}<ul class="lista">${a.map(x => enlace(pre + x.id, esc(tituloDe(x.texto)))).join("")}</ul></div>
      <div style="margin-top:calc(var(--L)*3)"><ul class="lista">${b.map(x => enlace(pre + x.id, esc(tituloDe(x.texto)))).join("")}</ul></div></div>`;
  }
  if (p.b) {
    const [izq, der] = partir(p.b.texto);
    return `<div class="dos"><div>${titulo(esc(tituloDe(p.b.texto)))}<div class="texto">${md(izq)}</div></div><div style="margin-top:calc(var(--L)*${movil() ? 0 : 3})"><div class="texto">${md(der)}</div></div></div>`;
  }
  if (p.k === "aprender") {
    return `<div class="dos"><div>${titulo("Aprender a cocinar", "lo que quiero dominar, intento a intento")}
      <form class="fila" data-f="aprender" style="margin-top:var(--L)"><input class="campo" name="t" placeholder="Quiero aprender a hacer…" style="flex:1;min-width:160px" required><button class="boton">Apuntar</button></form>
      <p class="mano">Escribes lo que quieres aprender; yo te preparo la receta y, cada vez que lo hagas, apuntas qué tal salió.</p></div>
      <div style="margin-top:calc(var(--L)*3)"><ul class="lista">${E.aprender.map(a => enlace("a:" + a.id, esc(a.titulo) + ` <span class="mano">· ${a.intentos.length} ${a.intentos.length === 1 ? "intento" : "intentos"}</span>`)).join("")}</ul></div></div>`;
  }
  if (p.a) {
    const a = p.a, base = a.base && B[a.base];
    const AJ = ["+ sal", "− sal", "+ agua", "− agua", "+ cocción", "− cocción", "+ fuego", "− fuego", "socarrat ✓", "socarrat ✗", "+ reposo"];
    const intentos = [...a.intentos].reverse().map((t, i) => `<div class="intento"><div class="cab">Intento ${a.intentos.length - i} · ${esc(t.fecha)} <span style="color:#c98a1b">${"★".repeat(t.nota || 0)}</span></div>
      ${t.aj?.length ? `<div>${t.aj.map(x => `<span class="aj">${esc(x)}</span>`).join("")}</div>` : ""}${t.texto ? `<div>${esc(t.texto).replace(/\n/g, "<br>")}</div>` : ""}
      ${t.respuesta ? `<div class="respuesta">${esc(t.respuesta)}</div>` : ""}</div>`).join("");
    const preg = (a.preguntas || []).map(id => B[id]).filter(Boolean);
    return `<div class="dos"><div>${titulo(esc(a.titulo), "aprender a hacerlo")}
      ${base ? `<div class="texto">${md(base.texto)}</div>` : `<p class="pend">Pendiente: te escribo la receta para empezar.</p>`}
      ${preg.length ? `<h4 class="texto" style="font:700 22px/var(--L) var(--titulo);color:var(--cuero);margin-top:var(--L)">Lo que ya sé</h4>${preg.map(q => `<details class="texto"><summary class="mano" style="cursor:pointer">${esc(tituloDe(q.texto))}</summary>${md(q.texto.split("\n").slice(1).join("\n"))}</details>`).join("")}` : ""}</div>
      <div style="margin-top:calc(var(--L)*${movil() ? 1 : 3})"><h2 class="tit" style="font-size:36px">Mis intentos</h2>
      <form data-f="intento" data-id="${esc(a.id)}" style="margin-bottom:var(--L)">
        <textarea class="campo" name="texto" placeholder="Hoy lo hice así… ¿qué salió bien, qué salió mal?"></textarea>
        <div style="margin:4px 0 6px">${AJ.map(x => `<button type="button" class="chipm" data-aj="${esc(x)}" aria-pressed="false">${x}</button>`).join("")}</div>
        <div class="fila" style="margin:0">${[1, 2, 3, 4, 5].map(n => `<button type="button" class="estr" data-n="${n}">★</button>`).join("")}<span style="flex:1"></span><button class="boton">Apuntar intento</button></div>
      </form>${intentos || `<p class="mano">Aún no lo has intentado.</p>`}</div></div>`;
  }
  if (p.k === "quiero") {
    const pend = E.quiero.filter(q => !q.hecho), hechos = E.quiero.filter(q => q.hecho);
    const item = q => `<li class="mano" style="display:flex;align-items:center;min-height:var(--L)"><label style="flex:1;cursor:pointer"><input type="checkbox" class="check" data-q="${q.id}" ${q.hecho ? "checked" : ""}><span class="${q.hecho ? "tachado" : ""}">${esc(q.t)}</span></label>${q.hecho ? "" : `<button type="button" class="chipm" data-aprender="${q.id}" title="Pasarlo a Aprender a cocinar">→ aprender</button>`}</li>`;
    return `<div class="dos"><div>${titulo("Quiero preparar", "platos que aún no he hecho nunca")}
      <form class="fila" data-f="quiero" style="margin-top:var(--L)"><input class="campo" name="t" placeholder="Cochinita pibil, mole poblano…" style="flex:1;min-width:160px" required><button class="boton">Apuntar</button></form>
      <ul class="lista">${pend.map(item).join("") || `<li class="mano">Nada apuntado todavía.</li>`}</ul></div>
      <div style="margin-top:calc(var(--L)*3)">${hechos.length ? `<p class="sub">Ya los hice</p><ul class="lista">${hechos.map(item).join("")}</ul>` : ""}</div></div>`;
  }
  if (p.k === "notas") {
    const ns = [...E.notas].reverse().map(n => `<div class="nota-mano"><div class="f">${esc(n.fecha)}</div>${esc(n.t).replace(/\n/g, "<br>")}</div>`).join("");
    return `<div class="dos"><div>${titulo("Mis notas", "lo que se me pasa por la cabeza")}
      <form data-f="nota" style="margin-top:var(--L)"><textarea class="campo" name="t" placeholder="Escribe aquí…" style="min-height:calc(var(--L)*5)" required></textarea><div class="fila"><button class="boton">Apuntar</button></div></form></div>
      <div style="margin-top:calc(var(--L)*${movil() ? 0 : 3})">${ns || `<p class="mano">Aún no hay notas.</p>`}</div></div>`;
  }
  return "";
}

// ── Pintar ──
let cur = 0, anim = false;
function pintar() {
  const p = P[cur], h = $("#pagina");
  h.innerHTML = `<div class="contenido">${vista(p)}<div class="pins"></div></div>${dibujosDe(p.k)}
    <button type="button" class="clip" data-clip aria-label="Pegar una foto en esta página">📎</button>
    <div class="pie"></div><span class="num d">${cur}</span>`;
  pintarPins();
  $("#ant").disabled = cur === 0; $("#sig").disabled = cur === P.length - 1;
  $("#pestanas").innerHTML = [{ id: "inicio", nombre: "Hoy", corto: "Hoy", color: "#7d6b58" }, ...SEC].map(s => `<button type="button" class="pest" style="background-color:${s.color}" data-ir="${s.id}" title="${s.nombre}" ${(p.sec || p.k) === s.id ? 'aria-current="true"' : ""}><span class="larga">${s.nombre}</span><span class="corta">${s.corto}</span></button>`).join("");
  history.replaceState(null, "", "#" + encodeURIComponent(p.k));
}
function ir(n) {
  n = Math.max(0, Math.min(P.length - 1, n));
  if (n === cur || anim) return;
  const dir = n > cur ? 1 : -1, viejo = $("#pagina"), libro = $("#libro");
  const clon = viejo.cloneNode(true); clon.removeAttribute("id");
  const st = viejo.querySelector(".contenido")?.scrollTop || 0;
  cur = n; pintar();
  anim = true; const fin = () => { anim = false; };
  if (movil() && dir < 0) { viejo.classList.remove("baja"); void viejo.offsetWidth; viejo.classList.add("baja"); viejo.addEventListener("animationend", () => { viejo.classList.remove("baja"); fin(); }, { once: true }); return; }
  clon.classList.add("volteo", movil() ? "v" : "h", dir > 0 ? "adelante" : "atras");
  libro.appendChild(clon); const c = clon.querySelector(".contenido"); if (c) c.scrollTop = st;
  clon.addEventListener("animationend", () => { clon.remove(); fin(); });
  setTimeout(() => { if (clon.isConnected) { clon.remove(); fin(); } }, 900);
}

// ── Fotos pegadas ──
const urls = {};
async function pintarPins() {
  const capa = document.querySelector("#pagina .pins"); if (!capa) return;
  const k = P[cur].k, lista = E.pins[k] || [];
  capa.innerHTML = lista.map(f => `<div class="pin" data-pin="${f.id}" style="left:${f.x}%;top:${f.y}px;transform:rotate(${f.r}deg)"><img alt=""><button type="button" class="quitar" data-quitar="${f.id}">quitar</button></div>`).join("");
  for (const f of lista) {
    const img = capa.querySelector(`[data-pin="${f.id}"] img`);
    urls[f.id] ??= await medios.leer(f.id).then(b => b && URL.createObjectURL(b)).catch(() => null);
    if (urls[f.id] && img) img.src = urls[f.id];
  }
}
$("#foto").addEventListener("change", async e => {
  const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
  try {
    const r = await medios.reducirFoto(f, 900), id = "bp-" + uid(); await medios.guardar(id, r.blob);
    const c = document.querySelector("#pagina .contenido"), k = P[cur].k;
    // cae abajo a la derecha de lo que estás viendo (ahí suele haber hueco); luego se arrastra donde quieras
    const ancho = movil() ? 150 : 190, w = c?.clientWidth || 800;
    (E.pins[k] ||= []).push({ id, x: (w - ancho - (movil() ? 20 : 70)) / w * 100, y: (c?.scrollTop || 0) + Math.max(60, (c?.clientHeight || 600) - ancho - 150), r: Math.round(Math.random() * 10 - 5) });
    guardar(); pintarPins();
  } catch (err) { alertaSuave("No se ha podido leer la foto."); }
});
const alertaSuave = t => { const s = document.createElement("p"); s.className = "mano"; s.style.cssText = "position:fixed;left:50%;bottom:80px;transform:translateX(-50%);background:#fff;padding:6px 14px;border-radius:12px;z-index:9;box-shadow:0 4px 12px rgba(0,0,0,.2)"; s.textContent = t; document.body.appendChild(s); setTimeout(() => s.remove(), 2500); };
let arr = null;
document.addEventListener("pointerdown", e => {
  const pin = e.target.closest(".pin"); if (!pin || e.target.closest("[data-quitar]")) return;
  const c = pin.closest(".contenido"), r = pin.getBoundingClientRect();
  arr = { pin, c, dx: e.clientX - r.left, dy: e.clientY - r.top, id: pin.dataset.pin };
  pin.setPointerCapture(e.pointerId); pin.classList.add("arrastrando"); e.preventDefault();
});
document.addEventListener("pointermove", e => {
  if (!arr) return; const cr = arr.c.getBoundingClientRect();
  const x = (e.clientX - cr.left - arr.dx) / arr.c.clientWidth * 100, y = e.clientY - cr.top - arr.dy + arr.c.scrollTop;
  arr.pin.style.left = Math.max(-2, Math.min(90, x)) + "%"; arr.pin.style.top = Math.max(0, y) + "px";
});
document.addEventListener("pointerup", () => {
  if (!arr) return; const f = (E.pins[P[cur].k] || []).find(x => x.id === arr.id);
  if (f) { f.x = parseFloat(arr.pin.style.left); f.y = parseFloat(arr.pin.style.top); guardar(); }
  arr.pin.classList.remove("arrastrando"); arr = null;
});

// ── Clics y formularios ──
document.addEventListener("click", e => {
  const t = e.target;
  const i = t.closest("[data-ir]"); if (i) return ir(pos(i.dataset.ir));
  if (t.closest("#sig")) return ir(cur + 1);
  if (t.closest("#ant")) return ir(cur - 1);
  if (t.closest("[data-clip]")) return $("#foto").click();
  const q = t.closest("[data-quitar]"); if (q) { const k = P[cur].k; E.pins[k] = (E.pins[k] || []).filter(x => x.id !== q.dataset.quitar); medios.borrar(q.dataset.quitar); guardar(); return pintarPins(); }
  const aj = t.closest("[data-aj]"); if (aj) return aj.setAttribute("aria-pressed", String(aj.getAttribute("aria-pressed") !== "true"));
  const es = t.closest(".estr"); if (es) { const n = +es.dataset.n, f = es.closest("form"), ya = +f.dataset.nota === n ? 0 : n; f.dataset.nota = ya; f.querySelectorAll(".estr").forEach(x => x.classList.toggle("on", +x.dataset.n <= ya)); return; }
  const ap = t.closest("[data-aprender]"); if (ap) { const it = E.quiero.find(x => x.id === ap.dataset.aprender); if (!it) return; const id = uid(); E.aprender.push({ id, titulo: it.t, base: "", intentos: [] }); E.quiero = E.quiero.filter(x => x !== it); guardar(); construir(); const n = pos("a:" + id); cur = Math.min(cur, P.length - 1); return ir(n); }
});
document.addEventListener("change", e => { const c = e.target.closest("[data-q]"); if (c) { const it = E.quiero.find(x => x.id === c.dataset.q); if (it) { it.hecho = c.checked; guardar(); const st = document.querySelector("#pagina .contenido").scrollTop; pintar(); document.querySelector("#pagina .contenido").scrollTop = st; } } });
document.addEventListener("submit", e => {
  const f = e.target, tipo = f.dataset.f; if (!tipo) return; e.preventDefault();
  const v = (f.elements.t?.value || "").trim();
  if (tipo === "aprender" && v) { const id = uid(); E.aprender.push({ id, titulo: v, base: "", intentos: [] }); guardar(); construir(); cur = pos("aprender"); pintar(); return; }
  if (tipo === "quiero" && v) { E.quiero.push({ id: uid(), t: v, hecho: false }); guardar(); pintar(); f.ownerDocument.querySelector('[data-f="quiero"] input')?.focus(); return; }
  if (tipo === "rapida" && v) {
    const a = e.submitter?.value || "nota";
    if (a === "nota") E.notas.push({ id: uid(), t: v, fecha: hoy() });
    if (a === "quiero") E.quiero.push({ id: uid(), t: v, hecho: false });
    if (a === "aprender") E.aprender.push({ id: uid(), titulo: v, base: "", intentos: [] });
    guardar(); construir(); f.reset(); pintar(); alertaSuave(a === "nota" ? "Guardado en Notas" : a === "quiero" ? "Guardado en Quiero preparar" : "Guardado en Aprender");
    return;
  }
  if (tipo === "nota" && v) { E.notas.push({ id: uid(), t: v, fecha: hoy() }); guardar(); pintar(); return; }
  if (tipo === "intento") {
    const a = E.aprender.find(x => x.id === f.dataset.id), texto = f.elements.texto.value.trim(), aj = [...f.querySelectorAll('[data-aj][aria-pressed="true"]')].map(x => x.dataset.aj);
    if (!a || (!texto && !aj.length && !+f.dataset.nota)) return;
    a.intentos.push({ fecha: hoy(), texto, aj, nota: +f.dataset.nota || 0 }); guardar(); construir(); pintar();
  }
});
// teclado y gestos
document.addEventListener("keydown", e => {
  if (e.target.closest("input,textarea")) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") ir(cur + 1);
  if (e.key === "ArrowLeft" || e.key === "PageUp") ir(cur - 1);
});
let toque = null;
document.addEventListener("touchstart", e => {
  if (e.target.closest(".pin,input,textarea")) return;
  const c = document.querySelector("#pagina .contenido"), t = e.touches[0];
  toque = { x: t.clientX, y: t.clientY, arriba: !c || c.scrollTop <= 0, abajo: !c || c.scrollTop + c.clientHeight >= c.scrollHeight - 4 };
}, { passive: true });
document.addEventListener("touchend", e => {
  if (!toque) return; const t = e.changedTouches[0], dx = t.clientX - toque.x, dy = t.clientY - toque.y, q = toque; toque = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) return ir(cur + (dx < 0 ? 1 : -1));
  if (dy < -70 && q.abajo && Math.abs(dy) > Math.abs(dx)) return ir(cur + 1);
  if (dy > 70 && q.arriba && Math.abs(dy) > Math.abs(dx)) return ir(cur - 1);
});
addEventListener("resize", () => { clearTimeout(window.__rz); window.__rz = setTimeout(pintar, 150); });

construir();
const k0 = decodeURIComponent(location.hash.slice(1)); cur = Math.max(0, pos(k0));   // #portada o #indice de antes → inicio
pintar();
