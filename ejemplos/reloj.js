// Temporizadores de cocina (varios a la vez) y pantalla siempre encendida.
// Los temporizadores viven en este navegador (sobreviven a recargar la página) y flotan abajo a la derecha en todas las secciones.
const RK = "n-relojes";
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let rs = []; const leerRs = v => { try { const x = JSON.parse(v); return (Array.isArray(x) ? x : []).filter(r => r && r.id && isFinite(r.fin ?? r.pausa ?? NaN)); } catch (e) { return []; } };
rs = leerRs(localStorage.getItem(RK));
const guardar = () => { try { localStorage.setItem(RK, JSON.stringify(rs)); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };

// «10 min», «3–4 min», «1,5 h», «30 s», «unos 40 minutos» → segundos (del primer número; con rango, el menor) y el texto tal cual
const RE = /(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?\s*(horas?|h|minutos?|min|segundos?|seg|s)\b/i;
export function tiempoDe(txt) {
  const m = String(txt || "").match(RE); if (!m) return null;
  const n = parseFloat(m[1].replace(",", ".")), n2 = m[2] ? parseFloat(m[2].replace(",", ".")) : n, u = m[3].toLowerCase();
  const k = u.startsWith("h") ? 3600 : u.startsWith("m") ? 60 : 1;
  return { seg: Math.round(n * k), max: Math.round(n2 * k), txt: m[0] };
}
// todas las menciones de tiempo de un texto (para volverlas botones)
export const RE_TIEMPOS = new RegExp(RE.source, "gi");
export const durTxt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return h ? `${h}:${String(m).padStart(2, "0")}:${String(x).padStart(2, "0")}` : `${m}:${String(x).padStart(2, "0")}`; };

let caja = null, tick = 0, ctx = null;
function pitido() { // tres pitidos suaves (sin ficheros de sonido)
  try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); const t0 = ctx.currentTime;
    for (let i = 0; i < 3; i++) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, t0 + i * .45); g.gain.exponentialRampToValueAtTime(.3, t0 + i * .45 + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + i * .45 + .35); o.start(t0 + i * .45); o.stop(t0 + i * .45 + .4); } } catch (e) {}
  try { navigator.vibrate?.([200, 120, 200]); } catch (e) {}
}
export function nuevoReloj(nombre, seg) {
  try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume?.(); } catch (e) {} // el iPad solo deja sonar si el audio se abre al tocar
  if ("Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(() => {});
  rs.push({ id: Date.now().toString(36), nombre: nombre || "Temporizador", fin: Date.now() + seg * 1000, dur: seg * 1000 }); guardar(); pintar();
}
function pintar() {
  if (!caja) return; const ya = Date.now();
  caja.hidden = !rs.length; document.body.classList.toggle("con-relojes", !!rs.length);
  caja.innerHTML = rs.map(r => { const queda = r.pausa != null ? r.pausa : (r.fin - ya) / 1000, listo = queda <= 0;
    return `<div class="rlj ${listo ? "listo" : ""} ${r.pausa != null ? "pausa" : ""}" data-rid="${r.id}"><div class="rlj-t"><small>${esc(r.nombre)}</small><b data-rt="${r.id}"${listo ? ' role="status"' : ""}>${listo ? "¡Listo!" : durTxt(queda)}</b></div>
      ${listo ? "" : `<button data-rmas="${r.id}" aria-label="+1 minuto" title="+1 min">+1</button><button data-rpausa="${r.id}" aria-label="${r.pausa != null ? "Seguir" : "Pausa"}">${r.pausa != null ? "▶" : "❚❚"}</button>`}<button data-rfuera="${r.id}" aria-label="Quitar">×</button>
      <i data-rb="${r.id}" style="width:${listo ? 100 : Math.min(100, 100 - queda * 1000 / r.dur * 100)}%"></i></div>`; }).join("");
  nListos = rs.filter(r => r.pausa == null && r.fin <= ya).length; document.documentElement.style.setProperty("--relojes-h", (rs.length ? caja.offsetHeight : 0) + "px");
}
function latido() {
  const ya = Date.now();
  for (const r of rs) if (r.pausa == null && !r.avisado && r.fin <= ya) { r.avisado = true; guardar(); pitido();
    try { if ("Notification" in window && Notification.permission === "granted" && document.hidden) new Notification("¡Listo!", { body: r.nombre }); } catch (e) {} }
  if (rs.some(r => r.avisado && r.fin > ya - 60000 && (ya - r.fin) % 10000 < 1000)) pitido(); // si nadie lo quita, insiste cada 10 s durante un minuto
  // solo se repinta entero cuando cambia algo (uno termina, se pausa…); cada segundo solo cambian el tiempo y la barra, para no robar el foco del teclado
  const listos = rs.filter(r => r.pausa == null && r.fin <= ya).length;
  if (!caja || listos !== nListos || caja.querySelectorAll(".rlj").length !== rs.length) { nListos = listos; return pintar(); }
  for (const r of rs) { if (r.pausa != null || r.fin <= ya) continue; const q = (r.fin - ya) / 1000, b = caja.querySelector(`[data-rt="${r.id}"]`), i = caja.querySelector(`[data-rb="${r.id}"]`); if (b) b.textContent = durTxt(q); if (i) i.style.width = Math.min(100, 100 - q * 1000 / r.dur * 100) + "%"; }
}
let nListos = -1;
export function montarRelojes() {
  if (caja) return; caja = document.createElement("div"); caja.id = "relojes"; caja.setAttribute("role", "region"); caja.setAttribute("aria-label", "Temporizadores"); document.body.appendChild(caja);
  caja.addEventListener("click", e => { const d = k => e.target.closest(`[data-${k}]`)?.dataset[k]; let id;
    if ((id = d("rfuera"))) { rs = rs.filter(r => r.id !== id); }
    else if ((id = d("rmas"))) { const r = rs.find(r => r.id === id); if (r.pausa != null) r.pausa += 60; else r.fin += 60000; r.dur += 60000; }
    else if ((id = d("rpausa"))) { const r = rs.find(r => r.id === id); if (r.pausa != null) { r.fin = Date.now() + r.pausa * 1000; r.pausa = null; } else r.pausa = (r.fin - Date.now()) / 1000; }
    else return; guardar(); pintar(); });
  pintar(); tick = setInterval(latido, 1000);
}

// Pantalla siempre encendida (modo cocinar). En Safari/Chrome actuales; si no existe, no pasa nada.
let lock = null;
export async function despierta(si) {
  try { if (si) { if (!lock && navigator.wakeLock) { lock = await navigator.wakeLock.request("screen"); lock.addEventListener?.("release", () => { lock = null; }); } }
    else { await lock?.release(); lock = null; } } catch (e) { lock = null; }
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && document.body.classList.contains("cocinando")) despierta(true); });

export const CSS_RELOJ = `
#relojes{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:75;display:flex;flex-direction:column;gap:8px;width:min(300px,calc(100vw - 28px))}
body[data-s=notas] #relojes{bottom:calc(max(14px,env(safe-area-inset-bottom)) + 70px)}
.rlj{position:relative;overflow:hidden;display:flex;align-items:center;gap:4px;background:#111;color:#fff;border:2px solid #111;padding:8px 8px 10px 12px}
.rlj-t{flex:1;min-width:0}.rlj small{display:block;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#bbb;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rlj b{font-size:26px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.05}
.rlj button{flex:none;min-width:36px;height:36px;border:1.5px solid #fff;background:none;color:#fff;font:700 13px/1 inherit;cursor:pointer;padding:0 6px}
.rlj button:hover{background:#fff;color:#111}
.rlj i{position:absolute;left:0;bottom:0;height:4px;background:var(--acento,#e2412d)}
.rlj.pausa b{opacity:.5}
.rlj.listo{background:#e2412d;border-color:#e2412d;animation:rlj 1s steps(2) infinite}
@keyframes rlj{50%{background:#111}}
.tmp{display:inline-flex;align-items:center;gap:3px;border:1.5px solid currentColor;background:none;font:inherit;font-weight:700;padding:0 5px;margin:0 1px;cursor:pointer;color:var(--acento);line-height:1.35}
.tmp::before{content:"";width:9px;height:9px;border:1.5px solid currentColor;border-radius:50%;flex:none}
.tmp:hover{background:var(--acento);color:#fff}
`;

// El navegador solo deja sonar tras un toque en esta carga: al primer toque se despierta el audio (por si hay un reloj de antes de recargar)
if (typeof addEventListener === "function") addEventListener("pointerdown", () => { if (!rs.length) return; try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume?.(); } catch (e) {} }, { capture: true, passive: true });
// Otra pestaña de la web ha tocado los relojes: se releen, para no pisarse
if (typeof addEventListener === "function") addEventListener("storage", e => { if (e.key === RK) { rs = leerRs(e.newValue); pintar(); } });
