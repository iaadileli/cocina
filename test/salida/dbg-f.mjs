import * as F from "../../ejemplos/fermentos.js";
const pl = id => F.PLANTILLAS.find(p => p.id === id), H = 3600e3, t0 = Date.parse("2026-12-01T10:00:00Z");
const f = F.nuevo(pl("shio-koji"), new Date(t0));
const at = h => t0 + h * H;
console.log("día 3.5 toca:", F.toca(f, at(84)).map(o => o.clave + " " + o.t.slice(0, 25)));
f.hechos.push("0@2"); console.log("tras marcar remover de hoy:", F.toca(f, at(84)).length, "| próximo:", F.cuandoTxt(F.proximo(f, at(84)).cuando, at(84)));
console.log("día 7.2 toca:", F.toca(f, at(173)).map(o => o.clave + " " + o.t.slice(0, 25)), "progreso", F.progreso(f, at(173)).toFixed(2));
const m = F.nuevo(pl("misozuke"), new Date(t0)); console.log("misozuke 13 h:", F.toca(m, at(13)).map(o=>o.t.slice(0,30)), "| próximo", F.cuandoTxt(F.proximo(m, at(13)).cuando, at(13)));
const a = F.nuevo(pl("anchoas"), new Date(t0)); console.log("anchoas ocurrencias:", F.ocurrencias(a).length, "| día 20 toca:", F.toca(a, at(20*24)).map(o=>o.clave));
