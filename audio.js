// Audios de las notas en este navegador (IndexedDB: localStorage no admite tanto).
// Se guardan como { buf: ArrayBuffer, type } porque Safari ha dado problemas guardando Blob directamente.
const DB = "cocina-audios", ST = "audios";
export const PARTE = 900000;   // trozo que se sube a la nube (un documento de Firestore admite hasta 1 MiB)
let abierta;
const abrir = () => abierta ??= new Promise((ok, no) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => r.result.createObjectStore(ST);
  r.onsuccess = () => ok(r.result); r.onerror = () => { abierta = null; no(r.error); };
});
const tx = async (modo, f) => {
  const db = await abrir();
  return new Promise((ok, no) => { const t = db.transaction(ST, modo), r = f(t.objectStore(ST)); t.oncomplete = () => ok(r.result); t.onerror = () => no(t.error); t.onabort = () => no(t.error); });
};
export async function guardar(id, blob) { const buf = await blob.arrayBuffer(); await tx("readwrite", s => s.put({ buf, type: blob.type }, id)); }
export async function leer(id) { const r = await tx("readonly", s => s.get(id)); return r ? new Blob([r.buf], { type: r.type }) : null; }
export const borrar = id => tx("readwrite", s => s.delete(id)).catch(() => {});
export const partes = bytes => Math.max(1, Math.ceil(bytes / PARTE));
