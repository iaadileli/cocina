// Fermentos y curados en marcha: plantillas sacadas de los pasos de tus recetas, y qué toca hoy.
// Tiempos en horas desde el arranque. Un paso con «cada» se repite (cada X horas) entre «en» y «hasta».
const D = 24;
export const PLANTILLAS = [
  { id: "nukadoko", nombre: "Nukadoko (arranque)", receta: "nukadoko", fin: 28 * D, pasos: [
    { en: 0, cada: D, hasta: 28 * D, t: "Remover a fondo, desde el fondo hacia arriba, y alisar (una o dos veces al día)." },
    { en: 2 * D, cada: 2 * D, hasta: 28 * D, t: "Cada 2–3 días: sacar las verduras de descarte, tirarlas, remover y meter verduras nuevas." },
    { en: 14 * D, t: "Oler y probar una pizca: ¿huele a yogur y sabe salado y ácido? Si es así, ya está listo." },
    { en: 28 * D, t: "Cuatro semanas: debería estar listo. Empieza a encurtir de verdad." }] },
  { id: "shio-koji", nombre: "Shio koji", receta: "shio-koji", fin: 10 * D, pasos: [
    { en: D, cada: D, hasta: 10 * D, t: "Remover con una cuchara limpia." },
    { en: 7 * D, t: "Probar: si huele dulzón y el grano está blando, ya a la nevera (aguanta meses). Si no, sigue hasta 10 días." },
    { en: 10 * D, t: "Diez días: a la nevera." }] },
  { id: "misozuke", nombre: "Misozuke de pepino", receta: "misozuke-pepino", fin: 24, pasos: [
    { en: 12, t: "Primera prueba: a las 12–13 h ya salen muy crujientes." },
    { en: 18, t: "Punto bueno, sobre las 18 h: sácalos, quítales el miso, enjuágalos rápido y sécalos." },
    { en: 24, t: "24 h: final del punto bueno; a partir de aquí se salan y pierden frescor. Sácalos." }] },
  { id: "yemas", nombre: "Yemas curadas en soja", receta: "yemas-curadas-soja", fin: 4, pasos: [
    { en: 4, t: "Cuatro horas: escurrirlas con la cuchara y comer hoy. Si te salieron apretadas, la próxima vez 3 h. Cuela la marinada y a la nevera: sirve para 2–3 tandas." }] },
  { id: "salt-beef", nombre: "Salt beef (salmuera)", receta: "salt-beef-brick-lane", fin: 10 * D, pasos: [
    { en: D, cada: D, hasta: 7 * D, t: "Dar la vuelta a la pieza, comprobar que sigue sumergida y que la nevera está a 2–4 °C." },
    { en: 6 * D, t: "Con 2 kg, mínimo 6 días: a partir de hoy se puede sacar (la receta pide 7)." },
    { en: 7 * D, t: "Siete días: sacar, enjuagar y desalar 2 h (cambiando el agua a la hora)." },
    { en: 10 * D, t: "Diez días: sácala ya, que entra en salado de ladrillo." }] },
  { id: "vinagre", nombre: "Vinagre de frutas", receta: "vinagre-frutas", fin: 104 * D, pasos: [
    { en: D, cada: D, hasta: 14 * D, t: "Remover y hundir la fruta: lo que flota se enmohece. Si sale moho de color o con pelusa, se tira todo." },
    { en: 14 * D, t: "Dos semanas: colar, exprimir y pasar el líquido a un recipiente ancho con dos dedos de vinagre sin pasteurizar." },
    { en: 44 * D, t: "Un mes de fase acética: puedes probar con una pajita por debajo de la madre, sin romperla." },
    { en: 104 * D, t: "Tres meses: debería estar hecho. Ojo: su acidez no es fiable, no lo uses para conservas fuera de la nevera." }] },
  { id: "anchoas", nombre: "Anchoas en salazón", receta: "anchoas-salazon", fin: 365 * D, pasos: [
    { en: 0, t: "Antes de salar: ¿congeladas a −20 °C al menos 5 días (anisakis) y desangradas 12–24 h en salmuera saturada? Madurar a 15–18 °C, nunca por encima de 20–22 °C." },
    { en: 7 * D, cada: 7 * D, hasta: 35 * D, t: "Retirar la grasa que sube y comprobar que el pescado sigue cubierto y con peso." },
    { en: 60 * D, cada: 30 * D, hasta: 330 * D, t: "Vigilar la salmuera (que cubra) y el peso." },
    { en: 182 * D, t: "Seis meses: ya se puede probar una." },
    { en: 270 * D, t: "Nueve meses: entre 9 y 12 se ponen realmente buenas." },
    { en: 365 * D, t: "Un año: a sobar las que vayas a comer." }] }
];

const H = 3600e3;
// Ocurrencias de cada paso hasta «ahora»: [{clave, i, n, cuando, t}]
export function ocurrencias(f, ahora = Date.now()) {
  const t0 = Date.parse(f.inicio), out = [];
  f.pasos.forEach((p, i) => {
    if (p.cada) { for (let n = 0, h = p.en; h <= (p.hasta ?? p.en); h += p.cada, n++) out.push({ clave: i + "@" + n, i, n, cuando: t0 + h * H, t: p.t, repite: true }); }
    else out.push({ clave: String(i), i, n: 0, cuando: t0 + p.en * H, t: p.t });
  });
  return out.sort((a, b) => a.cuando - b.cuando);
}
// Lo que toca: ocurrencias ya vencidas y sin hacer. De las que se repiten, solo la última vencida (no se acumulan 5 «remover»).
export function toca(f, ahora = Date.now()) {
  if (f.terminado) return [];
  const hechos = new Set(f.hechos || []), venc = ocurrencias(f, ahora).filter(o => o.cuando <= ahora);
  const ultima = new Map(); venc.forEach(o => { if (o.repite) ultima.set(o.i, o); }); // la más reciente de cada paso repetido
  return venc.filter(o => (!o.repite || ultima.get(o.i) === o) && !hechos.has(o.clave));
}
export const proximo = (f, ahora = Date.now()) => f.terminado ? null : ocurrencias(f, ahora).find(o => o.cuando > ahora && !(f.hechos || []).includes(o.clave)) || null;
export function progreso(f, ahora = Date.now()) { const t0 = Date.parse(f.inicio), fin = t0 + (f.fin || 1) * H; return Math.max(0, Math.min(1, (ahora - t0) / (fin - t0))); }
export function nuevo(pl, inicio = new Date()) { return { id: Date.now().toString(36), plantilla: pl.id, nombre: pl.nombre, receta: pl.receta, fin: pl.fin, pasos: structuredClone(pl.pasos), inicio: inicio.toISOString(), hechos: [], notas: [] }; }
// «dentro de 3 días», «hace 2 h»
export function cuandoTxt(ms, ahora = Date.now()) {
  const d = ms - ahora, a = Math.abs(d), h = a / H, s = d < 0 ? "hace " : "dentro de ";
  if (h < 1) return d < 0 ? "ahora" : "en menos de una hora";
  if (h < 36) { const n = Math.round(h); return s + n + (n === 1 ? " hora" : " horas"); }
  const n = Math.round(h / 24); return s + n + " días";
}

// ── Cualquier receta con esperas largas se puede poner en marcha (aunque no tenga plantilla), y también algo propio ──
const RE_LARGO = /(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?\s*(meses|mes|semanas?|días?|horas?|h|minutos?|min)\b/i;
const horasDe = txt => { const m = String(txt || "").match(RE_LARGO); if (!m) return 0; const u = m[2].toLowerCase(), n = parseFloat(m[1].replace(",", "."));
  return n * (u.startsWith("mes") ? 720 : u.startsWith("sem") ? 168 : u.startsWith("d") ? 24 : u.startsWith("h") ? 1 : 1 / 60); };
// la espera más larga de una receta, en horas (de los tiempos de sus pasos)
export const esperaDe = r => Math.max(0, ...(r?.pasos || []).map(p => horasDe(p.min)));
// ¿merece seguirla en Mi cocina? Tiene plantilla, es un fermento o un curado, o algún paso dura 8 h o más
export const esLarga = r => !!r && (PLANTILLAS.some(p => p.receta === r.id) || ["fermentos", "conservas-y-curados"].includes(r.tipo) || esperaDe(r) >= 8);
// la plantilla de una receta: la escrita a mano si existe; si no, un aviso al acabar cada paso de una hora o más, en orden
export function deReceta(r) {
  const pl = PLANTILLAS.find(p => p.receta === r.id); if (pl) return pl;
  let h = 0; const pasos = [];
  for (const p of r.pasos || []) { const d = horasDe(p.min); h += d; if (d >= 1) pasos.push({ en: h, t: `Fin de «${p.t}» (${p.min}). Sigue con la receta.` }); }
  if (!pasos.length) { h = 24; pasos.push({ en: 24, t: "Se cumple un día: mira la receta para ver cómo va." }); }
  return { id: "r-" + r.id, nombre: r.titulo, receta: r.id, fin: h, pasos };
}
// algo propio, sin receta: un nombre y cuántos días dura
export const propio = (nombre, dias) => ({ id: "propio", nombre, receta: "", fin: dias * D, pasos: [{ en: dias * D, t: dias === 1 ? "Se cumple el día: míralo." : `Se cumplen los ${dias} días: míralo.` }] });
