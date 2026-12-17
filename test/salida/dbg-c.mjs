import { recetas } from "../../ejemplos/datos.js"; import * as C from "../../ejemplos/compra.js";
const R = id => recetas.find(r=>r.id===id);
console.log("raciones:", recetas.map(r=>r.id+"="+C.racionesBase(r)).filter(x=>!x.endsWith("=0")).length, "por raciones;", recetas.filter(r=>!C.porRaciones(r)).length, "por tandas");
const cena = { comensales: 4, platos: [{id:"curry-verde-tailandes",parte:.5},{id:"som-tum",parte:.5},{id:"arroz-jazmin",parte:1},{id:"jaew",parte:1}] };
for (const p of cena.platos){ const r=R(p.id); console.log(" ", r.titulo, "base", C.racionesBase(r), "→ ×", C.factor(r,p,4).toFixed(2)); }
const L = C.listaCompra(cena, R); const g = {};
for (const l of L) (g[l.pasillo] ??= []).push((C.cantLinea(l)||"·")+"  "+l.nombre+(l.notas.length?" ("+l.notas.join("; ")+")":"")+(l.opcional?" [opc]":"")+"  ⟵ "+l.de.map(t=>t.split(" ")[0]).join("+"));
for (const [k,v] of Object.entries(g)) console.log("\n## "+k+"\n"+v.join("\n"));
