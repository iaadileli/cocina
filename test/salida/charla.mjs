import { recetas } from "../../ejemplos/datos.js";
const re = /\b(Claudia|Claude|chat|Neng|Krabi|tu salsa|te sali[óo]|tu pasta|tu receta|ya la has|encontraste|pediste|me dijiste|te dije|nuestra conversaci)/i;
let n = 0;
for (const r of recetas) { const t = JSON.stringify([r.titulo, r.intro, r.ing, r.pasos, r.claves, r.uso, r.historia, r.tradicional, r.explica]); const m = t.match(re); if (m) { n++; console.log(r.id, "→", t.slice(Math.max(0, m.index - 60), m.index + 60)); } }
console.log(recetas.length, "recetas ·", n, "con posibles restos");
