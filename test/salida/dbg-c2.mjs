import { recetas } from "../../ejemplos/datos.js"; import * as C from "../../ejemplos/compra.js";
// todas las líneas de todas las recetas: ¿cuántas sin nombre o raras?
let n=0, sinNom=[], sinCant=0;
for (const r of recetas) for (const i of r.ing){ n++; const x=C.leerIng(i); if(!x.cant) sinCant++; if(!x.nombre || x.nombre.length<3) sinNom.push(r.id+": "+JSON.stringify(i)); }
console.log("líneas",n,"sin cantidad",sinCant,"sin nombre",sinNom.length); console.log(sinNom.slice(0,15).join("\n"));
console.log(recetas.flatMap(r=>r.ing.map(i=>C.leerIng(i)).filter(x=>!x.cant&&!x.entera).map(x=>x.nombre+(x.resto?" :: "+x.resto:""))).slice(0,400).filter((_,i)=>i%6==0).join("\n"));
