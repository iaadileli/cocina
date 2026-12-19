// Lo tuyo en tu cuenta de Google (Firebase), para tenerlo igual en el iPad, el móvil y el ordenador:
// las notas (lienzos, con sus fotos y audios), las comidas y Mi cocina (fermentos y despensa).
// Las recetas, técnicas, etc. son de la web y no se guardan: cada cuenta tiene solo lo suyo.
//
// Firestore: users/{uid}/n/{doc}, con doc = compra | cocina | lz-<lienzo>.
//   Cada uno es {id, creado, datos} (datos = el JSON tal cual está en este navegador) o {id, borrado: true, creado}.
//   Gana la versión con «creado» más reciente (se renueva cada vez que cambias algo).
// Fotos y audios: users/{uid}/medios/{medio}_{k}, en trozos de 900 KB (igual que la web anterior).
// Este navegador sigue teniendo su copia (localStorage + IndexedDB): sin conexión todo funciona y se sube al volver la red.
// Las reglas de Firestore (firestore.rules) solo dejan a cada cuenta leer y escribir lo suyo.
import * as medios from "../medios.js";

const CFG = {
  apiKey: "AIzaSyCpGscl2j8wjwvJAL13cwbw0dye0MTNUTM",
  authDomain: "cocina-tailandesa-588f5.firebaseapp.com",
  projectId: "cocina-tailandesa-588f5",
  storageBucket: "cocina-tailandesa-588f5.firebasestorage.app",
  messagingSenderId: "1044395146243",
  appId: "1:1044395146243:web:9e6f7b45453c5b3402a236"
};
const META = "n-nube", LK = "ejemplos-lienzos", PL = "ejemplos-lienzo-", MAX = 950000;
const DOCS = { compra: "n-compra", cocina: "n-cocina", aprender: "n-aprender", recetas: "n-mis-recetas", listas: "n-listas", svfotos: "n-sv-fotos" }, CLAVES = Object.fromEntries(Object.entries(DOCS).map(([d, k]) => [k, d]));
const aClave = d => DOCS[d] || (d.startsWith("lz-") ? PL + d.slice(3) : null);
const aDoc = k => CLAVES[k] || (k.startsWith(PL) ? "lz-" + k.slice(PL.length) : null);
const jp = (s, d) => { try { return JSON.parse(s) ?? d; } catch (e) { return d; } };
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// meta: de qué cuenta es lo de este navegador, cuándo cambió cada cosa aquí, qué se borró aquí y qué fotos/audios ya están arriba
let meta = { uid: null, ts: {}, tumbas: {}, subidos: [], ...jp(localStorage.getItem(META), {}) };
const guardarMeta = () => { try { localStorage.setItem(META, JSON.stringify(meta)); } catch (e) {} };

let B = null, user = null, listo = false, primera = true, pendiente = false, error = "", parar = null, abierto = false;
const cola = new Set(); let tCola = 0;

// ── Lo llama la web cada vez que guarda algo (o lo borra) ──
function marcar(clave, borrado = false) {
  // sin cuenta en este navegador, lo que se toca queda como «de antes de entrar» (1): al entrar se UNE con la cuenta, no la pisa
  const d = aDoc(clave); if (!d) return; const t = meta.uid ? Date.now() : 1;
  if (borrado) { delete meta.ts[d]; if (meta.uid) meta.tumbas[d] = t; } else { meta.ts[d] = t; delete meta.tumbas[d]; }
  guardarMeta(); cola.add(d); clearTimeout(tCola); tCola = setTimeout(vaciarCola, 700);
}
function vaciarCola() { if (!user || primera) return; for (const d of cola) subir(d); cola.clear(); subirMedios(); }

function subir(d) {
  if (!user) return;
  if (meta.tumbas[d]) return poner({ id: d, borrado: true, creado: meta.tumbas[d] });
  const v = localStorage.getItem(aClave(d)); if (v == null) return;
  if (v.length > MAX) { error = "Un lienzo tiene demasiado dibujo para guardarlo en tu cuenta. Pártelo en dos lienzos."; return pintar(); }
  if (!(meta.ts[d] > 1)) { meta.ts[d] = Date.now(); guardarMeta(); }
  poner({ id: d, creado: meta.ts[d], datos: v });
}
function poner(o) { B.poner(user.uid, o).catch(e => { error = "No se ha podido subir: " + (e.code || e.message); pintar(); }); }

// ── Unir lo de la cuenta con lo de aquí ──
// Si este navegador ya tenía cosas de antes de entrar (marca 1) y en la cuenta hay otra versión, no se pisa nada:
// las comidas, fermentos y despensa se juntan, y un lienzo distinto se queda como copia.
function unir(d, loc, rem) {
  const L = jp(loc, {}), R = jp(rem, {});
  if (d === "compra") { const ids = new Set((R.cenas || []).map(c => c.id)); R.cenas = [...(R.cenas || []), ...(L.cenas || []).filter(c => !ids.has(c.id))]; }
  else if (d === "cocina") {
    const f = new Set((R.fermentos || []).map(x => x.id)), k = new Set((R.despensa || []).map(x => x.k));
    R.fermentos = [...(R.fermentos || []), ...(L.fermentos || []).filter(x => !f.has(x.id))];
    R.despensa = [...(R.despensa || []), ...(L.despensa || []).filter(x => !k.has(x.k))];
    R.ocultos = { ...(L.ocultos || {}), ...(R.ocultos || {}) };
  } else if (d === "aprender") { const ids = new Set((R.platos || []).map(x => x.id)); R.platos = [...(R.platos || []), ...(L.platos || []).filter(x => !ids.has(x.id))];
    // pruebas de los itinerarios: se juntan las de los dos lados
    const it = { ...(L.itin || {}) }; for (const [k, v] of Object.entries(R.itin || {})) { const l = it[k]; it[k] = !l ? v : { ya: v.ya || l.ya, p: [...v.p, ...l.p.filter(x => !v.p.some(y => y.f === x.f && y.texto === x.texto && y.nota === x.nota))].sort((a, b) => a.f.localeCompare(b.f)) }; } if (Object.keys(it).length) R.itin = it; }
  else if (d === "listas") Object.assign(R, { ...L, ...R });
  else if (d === "svfotos") { const b = new Set([...(R.borradas || []), ...(L.borradas || [])]), f = {};
    for (const o of [R.fotos || {}, L.fotos || {}]) for (const [e, xs] of Object.entries(o)) { const ya = new Set((f[e] ||= []).map(x => x.id)); f[e].push(...xs.filter(x => !ya.has(x.id))); }
    for (const e of Object.keys(f)) { f[e] = f[e].filter(x => !b.has(x.id)); if (!f[e].length) delete f[e]; } R.fotos = f; R.borradas = [...b]; }
  else if (d === "recetas") { R.fav = [...new Set([...(R.fav || []), ...(L.fav || [])])]; R.notas = { ...(L.notas || {}), ...(R.notas || {}) }; }
  else {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); L.nombre = (L.nombre || "Lienzo") + " (copia)";
    localStorage.setItem(PL + id, JSON.stringify(L)); const l = jp(localStorage.getItem(LK), []); l.push({ id, nombre: L.nombre }); localStorage.setItem(LK, JSON.stringify(l));
    meta.ts["lz-" + id] = Date.now(); localStorage.setItem(aClave(d), rem); return "lz-" + id;
  }
  localStorage.setItem(aClave(d), JSON.stringify(R));
}

function fusionar(R) {
  const cambios = new Set(), arriba = new Set(), remotos = new Map(R.map(r => [r.id, r]));
  for (const r of R) {
    const k = aClave(r.id); if (!k || typeof r.creado !== "number") continue;
    const loc = localStorage.getItem(k), lt = meta.ts[r.id] ?? (loc != null ? 1 : 0), tb = meta.tumbas[r.id] || 0;
    if (r.borrado) {
      if (lt > r.creado) { arriba.add(r.id); continue; }              // aquí se cambió después de borrarlo allí
      if (loc != null) { localStorage.removeItem(k); cambios.add(r.id); }
      delete meta.ts[r.id]; if (tb < r.creado) meta.tumbas[r.id] = r.creado; continue;
    }
    if (tb >= r.creado || lt > r.creado) { arriba.add(r.id); continue; }  // aquí está más nuevo (o se borró después)
    if (loc === r.datos) { meta.ts[r.id] = r.creado; continue; }
    if (lt === 1 && loc != null) { const otro = unir(r.id, loc, r.datos); meta.ts[r.id] = otro ? r.creado : Date.now(); if (!otro) arriba.add(r.id); else arriba.add(otro); cambios.add(r.id); continue; }
    localStorage.setItem(k, r.datos); meta.ts[r.id] = r.creado; delete meta.tumbas[r.id]; cambios.add(r.id);
  }
  // lo que solo está aquí se sube (también lo de antes de entrar)
  for (let i = 0; i < localStorage.length; i++) { const d = aDoc(localStorage.key(i) || ""); if (d && !remotos.has(d)) arriba.add(d); }
  for (const [d, t] of Object.entries(meta.tumbas)) { const r = remotos.get(d); if (!r || (r.borrado ? r.creado < t : r.creado <= t)) arriba.add(d); }
  // la lista de lienzos de este navegador: fuera los borrados, dentro los nuevos, con su nombre al día
  if ([...cambios].some(d => d.startsWith("lz-"))) {
    let l = jp(localStorage.getItem(LK), null) || [{ id: "cena", nombre: "Comida mexicana" }, { id: "ideas", nombre: "Ideas sueltas" }];
    l = l.filter(x => !(meta.tumbas["lz-" + x.id] && localStorage.getItem(PL + x.id) == null));
    for (const d of cambios) { if (!d.startsWith("lz-")) continue; const id = d.slice(3), st = jp(localStorage.getItem(PL + id), null); if (!st) continue;
      const e = l.find(x => x.id === id); if (e) e.nombre = st.nombre || e.nombre; else l.unshift({ id, nombre: st.nombre || "Lienzo" }); }
    if (!l.length) l = [{ id: Date.now().toString(36), nombre: "Lienzo nuevo" }];
    localStorage.setItem(LK, JSON.stringify(l));
  }
  guardarMeta();
  for (const d of arriba) subir(d);
  if (cambios.size) dispatchEvent(new CustomEvent("nube-cambio", { detail: [...cambios] }));
}

// ── Fotos y audios de los lienzos ──
let subiendo = false, otraVez = false;
async function subirMedios() {
  if (!user || !B) return; if (subiendo) { otraVez = true; return; } subiendo = true;
  try {
    const hechos = new Set(meta.subidos);
    // las fotos del punto de sous vide y las de la bitácora (comidas hechas e intentos de Aprender)
    const cm = jp(localStorage.getItem(DOCS.compra), {}).cenas || [], ap = jp(localStorage.getItem(DOCS.aprender), {}).platos || [];
    const bita = [...cm.flatMap(c => [...(c.fotos || []), ...(c.platos || []).flatMap(p => p.fotos || [])]), ...ap.flatMap(a => (a.intentos || []).flatMap(t => t.fotos || []))].map(id => ({ id }));
    for (const xs of [...Object.values(jp(localStorage.getItem(DOCS.svfotos), {}).fotos || {}), bita]) for (const t of xs) { if (hechos.has(t.id)) continue;
      const blob = await medios.leer(t.id).catch(() => null); if (!blob) continue;
      const u8 = new Uint8Array(await blob.arrayBuffer()), n = medios.partes(u8.length);
      for (let j = 0; j < n; j++) await B.ponerTrozo(user.uid, { id: `${t.id}_${j}`, medio: t.id, k: j, n, mime: blob.type, datos: u8.subarray(j * medios.PARTE, (j + 1) * medios.PARTE) });
      hechos.add(t.id); meta.subidos = [...hechos]; guardarMeta(); }
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i) || ""; if (!k.startsWith(PL)) continue;
      for (const t of jp(localStorage.getItem(k), {}).items || []) { if ((t.t !== "ft" && t.t !== "au") || hechos.has(t.id)) continue;
        const blob = await medios.leer(t.id).catch(() => null); if (!blob) continue;
        const u8 = new Uint8Array(await blob.arrayBuffer()), n = medios.partes(u8.length);
        for (let j = 0; j < n; j++) await B.ponerTrozo(user.uid, { id: `${t.id}_${j}`, medio: t.id, k: j, n, mime: blob.type, datos: u8.subarray(j * medios.PARTE, (j + 1) * medios.PARTE) });
        hechos.add(t.id); meta.subidos = [...hechos]; guardarMeta(); } }
  } catch (e) { error = "No se ha podido subir una foto o un audio: " + (e.code || e.message); pintar(); }
  subiendo = false; if (otraVez) { otraVez = false; subirMedios(); }
}
// una foto o un audio que no está en este dispositivo: se trae de la cuenta y se queda guardado aquí
async function bajar(id) {
  if (!user || !B) return null;
  try { const p0 = await B.leerTrozo(user.uid, `${id}_0`); if (!p0) return null;
    const ps = [p0, ...await Promise.all(Array.from({ length: p0.n - 1 }, (_, j) => B.leerTrozo(user.uid, `${id}_${j + 1}`)))]; if (ps.some(p => !p)) return null;
    const blob = new Blob(ps.map(p => p.datos), { type: p0.mime }); await medios.guardar(id, blob).catch(() => {}); return blob;
  } catch (e) { return null; }
}
function borrarMedio(id) { if (!user || !B) return; B.leerTrozo(user.uid, `${id}_0`).then(p => { for (let j = 0; j < (p?.n || 0); j++) B.borrarTrozo(user.uid, `${id}_${j}`).catch(() => {}); }).catch(() => {}); }

// ── Botón de la cuenta, arriba a la derecha ──
function pintar() {
  const el = document.getElementById("nube"); if (!el) return;
  if (!listo || !B) { el.innerHTML = ""; return; }
  if (!user) { el.innerHTML = `<button type="button" class="nube-b" data-nube="entrar" title="Guarda tus notas, comidas y Mi cocina en tu cuenta de Google para tenerlas en todos tus dispositivos">${NUBE}<span>Entrar</span></button>${error ? `<div class="nube-m"><p class="aviso">${esc(error)}</p></div>` : ""}`; return; }
  const est = error ? "Hay un problema" : primera ? "Conectando…" : pendiente ? "Subiendo…" : "Guardado en tu cuenta";
  el.innerHTML = `<button type="button" class="nube-b ${error ? "mal" : pendiente || primera ? "va" : "ok"}" data-nube="menu" aria-expanded="${abierto}" title="${esc(est)}">${NUBE}<span>${esc(est)}</span></button>`
    + (abierto ? `<div class="nube-m"><p><b>${esc(user.email || "")}</b></p><p>${esc(est)}. Tus notas, comidas y Mi cocina están en tu cuenta: entra con ella en el móvil, la tableta o el ordenador y verás lo mismo.</p>${error ? `<p class="aviso">${esc(error)}</p>` : ""}<button type="button" data-nube="salir">Salir de la cuenta</button></div>` : "");
}
const NUBE = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z"/></svg>`;

async function entrar() { error = ""; pintar(); try { await B.entrar(); } catch (e) { if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") { error = "No se ha podido entrar: " + (e.code || e.message); pintar(); } } }
let saleIgual = false;
async function salir() {
  if (!navigator.onLine) { error = "Sin conexión: conéctate antes de salir para no perder nada."; return pintar(); }
  try { await Promise.race([B.esperar(), new Promise((_, no) => setTimeout(() => no(new Error("tarda")), 15000))]); }
  catch (e) { error = "Aún hay cambios sin subir. Inténtalo en un momento."; return pintar(); }
  // lo que no ha cabido en la cuenta se perdería al salir: se avisa una vez y, si se insiste, se sale
  clearTimeout(tCola); vaciarCola();
  const sinSubir = Object.keys(localStorage).filter(k => aDoc(k) && (localStorage.getItem(k) || "").length > MAX);
  if (sinSubir.length && !saleIgual) { saleIgual = true; error = "Hay un lienzo que no cabe en la cuenta: si sales, se borra de aquí y se pierde. Pártelo en dos antes de salir, o vuelve a pulsar «Salir de la cuenta» para salir igualmente."; return pintar(); }
  saleIgual = false; abierto = false; await B.salir();
  // ya está todo en la cuenta: este navegador se queda limpio para que otra persona no vea lo tuyo
  vaciarLocal(); dispatchEvent(new CustomEvent("nube-cambio", { detail: ["todo"] }));
}
function vaciarLocal() {
  const ks = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i) || ""; if (aDoc(k) || k === LK || k === LK + "-tocados") ks.push(k); }
  ks.forEach(k => localStorage.removeItem(k)); meta = { uid: null, ts: {}, tumbas: {}, subidos: [] }; guardarMeta();
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-nube]");
  if (!b) { if (abierto && !e.target.closest("#nube")) { abierto = false; pintar(); } return; }
  const h = b.dataset.nube; if (h === "entrar") entrar(); else if (h === "salir") salir(); else if (h === "menu") { abierto = !abierto; pintar(); }
});

function alUsuario(u) {
  if (parar) { parar(); parar = null; }
  user = u; primera = true; pendiente = false; error = "";
  dispatchEvent(new CustomEvent("nube-usuario"));
  if (!u) return pintar();
  // lo de este navegador era de otra cuenta (ya está en la suya): fuera antes de unir
  if (meta.uid && meta.uid !== u.uid) { vaciarLocal(); dispatchEvent(new CustomEvent("nube-cambio", { detail: ["todo"] })); }
  meta.uid = u.uid; guardarMeta();
  parar = B.escuchar(u.uid, (docs, m) => {
    pendiente = m.pendiente; const era = primera; primera = false; error = "";
    fusionar(docs); pintar(); if (era) { cola.clear(); subirMedios(); }
  }, e => { error = "No se puede leer la cuenta: " + (e.code || e.message); pintar(); });
  pintar();
}

// ── Firebase de verdad (o uno de mentira que ponen las pruebas en window.__nubeFalsa) ──
async function firebase() {
  const F = await import("../vendor/firebase.js");
  const app = F.initializeApp(CFG), auth = F.getAuth(app);
  const db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
  F.getRedirectResult(auth).catch(e => { error = "No se ha podido entrar: " + (e.code || e.message); pintar(); });
  return {
    alUsuario: cb => F.onAuthStateChanged(auth, cb),
    entrar: async () => { const p = new F.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
      try { await F.signInWithPopup(auth, p); } catch (e) { if (["auth/popup-blocked", "auth/operation-not-supported-in-this-environment"].includes(e.code)) return F.signInWithRedirect(auth, p); throw e; } },
    salir: () => F.signOut(auth),
    esperar: () => F.waitForPendingWrites(db),
    escuchar: (uid, cb, mal) => { let uno = true; return F.onSnapshot(F.collection(db, "users", uid, "n"), { includeMetadataChanges: true }, s => {
      // la primera foto solo de la caché puede estar vieja: si hay red, se espera a la del servidor
      if (uno && s.metadata.fromCache && navigator.onLine) return; uno = false; cb(s.docs.map(d => d.data()), { pendiente: s.metadata.hasPendingWrites }); }, mal); },
    poner: (uid, o) => F.setDoc(F.doc(db, "users", uid, "n", o.id), o),
    ponerTrozo: (uid, o) => F.setDoc(F.doc(db, "users", uid, "medios", o.id), { ...o, datos: F.Bytes.fromUint8Array(o.datos) }),
    leerTrozo: async (uid, id) => { const d = await F.getDoc(F.doc(db, "users", uid, "medios", id)); if (!d.exists()) return null; const x = d.data(); return { ...x, datos: x.datos.toUint8Array() }; },
    borrarTrozo: (uid, id) => F.deleteDoc(F.doc(db, "users", uid, "medios", id)),
    // listas compartidas: listas/{código}; quien tenga el enlace (y haya entrado con su cuenta) la ve y la cambia
    listaCrear: o => F.setDoc(F.doc(db, "listas", o.id), o),
    listaPoner: (id, cambio) => F.setDoc(F.doc(db, "listas", id), cambio, { merge: true }),
    listaEscuchar: (id, cb, mal) => F.onSnapshot(F.doc(db, "listas", id), { includeMetadataChanges: true }, s => cb(s.exists() ? s.data() : null, s.metadata.hasPendingWrites), mal)
  };
}

// ── Lista de la compra compartida en directo (como AnyList o Bring!) ──
// Cada artículo es un campo del mapa «it»: dos personas marcando a la vez no se pisan (se une campo a campo).
const codigo = () => Array.from(crypto.getRandomValues(new Uint8Array(20)), b => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
const lista = {
  crear(nombre, it) { const id = codigo(), t = Date.now(); B.listaCrear({ id, dueno: user.uid, nombre: String(nombre).slice(0, 190), creado: t, cambiado: t, it }).catch(e => { error = "No se ha podido compartir la lista: " + (e.code || e.message); pintar(); }); return id; },
  poner(id, it) { return B.listaPoner(id, { it, cambiado: Date.now() }).catch(e => { error = "No se ha podido cambiar la lista: " + (e.code || e.message); pintar(); }); },
  escuchar(id, cb, mal) { if (!B?.listaEscuchar || !user) { mal({ code: "sin-cuenta" }); return () => {}; } return B.listaEscuchar(id, cb, mal); }
};
window.nubeN = { marcar, bajar, borrarMedio, pintar, lista, conectado: () => !!user };
(window.__nubeFalsa ? Promise.resolve(window.__nubeFalsa) : firebase())
  .then(b => { B = b; listo = true; B.alUsuario(alUsuario); pintar(); addEventListener("online", () => { vaciarCola(); subirMedios(); }); })
  .catch(e => { console.warn("Nube no disponible", e); listo = true; B = null; pintar(); });
