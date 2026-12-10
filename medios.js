// Audios y fotos de las páginas, en este navegador (IndexedDB: localStorage no admite tanto).
// Se guardan como { buf: ArrayBuffer, type } porque Safari ha dado problemas guardando Blob directamente.
// La base y el almacén conservan el nombre de la web anterior («cocina-audios»/«audios») para no perder lo grabado.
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

// Foto del móvil → JPEG de 1600 px como mucho por el lado largo (unos 200–400 KB).
export async function reducirFoto(file, lado = 1600) {
  let img;
  try { img = await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch (e) {
    img = await new Promise((ok, no) => { const i = new Image(), u = URL.createObjectURL(file); i.onload = () => { URL.revokeObjectURL(u); ok(i); }; i.onerror = () => { URL.revokeObjectURL(u); no(new Error("imagen")); }; i.src = u; });
  }
  const w0 = img.width || img.naturalWidth, h0 = img.height || img.naturalHeight, k = Math.min(1, lado / Math.max(w0, h0));
  const w = Math.round(w0 * k), h = Math.round(h0 * k), c = document.createElement("canvas");
  c.width = w; c.height = h; c.getContext("2d").drawImage(img, 0, 0, w, h);
  img.close?.();
  const blob = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.82));
  if (!blob) throw new Error("imagen");
  return { blob, w, h };
}
