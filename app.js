// Cuaderno de cocina: páginas libres (texto, audio, fotos) con #etiquetas, en forma de diario.
// Arriba, la hoja de hoy para escribir; debajo, todo lo escrito por fechas. Buscar = filtrar el cuaderno.
// Se guarda en este navegador (localStorage; audio y fotos en IndexedDB) y, si entras, en tu cuenta (nube.js).
import { BASE } from "./paginas-base.js";
import * as medios from "./medios.js";

const LS = "cuaderno-v1", TB = "cuaderno-borradas", PEND = "cuaderno-medios-pend", BORR = "cuaderno-borrador", PRE = "cocina-cuaderno-";
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
function diaLargo(f) {
  const [a, m, d] = f.split("-").map(Number), dt = new Date(a, m - 1, d), h = hoy();
  if (f === h) return "Hoy";
  const ay = new Date(); ay.setDate(ay.getDate() - 1);
  if (f === `${ay.getFullYear()}-${String(ay.getMonth() + 1).padStart(2, "0")}-${String(ay.getDate()).padStart(2, "0")}`) return "Ayer";
  const s = `${DIAS[dt.getDay()]} ${d} de ${MESES[m - 1]}${a !== new Date().getFullYear() ? " de " + a : ""}`;
  return s[0].toUpperCase() + s.slice(1);
}
const diaHoja = () => { const d = new Date(), s = `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; return s[0].toUpperCase() + s.slice(1); };
const minSeg = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const ls = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } } };

// ── Etiquetas y búsqueda ──
const RE_TAG = /(^|[\s(¿¡"«])#(\p{L}[\p{L}\p{N}_-]*)/gu;
const etiquetas = t => [...new Set([...String(t).matchAll(RE_TAG)].map(m => "#" + m[2].toLowerCase()))];
const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
// letra → clase con sus acentos, para resaltar sin distinguir tildes ni mayúsculas
const VAR = { a: "aáàäâ", e: "eéèëê", i: "iíìïî", o: "oóòöô", u: "uúùüû", n: "nñ", c: "cç" };
const reBusca = t => new RegExp([...norm(t)].map(ch => VAR[ch] ? `[${VAR[ch]}${VAR[ch].toUpperCase()}]` : ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(""), "gi");

// ── Formato ligero: # título, ## apartado, - lista, 1. pasos, > nota, **negrita**, *cursiva*, #etiqueta ──
function inl(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, "$1<i>$2</i>")
    .replace(RE_TAG, (m, a, t) => `${a}<a class="tag" href="#buscar/${encodeURIComponent("#" + t.toLowerCase())}">#${t}</a>`);
}
function md(t) {
  const out = []; let lista = null, par = [];
  const cerrarPar = () => { if (par.length) { out.push(`<p>${par.join("<br>")}</p>`); par = []; } };
  const cerrar = () => { cerrarPar(); if (lista) { out.push(`</${lista}>`); lista = null; } };
  for (const raw of String(t).split("\n")) {
    const l = raw.trimEnd(); let m;
    if (!l.trim()) { cerrar(); continue; }
    if ((m = l.match(/^##\s+(.*)/))) { cerrar(); out.push(`<h4>${inl(m[1])}</h4>`); continue; }
    if ((m = l.match(/^#\s+(.*)/))) { cerrar(); out.push(`<h3>${inl(m[1])}</h3>`); continue; }
    if ((m = l.match(/^\s*[-*•]\s+(.*)/))) { cerrarPar(); if (lista !== "ul") { cerrar(); out.push("<ul>"); lista = "ul"; } out.push(`<li>${inl(m[1])}</li>`); continue; }
    if ((m = l.match(/^\s*(\d+)[.)]\s+(.*)/))) { cerrarPar(); if (lista !== "ol") { cerrar(); out.push(`<ol start="${+m[1]}">`); lista = "ol"; } out.push(`<li>${inl(m[2])}</li>`); continue; }
    if ((m = l.match(/^>\s?(.*)/))) { cerrar(); out.push(`<p class="margen">${inl(m[1])}</p>`); continue; }
    if (lista) cerrar();
    par.push(inl(l));
  }
  cerrar();
  return out.join("");
}
const titulo = t => { const l = String(t).split("\n").find(x => x.trim()) || ""; return l.replace(/^#+\s*/, "").replace(RE_TAG, "$1").trim().slice(0, 90); };

// ── Almacén ──
const txt = (v, n) => typeof v === "string" && v.length <= n;
const esFecha = f => typeof f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f);
function medio(x, max) {
  if (!x || typeof x !== "object" || !txt(x.id, 80) || !x.id || !txt(x.mime, 80) || !(x.bytes > 0 && x.bytes <= max)) return null;
  return { id: x.id, mime: x.mime, bytes: +x.bytes, partes: medios.partes(+x.bytes) };
}
function check(o) {
  if (!o || typeof o !== "object" || typeof o.id !== "string" || !o.id || o.id.length > 80) return null;
  if (o.creado != null && typeof o.creado !== "number") return null;
  if (!esFecha(o.fecha) || !txt(o.texto ?? "", 120000) || !txt(o.transcripcion ?? "", 30000) || !txt(o.respuesta ?? "", 30000)) return null;
  let audio = null;
  if (o.audio != null) { audio = medio(o.audio, 20 * medios.PARTE); if (!audio || !(o.audio.dur >= 0 && o.audio.dur <= 3600)) return null; audio.dur = +o.audio.dur; }
  const fotos = [];
  if (o.fotos != null) {
    if (!Array.isArray(o.fotos) || o.fotos.length > 12) return null;
    for (const f of o.fotos) { const m = medio(f, 6 * medios.PARTE); if (!m || !/^image\//.test(m.mime)) return null; m.w = +f.w || 0; m.h = +f.h || 0; fotos.push(m); }
  }
  if (!(o.texto ?? "").trim() && !audio && !fotos.length) return null;
  return { id: o.id, fecha: o.fecha, texto: o.texto ?? "", audio, fotos, transcripcion: o.transcripcion ?? "", respuesta: o.respuesta ?? "", creado: o.creado || 0 };
}
const local = () => { const a = ls.get(LS, []); return Array.isArray(a) ? a.map(check).filter(Boolean) : []; };
const saveLocal = a => ls.set(LS, a) ? "" : "No se ha podido guardar en este navegador (¿sin espacio?).";

// La web anterior guardaba notas e intentos en «cocina-th-v1»: pasan a páginas una sola vez.
function migrar() {
  if (localStorage.getItem("cuaderno-migrado")) return;
  const viejos = ls.get("cocina-th-v1", []), nuevas = [], nombres = Object.fromEntries(BASE.map(b => [b.id.replace(/^b-[rt]-/, ""), titulo(b.texto)]));
  for (const o of Array.isArray(viejos) ? viejos : []) {
    if (o?.tipo === "nota") {
      const extra = o.receta ? `\n\n(sobre: ${nombres[o.receta] || o.receta})` : "";
      const p = check({ id: o.id, fecha: o.fecha, texto: (o.texto || "") + (o.texto || o.receta ? extra : ""), audio: o.audio ? { ...o.audio, id: o.id } : null, transcripcion: o.transcripcion, creado: o.creado });
      if (p) nuevas.push(p);
    } else if (o?.tipo === "intento") {
      const t = [`# ${nombres[o.receta] || o.receta}`, o.nota ? "★".repeat(o.nota) + "☆".repeat(5 - o.nota) : "", o.salio ? `**Cómo salió:** ${o.salio}` : "", o.cambiar ? `**Qué cambiaría:** ${o.cambiar}` : "", "", "#lo-hice"].filter((x, i) => x || i > 3).join("\n");
      const p = check({ id: o.id, fecha: o.fecha, texto: t, creado: o.creado }); if (p) nuevas.push(p);
    }
  }
  if (nuevas.length) { const a = local(), ids = new Set(a.map(x => x.id)); saveLocal(a.concat(nuevas.filter(x => !ids.has(x.id)))); }
  const pend = ls.get("cocina-app-audio-pend", []); if (pend.length) ls.set(PEND, [...new Set(ls.get(PEND, []).concat(pend))]);
  localStorage.setItem("cuaderno-migrado", "1");
}
try { migrar(); } catch (e) { console.warn("migración", e); }

let docs = local();
const BASE_ID = new Map(BASE.map(b => [b.id, { ...b, audio: null, fotos: [], transcripcion: "", respuesta: "", creado: 0, base: true }]));
// Todas las páginas: las tuyas + las de antes que no hayas cambiado ni borrado
function paginas() {
  const tumbas = ls.get(TB, {}), mias = new Set(docs.map(d => d.id));
  return docs.concat([...BASE_ID.values()].filter(b => !mias.has(b.id) && !tumbas[b.id]))
    .sort((a, b) => b.fecha.localeCompare(a.fecha) || b.creado - a.creado || a.id.localeCompare(b.id));
}
const pagina = id => docs.find(d => d.id === id) || (!ls.get(TB, {})[id] && BASE_ID.get(id)) || null;
const guardarDoc = o => { o.creado = Date.now(); docs = docs.filter(x => x.id !== o.id).concat(o); const e = saveLocal(docs); window.nube?.cambio(); return e; };
function borrarPagina(id) {
  const p = pagina(id); if (!p) return;
  for (const m of [p.audio, ...(p.fotos || [])].filter(Boolean)) { medios.borrar(m.id); window.nube?.borrarMedio?.(m.id, m.partes); }
  docs = docs.filter(x => x.id !== id); saveLocal(docs);
  const t = ls.get(TB, {}); t[id] = Date.now(); ls.set(TB, t);
  window.nube?.cambio();
}
const pendiente = id => { const p = ls.get(PEND, []); if (!p.includes(id)) { p.push(id); ls.set(PEND, p); } };

// ── Medios: ver fotos y oír audios (de este navegador o, si no está, de la cuenta) ──
const urls = new Map();
async function urlMedio(m) {
  if (urls.has(m.id)) return urls.get(m.id);
  let b = await medios.leer(m.id).catch(() => null);
  if (!b && window.nube?.conectado()) { b = await window.nube.bajarMedio(m.id, m.partes, m.mime).catch(() => null); if (b) medios.guardar(m.id, b).catch(() => {}); }
  if (!b) return null;
  const u = URL.createObjectURL(b); urls.set(m.id, u); return u;
}
function cargarFotos(raiz = document) {
  for (const img of raiz.querySelectorAll("img[data-foto]:not([src])")) {
    const m = JSON.parse(img.dataset.foto);
    urlMedio(m).then(u => { if (u) img.src = u; else img.closest(".foto")?.classList.add("falta"); });
  }
}
const fotosHTML = (fs, grande) => fs.length ? `<div class="fotos${grande ? " grandes" : ""}">${fs.map(f => `<button type="button" class="foto" data-a="ver-foto" aria-label="Ver la foto"><img alt="" data-foto='${esc(JSON.stringify(f))}' ${f.w ? `width="${f.w}" height="${f.h}"` : ""}></button>`).join("")}</div>` : "";
const audioHTML = a => a ? `<div class="oir"><button type="button" class="btn sm" data-a="oir" data-m='${esc(JSON.stringify(a))}'>▶︎ Escuchar · ${minSeg(a.dur)}</button></div>` : "";

// ── Página en el diario y página abierta ──
const LARGA = 900;
function tarjeta(p, q) {
  const larga = p.texto.length > LARGA || p.texto.split("\n").length > 16;
  return `<article class="pag${larga ? " larga" : ""}${p.base ? " de-antes" : ""}" data-id="${esc(p.id)}">
    ${fotosHTML(p.fotos)}
    <div class="texto">${md(p.texto)}</div>
    ${larga ? `<a class="seguir" href="#p/${encodeURIComponent(p.id)}">Seguir leyendo</a>` : ""}
    ${audioHTML(p.audio)}
    ${p.audio && !p.transcripcion ? `<p class="sutil">Audio sin pasar a texto.</p>` : ""}
    ${p.transcripcion ? `<details class="transcripcion"><summary>Lo que dijiste</summary>${md(p.transcripcion)}</details>` : ""}
    ${p.respuesta ? `<div class="respuesta"><b>Respuesta</b>${md(p.respuesta)}</div>` : ""}
    <div class="pie-pag"><a href="#p/${encodeURIComponent(p.id)}" class="abrir">${p.base ? "Pasada a limpio · " : ""}Abrir</a></div>
  </article>`;
}

let mostrar = 30, filtro = "";
function diario(lista, q) {
  if (!lista.length) return q ? `<p class="vacio">Nada en el cuaderno con «${esc(q)}».</p>` : "";
  let html = "", dia = "";
  for (const p of lista.slice(0, mostrar)) {
    if (p.fecha !== dia) { dia = p.fecha; html += `<h2 class="dia">${diaLargo(p.fecha)}</h2>`; }
    html += tarjeta(p, q);
  }
  if (lista.length > mostrar) html += `<div id="mas" class="mas"><button type="button" class="btn" data-a="mas">Más páginas (${lista.length - mostrar})</button></div>`;
  return html;
}
function buscar(q) {
  const ts = norm(q).split(/\s+/).filter(Boolean);
  if (!ts.length) return paginas();
  return paginas().filter(p => { const h = norm(p.texto + "\n" + p.transcripcion + "\n" + p.respuesta); return ts.every(t => t.startsWith("#") ? etiquetas(p.texto).some(e => norm(e) === t || norm(e).startsWith(t + "-")) || h.includes(t) : h.includes(t)); });
}
// Resalta lo buscado en el texto ya pintado (sin tocar las etiquetas HTML)
function resaltar(raiz, q) {
  const ts = norm(q).split(/\s+/).filter(t => t.replace("#", "").length > 1); if (!ts.length) return;
  const re = new RegExp(ts.map(t => reBusca(t).source).join("|"), "gi");
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), nodos = [];
  while (w.nextNode()) if (re.test(w.currentNode.data)) nodos.push(w.currentNode);
  for (const n of nodos) {
    const span = document.createElement("span"); re.lastIndex = 0;
    span.innerHTML = esc(n.data).replace(new RegExp(re.source, "gi"), m => `<mark>${m}</mark>`);
    n.replaceWith(...span.childNodes);
  }
}

// ── Hoja para escribir (nueva o editando una página) ──
// Borradores por hoja: "" = la hoja nueva (sobrevive a repintar la pantalla); id = la página que editas.
// { id, fotos:[{id,blob,url,w,h,nueva}], audio:{blob,dur,url,nuevo}|null }
const borradores = {};
const hojaId = () => document.querySelector("form.hoja")?.dataset.id ?? null;
const bor = () => { const k = hojaId(); return k == null ? null : borradores[k]; };
let grab = null;
const MAX_SEG = 15 * 60;
function nuevaHoja(p) {
  const b = { id: p?.id || "", fotos: (p?.fotos || []).map(f => ({ ...f })), audio: p?.audio ? { ...p.audio } : null };
  borradores[b.id] = b; return b;
}
function etiquetasFrecuentes() {
  const c = {};
  for (const d of docs) for (const e of etiquetas(d.texto)) c[e] = (c[e] || 0) + 1;
  for (const e of ["#duda", "#idea", "#lo-hice", "#quiero-probar", "#receta"]) c[e] = (c[e] || 0) + 0.5;
  return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0]);
}
function hojaHTML(p) {
  const editando = !!p;
  const valor = editando ? p.texto : ls.get(BORR, "");
  return `<form class="hoja${editando ? " editando" : ""}" data-id="${esc(p?.id || "")}" autocomplete="off">
    <div class="hoja-cab"><span class="hoja-dia">${editando ? "Editando · " + diaLargo(p.fecha) : diaHoja()}</span><span class="aviso" id="h-msg" role="status"></span></div>
    <label class="sr" for="h-texto">Escribe en el cuaderno</label>
    <textarea id="h-texto" rows="${editando ? 10 : 4}" placeholder="Lo que tengas en la cabeza: un plato que te salió bien, una duda, una idea para la próxima cena…">${esc(valor)}</textarea>
    <div id="h-adjuntos" class="adjuntos"></div>
    <div class="chips" aria-label="Etiquetas">${etiquetasFrecuentes().map(e => `<button type="button" class="chip" data-a="poner-tag" data-t="${esc(e)}">${esc(e)}</button>`).join("")}</div>
    <div class="acciones">
      <span id="h-grabar"></span>
      <label class="btn"><input type="file" id="h-foto" accept="image/*" multiple hidden>📷 Foto</label>
      <span class="hueco"></span>
      ${editando ? `<a class="btn" href="#p/${encodeURIComponent(p.id)}">Cancelar</a>` : ""}
      <button type="submit" class="btn pri">Guardar</button>
    </div>
  </form>`;
}
function pintarAdjuntos() {
  const el = $("#h-adjuntos"), borrador = bor(); if (!el || !borrador) return;
  const fs = borrador.fotos.map((f, i) => `<div class="adj-foto"><img alt="" ${f.url ? `src="${f.url}"` : `data-foto='${esc(JSON.stringify(f))}'`}><button type="button" data-a="quitar-foto" data-i="${i}" aria-label="Quitar la foto">✕</button></div>`).join("");
  const a = borrador.audio;
  el.innerHTML = (fs ? `<div class="adj-fotos">${fs}</div>` : "") + (a ? `<div class="adj-audio">${a.url ? `<audio controls src="${a.url}"></audio>` : `<span>🎙 Audio de ${minSeg(a.dur)}</span>`}<button type="button" class="btn sm" data-a="quitar-audio">Quitar audio</button></div>` : "");
  cargarFotos(el);
  const g = $("#h-grabar");
  if (g) g.innerHTML = grab ? `<span class="grabando"><i></i><span id="g-tiempo">${minSeg(grab.seg)}</span></span><button type="button" class="btn rojo" data-a="parar">■ Parar</button>`
    : `<button type="button" class="btn" data-a="grabar">🎙 ${a ? "Grabar otro" : "Grabar"}</button>`;
}
function autoAlto(t) { if (!t) return; t.style.height = "auto"; t.style.height = Math.max(t.scrollHeight + 2, 120) + "px"; }
const msg = s => { const m = $("#h-msg"); if (m) m.textContent = s; };

const tipoAudio = () => ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"].find(t => window.MediaRecorder?.isTypeSupported?.(t)) || "";
async function grabar() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { msg("Este navegador no deja grabar audio."); return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) { msg(e.name === "NotAllowedError" ? "Sin permiso para el micrófono: actívalo en los ajustes." : "No se ha podido abrir el micrófono."); return; }
  const mime = tipoAudio(), rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 48000 } : {}), trozos = [];
  grab = { rec, seg: 0, inicio: Date.now() };
  rec.ondataavailable = e => e.data.size && trozos.push(e.data);
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop()); clearInterval(grab?.reloj);
    const dur = grab ? (Date.now() - grab.inicio) / 1000 : 0; grab = null;
    const blob = new Blob(trozos, { type: rec.mimeType || mime || "audio/webm" });
    if (!blob.size) msg("La grabación ha salido vacía. Prueba otra vez.");
    else if (bor()) bor().audio = { blob, dur, url: URL.createObjectURL(blob), nuevo: true };
    pintarAdjuntos();
  };
  grab.reloj = setInterval(() => { if (!grab) return; grab.seg = (Date.now() - grab.inicio) / 1000; const t = $("#g-tiempo"); if (t) t.textContent = minSeg(grab.seg); if (grab.seg >= MAX_SEG) rec.stop(); }, 500);
  rec.start(1000); msg(""); pintarAdjuntos();
}
const pararGrab = () => { if (grab?.rec.state === "recording") grab.rec.stop(); };

async function anadirFotos(files) {
  const borrador = bor(); if (!borrador) return;
  for (const f of files) {
    if (borrador.fotos.length >= 12) { msg("Como mucho 12 fotos por página."); break; }
    try { const r = await medios.reducirFoto(f); borrador.fotos.push({ id: "f-" + uid(), blob: r.blob, url: URL.createObjectURL(r.blob), w: r.w, h: r.h, nueva: true }); }
    catch (e) { msg("No se ha podido leer una de las fotos."); }
    pintarAdjuntos();
  }
}

async function guardarHoja(form) {
  if (grab) { msg("Para la grabación antes de guardar."); return; }
  const prev = form.dataset.id ? pagina(form.dataset.id) : null, id = prev?.id || "p-" + uid(), texto = $("#h-texto").value.replace(/\s+$/, "");
  const b = borradores[form.dataset.id] || nuevaHoja(prev);
  if (!texto.trim() && !b.audio && !b.fotos.length) { msg("Escribe algo, graba o añade una foto."); return; }
  try {
    // fotos nuevas → a este navegador; las quitadas → fuera
    const fotos = [];
    for (const f of b.fotos) {
      if (f.nueva) { await medios.guardar(f.id, f.blob); pendiente(f.id); fotos.push({ id: f.id, mime: f.blob.type, bytes: f.blob.size, partes: medios.partes(f.blob.size), w: f.w, h: f.h }); }
      else fotos.push({ id: f.id, mime: f.mime, bytes: f.bytes, partes: f.partes, w: f.w, h: f.h });
    }
    for (const f of prev?.fotos || []) if (!fotos.some(x => x.id === f.id)) { medios.borrar(f.id); window.nube?.borrarMedio?.(f.id, f.partes); }
    let audio = null, nuevoAudio = false;
    if (b.audio?.nuevo) { const aid = "a-" + uid(); await medios.guardar(aid, b.audio.blob); pendiente(aid); audio = { id: aid, mime: b.audio.blob.type, bytes: b.audio.blob.size, partes: medios.partes(b.audio.blob.size), dur: Math.round(b.audio.dur) }; nuevoAudio = true; }
    else if (b.audio) audio = { id: b.audio.id, mime: b.audio.mime, bytes: b.audio.bytes, partes: b.audio.partes, dur: b.audio.dur };
    if (prev?.audio && prev.audio.id !== audio?.id) { medios.borrar(prev.audio.id); window.nube?.borrarMedio?.(prev.audio.id, prev.audio.partes); }
    const o = { id, fecha: prev?.fecha || hoy(), texto, audio, fotos, transcripcion: nuevoAudio || !audio ? "" : prev?.transcripcion || "", respuesta: prev?.respuesta || "" };
    const e = guardarDoc(o); if (e) { msg(e); return; }
  } catch (e) { msg("No se ha podido guardar el audio o las fotos en este navegador."); return; }
  window.nube?.subirMedios?.();
  delete borradores[form.dataset.id];
  if (prev) { location.hash = "#p/" + encodeURIComponent(id); return; }
  localStorage.removeItem(BORR); mostrar = Math.max(mostrar, 30); render(); msg("Guardado.");
  setTimeout(() => { const m = $("#h-msg"); if (m?.textContent === "Guardado.") m.textContent = ""; }, 2500);
}

// ── Vistas ──
const vista = () => $("#vista");
function inicio() {
  const q = filtro.trim();
  vista().innerHTML = (q ? "" : hojaHTML()) + `<section id="diario" aria-label="Páginas">${q ? `<p class="cuenta-busqueda" id="n-res"></p>` : ""}${diario(q ? buscar(q) : paginas(), q)}</section>`;
  if (q) { const n = buscar(q).length; $("#n-res").textContent = `${n} ${n === 1 ? "página" : "páginas"} con «${q}»`; resaltar($("#diario"), q); }
  else { if (!borradores[""]) nuevaHoja(); pintarAdjuntos(); autoAlto($("#h-texto")); }
  cargarFotos(); observarMas();
}
function abierta(id) {
  const p = pagina(id);
  if (!p) { vista().innerHTML = `<p class="vacio">Esta página ya no está en el cuaderno. <a href="#">Volver</a></p>`; return; }
  vista().innerHTML = `<a class="volver" href="#" data-a="volver">← Cuaderno</a>
    <article class="pag abierta" data-id="${esc(p.id)}">
      <p class="fecha-pag">${diaLargo(p.fecha)}${p.base ? " · pasada a limpio de los chats" : ""}</p>
      ${fotosHTML(p.fotos, true)}
      <div class="texto">${md(p.texto)}</div>
      ${audioHTML(p.audio)}
      ${p.audio && !p.transcripcion ? `<p class="sutil">Audio sin pasar a texto.</p>` : ""}
      ${p.transcripcion ? `<div class="transcripcion abierta-t"><b>Lo que dijiste</b>${md(p.transcripcion)}</div>` : ""}
      ${p.respuesta ? `<div class="respuesta"><b>Respuesta</b>${md(p.respuesta)}</div>` : ""}
      <div class="acciones fin">
        <a class="btn" href="#editar/${encodeURIComponent(p.id)}">Editar</a>
        <button type="button" class="btn" data-a="borrar">Borrar</button>
      </div>
    </article>`;
  if (filtro.trim()) resaltar($(".pag.abierta .texto"), filtro);
  cargarFotos();
}
function editar(id) {
  const p = pagina(id); if (!p) { abierta(id); return; }
  vista().innerHTML = `<a class="volver" href="#p/${encodeURIComponent(id)}">← Volver a la página</a>` + hojaHTML(p);
  if (!document.querySelector(".editando")) return;
  nuevaHoja(p); pintarAdjuntos(); const t = $("#h-texto"); autoAlto(t); t.focus();
}
function indice() {
  const c = {}, mias = {};
  for (const p of paginas()) for (const e of etiquetas(p.texto)) { c[e] = (c[e] || 0) + 1; if (!p.base) mias[e] = (mias[e] || 0) + 1; }
  const lista = (o, orden) => `<ul class="indice">${Object.entries(o).sort(orden).map(([e, n]) => `<li><a href="#buscar/${encodeURIComponent(e)}">${esc(e.slice(1).replace(/-/g, " "))}</a><span>${n}</span></li>`).join("")}</ul>`;
  const az = (a, b) => a[0].localeCompare(b[0], "es");
  vista().innerHTML = `<a class="volver" href="#">← Cuaderno</a><h2 class="tit-vista">Índice</h2>
    <p class="sutil">${paginas().length} páginas. Toca una palabra para ver todas sus páginas. Para que algo salga aquí, escríbelo con # delante: #mexicana, #duda…</p>
    ${Object.keys(mias).length ? `<h3 class="sub">Lo tuyo</h3>${lista(mias, (a, b) => b[1] - a[1] || az(a, b))}` : ""}
    <h3 class="sub">Todo, de la A a la Z</h3>${lista(c, az)}`;
}

let ultimaRuta = "", scrollInicio = 0, pasos = 0;
function render() {
  const h = decodeURIComponent(location.hash.slice(1));
  const [r, ...resto] = h.split("/"), arg = resto.join("/");
  const enLista = x => x === "" || x === "buscar";
  if (enLista(ultimaRuta) && !enLista(r)) scrollInicio = scrollY;
  if (r === "buscar") { if (filtro !== arg) { filtro = arg; mostrar = 30; } $("#q").value = filtro; abrirBusca(true); }
  else if (r === "" && filtro && !$("#busca").hidden) { /* sigue buscando */ }
  if (r === "p" && arg) abierta(arg);
  else if (r === "editar" && arg) editar(arg);
  else if (r === "indice") indice();
  else inicio();
  const volviendo = enLista(r) && !enLista(ultimaRuta);
  scrollTo(0, volviendo ? scrollInicio : 0);
  ultimaRuta = r;
}
function abrirBusca(si) {
  const b = $("#busca"); b.hidden = !si; $("#b-buscar").setAttribute("aria-expanded", String(si));
  if (!si) { filtro = ""; $("#q").value = ""; }
}
// «Más páginas» se carga solo al llegar abajo
let obs;
function observarMas() {
  obs?.disconnect(); const m = $("#mas"); if (!m || !("IntersectionObserver" in window)) return;
  obs = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) masPaginas(); }, { rootMargin: "600px" }); obs.observe(m);
}
function masPaginas() {
  const lista = filtro.trim() ? buscar(filtro) : paginas(), d = $("#diario"); if (!d) return;
  const antes = mostrar; mostrar += 30;
  // solo se añade lo nuevo, para no perder lo que estés escribiendo arriba
  $("#mas")?.remove();
  let dia = lista[antes - 1]?.fecha, html = "";
  for (const p of lista.slice(antes, mostrar)) { if (p.fecha !== dia) { dia = p.fecha; html += `<h2 class="dia">${diaLargo(p.fecha)}</h2>`; } html += tarjeta(p); }
  if (lista.length > mostrar) html += `<div id="mas" class="mas"><button type="button" class="btn" data-a="mas">Más páginas (${lista.length - mostrar})</button></div>`;
  d.insertAdjacentHTML("beforeend", html);
  if (filtro.trim()) resaltar(d, filtro);
  cargarFotos(d); observarMas();
}

// ── Eventos ──
addEventListener("hashchange", () => { pasos++; render(); });
document.addEventListener("input", e => {
  if (e.target.id === "h-texto") { autoAlto(e.target); if (!e.target.closest("form").dataset.id) ls.set(BORR, e.target.value); }
  if (e.target.id === "q") {
    filtro = e.target.value; mostrar = 30;
    history.replaceState(null, "", filtro ? "#buscar/" + encodeURIComponent(filtro) : location.pathname + location.search);
    ultimaRuta = filtro ? "buscar" : ""; inicio();
  }
});
document.addEventListener("change", e => { if (e.target.id === "h-foto" && e.target.files?.length) { anadirFotos([...e.target.files]); e.target.value = ""; } });
document.addEventListener("submit", e => { if (e.target.matches("form.hoja")) { e.preventDefault(); guardarHoja(e.target); } if (e.target.matches("#busca")) { e.preventDefault(); $("#q").blur(); } });
document.addEventListener("keydown", e => {
  if (e.target.id === "h-texto" && e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); guardarHoja(e.target.closest("form")); }
  if (e.target.id === "q" && e.key === "Escape") { abrirBusca(false); location.hash = ""; }
});
let confirmar = 0;
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-a]"), a = b?.dataset.a;
  if (e.target.closest("#b-buscar")) {
    const abierta = !$("#busca").hidden;
    if (abierta) { abrirBusca(false); if (location.hash) location.hash = ""; else inicio(); }
    else { abrirBusca(true); $("#q").focus(); }
    return;
  }
  if (!a) return;
  if (a === "grabar") grabar();
  else if (a === "parar") pararGrab();
  else if (a === "quitar-audio") { if (bor()) bor().audio = null; pintarAdjuntos(); }
  else if (a === "quitar-foto") { bor()?.fotos.splice(+b.dataset.i, 1); pintarAdjuntos(); }
  else if (a === "poner-tag") {
    const t = $("#h-texto"), v = t.value, tag = b.dataset.t;
    if (!etiquetas(v).includes(tag)) { t.value = v + (v && !/\s$/.test(v) ? " " : "") + tag + " "; t.dispatchEvent(new Event("input", { bubbles: true })); }
    t.focus();
  }
  else if (a === "mas") masPaginas();
  else if (a === "oir") {
    const m = JSON.parse(b.dataset.m); b.disabled = true; b.textContent = "Cargando…";
    const u = await urlMedio(m);
    if (!u) { b.textContent = "Este audio aún no está en este dispositivo"; return; }
    const au = document.createElement("audio"); au.controls = true; au.src = u; b.replaceWith(au); au.play().catch(() => {});
  }
  else if (a === "ver-foto") { const img = b.querySelector("img"); if (img?.src) { $("#visor img").src = img.src; $("#visor").showModal(); } }
  else if (a === "cerrar-visor") $("#visor").close();
  else if (a === "borrar") {
    if (Date.now() - confirmar > 4000) { confirmar = Date.now(); b.textContent = "¿Seguro? Pulsa otra vez"; b.classList.add("rojo"); return; }
    borrarPagina(b.closest(".pag").dataset.id); location.hash = filtro ? "#buscar/" + encodeURIComponent(filtro) : "";
  }
  else if (a === "volver") { e.preventDefault(); pasos > 0 ? history.back() : (location.hash = filtro ? "#buscar/" + encodeURIComponent(filtro) : ""); }
});
$("#visor").addEventListener("click", e => { if (e.target.id === "visor" || e.target.tagName === "IMG") $("#visor").close(); });

// ── Para nube.js ──
window.cocinaAPI = {
  local: () => docs, check, saveLocal: a => { docs = a; return saveLocal(a); },
  refrescar() { docs = local(); if (!document.querySelector("form.hoja.editando") && !($("#h-texto") && document.activeElement === $("#h-texto"))) { const y = scrollY; render(); scrollTo(0, y); } },
  vaciar() { try { localStorage.removeItem(LS); localStorage.removeItem(PEND); localStorage.removeItem(TB); } catch (e) {} docs = []; render(); },
  pendientes: () => ls.get(PEND, []),
  subido(id) { ls.set(PEND, ls.get(PEND, []).filter(x => x !== id)); },
  leerMedio: id => medios.leer(id).catch(() => null)
};

render();

// Versión nueva: ventana centrada que borra la copia guardada y recarga.
if ("serviceWorker" in navigator) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (habia) $("#nuevaVersion").showModal?.(); });
}
$("#actualizar").addEventListener("click", async () => {
  if (navigator.onLine) try { for (const k of await caches.keys()) if (k.startsWith(PRE) || k.startsWith("cocina-app-")) await caches.delete(k); } catch (e) {}
  location.reload();
});
