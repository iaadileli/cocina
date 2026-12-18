// Cada ingrediente de cada receta tiene su dibujo en el panel de iconos.  node test/iconos.mjs
// La tabla de reglas está en test/ingredientes-iconos.mjs. Las líneas que juntan varios ingredientes («Para la pasta: 6 chiles, 4 chalotas…») no se miran.
import { recetas } from "../ejemplos/datos.js"; import { leerIng } from "../ejemplos/compra.js";
import { ICONOS, CATEGORIAS } from "../ejemplos/iconos.js"; import { REGLAS, reglaDe } from "./ingredientes-iconos.mjs";
export function comprobarIconos(lista = recetas) {
  const enPanel = new Set(CATEGORIAS.flatMap(([, xs]) => xs.map(([id]) => id))), mal = [];
  for (const [re, id] of REGLAS) if (id && !(enPanel.has(id) && ICONOS[id])) mal.push(`la regla ${re} apunta a «${id}», que no está en el panel de iconos`);
  let n = 0; const pend = new Set();
  for (const r of lista) for (const i of r.ing || []) { const x = leerIng(i); if (x.entera) continue; n++; const g = reglaDe(x.nombre);
    if (!g) mal.push(`${r.id}: «${x.nombre}» no tiene dibujo (mira test/ingredientes-iconos.mjs)`); else if (g[1]) pend.add(`«${x.nombre}» usa un dibujo parecido (${g[0]}): falta dibujar el suyo`); }
  return { n, mal, pend: [...pend] };
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const { n, mal, pend } = comprobarIconos(); for (const m of pend) console.log("⚠", m);
  for (const m of mal) console.log("✗", m);
  console.log(mal.length ? `\n${mal.length} sin dibujo` : `Todo bien: ${n} ingredientes de ${recetas.length} recetas, todos con dibujo`); process.exit(mal.length ? 1 : 0);
}
