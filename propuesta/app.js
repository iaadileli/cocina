// Cocina: recetas (generales y de Tailandia), intentos y notas de texto y de audio.
// Rutas por hash. Se guarda en este navegador (localStorage; el audio en IndexedDB) y, si entras, en tu cuenta (nube.js).
import { REGIONES, RUTA, PLATOS, RECETAS as TH, DESPENSA } from "../datos-tailandia.js";
import { CATEGORIAS, GENERALES } from "../recetas.js";
import { ETIQUETAS } from "./etiquetas.js";
import * as audio from "../audio.js";

// Las claves «cocina-th-*» vienen de la web tailandesa: NO cambiarlas, o se pierden los intentos guardados.
const LS = "cocina-th-v1", PRE = "cocina-app-", PEND = PRE + "audio-pend";
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const RECETAS = [...GENERALES.map(r => ({ ...r, general: true })).sort((a, b) => a.titulo.localeCompare(b.titulo, "es")), ...TH];
const R = Object.fromEntries(RECETAS.map(r => [r.id, r]));
const REG = Object.fromEntries(REGIONES.map(r => [r.id, r]));
const CAT = Object.fromEntries(CATEGORIAS.map(c => [c.id, c]));
const nombre = r => r.general ? r.titulo : r.es;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const fechaES = f => { const [a, m, d] = String(f).split("-"); return d ? `${+d}-${["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"][m - 1]}-${a}` : f; };
const minSeg = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// ── Almacén: intentos, recetas dominadas y notas, todos con {id, tipo, creado} ──
const txt = (v, n) => typeof v === "string" && v.length <= n;
const fecha = f => /^\d{4}-\d{2}-\d{2}$/.test(f);
function check(o) {
  if (!o || typeof o !== "object" || typeof o.id !== "string" || !o.id || o.id.length > 80) return null;
  if (o.creado != null && typeof o.creado !== "number") return null;
  if (o.tipo === "intento") {
    if (!R[o.receta] || !fecha(o.fecha) || !txt(o.salio ?? "", 4000) || !txt(o.cambiar ?? "", 4000)) return null;
    const nota = Number(o.nota) || 0; if (nota < 0 || nota > 5) return null;
    return { id: o.id, tipo: "intento", receta: o.receta, fecha: o.fecha, nota, salio: o.salio ?? "", cambiar: o.cambiar ?? "", creado: o.creado || 0 };
  }
  if (o.tipo === "dominada") {
    if (!R[o.receta] || o.id !== "dom-" + o.receta) return null;
    return { id: o.id, tipo: "dominada", receta: o.receta, valor: o.valor === true, creado: o.creado || 0 };
  }
  if (o.tipo === "nota") {
    // la receta es solo un enlace: si un día cambia de nombre, la nota no se pierde
    if (!fecha(o.fecha) || !txt(o.texto ?? "", 8000) || !txt(o.transcripcion ?? "", 20000) || !txt(o.receta ?? "", 80) || !["", "leida", "aplicada"].includes(o.estado ?? "")) return null;
    let a = null;
    if (o.audio != null) {
      const x = o.audio;
      if (typeof x !== "object" || !txt(x.mime, 80) || !(x.bytes > 0 && x.bytes <= 20 * audio.PARTE) || !(x.dur >= 0 && x.dur <= 3600)) return null;
      a = { mime: x.mime, bytes: +x.bytes, partes: audio.partes(+x.bytes), dur: +x.dur };
    }
    if (!(o.texto ?? "").trim() && !a) return null;
    return { id: o.id, tipo: "nota", fecha: o.fecha, texto: o.texto ?? "", receta: o.receta ?? "", audio: a, transcripcion: o.transcripcion ?? "", estado: o.estado ?? "", creado: o.creado || 0 };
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
const notas = () => docs.filter(x => x.tipo === "nota").sort((a, b) => b.creado - a.creado);
const dominada = id => docs.some(x => x.tipo === "dominada" && x.receta === id && x.valor);
function estado(id) {
  if (dominada(id)) return `<span class="est d">Dominada</span>`;
  const n = intentosDe(id).length;
  return n ? `<span class="est t">${n} ${n === 1 ? "intento" : "intentos"}</span>` : `<span class="est p">Sin probar</span>`;
}

// ── Escalar: cantidades en gramos ──
const fmt = v => { const d = v < 1 ? 2 : v < 10 ? 1 : 0, m = 10 ** d; return (Math.round(v * m) / m).toLocaleString("es-ES", { maximumFractionDigits: d }); };
const pesar = (g, f) => Array.isArray(g) ? `${fmt(g[0] * f)}–${fmt(g[1] * f)} g` : `${fmt(g * f)} g`;
// piezas (huevos, dientes de ajo…): se redondean a la media unidad
const unidades = (u, f) => { const v = Array.isArray(u) ? u.map(x => x * f) : [u * f], r = x => Math.max(0.5, Math.round(x * 2) / 2).toLocaleString("es-ES");
  return v.length > 1 ? `${r(v[0])}–${r(v[1])}` : r(v[0]); };
const escala = {};   // id de receta → cantidad elegida (g o raciones)
const unidad = r => r.rinde?.g ? (r.rinde.de ? `g de ${r.rinde.de}` : "g") : "raciones";
const base = r => r.rinde?.g || r.rinde?.raciones || 0;
const ingGeneral = r => { const b = base(r), f = b ? (escala[r.id] ?? b) / b : 1;
  return r.ing.map(i => { const k = i.fijo ? 1 : f;
    const cant = i.g != null ? pesar(i.g, k) : i.u != null ? unidades(i.u, k) : "";
    return `<li>${cant ? `<b class="peso">${cant}</b> ` : ""}${esc(i.n)}${i.txt ? `: ${esc(i.txt)}` : ""}${i.fijo && f !== 1 ? `<span class="nota-ing">No se multiplica: es lo que hace falta para cocinar.</span>` : ""}${i.nota ? `<span class="nota-ing">${esc(i.nota)}</span>` : ""}</li>`; }).join(""); };

// ── Vistas ──
const tarjeta = r => r.general
  ? `<a class="rec" href="#r/${r.id}"><div><div class="tit">${esc(r.titulo)}</div><div class="es">${esc([CAT[r.cat]?.nombre, r.cocina].filter(Boolean).join(" · "))}</div></div>${estado(r.id)}</a>`
  : `<a class="rec" href="#r/${r.id}"><div><div class="th" lang="th">${esc(r.th)}</div><div class="rom">${esc(r.rom)}</div><div class="es">${esc(r.es)} · Tailandia</div></div>${estado(r.id)}</a>`;
const recetasDe = reg => TH.filter(r => r.region === reg);
function idsRegion(reg) {
  if (PLATOS[reg]) return [...new Set(PLATOS[reg].flatMap(p => p.recetas || []))];
  return recetasDe(reg).filter(r => r.tipo !== "guia").map(r => r.id);
}

const sinTildes = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const textoDe = r => sinTildes([nombre(r), r.th, r.rom, r.intro, r.cocina, ...(r.ing || []).map(i => typeof i === "string" ? i : i.n)].join(" "));
let busca = "";

const cabTailandia = tab => `<div class="sec-th"><div class="th" lang="th">ครัวไทย</div><h2>Cocina tailandesa</h2><p>Toda Tailandia: bases, salsas y las cuatro regiones.</p>
  <div class="chips" role="group" aria-label="Tailandia"><a class="chip" href="#tailandia" aria-pressed="${tab === "ruta"}">Ruta</a><a class="chip salsas" href="#salsas" aria-pressed="${tab === "salsas"}">Salsas</a><a class="chip" href="#g/cocina/Tailandia">Todas sus recetas</a></div></div>`;

function vRuta() {
  return cabTailandia("ruta") + `<p class="intro">El orden que te propongo. Cada paso abre su parte: recetas, estado y tus intentos.</p><div class="ruta">${RUTA.map(p => {
    const ids = idsRegion(p.region), hechas = ids.filter(dominada).length, prob = ids.filter(i => intentosDe(i).length || dominada(i)).length;
    const pend = PLATOS[p.region] ? PLATOS[p.region].filter(x => !x.recetas).length : 0;
    return `<a class="paso" href="#region/${p.region}"><b class="n">${p.paso}</b><div><h3>${esc(p.titulo)}<span class="th" lang="th">${esc(REG[p.region].th)}</span></h3><p>${esc(p.txt)}</p>
      <div class="barra" aria-hidden="true"><i style="width:${ids.length ? Math.round(100 * prob / ids.length) : 0}%"></i></div></div>
      <div class="prog">${prob}/${ids.length} probadas<br>${hechas} dominadas${pend ? `<br><span style="color:var(--mute)">${pend} por escribir</span>` : ""}</div></a>`;
  }).join("")}</div>`;
}

function vRegion(reg) {
  const g = REG[reg]; if (!g) return vRuta();
  let h = (reg === "salsas" ? cabTailandia("salsas") : `<a class="volver" href="#tailandia">‹ Tailandia</a>`) + `<h2><span class="th" lang="th" style="color:var(--chi)">${esc(g.th)}</span> · ${esc(g.nombre)}</h2><p class="intro">${esc(g.intro)}</p>`;
  if (PLATOS[reg]) {
    h += PLATOS[reg].map(p => `<div class="plato"><div class="th" lang="th">${esc(p.th)}</div><div class="rom">${esc(p.rom)}</div><div class="es">${esc(p.es)}</div>
      <div class="ls">${p.recetas ? p.recetas.map(id => `<a class="chip" href="#r/${id}">${esc(R[id].es)} ${estado(id)}</a>`).join("") : `<span class="est f">Receta por escribir</span>`}</div></div>`).join("");
  } else h += `<div class="lista">${recetasDe(reg).map(tarjeta).join("")}</div>`;
  return h;
}

const origenTag = r => r.origen === "chat" ? `<span class="tag chat">Del chat · ${esc(r.fecha)}</span>`
  : r.origen === "mixta" ? `<span class="tag chat">Del chat (ingredientes) · ${esc(r.fecha)}</span>`
  : r.origen === "dictada" ? `<span class="tag chat">Dictada · ${esc(r.fecha)}</span>` : `<span class="tag nueva">Escrita para esta web · revisada</span>`;

function vReceta(id, editando) {
  const r = R[id]; if (!r) return `<p class="empty">No existe esa receta.</p>`;
  let h = `<article class="receta" style="--c:${colorDe(r)}">`;
  if (r.general) {
    h += `<div class="cab"><a class="volver" href="#recetas">‹ Recetas</a><div class="pais">${esc([r.cocina, CAT[r.cat]?.nombre].filter(Boolean).join(" · "))}</div><h1>${esc(r.titulo)}</h1></div>
      <div class="meta">${tagsEt(r)}${origenTag(r)}${estado(r.id)}</div><p class="intro">${esc(r.intro)}</p>`;
    const b = base(r), u = unidad(r);
    h += `<h2>Ingredientes</h2>${b ? `<div class="escala"><label for="esc">${r.rinde.de ? "Con" : "Quiero hacer"}</label><span class="campo"><input id="esc" type="number" inputmode="decimal" min="0" step="any" value="${fmt(escala[id] ?? b).replace(",", ".")}" data-base="${b}"> ${u}</span>
      <span class="chips" role="group" aria-label="Multiplicar">${[0.5, 1, 2, 5].map(x => `<button type="button" class="chip" data-x="${x}" aria-pressed="${(escala[id] ?? b) === b * x}">×${fmt(x)}</button>`).join("")}</span>
      <span class="rinde">La receta base: ${fmt(b)} ${u}${r.rinde.txt ? ` (${esc(r.rinde.txt)})` : ""}.</span></div>` : ""}
      ${!b && r.rinde?.txt ? `<p class="sub">Sale: ${esc(r.rinde.txt)}</p>` : ""}<ul id="ing">${ingGeneral(r)}</ul>`;
  } else {
    const g = REG[r.region];
    h += `<div class="cab"><a class="volver" href="#region/${r.region}">‹ Tailandia · ${esc(g.nombre)}</a><div class="th" lang="th">${esc(r.th)}</div><div class="rom">${esc(r.rom)}</div><h1>${esc(r.es)}</h1></div>
    <div class="meta">${tagsEt(r)}${origenTag(r)}${r.para ? `<span class="tag">Para ${esc(r.para)}</span>` : ""}${r.tipo === "guia" ? "" : estado(r.id)}</div>
    <p class="intro">${esc(r.intro)}</p>${r.nota ? `<p class="intro"><i>${esc(r.nota)}</i></p>` : ""}`;
    if (r.tipo === "guia") return h + `<div class="guia">${r.secciones.map(s => `<h2>${esc(s.t)}</h2><ul>${s.l.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div></article>`;
    h += `<h2>Ingredientes</h2><ul>${r.ing.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  }
  h += `<h2>Cómo se hace</h2><ol>${r.pasos.map(x => `<li><span>${esc(x)}</span></li>`).join("")}</ol>
    ${r.claves?.length ? `<div class="claves"><h2 style="margin-top:4px">Claves</h2><ul>${r.claves.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
    <div class="acciones"><button type="button" class="btn pri" data-a="nuevo">Apuntar un intento</button>
    <a class="btn" href="#notas/nueva/${id}">Añadir una nota</a>
    <button type="button" class="btn ${dominada(id) ? "ok" : ""}" data-a="dominar" aria-pressed="${dominada(id)}">${dominada(id) ? "✓ Dominada" : "Marcar como dominada"}</button></div>`;
  if (editando) h += formIntento(id, editando === "nuevo" ? null : docs.find(x => x.id === editando));
  const ints = intentosDe(id), ns = notas().filter(n => n.receta === id);
  h += `<h2>Tus intentos</h2>${ints.length ? ints.map(o => fichaIntento(o)).join("") : `<p class="empty">Todavía ninguno. Cuando la hagas, apunta cómo salió y qué cambiarías.</p>`}`;
  if (ns.length) h += `<h2>Notas</h2>${ns.map(n => fichaNota(n)).join("")}`;
  return h + relacionadas(r) + `</article>`;
}

const estrellas = n => n ? "★".repeat(n) + "☆".repeat(5 - n) : "";
const fichaIntento = (o, conReceta) => `<div class="int" data-id="${esc(o.id)}"><div class="f"><span>${fechaES(o.fecha)} ${conReceta ? `· <a href="#r/${o.receta}">${esc(nombre(R[o.receta]))}</a>` : ""}</span><span class="v" aria-label="${o.nota} de 5">${estrellas(o.nota)}</span></div>
  ${o.salio ? `<p><b>Cómo salió</b>${esc(o.salio)}</p>` : ""}${o.cambiar ? `<p><b>Qué cambiaría</b>${esc(o.cambiar)}</p>` : ""}
  <div class="acts"><a class="btn sm" href="#r/${o.receta}/editar/${encodeURIComponent(o.id)}">Editar</a><button type="button" class="btn sm" data-a="borrar" data-id="${esc(o.id)}">Borrar</button></div></div>`;

function formIntento(id, o) {
  const v = o || { fecha: hoy(), nota: 0, salio: "", cambiar: "" };
  return `<form class="intento" data-receta="${id}" data-id="${o ? esc(o.id) : ""}">
    <div><label for="i-fecha">Fecha</label><input id="i-fecha" type="date" value="${esc(v.fecha)}" required></div>
    <div><label for="i-salio">¿Cómo salió?</label><textarea id="i-salio" placeholder="Punto de sal, ácido, picante, textura…">${esc(v.salio)}</textarea></div>
    <div><label for="i-cambiar">¿Qué cambiarías la próxima vez?</label><textarea id="i-cambiar" placeholder="Menos caldo, más lima, otro corte…">${esc(v.cambiar)}</textarea></div>
    <div><span style="font-size:14px;font-weight:600">¿Qué tal estaba?</span><div class="estrellas" role="group" aria-label="Valoración">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-pressed="${n <= v.nota}" aria-label="${n} de 5">★</button>`).join("")}</div></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" type="submit">Guardar intento</button><a class="btn" href="#r/${id}">Cancelar</a></div></form>`;
}

function vIntentos() {
  const a = docs.filter(x => x.tipo === "intento").sort((x, y) => y.fecha.localeCompare(x.fecha) || y.creado - x.creado);
  return `<p class="intro">Todo lo que has cocinado, lo último primero. Para apuntar uno nuevo, abre su receta.</p>${a.length ? a.map(o => fichaIntento(o, true)).join("") : `<p class="empty">Aún no hay intentos.</p>`}`;
}

// ── Notas (texto y audio) ──
const ESTADO_NOTA = { "": ["Nueva", "p"], leida: ["Leída", "t"], aplicada: ["Pasada a la web", "d"] };
const fichaNota = (n, conReceta) => `<div class="int nota" data-id="${esc(n.id)}"><div class="f"><span>${fechaES(n.fecha)}${conReceta && R[n.receta] ? ` · <a href="#r/${n.receta}">${esc(nombre(R[n.receta]))}</a>` : ""}</span><span class="est ${ESTADO_NOTA[n.estado][1]}">${ESTADO_NOTA[n.estado][0]}</span></div>
  ${n.texto ? `<p>${esc(n.texto)}</p>` : ""}
  ${n.audio ? `<div class="audio" data-audio="${esc(n.id)}"><button type="button" class="btn sm" data-a="escuchar" data-id="${esc(n.id)}">▶ Escuchar (${minSeg(n.audio.dur)})</button></div>` : ""}
  ${n.transcripcion ? `<p><b>Transcripción</b>${esc(n.transcripcion)}</p>` : n.audio ? `<p class="sub">Audio sin transcribir todavía.</p>` : ""}
  <div class="acts"><a class="btn sm" href="#notas/editar/${encodeURIComponent(n.id)}">Editar</a><button type="button" class="btn sm" data-a="borrar" data-id="${esc(n.id)}">Borrar</button></div></div>`;

let borrador = null;   // audio recién grabado en el formulario: { blob, dur } o { quitar: true }
let grab = null;       // grabación en curso
const MAX_SEG = 15 * 60;

function formNota(n, receta) {
  const v = n || { texto: "", receta: receta || "" };
  const opciones = RECETAS.filter(r => r.tipo !== "guia").map(r => `<option value="${r.id}"${v.receta === r.id ? " selected" : ""}>${esc(nombre(r))}${r.general ? "" : " (Tailandia)"}</option>`).join("");
  return `<form class="nota" data-id="${n ? esc(n.id) : ""}">
    <div><label for="n-texto">Nota</label><textarea id="n-texto" placeholder="Una idea, un cambio, una receta nueva…">${esc(v.texto)}</textarea></div>
    <div><span style="font-size:14px;font-weight:600">Audio</span><div id="grabacion">${pintaGrab(n)}</div></div>
    <div><label for="n-receta">De qué receta (opcional)</label><select id="n-receta"><option value="">Ninguna en concreto</option>${opciones}</select></div>
    <p class="aviso" id="n-msg" role="status"></p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" type="submit">Guardar nota</button><a class="btn" href="#notas" data-a="cancelar-nota">Cancelar</a></div></form>`;
}
function pintaGrab(n) {
  if (grab) return `<div class="grabando"><span class="punto" aria-hidden="true"></span> Grabando <b id="g-tiempo">${minSeg(grab.seg)}</b> <button type="button" class="btn pri sm" data-a="parar">■ Parar</button></div>`;
  if (borrador?.blob) return `<div class="audio-listo"><audio controls src="${borrador.url}"></audio> <span class="sub">${minSeg(borrador.dur)}</span> <button type="button" class="btn sm" data-a="quitar-audio">Quitar audio</button></div>`;
  if (n?.audio && !borrador?.quitar) return `<div class="audio-listo"><span>Tiene un audio de ${minSeg(n.audio.dur)}.</span> <button type="button" class="btn sm" data-a="quitar-audio">Quitar audio</button> <button type="button" class="btn sm" data-a="grabar">🎙 Grabar otro</button></div>`;
  return `<button type="button" class="btn" data-a="grabar">🎙 Grabar audio</button>`;
}
const repintaGrab = () => { const g = $("#grabacion"); if (g) g.innerHTML = pintaGrab(docs.find(x => x.id === $("form.nota")?.dataset.id)); };
const tipoAudio = () => ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"].find(t => window.MediaRecorder?.isTypeSupported?.(t)) || "";

async function grabar() {
  const msg = $("#n-msg");
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { msg.textContent = "Este navegador no deja grabar audio."; return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
  catch (e) { msg.textContent = e.name === "NotAllowedError" ? "Sin permiso para el micrófono: actívalo en los ajustes del navegador." : "No se ha podido abrir el micrófono."; return; }
  const mime = tipoAudio(), rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 48000 } : {}), trozos = [];
  grab = { rec, seg: 0, inicio: Date.now() };
  rec.ondataavailable = e => e.data.size && trozos.push(e.data);
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop()); clearInterval(grab?.reloj);
    const dur = grab ? (Date.now() - grab.inicio) / 1000 : 0; grab = null;
    const blob = new Blob(trozos, { type: rec.mimeType || mime || "audio/webm" });
    if (borrador?.url) URL.revokeObjectURL(borrador.url);
    borrador = blob.size ? { blob, dur, url: URL.createObjectURL(blob) } : null;
    if (!blob.size) $("#n-msg").textContent = "La grabación ha salido vacía. Prueba otra vez.";
    repintaGrab();
  };
  grab.reloj = setInterval(() => { if (!grab) return; grab.seg = (Date.now() - grab.inicio) / 1000; const t = $("#g-tiempo"); if (t) t.textContent = minSeg(grab.seg); if (grab.seg >= MAX_SEG) rec.stop(); }, 500);
  rec.start(1000); msg.textContent = ""; repintaGrab();
}
const pararGrab = () => { if (grab?.rec.state === "recording") grab.rec.stop(); };

async function guardarNota(f) {
  const msg = $("#n-msg");
  if (grab) { msg.textContent = "Para la grabación antes de guardar."; return; }
  const id = f.dataset.id || "n-" + uid(), prev = docs.find(x => x.id === id), texto = $("#n-texto").value.trim();
  let a = prev?.audio || null, subir = false;
  if (borrador?.quitar || borrador?.blob) { if (prev?.audio) { audio.borrar(id); window.nube?.borrarAudio?.(id, prev.audio.partes); } a = null; }
  if (borrador?.blob) {
    try { await audio.guardar(id, borrador.blob); } catch (e) { msg.textContent = "No se ha podido guardar el audio en este navegador."; return; }
    a = { mime: borrador.blob.type, bytes: borrador.blob.size, partes: audio.partes(borrador.blob.size), dur: Math.round(borrador.dur) }; subir = true;
  }
  if (!texto && !a) { msg.textContent = "Escribe algo o graba un audio."; return; }
  // si cambias una nota, vuelve a «Nueva» para que se lea otra vez
  const o = { id, tipo: "nota", fecha: prev?.fecha || hoy(), texto, receta: $("#n-receta").value, audio: a, transcripcion: subir ? "" : prev?.transcripcion || "", estado: "" };
  if (subir) { try { const p = JSON.parse(localStorage.getItem(PEND) || "[]"); if (!p.includes(id)) p.push(id); localStorage.setItem(PEND, JSON.stringify(p)); } catch (e) {} }
  const err = guardar(o); limpiarBorrador();
  if (subir) window.nube?.subirAudios?.();
  location.hash = o.receta && R[o.receta] && location.hash.includes("/nueva/") ? `#r/${o.receta}` : "#notas";
  if (err) alert(err);
}
const limpiarBorrador = () => { if (borrador?.url) URL.revokeObjectURL(borrador.url); borrador = null; };

async function escuchar(b) {
  const id = b.dataset.id, n = docs.find(x => x.id === id), caja = b.parentNode;
  b.disabled = true; b.textContent = "Cargando…";
  let blob = await audio.leer(id).catch(() => null);
  if (!blob && n?.audio) { blob = await window.nube?.bajarAudio?.(id, n.audio.partes, n.audio.mime).catch(() => null); if (blob) audio.guardar(id, blob).catch(() => {}); }
  if (!blob) { caja.innerHTML = `<span class="sub">El audio no está en este dispositivo${window.nube?.conectado?.() ? " y aún no ha llegado a tu cuenta" : ": entra con tu cuenta para traerlo"}.</span>`; return; }
  caja.innerHTML = `<audio controls src="${URL.createObjectURL(blob)}"></audio>`;
  caja.querySelector("audio").play().catch(() => {});
}

function vNotas(a, b) {
  if (a === "nueva" || a === "editar") {
    const n = a === "editar" ? docs.find(x => x.id === b && x.tipo === "nota") : null;
    return `<a class="volver" href="#notas">‹ Notas</a><h2>${n ? "Editar nota" : "Nueva nota"}</h2>${formNota(n, a === "nueva" ? b : "")}`;
  }
  const l = notas();
  return `<p class="intro">Apunta ideas, cambios o recetas nuevas, por escrito o de viva voz. Desde aquí pasan a las recetas.</p>
    <div class="acciones" style="border:0;margin-top:0;padding-top:0"><a class="btn pri" href="#notas/nueva">Nueva nota</a></div>
    ${l.length ? l.map(n => fichaNota(n, true)).join("") : `<p class="empty">Aún no hay notas.</p>`}`;
}

function vDespensa() {
  return `<div class="desp"><p class="intro">Lo que hay en casa. Por ahora, lo tailandés; lo demás se irá añadiendo. Lo que no está seguro va marcado.</p>
    <h2 class="grupo">Tailandia</h2>${DESPENSA.map(g => `<h3>${esc(g.grupo)}</h3><ul>${g.items.map(i => `<li>${esc(i.n)}${i.duda ? `<span class="duda">sin confirmar</span>` : ""}${i.c ? `<span>${esc(i.c)}</span>` : ""}</li>`).join("")}</ul>`).join("")}</div>`;
}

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
let ultimo = "";
addEventListener("hashchange", () => { const base = location.hash.split("/").slice(0, 2).join("/"); render(); if (base !== ultimo) scrollTo(0, 0); ultimo = base; });

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (b) {
    const id = location.hash.split("/")[1];
    const a = b.dataset.a;
    if (a === "nuevo") { location.hash = `#r/${id}/nuevo`; setTimeout(() => $("#i-salio")?.focus(), 30); }
    else if (a === "dominar") { guardar({ id: "dom-" + id, tipo: "dominada", receta: id, valor: !dominada(id) }); render(); }
    else if (a === "borrar") {
      if (!b.dataset.seguro) { b.dataset.seguro = "1"; b.textContent = "¿Seguro? Pulsa otra vez"; return; }
      const o = docs.find(x => x.id === b.dataset.id);
      if (o?.audio) { audio.borrar(o.id); window.nube?.borrarAudio?.(o.id, o.audio.partes); }
      borrar(b.dataset.id); render();
    }
    else if (a === "grabar") grabar();
    else if (a === "parar") pararGrab();
    else if (a === "quitar-audio") { limpiarBorrador(); borrador = { quitar: true }; repintaGrab(); }
    else if (a === "escuchar") escuchar(b);
    else if (a === "cancelar-nota") limpiarBorrador();
  }
  const s = e.target.closest(".estrellas button"); if (s) { const n = +s.dataset.n, act = s.getAttribute("aria-pressed") === "true" && !s.nextElementSibling?.matches("[aria-pressed=true]"); for (const x of s.parentNode.children) x.setAttribute("aria-pressed", !act && +x.dataset.n <= n); }
  const x = e.target.closest(".escala [data-x]"); if (x) { const i = $("#esc"); i.value = fmt(+i.dataset.base * +x.dataset.x).replace(",", "."); i.dispatchEvent(new Event("input", { bubbles: true })); }
});
document.addEventListener("input", e => {
  if (e.target.id === "buscar") { busca = e.target.value; const l = $("#lista-recetas"); l.innerHTML = listaRecetas(l.dataset.f); }
  if (e.target.id === "esc") {
    const id = location.hash.split("/")[1], r = R[id], v = parseFloat(String(e.target.value).replace(",", "."));
    if (!r || !(v > 0)) return;
    escala[id] = v; $("#ing").innerHTML = ingGeneral(r);
    for (const c of document.querySelectorAll(".escala [data-x]")) c.setAttribute("aria-pressed", Math.abs(v - base(r) * +c.dataset.x) < 1e-9);
  }
});
document.addEventListener("submit", e => {
  const n = e.target.closest("form.nota"); if (n) { e.preventDefault(); guardarNota(n); return; }
  const f = e.target.closest("form.intento"); if (!f) return; e.preventDefault();
  const receta = f.dataset.receta, nota = f.querySelectorAll(".estrellas [aria-pressed=true]").length;
  const o = { id: f.dataset.id || "i-" + uid(), tipo: "intento", receta, fecha: $("#i-fecha").value || hoy(), nota, salio: $("#i-salio").value.trim(), cambiar: $("#i-cambiar").value.trim() };
  const err = guardar(o); location.hash = `#r/${receta}`; if (err) alert(err);
});

$("#sin-cuenta").addEventListener("click", () => { try { sessionStorage.setItem("cocina-th-sin-cuenta", "1"); } catch (e) {} delete document.documentElement.dataset.entrada; scrollTo(0, 0); });

// Lo que usa nube.js
window.cocinaAPI = { local: () => docs, saveLocal: a => { docs = a; return saveLocal(a); }, check,
  refrescar() { docs = local(); if (!document.querySelector("form.intento, form.nota")) render(); },
  vaciar() { try { localStorage.removeItem(LS); localStorage.removeItem(PEND); } catch (e) {} docs = []; render(); },
  pendientes() { try { return JSON.parse(localStorage.getItem(PEND) || "[]"); } catch (e) { return []; } },
  subido(id) { try { localStorage.setItem(PEND, JSON.stringify(this.pendientes().filter(x => x !== id))); } catch (e) {} },
  leerAudio: id => audio.leer(id).catch(() => null) };

render(); ultimo = location.hash.split("/").slice(0, 2).join("/");

// Propuesta: sin service worker.
