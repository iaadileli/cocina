// Cocina: recetas (generales y de Tailandia), intentos y notas de texto y de audio.
// Rutas por hash. Se guarda en este navegador (localStorage; el audio en IndexedDB) y, si entras, en tu cuenta (nube.js).
import { REGIONES, RUTA, PLATOS, RECETAS as TH, DESPENSA } from "../datos-tailandia.js";
import { CATEGORIAS, GENERALES } from "../recetas.js";
import * as audio from "../audio.js";
const opc = async (p, k) => { try { return (await import(p))[k]; } catch (e) { return null; } };
const CLASIF = await opc("../propuesta/clasificacion.js", "CLASIF"), ETIQUETAS = await opc("../propuesta/etiquetas.js", "ETIQUETAS");
const PREGUNTAS = (await opc("../propuesta/preguntas.js", "PREGUNTAS")) || [], INGREDIENTES = (await opc("../propuesta/ingredientes.js", "INGREDIENTES")) || [], EQUIPO = (await opc("../propuesta/equipo.js", "EQUIPO")) || [];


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

const cabTailandia = tab => `<div class="sec-th"><div class="th" lang="th">ครัวไทย</div><h2>Cocina tailandesa</h2><p>Toda Tailandia: bases, salsas y las cuatro regiones.</p>
  <div class="chips" role="group" aria-label="Tailandia"><a class="chip" href="#tailandia" aria-pressed="${tab === "ruta"}">Ruta</a><a class="chip salsas" href="#salsas" aria-pressed="${tab === "salsas"}">Salsas</a><a class="chip" href="#recetas/tailandia">Todas sus recetas</a></div></div>`;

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

// ── PROPUESTA 2: estructura nueva (construir.py la monta con la lógica de ../app.js) ──
const sinT = s => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const CL = CLASIF || {}, ETQ = ETIQUETAS || {};
const PLATOS_SUB = { "arroces-fideos": "Arroces y fideos", carnes: "Carnes", "pescados-mariscos": "Pescados y mariscos", huevos: "Huevos", verduras: "Verduras",
  "legumbres-tofu": "Legumbres y tofu", sopas: "Sopas", ensaladas: "Ensaladas", bebidas: "Bebidas", dulces: "Dulces" };
const BASES_SUB = { salsas: "Salsas y aliños", caldos: "Caldos y dashi", "pastas-tare": "Pastas, tare y sazonadores", fermentos: "Fermentos", conservas: "Conservas y curados" };
// Provisional mientras no llega la clasificación: por la categoría de la receta o su región tailandesa
const CAT2 = { bebidas: ["plato", "bebidas"], salsas: ["base", "salsas"], carnes: ["plato", "carnes"], pescados: ["plato", "pescados-mariscos"], huevos: ["plato", "huevos"],
  arroces: ["plato", "arroces-fideos"], pastas: ["plato", "arroces-fideos"], legumbres: ["plato", "legumbres-tofu"], verduras: ["plato", "verduras"], caldos: ["plato", "sopas"],
  conservas: ["base", "conservas"], fermentos: ["base", "fermentos"], dulces: ["plato", "dulces"] };
function clas(r) {
  const c = CL[r.id]; if (c) return c;
  if (r.tipo === "guia") return { tipo: "guia" };
  if (r.general) { const [tipo, sub] = CAT2[r.cat] || ["plato", "verduras"]; return { tipo, sub }; }
  return r.region === "salsas" ? { tipo: "base", sub: "salsas" } : r.region === "bases" ? { tipo: "base", sub: "pastas-tare" } : { tipo: "plato", sub: "arroces-fideos" };
}
const cocinaDe = r => r.general ? (r.cocina || "") : "Tailandia";
const VISIBLES = RECETAS.filter(r => clas(r).tipo !== "guia");
const deTipo = (t, sub) => VISIBLES.filter(r => clas(r).tipo === t && (!sub || clas(r).sub === sub));
const subNombre = c => (c.tipo === "base" ? BASES_SUB : PLATOS_SUB)[c.sub] || "";
const hecha = id => dominada(id) || intentosDe(id).length > 0;
const et = r => ETQ[r.id] || { tecnicas: [], base: [], tiempo: "" };
const TIEMPO = { rapida: "Menos de 30 min", media: "30–90 min", larga: "Más de hora y media", dias: "Días o semanas" };

// Técnicas que enseñan algo (agrupadas); las genéricas («cocido», «extracción», «plancha»…) se quedan fuera
const TECNICAS = [
  { id: "fermentar-curar", nombre: "Fermentar, curar y encurtir", de: ["fermentacion", "curado-sal", "salmuera", "encurtido"], txt: "Sal, tiempo y microbios: koji, nukadoko, salazones, salmueras y encurtidos." },
  { id: "mortero", nombre: "Mortero y pastas", de: ["mortero"], txt: "Majar para soltar aceites: pastas de curry, nam prik, som tum." },
  { id: "tostar", nombre: "Tostar en seco", de: ["tostado"], txt: "Arroz, chiles y especias tostados sin grasa: khao khua, prik pon." },
  { id: "wok", nombre: "Wok", de: ["wok"], txt: "Fuego muy alto y movimiento constante." },
  { id: "sous-vide", nombre: "Sous vide", de: ["sous-vide"], txt: "Temperatura exacta durante mucho tiempo." },
  { id: "brasa", nombre: "Brasa y parrilla", de: ["brasa"], txt: "Calor directo, humo y costra." },
  { id: "fritura", nombre: "Fritura", de: ["fritura"], txt: "Aceite caliente: rebozados, tofu frito, chicharrón." },
  { id: "guisar", nombre: "Guisar", de: ["guiso"], txt: "Cocción larga y suave en líquido." },
  { id: "vapor", nombre: "Vapor", de: ["vapor"], txt: "Cocer sin tocar el agua." },
  { id: "emulsion", nombre: "Emulsiones", de: ["emulsion"], txt: "Grasa y agua juntas: mayonesa, salsas ligadas." },
  { id: "crudo", nombre: "Crudo y marinado en ácido", de: ["crudo-acido"], txt: "Pescado «cocinado» con cítricos." }
].map(t => ({ ...t, recetas: VISIBLES.filter(r => (et(r).tecnicas || []).some(x => t.de.includes(x))) })).filter(t => t.recetas.length);

// Íconos del raíl (trazo fino)
const IC = {
  inicio: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', platos: '<circle cx="12" cy="13" r="7"/><path d="M5 13h14"/>', bases: '<path d="M8 3h8M9 3v4l-4 6v7h14v-7l-4-6V3"/>',
  tecnicas: '<path d="M14 4l6 6-9 9H5v-6z"/><path d="m12 6 6 6"/>', ingredientes: '<path d="M12 21c-5 0-8-4-8-9 4 0 8 2 8 9zm0 0c5 0 8-4 8-9-4 0-8 2-8 9zM12 12V3"/>',
  preguntas: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>', aprender: '<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
  cuaderno: '<path d="M6 3h11l3 3v15H6z"/><path d="M9 9h7M9 13h7M9 17h4"/>', despensa: '<path d="M7 3h10v4H7zM6 7h12l-1 14H7z"/>', buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  mas: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
};
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const SECCIONES = [["inicio", "Inicio"], ["platos", "Platos"], ["bases", "Bases"], ["tecnicas", "Técnicas"], ["ingredientes", "Ingredientes"], ["preguntas", "Preguntas"], ["aprender", "Aprender"], ["cuaderno", "Cuaderno"], ["despensa", "Despensa y equipo"]];

// ── Piezas ──
const tagsReceta = r => { const c = clas(r), e = et(r);
  return [cocinaDe(r) && `<span class="tag">${esc(cocinaDe(r))}</span>`, c.sub && `<a class="tag" href="#${c.tipo === "base" ? "bases" : "platos"}/${c.sub}">${esc(subNombre(c))}</a>`,
    ...TECNICAS.filter(t => t.recetas.includes(r)).map(t => `<a class="tag" href="#tecnicas/${t.id}">${esc(t.nombre)}</a>`), e.tiempo && `<span class="tag">${TIEMPO[e.tiempo]}</span>`].filter(Boolean).join(""); };
const marca = id => dominada(id) ? `<span class="m d" title="Dominada">✓</span>` : intentosDe(id).length ? `<span class="m t" title="Intentos">${intentosDe(id).length}</span>` : "";
const filaR = (r, act) => { const c = clas(r);
  return `<a class="it k-${c.tipo}" href="#r/${r.id}"${act === r.id ? ' aria-current="true"' : ""}><span class="it-t">${esc(nombre(r))}</span><span class="it-s">${esc([cocinaDe(r), subNombre(c)].filter(Boolean).join(" · "))}${r.th ? ` · <span class="th" lang="th">${esc(r.th)}</span>` : ""}</span>${marca(r.id)}</a>`; };
const vacio = (t, s) => `<div class="vacio"><b>${t}</b><span>${s}</span></div>`;

// ── Listas (panel central) ──
function listaTipo(tipo, sub, act) {
  const SUBS = tipo === "base" ? BASES_SUB : PLATOS_SUB, todas = deTipo(tipo);
  const grupos = Object.entries(SUBS).map(([k, v]) => [k, v, deTipo(tipo, k)]).filter(g => g[2].length);
  return `<header class="lh"><div class="pb"><a href="#platos" class="k-plato" aria-pressed="${tipo === "plato"}">Platos</a><a href="#bases" class="k-base" aria-pressed="${tipo === "base"}">Bases</a></div><h1>${tipo === "base" ? "Bases" : "Platos"}</h1><p>${tipo === "base" ? "Lo que se prepara para usar en otras cosas." : "Lo que se come."} ${todas.length} recetas.</p>
    <div class="pills"><a href="#${tipo === "base" ? "bases" : "platos"}" aria-pressed="${!sub}">Todo</a>${grupos.map(([k, v, l]) => `<a href="#${tipo === "base" ? "bases" : "platos"}/${k}" aria-pressed="${sub === k}">${v} <b>${l.length}</b></a>`).join("")}</div></header>
    ${grupos.filter(g => !sub || g[0] === sub).map(([k, v, l]) => `<section class="grupo"><h2>${v}</h2>${l.map(r => filaR(r, act)).join("")}</section>`).join("")}`;
}
function listaTecnicas(act) {
  return `<header class="lh"><h1>Técnicas</h1><p>Lo que se aprende haciendo: cada técnica con las recetas que la usan.</p></header>
    ${TECNICAS.map(t => `<a class="it tec" href="#tecnicas/${t.id}"${act === t.id ? ' aria-current="true"' : ""}><span class="it-t">${esc(t.nombre)}</span><span class="it-s">${esc(t.txt)}</span><span class="m n">${t.recetas.length}</span></a>`).join("")}`;
}
function listaIngredientes(act) {
  if (!INGREDIENTES.length) return `<header class="lh"><h1>Ingredientes</h1></header>` + vacio("Fichas en preparación", "Aquí irán los ingredientes de tus recetas: qué son, cómo se usan, cuál tienes y dónde comprarlos.");
  const l = [...INGREDIENTES].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  return `<header class="lh"><h1>Ingredientes</h1><p>${l.length} fichas.</p></header>${l.map(i => `<a class="it ing" href="#ingredientes/${i.id}"${act === i.id ? ' aria-current="true"' : ""}><span class="it-t">${esc(i.nombre)}</span><span class="it-s">${esc([i.cocina, i.tengo ? "En casa" : ""].filter(Boolean).join(" · "))}</span>${(i.recetas || []).length ? `<span class="m n">${i.recetas.length}</span>` : ""}</a>`).join("")}`;
}
const TEMAS = { seguridad: "Seguridad", tecnica: "Técnica", ingredientes: "Ingredientes", conservacion: "Conservación", equipo: "Equipo", compras: "Compras", sabor: "Sabor" };
function listaPreguntas(act) {
  if (!PREGUNTAS.length) return `<header class="lh"><h1>Preguntas</h1></header>` + vacio("Preguntas en preparación", "Las dudas que has resuelto cocinando, con su respuesta, para no volver a buscarlas.");
  return `<header class="lh"><h1>Preguntas</h1><p>${PREGUNTAS.length} dudas resueltas.</p></header>${Object.entries(TEMAS).map(([k, v]) => { const l = PREGUNTAS.filter(p => p.tema === k);
    return l.length ? `<section class="grupo"><h2>${v}</h2>${l.map(p => `<a class="it preg" href="#preguntas/${p.id}"${act === p.id ? ' aria-current="true"' : ""}><span class="it-t">${esc(p.pregunta)}</span></a>`).join("")}</section>` : ""; }).join("")}`;
}
function listaAprender(act) {
  const ids = [...new Set(RUTA.flatMap(p => idsRegion(p.region)))], h = ids.filter(hecha).length;
  return `<header class="lh"><h1>Aprender</h1><p>Rutas con orden: qué aprender primero y qué viene después.</p></header>
    <a class="it ruta" href="#tailandia"${act === "tailandia" ? ' aria-current="true"' : ""}><span class="it-t">Tailandia entera <span class="th" lang="th">ครัวไทย</span></span><span class="it-s">${RUTA.length} pasos · ${h} de ${ids.length} recetas cocinadas</span><span class="prog"><i style="width:${ids.length ? 100 * h / ids.length : 0}%"></i></span></a>
    <p class="nota-lista">Las rutas de Japón y de fermentos se pueden montar con lo que ya tienes; están por escribir.</p>`;
}

// ── Detalle (panel derecho) ──
function detReceta(id, editando) {
  const r = R[id]; if (!r) return vacio("No existe esa receta", "Puede que haya cambiado de nombre.");
  const c = clas(r), g = !r.general && REG[r.region];
  let h = `<article class="receta k-${c.tipo}"><header class="rh"><a class="atras" href="#${c.tipo === "base" ? "bases" : "platos"}">‹ ${c.tipo === "base" ? "Bases" : "Platos"}</a>
    ${r.th ? `<div class="th rth" lang="th">${esc(r.th)}</div>${r.rom ? `<div class="rom">${esc(r.rom)}</div>` : ""}` : ""}<h1>${esc(nombre(r))}</h1>
    <div class="tags">${tagsReceta(r)}${g ? `<a class="tag" href="#region/${r.region}">Tailandia · ${esc(g.nombre)}</a>` : ""}</div>
    <p class="lead">${esc(r.intro || "")}</p>${r.nota ? `<p class="lead"><i>${esc(r.nota)}</i></p>` : ""}
    <div class="acc"><button type="button" class="btn pri" data-a="cocinar">Cocinar paso a paso</button><button type="button" class="btn" data-a="nuevo">Apuntar intento</button><a class="btn" href="#notas/nueva/${id}">Nota</a><button type="button" class="btn ${dominada(id) ? "ok" : ""}" data-a="dominar" aria-pressed="${dominada(id)}">${dominada(id) ? "✓ Dominada" : "Dominada"}</button></div>
    <p class="origen">${origenTag(r)} ${estado(id)}</p></header>`;
  if (r.tipo === "guia") return h + `<div class="guia">${r.secciones.map(s => `<h2>${esc(s.t)}</h2><ul>${s.l.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}</div></article>`;
  const b = r.general ? base(r) : 0, u = r.general ? unidad(r) : "";
  const ing = r.general ? `${b ? `<div class="escala"><label for="esc">${r.rinde.de ? "Con" : "Quiero hacer"}</label><span class="campo"><input id="esc" type="number" inputmode="decimal" min="0" step="any" value="${fmt(escala[id] ?? b).replace(",", ".")}" data-base="${b}"> ${u}</span>
      <span class="xs" role="group" aria-label="Multiplicar">${[0.5, 1, 2, 5].map(x => `<button type="button" data-x="${x}" aria-pressed="${(escala[id] ?? b) === b * x}">×${fmt(x)}</button>`).join("")}</span></div>` : r.rinde?.txt ? `<p class="sale">Sale: ${esc(r.rinde.txt)}</p>` : ""}<ul id="ing" class="ing">${ingGeneral(r)}</ul>`
    : `<ul class="ing">${r.ing.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  h += `<div class="cuerpo"><section class="c-ing"><h2>Ingredientes</h2>${ing}</section><section class="c-pasos"><h2>Cómo se hace</h2><ol class="pasos">${r.pasos.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
    ${r.claves?.length ? `<div class="claves"><h2>Claves</h2><ul>${r.claves.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}</section></div>`;
  if (editando) h += formIntento(id, editando === "nuevo" ? null : docs.find(x => x.id === editando));
  const ints = intentosDe(id), ns = notas().filter(n => n.receta === id);
  h += `<section class="bitacora"><h2>Tus intentos</h2>${ints.length ? ints.map(o => fichaIntento(o)).join("") : `<p class="sub">Todavía ninguno. Cuando la hagas, apunta cómo salió y qué cambiarías.</p>`}${ns.length ? `<h2>Notas</h2>${ns.map(n => fichaNota(n)).join("")}` : ""}</section>`;
  const prs = PREGUNTAS.filter(p => (p.recetas || []).includes(id)), ings = INGREDIENTES.filter(i => (i.recetas || []).includes(id));
  if (prs.length || ings.length) h += `<section class="rel">${ings.length ? `<h2>Ingredientes con ficha</h2><div class="chips">${ings.map(i => `<a class="tag" href="#ingredientes/${i.id}">${esc(i.nombre)}</a>`).join("")}</div>` : ""}${prs.length ? `<h2>Preguntas sobre esta receta</h2>${prs.map(p => `<a class="it preg" href="#preguntas/${p.id}"><span class="it-t">${esc(p.pregunta)}</span></a>`).join("")}` : ""}</section>`;
  return h + `</article>`;
}
function detTecnica(id) {
  const t = TECNICAS.find(x => x.id === id); if (!t) return vacio("Elige una técnica", "");
  return `<article class="ficha"><a class="atras" href="#tecnicas">‹ Técnicas</a><h1>${esc(t.nombre)}</h1><p class="lead">${esc(t.txt)}</p>
    <div class="aviso-lec"><b>Lección por escribir.</b> Aquí irá la explicación de la técnica: qué pasa, por qué funciona y los errores típicos, revisada dos veces antes de publicarla.</div>
    <h2>Recetas que la usan (${t.recetas.length})</h2>${t.recetas.map(r => filaR(r)).join("")}</article>`;
}
function detIngrediente(id) {
  const i = INGREDIENTES.find(x => x.id === id); if (!i) return vacio("Elige un ingrediente", "");
  const rs = (i.recetas || []).filter(x => R[x]);
  return `<article class="ficha"><a class="atras" href="#ingredientes">‹ Ingredientes</a><h1>${esc(i.nombre)}</h1>${i.otros?.length ? `<p class="otros">${i.otros.map(esc).join(" · ")}</p>` : ""}
    <div class="tags">${i.cocina ? `<span class="tag">${esc(i.cocina)}</span>` : ""}${i.tengo && !/por confirmar/i.test(i.tengo) ? `<span class="tag casa">En casa</span>` : i.tengo ? `<span class="tag">Por confirmar</span>` : ""}</div>
    ${i.que ? `<p class="lead">${esc(i.que)}</p>` : `<p class="sub">Ficha por completar.</p>`}
    ${i.uso?.length ? `<h2>Cómo se usa</h2><ul>${i.uso.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    <dl class="datos">${[["En casa", i.tengo], ["Dónde comprarlo", i.comprar], ["Sustituto", i.sustituto]].filter(x => x[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    ${rs.length ? `<h2>Sale en (${rs.length})</h2>${rs.map(x => filaR(R[x])).join("")}` : ""}</article>`;
}
function detPregunta(id) {
  const p = PREGUNTAS.find(x => x.id === id); if (!p) return vacio("Elige una pregunta", "");
  const rs = (p.recetas || []).filter(x => R[x]);
  return `<article class="ficha"><a class="atras" href="#preguntas">‹ Preguntas</a><span class="tag">${esc(TEMAS[p.tema] || "")}</span><h1>${esc(p.pregunta)}</h1>
    ${(p.respuesta || []).map(x => `<p>${esc(x)}</p>`).join("")}${p.fecha ? `<p class="sub">Resuelta el ${esc(p.fecha)}.</p>` : ""}
    ${rs.length ? `<h2>Recetas</h2>${rs.map(x => filaR(R[x])).join("")}` : ""}</article>`;
}

// ── Páginas anchas: inicio, cuaderno, despensa y equipo, más ──
let hoyId = null;
function vInicio() {
  const rapidas = deTipo("plato").filter(r => et(r).tiempo === "rapida");
  if (!hoyId || !R[hoyId]) hoyId = rapidas[Math.floor(Math.random() * rapidas.length)]?.id;
  const hoyR = R[hoyId], ids = [...new Set(RUTA.flatMap(p => idsRegion(p.region)))], hT = ids.filter(hecha).length;
  const nuevas = notas().filter(n => !n.estado), ult = docs.filter(x => x.tipo === "intento").sort((a, b) => b.fecha.localeCompare(a.fecha) || b.creado - a.creado).slice(0, 4);
  const preg = PREGUNTAS.length ? PREGUNTAS[new Date().getDate() % PREGUNTAS.length] : null;
  const enCasa = i => i.tengo && !/por confirmar/i.test(i.tengo);
  const casa = INGREDIENTES.filter(enCasa).slice(0, 10);
  const cuenta = (tipo, SUBS) => Object.entries(SUBS).map(([k, v]) => [k, v, deTipo(tipo, k).length]).filter(x => x[2]);
  return `<div class="bento">
    <section class="t t-buscar"><h1>Cocina</h1><p>${VISIBLES.length} recetas, ${INGREDIENTES.length || "sin"} fichas de ingredientes y ${PREGUNTAS.length || "ninguna"} preguntas resueltas.</p>
      <button type="button" class="buscador-btn" data-a="buscar">${ico("buscar")}<span>Busca recetas, ingredientes, dudas…</span><kbd>⌘K</kbd></button>
      <div class="rapidos">${["Tailandia", "Japón", "rápido", "fermentos", "huevo", "salsa"].map(q => `<button type="button" data-q="${q}">${q}</button>`).join("")}</div></section>
    <section class="t t-hoy">${hoyR ? `<span class="k">¿Qué cocino hoy?</span><a class="hoy-t" href="#r/${hoyR.id}">${esc(nombre(hoyR))}</a><span class="sub">${esc([cocinaDe(hoyR), subNombre(clas(hoyR)), "menos de 30 min"].filter(Boolean).join(" · "))}</span><button type="button" class="btn" data-a="otra">Otra</button>` : ""}</section>
    <a class="t t-ruta" href="#tailandia"><span class="k">Ruta en curso</span><span class="th" lang="th">ครัวไทย</span><b>Tailandia entera</b>${(() => { const sg = RUTA.find(p => { const l = idsRegion(p.region); return l.some(x => !hecha(x)); }); return sg ? `<span>Siguiente: paso ${sg.paso} · ${esc(sg.titulo)}</span><span class="sub2">${esc(sg.txt)}</span>` : ""; })()}<span class="prog"><i style="width:${ids.length ? 100 * hT / ids.length : 0}%"></i></span><span>${hT} de ${ids.length} recetas cocinadas</span></a>
    <section class="t t-platos"><a class="k" href="#platos">Platos · ${deTipo("plato").length}</a>${cuenta("plato", PLATOS_SUB).map(([k, v, n]) => `<a class="cnt" href="#platos/${k}"><span>${v}</span><b>${n}</b></a>`).join("")}</section>
    <section class="t t-bases"><a class="k" href="#bases">Bases · ${deTipo("base").length}</a>${cuenta("base", BASES_SUB).map(([k, v, n]) => `<a class="cnt" href="#bases/${k}"><span>${v}</span><b>${n}</b></a>`).join("")}</section>
    <section class="t t-notas"><a class="k" href="#cuaderno">Notas</a>${nuevas.length ? nuevas.slice(0, 3).map(n => `<a class="lin" href="#notas/editar/${encodeURIComponent(n.id)}">${esc((n.texto || "Nota de audio").slice(0, 90))}</a>`).join("") : `<span class="sub">Ninguna nota nueva.</span>`}<a class="btn" href="#notas/nueva">Nueva nota</a></section>
    <section class="t t-ult"><a class="k" href="#cuaderno/intentos">Lo último que cocinaste</a>${ult.length ? ult.map(o => `<a class="lin" href="#r/${o.receta}"><span>${esc(nombre(R[o.receta]))}</span><span class="sub">${fechaES(o.fecha)}</span></a>`).join("") : `<span class="sub">Aún nada. Abre una receta y apunta el intento cuando la hagas.</span>`}</section>
    <section class="t t-preg"><a class="k" href="#preguntas">Una pregunta</a>${preg ? `<a class="preg-t" href="#preguntas/${preg.id}">${esc(preg.pregunta)}</a><span class="sub">${esc((preg.respuesta?.[0] || "").slice(0, 160))}…</span>` : `<span class="sub">Las preguntas resueltas llegarán pronto.</span>`}</section>
    <section class="t t-casa"><a class="k" href="#despensa">En la despensa</a>${casa.length ? `<div class="chips">${casa.map(i => `<a class="tag" href="#ingredientes/${i.id}">${esc(i.nombre)}</a>`).join("")}</div>` : `<div class="chips">${DESPENSA.flatMap(g => g.items).filter(i => !i.duda).slice(0, 10).map(i => `<span class="tag">${esc(i.n)}</span>`).join("")}</div>`}</section>
  </div>`;
}
function vCuaderno(a) {
  const tab = a === "intentos" ? "intentos" : "notas";
  return `<header class="lh ancho"><h1>Cuaderno</h1><div class="pills"><a href="#cuaderno" aria-pressed="${tab === "notas"}">Notas</a><a href="#cuaderno/intentos" aria-pressed="${tab === "intentos"}">Intentos</a></div></header><div class="ancho-c">${tab === "notas" ? vNotas() : vIntentos()}</div>`;
}
function vDespensaEquipo() {
  const tipos = { cuchillos: "Cuchillos", afilado: "Afilado", morteros: "Morteros", coccion: "Cocción", "te-cafe": "Té y café", conservacion: "Conservación", otros: "Otros" };
  return `<header class="lh ancho"><h1>Despensa y equipo</h1></header><div class="dos"><section>${vDespensa()}</section><section class="equipo"><h2 class="grupo">Equipo</h2>${EQUIPO.length ? Object.entries(tipos).map(([k, v]) => { const l = EQUIPO.filter(e => e.tipo === k);
    return l.length ? `<h3>${v}</h3>${l.map(e => `<div class="eq"><b>${esc(e.nombre)}</b>${e.detalle ? `<span>${esc(e.detalle)}</span>` : ""}${e.uso?.length ? `<ul>${e.uso.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`).join("")}` : ""; }).join("") : vacio("Equipo en preparación", "Cuchillos, piedras, morteros y aparatos, con cómo se usan y se cuidan.")}</section></div>`;
}
const vMas = () => `<header class="lh ancho"><h1>Más</h1></header><div class="mas">${SECCIONES.slice(1).map(([k, v]) => `<a href="#${k}">${ico(k)}<span>${v}</span></a>`).join("")}</div>`;

// ── Buscador global ──
const INDICE = [
  ...VISIBLES.map(r => ({ tipo: "Recetas", h: "#r/" + r.id, t: nombre(r), s: [cocinaDe(r), subNombre(clas(r))].filter(Boolean).join(" · "),
    q: sinT([nombre(r), r.th, r.rom, cocinaDe(r), subNombre(clas(r)), clas(r).tipo === "base" ? "base" : "plato", ...(CL[r.id]?.buscar || []), ...(r.ing || []).map(i => typeof i === "string" ? i : i.n), et(r).tiempo === "rapida" ? "rapido rapida" : "", ...TECNICAS.filter(t => t.recetas.includes(r)).map(t => t.nombre)].join(" ")) })),
  ...INGREDIENTES.map(i => ({ tipo: "Ingredientes", h: "#ingredientes/" + i.id, t: i.nombre, s: i.cocina || "", q: sinT([i.nombre, ...(i.otros || []), i.cocina, i.que].join(" ")) })),
  ...PREGUNTAS.map(p => ({ tipo: "Preguntas", h: "#preguntas/" + p.id, t: p.pregunta, s: TEMAS[p.tema] || "", q: sinT([p.pregunta, ...(p.respuesta || [])].join(" ")) })),
  ...TECNICAS.map(t => ({ tipo: "Técnicas", h: "#tecnicas/" + t.id, t: t.nombre, s: `${t.recetas.length} recetas`, q: sinT(t.nombre + " " + t.txt) }))
];
let selB = 0;
function buscarEn(q) {
  const ws = sinT(q).split(/\s+/).filter(Boolean); if (!ws.length) return [];
  // en el nombre puntúa más que en el resto
  return INDICE.map(x => [x, ws.every(w => x.q.includes(w)) ? ws.filter(w => sinT(x.t).includes(w)).length + 1 : 0]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
function pintaBusca() {
  const q = $("#bq").value, l = buscarEn(q), out = $("#bres");
  if (!q.trim()) { out.innerHTML = `<p class="sub">Escribe un plato, un país, un ingrediente o una duda.</p>`; return; }
  if (!l.length) { out.innerHTML = `<p class="sub">Nada con «${esc(q)}».</p>`; return; }
  selB = Math.min(selB, l.length - 1); let i = 0;
  out.innerHTML = ["Recetas", "Ingredientes", "Preguntas", "Técnicas"].map(t => { const g = l.filter(x => x.tipo === t).slice(0, t === "Recetas" ? 30 : 8);
    return g.length ? `<h3>${t} <b>${l.filter(x => x.tipo === t).length}</b></h3>${g.map(x => `<a class="br" href="${x.h}" data-i="${i}" aria-selected="${i++ === selB}"><span>${esc(x.t)}</span><span class="sub">${esc(x.s)}</span></a>`).join("")}` : ""; }).join("");
}
function abrirBusca(q) { const d = $("#buscador"); if (!d.open) d.showModal(); $("#bq").value = q ?? $("#bq").value; selB = 0; pintaBusca(); $("#bq").focus(); $("#bq").select(); }

// ── Modo cocinar ──
const RX_T = /(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?\s*(horas?|h|minutos?|min|segundos?|seg|s)(?![a-záéíóúñ])/gi;
const segDe = (n, u) => { n = parseFloat(String(n).replace(",", ".")); u = u.toLowerCase(); return Math.round(n * (u.startsWith("h") ? 3600 : u.startsWith("m") ? 60 : 1)); };
const reloj = s => s >= 3600 ? `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
let ck = null;   // { id, i, lock }
const tempos = [];   // { nombre, fin, total, hecho }
function pasoConTempos(txt) {
  let h = "", u = 0;
  for (const m of txt.matchAll(RX_T)) { const s = segDe(m[1], m[3]); if (s < 5 || s > 48 * 3600) continue;
    h += esc(txt.slice(u, m.index)) + `<button type="button" class="tbtn" data-t="${s}" data-n="${esc(m[0])}">⏱ ${esc(m[0])}</button>`; u = m.index + m[0].length; }
  return h + esc(txt.slice(u));
}
function pintaCocinar() {
  const r = R[ck.id], n = r.pasos.length, i = ck.i;
  $("#cocinar").innerHTML = `<div class="ck-top"><b>${esc(nombre(r))}</b><span>Paso ${i + 1} de ${n}</span><button type="button" class="btn" data-a="ck-ing" aria-expanded="${!!ck.ing}">Ingredientes</button><button type="button" class="btn" data-a="ck-salir">Salir</button></div>
    <div class="ck-barra"><i style="width:${100 * (i + 1) / n}%"></i></div>
    ${ck.ing ? `<div class="ck-ing"><ul>${r.general ? ingGeneral(r) : r.ing.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
    <div class="ck-paso"><span class="ck-n">${i + 1}</span><p>${pasoConTempos(r.pasos[i])}</p></div>
    <div class="ck-tempos">${tempos.map((t, k) => `<span class="tm ${t.hecho ? "fin" : ""}">${esc(t.nombre)} · <b data-k="${k}">${reloj(Math.max(0, Math.round((t.fin - Date.now()) / 1000)))}</b> <button type="button" data-a="tm-quitar" data-k="${k}" aria-label="Quitar">×</button></span>`).join("")}</div>
    <div class="ck-nav"><button type="button" class="btn" data-a="ck-ant" ${i ? "" : "disabled"}>‹ Anterior</button><button type="button" class="btn pri" data-a="ck-sig">${i < n - 1 ? "Siguiente ›" : "Terminar"}</button></div>`;
}
async function abrirCocinar(id) {
  ck = { id, i: 0 }; const c = $("#cocinar"); c.hidden = false; document.body.classList.add("cocinando"); pintaCocinar();
  try { ck.lock = await navigator.wakeLock?.request("screen"); } catch (e) {}
}
function cerrarCocinar() { ck?.lock?.release?.().catch(() => {}); ck = null; $("#cocinar").hidden = true; document.body.classList.remove("cocinando"); }
let ac = null;
function pitar() {
  try { ac ??= new (window.AudioContext || window.webkitAudioContext)(); for (let k = 0; k < 3; k++) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ac.destination);
    const t0 = ac.currentTime + k * 0.35; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.3, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25); o.start(t0); o.stop(t0 + 0.3); } } catch (e) {}
  navigator.vibrate?.([300, 120, 300]);
}
setInterval(() => {
  if (!tempos.length) return;
  for (const t of tempos) if (!t.hecho && Date.now() >= t.fin) { t.hecho = true; pitar(); if (ck) pintaCocinar(); }
  for (const b of document.querySelectorAll(".ck-tempos b[data-k]")) { const t = tempos[+b.dataset.k]; if (t) b.textContent = reloj(Math.max(0, Math.round((t.fin - Date.now()) / 1000))); }
}, 500);

// ── Router: lista + detalle ──
let editando = null, lista = "platos", ultimaLista = "";
function render() {
  if (grab) pararGrab();
  const [v, a, b, c] = (location.hash.slice(1) || "inicio").split("/").map(decodeURIComponent);
  let L = "", D = "", ancho = false, sec = v, det = false;
  if (v === "r") {
    editando = b === "nuevo" ? "nuevo" : b === "editar" ? c : null; const r = R[a];
    sec = r && clas(r).tipo === "base" ? "bases" : "platos"; if (lista !== "bases" && lista !== "platos" && lista !== "tecnicas" && lista !== "ingredientes" && lista !== "preguntas" && lista !== "aprender") lista = sec;
    sec = lista; det = true; D = detReceta(a, editando);
  } else if (v === "platos" || v === "bases") { lista = v; L = listaTipo(v === "bases" ? "base" : "plato", a); D = vacio(`Elige ${v === "bases" ? "una base" : "un plato"}`, "Se abre aquí al lado."); }
  else if (v === "tecnicas") { lista = v; if (a) { det = true; D = detTecnica(a); } else D = vacio("Elige una técnica", ""); }
  else if (v === "ingredientes") { lista = v; if (a) { det = true; D = detIngrediente(a); } else D = vacio("Elige un ingrediente", ""); }
  else if (v === "preguntas") { lista = v; if (a) { det = true; D = detPregunta(a); } else D = vacio("Elige una pregunta", ""); }
  else if (v === "aprender" || v === "tailandia" || v === "ruta" || v === "region" || v === "salsas") { lista = sec = "aprender"; det = v !== "aprender"; D = v === "region" ? vRegion(a) : v === "salsas" ? vRegion("salsas") : vRuta(); }
  else if (v === "cuaderno" || v === "intentos") { ancho = true; sec = "cuaderno"; L = vCuaderno(v === "intentos" ? "intentos" : a); }
  else if (v === "notas") { ancho = true; sec = "cuaderno"; if (a === "nueva" || a === "editar") L = `<div class="ancho-c">${vNotas(a, b)}</div>`; else { limpiarBorrador(); L = vCuaderno(); } }
  else if (v === "despensa") { ancho = true; L = vDespensaEquipo(); }
  else if (v === "mas") { ancho = true; L = vMas(); }
  else { ancho = true; sec = "inicio"; L = vInicio(); }
  if (!ancho) {
    const act = v === "r" ? a : a;
    L = lista === "platos" || lista === "bases" ? listaTipo(lista === "bases" ? "base" : "plato", v === lista ? a : null, v === "r" ? a : null)
      : lista === "tecnicas" ? listaTecnicas(act) : lista === "ingredientes" ? listaIngredientes(act) : lista === "preguntas" ? listaPreguntas(act) : listaAprender(v === "aprender" ? "" : "tailandia");
  }
  const app = $("#app"); app.dataset.ancho = ancho; app.dataset.det = det;
  $("#lista").innerHTML = L; $("#detalle").innerHTML = ancho ? "" : D;
  for (const l of document.querySelectorAll("[data-sec]")) if (l.dataset.sec === sec || (l.dataset.sec === "platos" && sec === "bases" && l.closest(".barra-movil"))) l.setAttribute("aria-current", "page"); else l.removeAttribute("aria-current");
  const base = location.hash.split("/").slice(0, 2).join("/");
  if (base !== ultimaLista) { $("#detalle").scrollTop = 0; if (!det) $("#lista").scrollTop = 0; scrollTo(0, 0); ultimaLista = base; }
  document.title = (v === "r" && R[a] ? nombre(R[a]) + " · " : "") + "Cocina";
}

// Eventos propios de la propuesta (los de siempre van en el bloque de ../app.js)
document.addEventListener("click", e => {
  const q = e.target.closest("[data-q]"); if (q) { abrirBusca(q.dataset.q); return; }
  const b = e.target.closest("[data-a]"); if (!b) { const t = e.target.closest(".tbtn"); if (t) { tempos.push({ nombre: t.dataset.n, total: +t.dataset.t, fin: Date.now() + t.dataset.t * 1000 }); pintaCocinar(); } return; }
  const a = b.dataset.a;
  if (a === "buscar") abrirBusca();
  else if (a === "otra") { hoyId = null; render(); }
  else if (a === "cocinar") abrirCocinar(location.hash.split("/")[1]);
  else if (a === "ck-salir") cerrarCocinar();
  else if (a === "ck-sig") { if (ck.i < R[ck.id].pasos.length - 1) { ck.i++; pintaCocinar(); } else cerrarCocinar(); }
  else if (a === "ck-ant") { if (ck.i) { ck.i--; pintaCocinar(); } }
  else if (a === "ck-ing") { ck.ing = !ck.ing; pintaCocinar(); }
  else if (a === "tm-quitar") { tempos.splice(+b.dataset.k, 1); pintaCocinar(); }
});
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); abrirBusca(); return; }
  if (ck && !$("#buscador").open) { if (e.key === "ArrowRight") $("[data-a=ck-sig]")?.click(); else if (e.key === "ArrowLeft") $("[data-a=ck-ant]")?.click(); else if (e.key === "Escape") cerrarCocinar(); }
});
let tx = null;
document.addEventListener("touchstart", e => { if (ck) tx = e.touches[0].clientX; }, { passive: true });
document.addEventListener("touchend", e => { if (!ck || tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 60) $(dx < 0 ? "[data-a=ck-sig]" : "[data-a=ck-ant]")?.click(); }, { passive: true });
$("#bq").addEventListener("input", () => { selB = 0; pintaBusca(); });
$("#bq").addEventListener("keydown", e => {
  const n = document.querySelectorAll("#bres .br").length;
  if (e.key === "ArrowDown") { e.preventDefault(); selB = Math.min(n - 1, selB + 1); pintaBusca(); document.querySelector("#bres [aria-selected=true]")?.scrollIntoView({ block: "nearest" }); }
  else if (e.key === "ArrowUp") { e.preventDefault(); selB = Math.max(0, selB - 1); pintaBusca(); document.querySelector("#bres [aria-selected=true]")?.scrollIntoView({ block: "nearest" }); }
  else if (e.key === "Enter") { const x = document.querySelector("#bres [aria-selected=true]"); if (x) { location.hash = x.getAttribute("href"); $("#buscador").close(); } }
});
$("#bres").addEventListener("click", e => { if (e.target.closest(".br")) $("#buscador").close(); });
$("#buscador").addEventListener("click", e => { if (e.target.id === "buscador") $("#buscador").close(); });

$("#rail-nav").innerHTML = SECCIONES.map(([k, v]) => `<a class="s" href="#${k}" data-sec="${k}">${ico(k)}<span>${v}</span></a>`).join("");

let ultimo = "";
addEventListener("hashchange", () => { const base = location.hash.split("/").slice(0, 2).join("/"); render(); if (base !== ultimo) ultimo = base; });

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
