// Cada ingrediente de cada receta tiene su dibujo en el panel de iconos.  node test/iconos.mjs
// La tabla de reglas está en test/ingredientes-iconos.mjs. Las líneas que juntan varios ingredientes («Para la pasta: 6 chiles, 4 chalotas…») no se miran.
import { recetas } from "../ejemplos/datos.js"; import { leerIng, clave, sinPasillo } from "../ejemplos/compra.js";
import { ICONOS, CATEGORIAS } from "../ejemplos/iconos.js"; import { REGLAS, reglaDe } from "./ingredientes-iconos.mjs"; import { DIBUJO, POR_TIPO } from "../ejemplos/iconos-recetas.js";
export function comprobarIconos(lista = recetas) {
  const enPanel = new Set(CATEGORIAS.flatMap(([, xs]) => xs.map(([id]) => id))), mal = [];
  for (const [re, id] of REGLAS) if (id && !(enPanel.has(id) && ICONOS[id])) mal.push(`la regla ${re} apunta a «${id}», que no está en el panel de iconos`);
  // un fresco (carne, pescado, verdura…) que la lista de la compra no conoce acabaría en «Despensa»: también es un fallo
  const FRESCO = new Set(["Verduras y hortalizas", "Setas", "Hierbas", "Frutas", "Carne y aves", "Huevos y lácteos", "Pescado y marisco"]);
  const catDe = Object.fromEntries(CATEGORIAS.flatMap(([c, xs]) => xs.map(([id]) => [id, c])));
  let n = 0; const pend = new Set();
  for (const r of lista) for (const i of [...(r.ing || []), ...(r.variantes || []).flatMap(v => v.cambia?.ing || [])]) { const x = leerIng(i); if (x.entera) continue; n++; const g = reglaDe(x.nombre);
    if (g && g[0] && FRESCO.has(catDe[g[0]]) && sinPasillo(clave(x.nombre))) mal.push(`${r.id}: «${x.nombre}» saldría en «Despensa» en la lista de la compra (añádelo a PASILLOS en ejemplos/compra.js)`);
    if (!g) mal.push(`${r.id}: «${x.nombre}» no tiene dibujo (mira test/ingredientes-iconos.mjs)`); else if (g[1]) pend.add(`«${x.nombre}» usa un dibujo parecido (${g[0]}): falta dibujar el suyo`); }
  // dibujo de cada receta (sección «Recetas» del panel)
  for (const id of [...Object.values(DIBUJO), ...Object.values(POR_TIPO)]) if (!ICONOS[id]) mal.push(`ejemplos/iconos-recetas.js apunta a «${id}», que no existe`);
  for (const r of lista) if (!DIBUJO[r.id]) pend.add(`la receta «${r.id}» aún no tiene dibujo propio decidido (sale con el de su tipo)`);
  return { n, mal, pend: [...pend] };
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop())) {
  const { n, mal, pend } = comprobarIconos(); for (const m of pend) console.log("⚠", m);
  const pc = recetas.filter(r => r.porContrastar); if (pc.length) console.log(`◦ Por contrastar con los libros (${pc.length}): ${pc.map(r => r.id).join(", ")}`);
  for (const m of mal) console.log("✗", m);
  console.log(mal.length ? `\n${mal.length} fallos` : `Todo bien: ${n} ingredientes de ${recetas.length} recetas, todos con dibujo`); process.exit(mal.length ? 1 : 0);
}
