// Copia de seguridad: todo lo tuyo (comidas, despensa, Aprender, lienzos, listas, fotos y audios) en un solo fichero,
// y la vuelta: restaurarlo en este navegador. No toca la cuenta: es una copia aparte, por si acaso.
import * as medios from "../medios.js";

const VERSION = 1;
// lo que es tuyo; fuera quedan los ajustes de este navegador (voz, guía vista, estado de la cuenta…)
const esMia = k => /^n-(compra|cocina|aprender|mis-recetas|listas|sv-fotos)$/.test(k) || k === "ejemplos-lienzos" || k.startsWith("ejemplos-lienzo-");
const b64 = buf => { const u = new Uint8Array(buf); let s = ""; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const deB64 = t => { const s = atob(t), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };

// los ids de fotos y audios que aparecen en lo guardado (los que ya no usa nadie no se copian)
function idsDeMedios(datos) { const ids = new Set(), j = k => { try { return JSON.parse(datos[k]); } catch (e) { return null; } };
  for (const k of Object.keys(datos)) if (k.startsWith("ejemplos-lienzo-")) for (const t of j(k)?.items || []) if (t.t === "ft" || t.t === "au") ids.add(t.id);
  for (const c of j("n-compra")?.cenas || []) { (c.fotos || []).forEach(x => ids.add(x)); (c.platos || []).forEach(p => (p.fotos || []).forEach(x => ids.add(x))); }
  for (const a of j("n-aprender")?.platos || []) (a.intentos || []).forEach(t => (t.fotos || []).forEach(x => ids.add(x)));
  for (const xs of Object.values(j("n-sv-fotos")?.fotos || {})) xs.forEach(f => ids.add(f.id));
  for (const x of j("n-cocina")?.precios || []) (x.fotos || []).forEach(f => ids.add(f));
  return [...ids]; }

export async function crearCopia() {
  const datos = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (esMia(k)) datos[k] = localStorage.getItem(k); }
  // se escribe por trozos para no montar un texto enorme en memoria
  const partes = [`{"cocina-copia":${VERSION},"fecha":${JSON.stringify(new Date().toISOString())},"datos":${JSON.stringify(datos)},"medios":{`]; let n = 0, faltan = 0;
  for (const id of idsDeMedios(datos)) { const b = await medios.leer(id).catch(() => null) || await window.nubeN?.bajar(id); if (!b) { faltan++; continue; }
    partes.push(`${n++ ? "," : ""}${JSON.stringify(id)}:{"type":${JSON.stringify(b.type)},"b64":"`, b64(await b.arrayBuffer()), `"}`); }
  partes.push("}}");
  return { blob: new Blob(partes, { type: "application/json" }), claves: Object.keys(datos).length, medios: n, faltan };
}
export function descargar(blob, nombre) { const a = document.createElement("a"), u = URL.createObjectURL(blob); a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }

// lee el fichero y dice qué trae, sin cambiar nada todavía
export async function leerCopia(file) { let o; try { o = JSON.parse(await file.text()); } catch (e) { throw new Error("El fichero no se puede leer: no es una copia de esta web."); }
  if (!o || o["cocina-copia"] !== VERSION || !o.datos || typeof o.datos !== "object") throw new Error("El fichero no es una copia de esta web.");
  const j = k => { try { return JSON.parse(o.datos[k]); } catch (e) { return null; } };
  return { o, fecha: o.fecha, comidas: (j("n-compra")?.cenas || []).length, lienzos: (j("ejemplos-lienzos") || []).length, medios: Object.keys(o.medios || {}).length }; }

// sustituye lo de este navegador por lo de la copia (lo que la copia no trae, se quita)
export async function restaurar(o) {
  for (const [id, m] of Object.entries(o.medios || {})) await medios.guardar(id, new Blob([deB64(m.b64)], { type: m.type }));
  const antes = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (esMia(k)) antes.push(k); }
  for (const k of antes) if (!(k in o.datos)) { localStorage.removeItem(k); window.nubeN?.marcar(k, true); }
  for (const [k, v] of Object.entries(o.datos)) if (esMia(k) && typeof v === "string") { localStorage.setItem(k, v); window.nubeN?.marcar(k); }
}
