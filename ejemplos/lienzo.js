// Lienzo infinito de puntos para Notas (la portada).
// Dos lienzos independientes, cada uno con su zoom (de 5 % a 5000 %, a pasos suaves) y su desplazamiento.
// Flechas en los bordes señalan lo que queda fuera de la vista; tocar una te lleva hasta ello.
// Herramientas: mover, seleccionar, lápiz, resaltador, goma (borra el trozo que toca), texto, nota adhesiva, formas
// (rectángulo, elipse, flecha), audio (con transcripción si el navegador la da), foto, iconos y deshacer.
// Con Apple Pencil: el lápiz dibuja y el dedo mueve (no se pinta con la palma).
// Conectores (C): flechas de caja a caja que siguen a las cajas al moverlas. Minimapa abajo a la derecha (botón junto al zoom).
// Lo seleccionado lleva encima un menú negro: duplicar, delante/detrás, tamaño, color, bloquear y borrar.
// Todo se guarda en este navegador (localStorage + IndexedDB para audios y fotos).
import * as medios from "../medios.js";
import * as ICO from "./iconos.js";

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ZMIN = 0.05, ZMAX = 50, COLORES = ["#1c1a17", "#e2412d", "#2340a8", "#0e5a3c", "#f2b705"];
const NOTA_BG = ["#fff1a8", "#ffd3dd", "#d3f0cf", "#d4e6ff"], NOTA_NOM = ["amarillo", "rosa", "verde", "azul"];
const LAPIZ = "lienzo-lapiz"; // "1": se ha visto un Apple Pencil y el dedo ya no dibuja · "dedo": visto, pero el dedo dibuja igual
const FORMAS = ["rect", "elipse", "flecha"];
const I = {
  selec: "M5 3l13 7.5-5.5 1.5 3.5 6.5-2.5 1.3-3.5-6.5L6 17.5z",
  mover: "M12 3v18M3 12h18M12 3l-3 3m3-3l3 3M12 21l-3-3m3 3l3-3M3 12l3-3m-3 3l3 3M21 12l-3-3m3 3l-3 3",
  lapiz: "M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3",
  resaltar: "M15 3l6 6-8 8-6-6zM7 11l-2 5 3 3 5-2M3 21h7",
  texto: "M5 6V4h14v2M12 4v16M9 20h6",
  nota: "M4 4h16v10l-6 6H4zM14 20v-6h6",
  forma: "M3 11h9v9H3zM16.5 11a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z",
  "f-rect": "M4 6h16v12H4z", "f-elipse": "M12 5c4.4 0 8 3.1 8 7s-3.6 7-8 7-8-3.1-8-7 3.6-7 8-7z", "f-flecha": "M5 19L19 5M11 5h8v8",
  audio: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4",
  foto: "M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  borrar: "M8 20h12M4 16l9-9 5 5-8 8H8z",
  deshacer: "M9 7L4 12l5 5M4 12h11a5 5 0 0 1 0 10h-3",
  dos: "M3 4h8v16H3zM13 4h8v16h-8z", uno: "M4 4h16v16H4z",
  mas: "M12 5v14M5 12h14", menos: "M5 12h14", encajar: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  play: "M8 5v14l11-7z", pausa: "M7 5h4v14H7zM13 5h4v14h-4z", flecha: "M5 12h14M13 6l6 6-6 6",
  duplicar: "M8 8h12v12H8zM16 8V4H4v12h4",
  delante: "M4 14l8 4 8-4M12 14V3M8 7l4-4 4 4",
  detras: "M4 10l8-4 8 4M12 10v11M8 17l4 4 4-4",
  grande: "M4 9V4h5M4 4l6 6M20 15v5h-5M20 20l-6-6",
  pequeno: "M10 4v6H4M10 10L4 4M14 20v-6h6M14 14l6 6",
  color: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  candado: "M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11",
  papelera: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
  puntos: "M5 12h.01M12 12h.01M19 12h.01",
  escenas: "M6 3h12v18l-6-4-6 4z",
  conector: "M3 3h6v6H3zM15 15h6v6h-6zM9 6h6a3 3 0 0 1 3 3v6M15 12l3 3 3-3",
  mapa: "M3 5h18v14H3zM12 11h6v5h-6z",
  dedo: "M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7c-2.5 0-4-1-5.5-3L3 15a1.5 1.5 0 0 1 2.4-1.8L8 16"
};
const ico = (k, t = 20) => `<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="${k === "puntos" ? 3.4 : 1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${I[k]}"/></svg>`;
const f2 = n => n.toFixed(2);

// ── Geometría de los trazos (para la goma parcial y las formas) ──
// «d» (M, L, Q, C, Z en coordenadas absolutas) → lista de polilíneas
function polilinea(d) {
  const tk = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || [], subs = []; let i = 0, cmd = "", cur = null, ini = null, sub = null;
  const n = () => +tk[i++], p = () => ({ x: n(), y: n() });
  while (i < tk.length) {
    if (/^[MLQCZ]$/i.test(tk[i])) cmd = tk[i++].toUpperCase();
    if (cmd === "Z") { if (sub && ini) sub.push({ ...ini }); cur = ini; cmd = ""; continue; }
    if (cmd === "M") { cur = ini = p(); sub = [cur]; subs.push(sub); cmd = "L"; continue; }
    if (!sub) { i++; continue; }
    if (cmd === "L") { cur = p(); sub.push(cur); continue; }
    if (cmd === "Q") { const c = p(), q = p(); for (const u of [.5, 1]) { const v = 1 - u; sub.push({ x: v * v * cur.x + 2 * v * u * c.x + u * u * q.x, y: v * v * cur.y + 2 * v * u * c.y + u * u * q.y }); } cur = q; continue; }
    if (cmd === "C") { const a = p(), b = p(), q = p(); for (let k = 1; k <= 8; k++) { const u = k / 8, v = 1 - u; sub.push({ x: v ** 3 * cur.x + 3 * v * v * u * a.x + 3 * v * u * u * b.x + u ** 3 * q.x, y: v ** 3 * cur.y + 3 * v * v * u * a.y + 3 * v * u * u * b.y + u ** 3 * q.y }); } cur = q; continue; }
    i++;
  }
  return subs.filter(s => s.length);
}
const dSeg = (p, a, b) => { const vx = b.x - a.x, vy = b.y - a.y, l2 = vx * vx + vy * vy, u = l2 ? Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / l2)) : 0; return Math.hypot(a.x + u * vx - p.x, a.y + u * vy - p.y); };
const dPol = pts => "M" + pts.map(q => `${f2(q.x)} ${f2(q.y)}`).join(" L");
// la goma (círculo w, radio r) sobre unas polilíneas: null si no las toca; si las toca, los trozos que sobreviven
function cortar(subs, w, r) {
  if (!subs.some(s => s.some((a, i) => dSeg(w, a, s[i + 1] || a) <= r))) return null;
  const trozos = [];
  for (const s of subs) {
    let run = []; const meter = q => { if (Math.hypot(q.x - w.x, q.y - w.y) <= r) { if (run.length > 1) trozos.push(run); run = []; } else run.push(q); };
    for (let i = 0; i < s.length; i++) { const a = s[i], b = s[i + 1]; meter(a);
      if (b && dSeg(w, a, b) <= r * 1.5) { const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (r / 3)); for (let k = 1; k < n; k++) meter({ x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n }); } }
    if (run.length > 1) trozos.push(run);
  }
  return trozos;
}
// formas dibujadas arrastrando de a a b; con ⇧: cuadrado, círculo o flecha a múltiplos de 45°
function dForma(f, a, b, shift, s) {
  let dx = b.x - a.x, dy = b.y - a.y;
  if (f === "flecha") {
    if (shift) { const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * Math.PI / 4, L = Math.hypot(dx, dy); dx = Math.cos(ang) * L; dy = Math.sin(ang) * L; }
    const L = Math.hypot(dx, dy) || 1, ux = -dx / L, uy = -dy / L, h = Math.min(L * .45, 18 / s), e = { x: a.x + dx, y: a.y + dy };
    const rot = t => ({ x: e.x + h * (ux * Math.cos(t) - uy * Math.sin(t)), y: e.y + h * (ux * Math.sin(t) + uy * Math.cos(t)) });
    return `${dPol([a, e])} ${dPol([rot(.5), e, rot(-.5)])}`;
  }
  if (shift) { const m = Math.max(Math.abs(dx), Math.abs(dy)); dx = (dx < 0 ? -1 : 1) * m; dy = (dy < 0 ? -1 : 1) * m; }
  if (f === "elipse") { const cx = a.x + dx / 2, cy = a.y + dy / 2, rx = Math.abs(dx) / 2, ry = Math.abs(dy) / 2;
    return dPol(Array.from({ length: 64 }, (_, i) => ({ x: cx + rx * Math.cos(i / 64 * 2 * Math.PI), y: cy + ry * Math.sin(i / 64 * 2 * Math.PI) }))) + " Z"; }
  return dPol([a, { x: a.x + dx, y: a.y }, { x: a.x + dx, y: a.y + dy }, { x: a.x, y: a.y + dy }]) + " Z";
}

const CSS = `
.nts{position:relative;height:100%;min-height:420px;display:flex;flex-direction:column;background:var(--l-papel,#fbfaf7)}
.nts .panes{flex:1;display:grid;grid-template-columns:1fr 1fr;min-height:0}
.nts.uno .panes{grid-template-columns:1fr}.nts.uno .pane+.pane{display:none}
.pane{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;background-color:var(--l-papel,#fbfaf7);background-image:radial-gradient(var(--l-punto,#cfc9bf) 1.15px,transparent 1.35px);cursor:grab;outline:0}
.pane+.pane{border-left:1px solid var(--l-linea,#e2ddd3)}
.pane.activo{box-shadow:inset 0 0 0 2px var(--l-activo,#111)}
.nts.uno .pane.activo{box-shadow:none}
.pane:is([data-modo=lapiz],[data-modo=resaltar],[data-modo=forma]){cursor:crosshair}.pane[data-modo=texto]{cursor:text}.pane[data-modo=borrar]{cursor:cell}.pane[data-modo=nota]{cursor:copy}
.mundo{position:absolute;left:0;top:0;transform-origin:0 0}
.mundo>svg{position:absolute;left:0;top:0;width:1px;height:1px;overflow:visible}
.mundo .hit{stroke:transparent;fill:none;pointer-events:stroke}
.mundo path.tr{pointer-events:none}
.pane .it{position:absolute;transform-origin:0 0;font:18px/1.4 var(--l-letra,system-ui);color:#1c1a17;white-space:pre-wrap;max-width:22em}
.pane .it.tx{width:max-content;min-width:1em;padding:2px 4px;border-radius:4px}
.pane .it.tx[contenteditable=true]{outline:2px solid var(--l-activo,#111);background:#fff;cursor:text;user-select:text;-webkit-user-select:text}
.pane .it.nt{width:200px;min-height:200px;padding:16px 16px 18px;background:var(--bg,#fff1a8);box-shadow:5px 5px 0 rgba(17,17,17,.18);line-height:1.35;overflow-wrap:anywhere}
.pane .it.nt .nt-t{min-height:164px;outline:0}
.pane .it.nt .nt-t[contenteditable=true]{cursor:text;user-select:text;-webkit-user-select:text}
.pane .it.nt.editando{outline:2px solid var(--l-activo,#111);outline-offset:2px}
.pane .it.au{display:flex;gap:12px;align-items:flex-start;width:300px;background:#fff;border:1.5px solid #1c1a17;border-radius:14px;padding:12px 14px;box-shadow:4px 4px 0 #1c1a17;white-space:normal}
.pane .it.au button{flex:none;width:42px;height:42px;border-radius:50%;border:0;background:#e2412d;color:#fff;display:grid;place-items:center;cursor:pointer}
.pane .it.au button svg{fill:currentColor}
.pane .it.au b{display:block;font-size:14px}.pane .it.au p{margin:4px 0 0;font-size:15px;line-height:1.4;color:#33302b}
.pane .it.au .sin{color:#8a857c;font-style:italic}
.pane .it.ft{background:#fff;padding:8px 8px 10px;box-shadow:0 8px 18px -8px rgba(0,0,0,.4);width:260px}
.pane .it.ft img{display:block;width:100%;height:auto;pointer-events:none}
.pane .it.ft.mal{width:260px;height:120px;display:grid;place-items:center;font-size:14px;color:#8a857c}
.pane .it.ic{width:72px;height:72px}.pane .it.ic svg{display:block;width:100%;height:100%}
.pane .it.sel{outline:2px solid #2340a8;outline-offset:3px}
.pane .it.gsel{background:rgba(35,64,168,.1);box-shadow:0 0 0 4px rgba(35,64,168,.1)}
.pane .it.nt.gsel{background:var(--bg,#fff1a8);box-shadow:5px 5px 0 rgba(17,17,17,.18),0 0 0 4px rgba(35,64,168,.35)}
.mundo g.gsel .hit{stroke:rgba(35,64,168,.16)}
.marco{position:absolute;z-index:2;border:1.5px dashed #2340a8;pointer-events:none;display:none}
.zona{position:absolute;z-index:3;border:1px solid #2340a8;background:rgba(35,64,168,.08);pointer-events:none;display:none}
.guias{position:absolute;inset:0;pointer-events:none;z-index:3}.guias i{position:absolute;background:#e0218a;min-width:1px;min-height:1px}
.pane[data-modo=selec] .it,.pane[data-modo=selec] g[data-id]{cursor:default}
.pane[data-modo=conector],.pane[data-modo=conector] .it,.pane[data-modo=conector] g[data-id]{cursor:crosshair}
.mundo path.cxl{pointer-events:none}
.mundo g.cx.gsel .hit{stroke:rgba(35,64,168,.28)}
.pane .it.cx-dest{outline:2px solid #2340a8;outline-offset:3px}
.mundo g.cx-dest .hit{stroke:rgba(35,64,168,.3)}
.mapa{position:absolute;right:10px;bottom:10px;z-index:3;width:180px;height:120px;background:var(--l-papel,#fbfaf7);border:2px solid #111;cursor:crosshair;touch-action:none}
.mapa[hidden]{display:none}
.mapa canvas{display:block;width:100%;height:100%}
.nts:not(.lat) .mapa{bottom:calc(max(14px,env(safe-area-inset-bottom)) + 66px)}
.flechas{position:absolute;inset:0;pointer-events:none;z-index:2}
.flecha{position:absolute;pointer-events:auto;transform:translate(-50%,-50%);display:flex;align-items:center;gap:4px;height:34px;padding:0 10px 0 8px;border-radius:99px;border:0;background:#1c1a17;color:#fff;font:700 12px system-ui;cursor:pointer;box-shadow:0 4px 12px -4px rgba(0,0,0,.4);white-space:nowrap}
.flecha svg{flex:none}
.vacio-l{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:auto;z-index:2;border:2px solid #1c1a17;background:#fff;border-radius:99px;padding:10px 18px;font:700 14px system-ui;cursor:pointer;box-shadow:4px 4px 0 #1c1a17}
.asa{position:absolute;z-index:3;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:#2340a8;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:nwse-resize;touch-action:none;display:none}
.msel{position:absolute;z-index:4;display:none;flex-direction:column;background:#111;color:#fff;padding:3px;touch-action:none}
.msel .fila{display:flex;gap:1px}
.msel button{width:38px;height:38px;border:0;border-radius:0;background:none;color:inherit;display:grid;place-items:center;cursor:pointer;padding:0}
.msel button:hover{background:rgba(255,255,255,.16)}
.msel button[disabled]{opacity:.3;cursor:default;background:none}
.msel button[aria-pressed=true]{background:#f2b705;color:#111}
.msel .cols{display:flex;gap:6px;padding:7px 6px 5px;border-top:1px solid rgba(255,255,255,.22);margin-top:3px}
.msel .cols button{width:26px;height:26px;border:2px solid #fff}
.msel .cols i{width:1px;background:rgba(255,255,255,.3);margin:0 2px}
.candado{position:absolute;z-index:4;display:none;width:24px;height:24px;background:#111;color:#f2b705;place-items:center;pointer-events:none}
.pnl-ic{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 62px);z-index:6;width:min(720px,calc(100% - 20px));max-height:min(440px,58%);display:flex;flex-direction:column;background:#fff;border:2px solid #1c1a17;border-radius:16px;box-shadow:6px 6px 0 #1c1a17;overflow:hidden}
.pnl-ic .cab{flex:none;display:flex;gap:8px;align-items:center;padding:10px 12px;border-bottom:1px solid #e6e3dc}
.pnl-ic input{flex:1;height:38px;border:1.5px solid #1c1a17;border-radius:99px;padding:0 14px;font:16px system-ui;outline:0}
.pnl-ic .estilo{flex:none;display:flex;padding:8px 12px 0}
.pnl-ic .contxt{flex:none;display:flex;align-items:center;gap:8px;padding:8px 12px 0;font:700 13px system-ui;color:#1c1a17;cursor:pointer}
.pnl-ic .contxt input{flex:none;width:18px;height:18px;border-radius:0;padding:0;margin:0;accent-color:#1c1a17}
.pnl-ic .contxt small{font-weight:500;color:#6b665e}
.pnl-ic .estilo button{flex:1;height:32px;border:1.5px solid #1c1a17;border-radius:0;background:#fff;color:#1c1a17;font:700 13px system-ui;cursor:pointer}
.pnl-ic .estilo button+button{border-left:0}
.pnl-ic .estilo button[aria-pressed=true]{background:#1c1a17;color:#fff}
.pnl-ic .cats{flex:none;padding:8px 12px;border-bottom:1px solid #e6e3dc}
.pnl-ic .cats select{width:100%;height:38px;border:1.5px solid #1c1a17;border-radius:99px;padding:0 36px 0 14px;font:700 15px system-ui;color:#1c1a17;cursor:pointer;-webkit-appearance:none;appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231c1a17' stroke-width='2'/%3E%3C/svg%3E") no-repeat right 14px center}
.pnl-ic .rej{overflow:auto;padding:8px;display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:4px}
.pnl-ic .rej button{border:0;background:none;border-radius:10px;padding:8px 2px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;font:600 11px system-ui;color:#33302b;cursor:pointer}
.pnl-ic .rej button:hover{background:#f3f0ea}
.pnl-ic .rej h4{grid-column:1/-1;margin:8px 4px 0;font:800 13px system-ui}
.pnl-ic .x{width:38px;height:38px;border:0;background:#f3f0ea;border-radius:50%;cursor:pointer;font:800 16px system-ui}
.pane .nombre{position:absolute;left:12px;top:10px;max-width:calc(100% - 232px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;z-index:2;font:700 15px var(--l-letra,system-ui);background:color-mix(in srgb,var(--l-papel,#fbfaf7) 85%,transparent);padding:4px 10px;border-radius:8px;cursor:text;outline:0}
.pane .zoom{position:absolute;right:10px;top:10px;z-index:2;display:flex;align-items:center;gap:2px;background:#fff;border:1px solid #ddd8ce;border-radius:10px;padding:2px}
.pane .zoom button{width:34px;height:34px;border:0;background:none;border-radius:8px;display:grid;place-items:center;cursor:pointer;color:#1c1a17}
.pane .zoom button:hover{background:#f1eee8}
.pane .zoom button[aria-pressed=true]{background:#111;color:#fff;border-radius:0}
.pane .zoom span{font:600 12px system-ui;min-width:46px;text-align:center;font-variant-numeric:tabular-nums}
.esc-m{position:absolute;right:10px;top:56px;z-index:6;width:min(250px,calc(100% - 20px));background:#fff;border:2px solid #111;padding:10px;font:14px/1.35 system-ui;display:flex;flex-direction:column;gap:6px;color:#111}
.esc-m b{font-size:12px;text-transform:uppercase;letter-spacing:.07em}
.esc-m p{margin:0;color:#666;font-size:13px}
.esc-m .e{display:flex;gap:4px}
.esc-m button{border:1.5px solid #111;border-radius:0;background:none;color:#111;height:34px;padding:0 9px;font:600 13px system-ui;cursor:pointer}
.esc-m .e button:first-child{flex:1;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.esc-m button:hover{background:#f2b705}
.esc-m form{display:flex;gap:4px;border-top:1px solid #ddd;padding-top:8px}
.esc-m input{flex:1;min-width:0;height:34px;border:1.5px solid #111;border-radius:0;padding:0 8px;font:15px system-ui;outline:0}
.herr{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:2px;background:#1c1a17;color:#fff;border-radius:0;padding:5px;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);max-width:calc(100% - 20px);overflow-x:auto;scrollbar-width:none}
.herr button{flex:none;height:44px;min-width:44px;border:0;background:none;color:inherit;border-radius:0;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;font:600 13px system-ui;cursor:pointer}
.herr button:hover{background:rgba(255,255,255,.1)}
.herr button[aria-pressed=true]{background:#fff;color:#1c1a17}
.herr button.rec{background:#e2412d;color:#fff}
.herr .sep{width:1px;height:26px;background:rgba(255,255,255,.2);margin:0 4px;flex:none}
.herr .br{display:none}
.herr .lcol{width:22px;height:22px;min-width:0;padding:0;border-radius:50%;border:2px solid transparent;margin:0 2px}
.herr .lcol[aria-pressed=true]{border-color:#fff;background:var(--c)}
.herr .ccol i{display:block;width:20px;height:20px;border:2px solid #fff}
.herr .tl{display:none}
@media (min-width:900px){.herr .tl{display:inline}.herr .solo .tl{display:none}}
.herr.lateral{position:static;transform:none;flex-wrap:wrap;background:none;color:inherit;padding:0;box-shadow:none;border-radius:0;gap:4px;overflow:visible}
.herr.lateral button{height:38px;min-width:38px;border:1.5px solid currentColor;border-radius:0;padding:0 9px;font-size:13px}
.herr.lateral button:hover{background:rgba(0,0,0,.06)}
.herr.lateral button[aria-pressed=true]{background:#111;color:#fff;border-color:#111}
.herr.lateral .tl{display:inline}.herr.lateral .solo .tl{display:none}
.herr.lateral :is(.sep,.br){display:block;flex-basis:100%;width:auto;height:2px;background:none;margin:0}
.herr.lateral .fb{height:32px;border-style:dashed;padding:0 7px;gap:4px}
.herr.lateral .fb[aria-pressed=true]{border-style:solid}
.herr.lateral .lcol{width:26px;height:26px;min-width:0;border-radius:0;border:1.5px solid #111;margin:0}
.herr.lateral .lcol[aria-pressed=true]{outline:2px solid #111;outline-offset:2px}
.pop{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(max(14px,env(safe-area-inset-bottom)) + 60px);z-index:7;background:#111;color:#fff;padding:6px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;width:min(344px,calc(100% - 16px))}
.pop button{height:58px;border:0;border-radius:0;background:none;color:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:600 11px system-ui;cursor:pointer;padding:0 2px}
.pop button[aria-pressed=true]{background:#fff;color:#111}
.pop .tl{display:block;white-space:nowrap}
.pop.colores{display:flex;gap:10px;width:auto;padding:10px}
.pop .lcol{width:36px;height:36px;border:2px solid #fff}
.pop .lcol[aria-pressed=true]{outline:3px solid #f2b705;outline-offset:2px}
.pnl-ic.dentro{position:static;transform:none;width:auto;max-height:none;flex:1;min-height:0;border:0;box-shadow:none;border-radius:0;background:none}
.pnl-ic.dentro .cab{padding:0 0 8px;border:0}.pnl-ic.dentro .estilo{padding:0 0 8px}.pnl-ic.dentro .cats{padding:0 0 8px}.pnl-ic.dentro .rej{padding:4px 0;grid-template-columns:repeat(auto-fill,minmax(62px,1fr))}
.pnl-ic.dentro .rej button{cursor:grab;touch-action:none}
.fantasma{position:fixed;z-index:99;pointer-events:none;transform:translate(-50%,-50%);opacity:.85}
.pane[data-modo=mover] .it{cursor:move}
.pane[data-modo=mover] .it:hover{outline:1.5px dashed rgba(0,0,0,.35);outline-offset:4px}
.pane[data-modo=mover] .it.lk{cursor:default}
.pane[data-modo=mover] .it.sel:hover{outline:2px solid #2340a8;outline-offset:3px}
.pane.espacio,.pane.espacio *{cursor:grab!important}
.pane.soltar{box-shadow:inset 0 0 0 3px #111}
.transc{position:absolute;left:50%;bottom:calc(max(14px,env(safe-area-inset-bottom)) + 64px);transform:translateX(-50%);z-index:5;background:#fff;border:1.5px solid #1c1a17;border-radius:12px;padding:10px 14px;max-width:min(520px,calc(100% - 24px));font:15px/1.4 system-ui;box-shadow:4px 4px 0 #1c1a17}
.transc b{color:#e2412d}
@media (max-width:760px){.mapa{width:150px;height:100px}.herr{gap:0}.herr button{min-width:34px;padding:0 3px}.herr .sep{margin:0 1px}.nts .panes{grid-template-columns:1fr;grid-template-rows:1fr 1fr}.nts.uno .panes{grid-template-rows:1fr}.pane+.pane{border-left:0;border-top:1px solid var(--l-linea,#e2ddd3)}}
@media (max-width:380px){.herr button{min-width:31px;padding:0 2px}.herr .sep{margin:0}.pane .zoom button{width:30px}.pane .zoom span{min-width:40px}}
`;

// ── Lienzos guardados ──
const LK = "ejemplos-lienzos";
const chile = (k, ox, oy) => "M38 12 C33 4 24 6 26 14 M38 12 C68 18 86 52 76 84 C72 92 63 88 64 80 C70 56 56 34 34 25 C26 22 30 14 38 12 M38 12 C40 7 46 6 48 9".replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${(+a * k + ox).toFixed(1)} ${(+b * k + oy).toFixed(1)}`);
const cuenco = (k, ox, oy) => "M10 50 L90 50 C86 82 14 82 10 50 Z M24 50 C27 38 40 33 50 36 C61 31 74 38 76 50 M58 30 L92 6 M64 34 L96 14".replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${(+a * k + ox).toFixed(1)} ${(+b * k + oy).toFixed(1)}`);
const SEMILLAS = {
  cena: { nombre: "Cena mexicana", x: 30, y: 60, s: 1, items: [
    { id: "s1", t: "tx", x: 20, y: 0, k: 2.4, c: "#1c1a17", txt: "Cena mexicana" },
    { id: "s2", t: "tx", x: 24, y: 80, k: 1, c: "#1c1a17", txt: "Miércoles · 6 personas\n– Tacos de cochinita\n– Salsa verde con tomatillo asado\n– Guacamole al momento\n– Tortillas: ¿compradas o caseras?" },
    { id: "s3", t: "tr", d: chile(1.5, 330, 60), w: 3, c: "#e2412d" },
    { id: "s4", t: "tx", x: 300, y: 230, k: .85, c: "#2340a8", txt: "Pedir chiles secos:\nancho y guajillo" },
    { id: "s5", t: "tr", d: "M255 128 C285 120 300 150 318 182", w: 2, c: "#2340a8" },
    { id: "s6", t: "tx", x: 152, y: 262, k: .035, c: "#0e5a3c", txt: "Si te acercas hasta aquí verás que el detalle pequeño también cabe: puedes escribir en miniatura dentro de un dibujo." }
  ] },
  ideas: { nombre: "Ideas sueltas", x: 30, y: 60, s: 1, items: [
    { id: "i1", t: "tx", x: 20, y: 0, k: 2.4, c: "#1c1a17", txt: "Ideas" },
    { id: "i2", t: "tx", x: 24, y: 84, k: 1, c: "#1c1a17", txt: "Tortilla: cebolla más confitada\ny menos huevo batido." },
    { id: "i3", t: "tr", d: cuenco(1.6, 40, 170), w: 3, c: "#1c1a17" },
    { id: "i4", t: "tx", x: 220, y: 210, k: .9, c: "#e2412d", txt: "¿El tare de yakitori\ncomo base de un ramen?" }
  ] }
};
export function lienzos() { try { const l = JSON.parse(localStorage.getItem(LK)); if (Array.isArray(l) && l.length) return l; } catch (e) {}
  // si se han borrado todos no vuelven los de muestra: queda uno en blanco
  const l = localStorage.getItem(LK + "-tocados") ? [{ id: uid(), nombre: "Lienzo nuevo" }] : [{ id: "cena", nombre: "Cena mexicana" }, { id: "ideas", nombre: "Ideas sueltas" }];
  try { localStorage.setItem(LK, JSON.stringify(l)); } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } return l; }
// Borra un lienzo con todo lo suyo (trazos, textos, y las fotos y audios guardados aparte). Devuelve el que queda a mano.
export function borrarLienzo(id) {
  try { const st = JSON.parse(localStorage.getItem("ejemplos-lienzo-" + id)); st?.items?.filter(t => t.t === "ft" || t.t === "au").forEach(t => { medios.borrar(t.id); window.nubeN?.borrarMedio(t.id); }); } catch (e) {}
  localStorage.removeItem("ejemplos-lienzo-" + id); window.nubeN?.marcar("ejemplos-lienzo-" + id, true); localStorage.setItem(LK + "-tocados", "1");
  const l = lienzos().filter(x => x.id !== id); localStorage.setItem(LK, JSON.stringify(l));
  return lienzos()[0].id;
}
export function nuevoLienzo(nombre = "Lienzo nuevo") { const l = lienzos(), id = uid(); l.unshift({ id, nombre }); localStorage.setItem(LK, JSON.stringify(l)); return id; }
// Idea rápida desde cualquier página: una caja de texto nueva en el lienzo «Ideas sueltas», debajo de lo que ya haya (si no existe, se crea)
export function apuntarIdea(txt, color = "#111111") { txt = String(txt || "").trim(); if (!txt) return null;
  let l = lienzos().find(x => x.nombre === "Ideas sueltas"); const id = l ? l.id : nuevoLienzo("Ideas sueltas"), st = leerL(id);
  const ys = st.items.filter(t => t.t === "tx").map(t => t.y + 28 * (t.k || 1) * ((t.txt || "").split("\n").length + .6)), y = ys.length ? Math.max(...ys) + 14 : 0;
  st.items.push({ id: uid(), t: "tx", x: 24, y, k: 1, c: color, txt }); guardarL(id, st); return id; }
// foto o audio: de este navegador o, si no está, de tu cuenta (nube.js)
const leerM = id => medios.leer(id).then(b => b || window.nubeN?.bajar(id) || null);
const leerL = id => { try { const s = JSON.parse(localStorage.getItem("ejemplos-lienzo-" + id)); if (s?.items) { s.items.forEach(t => { t.id ||= uid(); }); if (!(s.s > 0) || !isFinite(s.s)) s.s = 1; if (!isFinite(s.x)) s.x = 40; if (!isFinite(s.y)) s.y = 60; return s; } } catch (e) {} return structuredClone(SEMILLAS[id] || { nombre: lienzos().find(x => x.id === id)?.nombre || "Lienzo", x: 40, y: 60, s: 1, items: [] }); };
const guardarL = (id, st) => { try { localStorage.setItem("ejemplos-lienzo-" + id, JSON.stringify(st)); window.nubeN?.marcar("ejemplos-lienzo-" + id); const l = lienzos(), e = l.find(x => x.id === id); if (e && e.nombre !== st.nombre) { e.nombre = st.nombre; localStorage.setItem(LK, JSON.stringify(l)); } } catch (e) { dispatchEvent(new CustomEvent("sin-sitio")); } };


// ── Montar ──
export function montarNotas(cont, ids, alCambiar = () => {}, op = {}) {
  if (!document.getElementById("css-lienzo")) { const s = document.createElement("style"); s.id = "css-lienzo"; s.textContent = CSS; document.head.appendChild(s); }
  const movil = matchMedia("(max-width:760px)").matches;
  cont.innerHTML = `<div class="nts ${movil ? "uno" : ""}"><div class="panes"></div><div class="herr" role="toolbar" aria-label="Herramientas"></div></div><input type="file" accept="image/*" hidden>`;
  const raiz = cont.firstElementChild, fileIn = cont.querySelector("input[type=file]");
  const PALETA = op.colores || COLORES, tinte = c => PALETA.includes(c) ? c : PALETA[0], tinteH = c => /^#[0-9a-f]{6}$/i.test(c || "") ? c : "#f2b705";
  let modo = "mover", color = PALETA[0], activo = 0, espacio = false, pop = null, porta = null, pegarT = 0;
  let forma = FORMAS.includes(localStorage.getItem("lienzo-forma")) ? localStorage.getItem("lienzo-forma") : "rect";
  let panes = [];
  const lapiz = () => localStorage.getItem(LAPIZ); // null · "1" · "dedo"
  const estrecho = () => !op.barra && matchMedia("(max-width:760px)").matches;

  function crearPane(i, id) {
    const el = document.createElement("div"); el.className = "pane"; el.tabIndex = 0; raiz.querySelector(".panes").appendChild(el);
    const P = { i, id, el, st: leerL(id), hist: [], grupo: new Set() };
    el.innerHTML = `<div class="mundo"><svg></svg></div><div class="nombre" contenteditable="plaintext-only" spellcheck="false"></div>
      <div class="zoom"><button data-z="escenas" aria-label="Vistas guardadas" title="Vistas guardadas">${ico("escenas")}</button><button data-z="menos" aria-label="Alejar">${ico("menos")}</button><span></span><button data-z="mas" aria-label="Acercar">${ico("mas")}</button><button data-z="encajar" aria-label="Ver todo" title="Ver todo (⇧1)">${ico("encajar")}</button><button data-z="mapa" aria-label="Minimapa" title="Minimapa" aria-pressed="false">${ico("mapa")}</button></div><div class="mapa" hidden><canvas></canvas></div><div class="flechas"></div><div class="marco"></div><div class="zona"></div><div class="guias"></div><div class="asa"></div><div class="msel" role="toolbar" aria-label="Lo seleccionado"></div><div class="candado" title="Bloqueado">${ico("candado", 14)}</div>`;
    P.mundo = el.querySelector(".mundo"); P.svg = el.querySelector("svg");
    el.querySelector(".nombre").addEventListener("input", e => { P.st.nombre = e.target.textContent.trim() || "Lienzo"; guardarL(P.id, P.st); alCambiar(); });
    el.querySelector(".nombre").addEventListener("pointerdown", e => e.stopPropagation());
    el.querySelector(".zoom").addEventListener("pointerdown", e => e.stopPropagation());
    el.querySelector(".zoom").addEventListener("click", e => { const b = e.target.closest("[data-z]"); if (!b) return; const r = el.getBoundingClientRect();
      if (b.dataset.z === "escenas") return escenas(P);
      if (b.dataset.z === "mapa") return alternarMapa();
      if (b.dataset.z === "encajar") encajar(P); else zoomSuave(P, r.width / 2, r.height / 2, b.dataset.z === "mas" ? 1.5 : 1 / 1.5); });
    el.querySelector(".zoom span").addEventListener("click", () => { const r = el.getBoundingClientRect(); zoomEn(P, r.width / 2, r.height / 2, 1 / P.st.s); });
    el.querySelector(".flechas").addEventListener("pointerdown", e => { if (e.isPrimary) e.stopPropagation(); }); // el segundo dedo sí llega al lienzo (pellizco)
    el.querySelector(".flechas").addEventListener("click", e => { const f = e.target.closest("[data-lir]"); if (f) irA(P, P.cajas.find(c => c.id === f.dataset.lir)); else if (e.target.closest(".vacio-l")) encajar(P); });
    const ms = el.querySelector(".msel");
    ms.addEventListener("pointerdown", e => e.stopPropagation());
    ms.addEventListener("click", e => { const b = e.target.closest("button[data-m]"); if (b && !b.disabled) accionSel(P, b.dataset.m, b.dataset.c); });
    escalar(P); minimapa(P);
    pintarItems(P); vista(P); escuchar(P); ponerMapa(P);
    return P;
  }
  function abrir(i, id) { const P = panes[i]; P.id = id; P.st = leerL(id); P.hist = []; P.sel = null; P.grupo.clear(); P.el.querySelector(".esc-m")?.remove(); pintarItems(P); vista(P); }

  // vista: posición, zoom y rejilla de puntos (que se multiplica o se divide para no saturar)
  function vista(P) {
    const { x, y, s } = P.st; P.mundo.style.transform = `translate(${x}px,${y}px) scale(${s})`; P.mundo.style.setProperty("--s", s);
    let g = 24 * s; while (g < 14) g *= 4; while (g > 90) g /= 4;
    P.el.style.backgroundSize = `${g}px ${g}px`; P.el.style.backgroundPosition = `${x % g}px ${y % g}px`;
    P.el.querySelector(".zoom span").textContent = (s >= 10 ? Math.round(s) * 100 : Math.round(s * 100)) + " %";
    const n = P.el.querySelector(".nombre"); if (document.activeElement !== n) n.textContent = P.st.nombre;
    if (!P.raf) P.raf = requestAnimationFrame(() => { P.raf = 0; flechas(P); });
  }
  // cajas de cada cosa en coordenadas del lienzo (para las flechas, «ver todo», las guías y el menú)
  function medir(P) {
    P.cajas = [];
    P.mundo.querySelectorAll(".it").forEach(n => { const t = P.st.items.find(x => x.id === n.dataset.id); if (t) P.cajas.push({ id: t.id, t: t.t, x: t.x, y: t.y, w: n.offsetWidth * t.k, h: n.offsetHeight * t.k }); });
    P.svg.querySelectorAll("path.tr").forEach(p => { try { const b = p.getBBox(); P.cajas.push({ id: p.parentNode.dataset.id, t: "tr", x: b.x, y: b.y, w: Math.max(b.width, 1), h: Math.max(b.height, 1) }); } catch (e) {} });
    pintarCx(P); flechas(P);
  }
  const NOMT = { tx: "texto", au: "audio", ft: "foto", ic: "icono", tr: "dibujo", nt: "nota" };
  function flechas(P) {
    const cap = P.el.querySelector(".flechas"); if (!cap || !P.cajas) return; const W = P.el.clientWidth, H = P.el.clientHeight; if (!W) return;
    const { x, y, s } = P.st, fuera = {}; let visibles = 0;
    for (const c of P.cajas) { if (c.t === "cx") continue;
      const l = c.x * s + x, t = c.y * s + y, r = l + c.w * s, b = t + c.h * s;
      if (r > 0 && b > 0 && l < W && t < H && (r - l > 2 || b - t > 2)) { visibles++; continue; }
      const cx = (l + r) / 2 - W / 2, cy = (t + b) / 2 - H / 2, ang = Math.atan2(cy, cx), sec = Math.round(ang / (Math.PI / 6));
      (fuera[sec] ||= []).push({ c, d: Math.hypot(cx, cy), ang });
    }
    // cada grupo, en el borde según su dirección; si dos quedan muy cerca, se unen en una sola flecha
    const sitio = g => { const a = Math.atan2(g.reduce((m, q) => m + Math.sin(q.ang), 0), g.reduce((m, q) => m + Math.cos(q.ang), 0)), dx = Math.cos(a), dy = Math.sin(a), k = Math.min((W / 2 - 70) / Math.abs(dx || 1e-9), (H / 2 - 70) / Math.abs(dy || 1e-9)); return { g, a, px: W / 2 + dx * k, py: H / 2 + dy * k }; };
    let marcas = Object.values(fuera).map(sitio);
    for (let i = 0; i < marcas.length; i++) for (let j = i + 1; j < marcas.length; j++) if (Math.hypot(marcas[i].px - marcas[j].px, marcas[i].py - marcas[j].py) < 110) { marcas[i] = sitio([...marcas[i].g, ...marcas[j].g]); marcas.splice(j, 1); j = i; }
    let html = marcas.map(({ g, a, px, py }) => { g.sort((a, b) => a.d - b.d); const c = g[0].c;
      const tipos = [...new Set(g.map(q => NOMT[q.c.t]))];
      return `<button class="flecha" data-lir="${c.id}" style="left:${px}px;top:${py}px" title="Ir a ${g.length > 1 ? g.length + " cosas" : "este " + NOMT[c.t]}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(${a}rad)"><path d="${I.flecha}"/></svg>${g.length > 1 ? g.length : NOMT[c.t]}${g.length > 1 && tipos.length === 1 ? " " + tipos[0] + "s" : ""}</button>`; }).join("");
    if (!visibles && P.cajas.some(c => c.t !== "cx")) html += `<button class="vacio-l">Aquí no hay nada · Ver todo</button>`;
    if (cap.innerHTML !== html) cap.innerHTML = html;
    asa(P); pintarMapa(P);
  }
  // volar hasta una vista (posición y zoom), suave
  function volar(P, x1, y1, s1) {
    parar(P); const s0 = P.st.s, x0 = P.st.x, y0 = P.st.y, t0 = performance.now();
    const paso = t => { const k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3), ls = Math.log(s0) + (Math.log(s1) - Math.log(s0)) * e;
      P.st.s = Math.exp(ls); P.st.x = x0 + (x1 - x0) * e; P.st.y = y0 + (y1 - y0) * e; vista(P); if (k < 1) requestAnimationFrame(paso); else guardar(P); };
    requestAnimationFrame(paso);
  }
  // llevarte volando hasta una cosa (si se vería diminuta, acerca un poco)
  function irA(P, c) {
    if (!c) return; const W = P.el.clientWidth, H = P.el.clientHeight, s0 = P.st.s;
    let s1 = s0; const tam = Math.max(c.w, c.h) * s0; if (tam < 60 || tam > Math.min(W, H) * .9) s1 = Math.min(ZMAX, Math.max(ZMIN, Math.min(W, H) * .45 / Math.max(c.w, c.h)));
    volar(P, W / 2 - (c.x + c.w / 2) * s1, H / 2 - (c.y + c.h / 2) * s1, s1);
  }

  // ── Conectores {t:"cx", a, b|null, bx, by, c, w}: de borde a borde, en la recta que une los centros de las dos cajas ──
  const medio = c => ({ x: c.x + c.w / 2, y: c.y + c.h / 2 });
  // punto del borde de la caja (más un margen m) camino de «hacia»; null si «hacia» cae dentro
  const borde = (c, hacia, m) => { const o = medio(c), dx = hacia.x - o.x, dy = hacia.y - o.y; if (!dx && !dy) return null;
    const k = Math.min((c.w / 2 + m) / Math.abs(dx || 1e-9), (c.h / 2 + m) / Math.abs(dy || 1e-9)); return k >= 1 ? null : { x: o.x + dx * k, y: o.y + dy * k }; };
  function pintarCx(P) {
    const capa = P.svg.querySelector(".cxs"); if (!capa || !P.cajas) return;
    P.cajas = P.cajas.filter(c => c.t !== "cx"); const por = new Map(P.cajas.map(c => [c.id, c])), m = 5 / P.st.s; let h = "";
    for (const t of P.st.items) { if (t.t !== "cx") continue;
      const A = por.get(t.a), B = t.b ? por.get(t.b) : null; if (!A || (t.b && !B)) continue;
      const fin = B ? medio(B) : { x: t.bx, y: t.by }, pa = borde(A, fin, m), pb = B ? borde(B, medio(A), m) : fin;
      if (!pa || !pb || (B && (pb.x - pa.x) * (fin.x - medio(A).x) + (pb.y - pa.y) * (fin.y - medio(A).y) <= 0)) continue; // cajas encima una de otra: no se ve
      const L = Math.hypot(pb.x - pa.x, pb.y - pa.y) || 1, w = t.w || 2.5 / P.st.s, ux = (pa.x - pb.x) / L, uy = (pa.y - pb.y) / L, k = Math.min(L * .45, w * 6);
      const rot = a => ({ x: pb.x + k * (ux * Math.cos(a) - uy * Math.sin(a)), y: pb.y + k * (ux * Math.sin(a) + uy * Math.cos(a)) }), d = `${dPol([pa, pb])} ${dPol([rot(.45), pb, rot(-.45)])}`;
      h += `<g data-id="${t.id}" class="cx"><path class="hit" d="${d}" stroke-width="18" vector-effect="non-scaling-stroke"/><path class="cxl" d="${d}" stroke="${tinte(t.c)}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      const x = Math.min(pa.x, pb.x), y = Math.min(pa.y, pb.y); P.cajas.push({ id: t.id, t: "cx", x, y, w: Math.max(Math.abs(pb.x - pa.x), 1), h: Math.max(Math.abs(pb.y - pa.y), 1) });
    }
    capa.innerHTML = h;
  }
  // fuera los conectores que se han quedado sin caja (se borró la caja); true si quitó alguno
  function limpiarCx(P) { const ids = new Set(P.st.items.filter(t => t.t !== "cx").map(t => t.id)), n = P.st.items.length;
    P.st.items = P.st.items.filter(t => t.t !== "cx" || (ids.has(t.a) && (!t.b || ids.has(t.b)))); return P.st.items.length !== n; }
  // lo elegido más los conectores que lo unen (para duplicar y copiar)
  const conCx = (P, src) => { const ids = new Set(src.map(t => t.id)); return [...src, ...P.st.items.filter(t => t.t === "cx" && !ids.has(t.id) && ids.has(t.a) && (!t.b || ids.has(t.b)))]; };
  // la caja que hay bajo el puntero (no un conector): primero lo que está encima; si no, la forma o el dibujo más pequeño que lo contiene
  function bajo(P, w, cx, cy, excl) {
    for (const n of document.elementsFromPoint(cx, cy)) { const d = n.closest?.(".it[data-id],g[data-id]:not(.cx)"); if (d && P.el.contains(d) && d.dataset.id !== excl) return d.dataset.id; }
    const cs = (P.cajas || []).filter(c => c.t === "tr" && c.id !== excl && w.x >= c.x && w.x <= c.x + c.w && w.y >= c.y && w.y <= c.y + c.h).sort((a, b) => a.w * a.h - b.w * b.h);
    return cs[0]?.id || null;
  }

  // ── Minimapa: las cajas en pequeño y un recuadro con lo que se ve; tocar o arrastrar lleva la vista allí ──
  const mapaOn = () => localStorage.getItem("lienzo-mapa") === "1";
  function alternarMapa() { localStorage.setItem("lienzo-mapa", mapaOn() ? "0" : "1"); panes.forEach(ponerMapa); }
  function ponerMapa(P) { const on = mapaOn(); P.el.querySelector(".mapa").hidden = !on; P.el.querySelector('[data-z="mapa"]').setAttribute("aria-pressed", String(on)); if (on) pintarMapa(P); }
  function pintarMapa(P) {
    const caja = P.el.querySelector(".mapa"); if (!caja || caja.hidden || !P.cajas) return;
    const cv = caja.firstElementChild, W = caja.clientWidth, H = caja.clientHeight, VW = P.el.clientWidth, VH = P.el.clientHeight; if (!W || !VW) return;
    const dpr = devicePixelRatio || 1; if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const g = cv.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const { x, y, s } = P.st, v = { x: -x / s, y: -y / s, w: VW / s, h: VH / s }, cs = P.cajas.filter(c => c.t !== "cx");
    let M = P.mapaFijo; // mientras se arrastra en el minimapa la escala no cambia (si no, bailaría)
    if (!M) { const k0 = cajaDe([...cs, v]), pad = 7, k = Math.min((W - 2 * pad) / Math.max(k0.w, 1e-9), (H - 2 * pad) / Math.max(k0.h, 1e-9));
      M = { k, ox: (W - k0.w * k) / 2 - k0.x * k, oy: (H - k0.h * k) / 2 - k0.y * k }; }
    P.mapaM = M; const R = c => [c.x * M.k + M.ox, c.y * M.k + M.oy, Math.max(c.w * M.k, 2), Math.max(c.h * M.k, 2)];
    const its = new Map(P.st.items.map(t => [t.id, t])), por = new Map(cs.map(c => [c.id, c]));
    g.strokeStyle = "#8c8c8c"; g.lineWidth = 1; g.beginPath();
    for (const t of P.st.items) if (t.t === "cx") { const A = por.get(t.a), B = t.b ? por.get(t.b) : null; if (!A || (t.b && !B)) continue; const a = medio(A), b = B ? medio(B) : { x: t.bx, y: t.by };
      g.moveTo(a.x * M.k + M.ox, a.y * M.k + M.oy); g.lineTo(b.x * M.k + M.ox, b.y * M.k + M.oy); }
    g.stroke();
    for (const c of cs) { const t = its.get(c.id);
      if (c.t === "nt") { g.fillStyle = t?.bg || NOTA_BG[0]; g.fillRect(...R(c)); g.strokeStyle = "rgba(17,17,17,.5)"; g.lineWidth = .6; g.strokeRect(...R(c)); }
      else { g.fillStyle = c.t === "tr" ? "rgba(17,17,17,.22)" : "rgba(17,17,17,.6)"; g.fillRect(...R(c)); } }
    const ac = getComputedStyle(P.el).getPropertyValue("--acento").trim() || "#e2412d", rv = R(v);
    g.globalAlpha = .22; g.fillStyle = ac; g.fillRect(...rv); g.globalAlpha = 1; g.strokeStyle = "#111"; g.lineWidth = 1.5; g.strokeRect(rv[0] + .75, rv[1] + .75, rv[2] - 1.5, rv[3] - 1.5);
  }
  function minimapa(P) {
    const caja = P.el.querySelector(".mapa");
    const ir = e => { const r = caja.getBoundingClientRect(), M = P.mapaFijo, wx = (e.clientX - r.left - M.ox) / M.k, wy = (e.clientY - r.top - M.oy) / M.k;
      P.st.x = P.el.clientWidth / 2 - wx * P.st.s; P.st.y = P.el.clientHeight / 2 - wy * P.st.s; vista(P); };
    caja.addEventListener("pointerdown", e => { e.stopPropagation(); e.preventDefault(); if (!P.mapaM) return; parar(P); caja.setPointerCapture(e.pointerId); P.mapaFijo = P.mapaM; ir(e); });
    caja.addEventListener("pointermove", e => { if (P.mapaFijo) ir(e); });
    const fin = () => { if (!P.mapaFijo) return; P.mapaFijo = null; guardar(P); pintarMapa(P); };
    caja.addEventListener("pointerup", fin); caja.addEventListener("pointercancel", fin);
  }

  // ── Selección: recuadro, tirador de tamaño, candado y menú negro encima ──
  const selItems = P => P.st.items.filter(t => P.grupo.has(t.id));
  const libres = P => selItems(P).filter(t => !t.lk);
  const unaSola = P => { P.sel = P.grupo.size === 1 ? [...P.grupo][0] : null; };
  const selUno = (P, id) => { P.grupo = new Set([id]); P.sel = id; };
  const cajaDe = cs => { const x = Math.min(...cs.map(c => c.x)), y = Math.min(...cs.map(c => c.y)); return { x, y, w: Math.max(...cs.map(c => c.x + c.w)) - x, h: Math.max(...cs.map(c => c.y + c.h)) - y }; };
  function menuSel(P, its) {
    const bloq = its.every(t => t.lk), colorable = its.some(t => ["tx", "ic", "tr", "cx"].includes(t.t)), notas = its.some(t => t.t === "nt");
    const b = (m, k, t, x = "") => `<button data-m="${m}" title="${t}" aria-label="${t}" ${x}>${ico(k)}</button>`, no = bloq ? "disabled" : "";
    return `<div class="fila">${b("dup", "duplicar", "Duplicar (⌘D · ⌥ + arrastrar)")}${b("del", "delante", "Traer delante ( ] )")}${b("det", "detras", "Mandar detrás ( [ )")}${b("mas", "grande", "Más grande", no)}${b("men", "pequeno", "Más pequeño", no)}`
      + (colorable || notas ? b("col", "color", "Color", `aria-pressed="${!!P.colAbierto}"`) : "") + b("bloq", "candado", bloq ? "Desbloquear (⌘L)" : "Bloquear (⌘L)", `aria-pressed="${bloq}"`) + b("borrar", "papelera", "Borrar (Supr)", no) + `</div>`
      + (P.colAbierto && (colorable || notas) ? `<div class="cols">${colorable ? PALETA.map(c => `<button data-m="c" data-c="${c}" style="background:${c}" aria-label="Color ${c}" title="Color"></button>`).join("") : ""}${colorable && notas ? "<i></i>" : ""}${notas ? NOTA_BG.map((c, i) => `<button data-m="bg" data-c="${c}" style="background:${c}" aria-label="Nota ${NOTA_NOM[i]}" title="Fondo de la nota: ${NOTA_NOM[i]}"></button>`).join("") : ""}</div>` : "");
  }
  function asa(P) {
    const a = P.el.querySelector(".asa"), m = P.el.querySelector(".marco"), ms = P.el.querySelector(".msel"), ca = P.el.querySelector(".candado");
    P.el.querySelectorAll(".gsel").forEach(n => n.classList.remove("gsel")); P.mundo.querySelectorAll(".it.sel").forEach(n => n.classList.remove("sel"));
    const cs = [...P.grupo].map(id => P.cajas?.find(x => x.id === id)).filter(Boolean);
    if (!cs.length) { a.style.display = m.style.display = ms.style.display = ca.style.display = "none"; P.colAbierto = false; return; }
    const { x, y, s } = P.st, k = cajaDe(cs), L = k.x * s + x, T = k.y * s + y, R = L + k.w * s, B = T + k.h * s;
    const its = selItems(P), uno = cs.length === 1 && cs[0].t !== "tr" && cs[0].t !== "cx", soloCx = cs.every(c => c.t === "cx"), bloq = its.some(t => t.lk);
    if (uno) { P.mundo.querySelector(`.it[data-id="${cs[0].id}"]`)?.classList.add("sel"); m.style.display = "none"; }
    else { P.grupo.forEach(id => P.el.querySelector(`.it[data-id="${id}"],g[data-id="${id}"]`)?.classList.add("gsel")); Object.assign(m.style, { display: soloCx ? "none" : "block", left: L - 6 + "px", top: T - 6 + "px", width: R - L + 12 + "px", height: B - T + 12 + "px" }); }
    if (uno && !bloq && !P.arrastra) { a.style.display = "block"; a.style.left = R + 4 + "px"; a.style.top = B + 4 + "px"; } else a.style.display = "none";
    ca.style.display = bloq ? "grid" : "none"; if (bloq) { ca.style.left = R - 12 + "px"; ca.style.top = B - 12 + "px"; } // en la esquina de abajo, donde iría el tirador
    if (!(modo === "mover" || modo === "selec") || P.arrastra) { ms.style.display = "none"; return; }
    const key = its.map(t => t.id + t.t + (t.lk ? 1 : 0)).join() + "|" + !!P.colAbierto;
    if (key !== P.mkey) { P.mkey = key; ms.innerHTML = menuSel(P, its); }
    ms.style.display = "flex";
    // encima de lo seleccionado; si no cabe, debajo (dejando sitio al tirador); si tampoco, arriba del todo
    const W = P.el.clientWidth, H = P.el.clientHeight, mw = ms.offsetWidth, mh = ms.offsetHeight, suelo = H - (op.barra ? 10 : 76);
    let my = T - (uno ? 12 : 16) - mh; if (my < 52) { my = B + (uno ? 24 : 16); if (my + mh > suelo) my = Math.max(52, Math.min(suelo - mh, T + 8)); }
    ms.style.left = Math.max(6, Math.min(W - mw - 6, (L + R) / 2 - mw / 2)) + "px"; ms.style.top = my + "px";
  }
  function escalar(P) {
    const a = P.el.querySelector(".asa"); let g = null;
    a.addEventListener("pointerdown", e => { e.stopPropagation(); const t = P.st.items.find(x => x.id === P.sel), c = P.cajas.find(x => x.id === P.sel); if (!t || !c || t.lk) return; a.setPointerCapture(e.pointerId); antes(P);
      const r = P.el.getBoundingClientRect(), ox = r.left + c.x * P.st.s + P.st.x, oy = r.top + c.y * P.st.s + P.st.y; g = { t, ox, oy, d0: Math.hypot(e.clientX - ox, e.clientY - oy), k0: t.k }; });
    a.addEventListener("pointermove", e => { if (!g) return; const d = Math.hypot(e.clientX - g.ox, e.clientY - g.oy); g.t.k = Math.max(.001, g.k0 * d / Math.max(10, g.d0)); const n = P.mundo.querySelector(`.it[data-id="${g.t.id}"]`); if (n) n.style.transform = `scale(${g.t.k})`; const c = P.cajas.find(x => x.id === g.t.id); if (c && n) { c.w = n.offsetWidth * g.t.k; c.h = n.offsetHeight * g.t.k; } pintarCx(P); asa(P); });
    const fin = () => { if (g) { g = null; guardar(P); } }; a.addEventListener("pointerup", fin); a.addEventListener("pointercancel", fin);
  }
  // acciones sobre lo seleccionado (menú, teclas)
  const cambio = P => { pintarItems(P); guardar(P); };
  function accionSel(P, a, c) {
    if (!P.grupo.size) return;
    if (a === "col") { P.colAbierto = !P.colAbierto; return asa(P); }
    if (a === "dup") return duplicarSel(P);
    if (a === "del" || a === "det") return ordenSel(P, a === "del" ? 1 : -1);
    if (a === "mas" || a === "men") return escalarSel(P, a === "mas" ? 1.25 : 1 / 1.25);
    if (a === "bloq") return bloquearSel(P);
    if (a === "borrar") return borrarSel(P);
    if (a === "c") { antes(P); selItems(P).forEach(t => { if (["tx", "ic", "tr", "cx"].includes(t.t)) t.c = c; }); return cambio(P); }
    if (a === "bg") { antes(P); selItems(P).forEach(t => { if (t.t === "nt") t.bg = c; }); return cambio(P); }
  }
  // copia items (de este lienzo o del otro) desplazados; las fotos y audios llevan su propio archivo. Devuelve los ids nuevos
  // los conectores van con sus cajas (ids nuevos); si una de sus cajas no viene ni está en este lienzo, el conector no se copia
  function clonar(P, src, dx, dy) {
    const mapa = new Map(src.map(t => [t.id, t.t === "ft" ? "lf-" + uid() : t.t === "au" ? "la-" + uid() : uid()]));
    const hay = id => P.st.items.some(x => x.id === id && x.t !== "cx"), ref = id => mapa.has(id) && src.find(x => x.id === id)?.t !== "cx" ? mapa.get(id) : hay(id) ? id : null;
    return src.map(t0 => { const t = structuredClone(t0); delete t.lk; t.id = mapa.get(t0.id);
      if (t.t === "cx") { t.a = ref(t0.a); if (t0.b) t.b = ref(t0.b); else { t.bx += dx; t.by += dy; } if (!t.a || (t0.b && !t.b)) return null; }
      else if (t.t === "tr") t.d = moverD(t.d, dx, dy); else { t.x += dx; t.y += dy; }
      if (t.t === "ft" || t.t === "au") { if (urls[t0.id]) urls[t.id] = urls[t0.id]; leerM(t0.id).then(b => b && medios.guardar(t.id, b)).then(() => window.nubeN?.marcar("ejemplos-lienzo-" + P.id)).catch(() => {}); }
      P.st.items.push(t); return t.id; }).filter(Boolean);
  }
  function duplicarSel(P) { const src = selItems(P); if (!src.length) return; antes(P); P.grupo = new Set(clonar(P, conCx(P, src), 20 / P.st.s, 20 / P.st.s)); unaSola(P); cambio(P); }
  function ordenSel(P, dir) { const sel = selItems(P), resto = P.st.items.filter(t => !P.grupo.has(t.id)); if (!sel.length) return; antes(P); P.st.items = dir > 0 ? [...resto, ...sel] : [...sel, ...resto]; cambio(P); }
  function escalarSel(P, f) {
    const its = libres(P), cs = its.map(t => P.cajas?.find(c => c.id === t.id)).filter(Boolean); if (!cs.length) return;
    const k = cajaDe(cs), cx = k.x + k.w / 2, cy = k.y + k.h / 2; antes(P);
    for (const t of its) if (t.t === "cx") { t.w = (t.w || 2.5 / P.st.s) * f; if (!t.b) { t.bx = cx + (t.bx - cx) * f; t.by = cy + (t.by - cy) * f; } } else if (t.t === "tr") { t.d = t.d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${f2(cx + (+a - cx) * f)} ${f2(cy + (+b - cy) * f)}`); t.w *= f; } else { t.x = cx + (t.x - cx) * f; t.y = cy + (t.y - cy) * f; t.k *= f; }
    cambio(P);
  }
  function bloquearSel(P) { const its = selItems(P); if (!its.length) return; const todos = its.every(t => t.lk); antes(P); its.forEach(t => { if (todos) delete t.lk; else t.lk = true; }); cambio(P); }
  function borrarSel(P) { const fuera = new Set(libres(P).map(t => t.id)); if (!fuera.size) return; antes(P); P.st.items = P.st.items.filter(t => !fuera.has(t.id)); limpiarCx(P); P.grupo = new Set([...P.grupo].filter(id => P.st.items.some(t => t.id === id))); unaSola(P); cambio(P); }
  function empujar(P, e) {
    const its = libres(P); if (!its.length) return; const p = (e.shiftKey ? 10 : 1) / P.st.s, dx = { ArrowLeft: -p, ArrowRight: p }[e.key] || 0, dy = { ArrowUp: -p, ArrowDown: p }[e.key] || 0;
    if (performance.now() - (P.tEmp || 0) > 800) antes(P); P.tEmp = performance.now();
    its.forEach(t => { if (t.t === "cx") { if (!t.b) { t.bx += dx; t.by += dy; } } else if (t.t === "tr") t.d = moverD(t.d, dx, dy); else { t.x += dx; t.y += dy; } }); cambio(P);
  }
  // portapapeles interno: copiar y pegar cosas entre los dos lienzos
  function copiar(P) { const its = selItems(P); if (!its.length) return false; porta = { items: structuredClone(conCx(P, its)), txt: its.filter(t => t.txt).map(t => t.txt).join("\n\n"), de: P.id, n: 0, t: performance.now() }; return true; }
  function pegarInterno(P) {
    if (!porta?.items.length) return; const pts = porta.items.filter(t => t.t !== "cx").flatMap(t => t.t === "tr" ? polilinea(t.d).flat() : [{ x: t.x, y: t.y }]); if (!pts.length) return;
    const k = cajaDe(pts.map(q => ({ ...q, w: 0, h: 0 }))), cx = k.x + k.w / 2, cy = k.y + k.h / 2, sx = cx * P.st.s + P.st.x, sy = cy * P.st.s + P.st.y;
    let dx, dy; if (porta.de === P.id && sx > 0 && sy > 0 && sx < P.el.clientWidth && sy < P.el.clientHeight) { porta.n++; dx = dy = 20 * porta.n / P.st.s; } else { const v = centro(P); dx = v.x - cx; dy = v.y - cy; }
    antes(P); P.grupo = new Set(clonar(P, porta.items, dx, dy)); unaSola(P); if (modo !== "mover" && modo !== "selec") ponerModo("mover"); cambio(P);
  }

  const urls = {};
  function pintarTrazos(P) {
    const tr = P.st.items.filter(t => t.t === "tr"), orden = [...tr.filter(t => t.hl), ...tr.filter(t => !t.hl)]; // el resaltador, siempre debajo
    const cxs = P.svg.querySelector(".cxs")?.innerHTML || "";
    P.svg.innerHTML = orden.map(t => `<g data-id="${t.id}"><path class="hit" d="${t.d}" stroke-width="${t.hl ? 24 : 18}" vector-effect="non-scaling-stroke"/><path class="tr" d="${t.d}" stroke="${t.hl ? tinteH(t.c) : tinte(t.c)}" stroke-width="${t.w}"${t.hl ? ' stroke-opacity=".35"' : ""} fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join("") + `<g class="cxs">${cxs}</g>`;
  }
  function pintarItems(P) {
    limpiarCx(P); pintarTrazos(P);
    const otros = P.st.items.filter(t => t.t !== "tr" && t.t !== "cx");
    P.mundo.querySelectorAll(".it").forEach(n => n.remove());
    P.mundo.insertAdjacentHTML("beforeend", otros.map(t => {
      const st = `left:${t.x}px;top:${t.y}px;transform:scale(${t.k});--k:${t.k}`, cl = `it ${t.t}${t.lk ? " lk" : ""}`;
      if (t.t === "tx") return `<div class="${cl}" data-id="${t.id}" style="${st};color:${tinte(t.c)}">${esc(t.txt)}</div>`;
      if (t.t === "nt") return `<div class="${cl}" data-id="${t.id}" style="${st};--bg:${esc(t.bg || NOTA_BG[0])}"><div class="nt-t">${esc(t.txt)}</div></div>`;
      if (t.t === "au") return `<div class="${cl}" data-id="${t.id}" style="${st}"><button data-play="${t.id}" aria-label="Escuchar">${ico("play")}</button><div><b>Audio · ${Math.floor(t.dur / 60)}:${String(Math.round(t.dur % 60)).padStart(2, "0")}</b>${t.txt ? `<p>${esc(t.txt)}</p>` : `<p class="sin">Este navegador no pasa la voz a texto</p>`}</div></div>`;
      if (t.t === "ft") return `<div class="${cl}" data-id="${t.id}" style="${st}"><img alt=""></div>`;
      if (t.t === "ic") return `<div class="${cl}" data-id="${t.id}" style="${st};color:${tinte(t.c)}">${ICO.svgIcono(t.n, 72)}</div>`;
      return "";
    }).join(""));
    otros.filter(t => t.t === "ft").forEach(async t => { urls[t.id] ??= await leerM(t.id).then(b => b && URL.createObjectURL(b)).catch(() => null); const n = P.mundo.querySelector(`[data-id="${t.id}"]`), im = n?.querySelector("img"); if (!im) return;
      if (urls[t.id]) { im.onload = () => medir(P); im.src = urls[t.id]; } else { n.classList.add("mal"); n.textContent = "Esta foto no está en este navegador"; medir(P); } });
    medir(P);
  }
  // si el mismo lienzo está en los dos paneles, lo que se hace en uno pasa al otro (cada panel conserva su sitio y su zoom)
  const guardar = P => { guardarL(P.id, P.st); panes.forEach(Q => { if (Q !== P && Q.id === P.id) { Q.st.items = structuredClone(P.st.items); Q.st.nombre = P.st.nombre; Q.sel = null; Q.grupo.clear(); pintarItems(Q); } }); };
  const antes = P => { P.hist.push(JSON.stringify(P.st.items)); if (P.hist.length > 60) P.hist.shift(); };
  const aMundo = (P, cx, cy) => { const r = P.el.getBoundingClientRect(); return { x: (cx - r.left - P.st.x) / P.st.s, y: (cy - r.top - P.st.y) / P.st.s, px: cx - r.left, py: cy - r.top }; };
  // zoom suave: se fija un objetivo y la vista se acerca a él poco a poco, siempre hacia el punto indicado (el puntero)
  function zoomSuave(P, px, py, f) {
    parar(P); P.z ??= { s: P.st.s }; P.z.s = Math.min(ZMAX, Math.max(ZMIN, P.z.s * f)); P.z.px = px; P.z.py = py;
    if (P.z.raf) return;
    const paso = () => { const z = P.z, s0 = P.st.s, s1 = s0 + (z.s - s0) * .28, fin = Math.abs(Math.log(z.s / s0)) < .004;
      zoomEn(P, z.px, z.py, (fin ? z.s : s1) / s0); if (fin) { P.z = null; guardar(P); return; } z.raf = requestAnimationFrame(paso); };
    P.z.raf = requestAnimationFrame(paso);
  }
  function parar(P) { if (P.inercia) { cancelAnimationFrame(P.inercia); P.inercia = 0; } }
  function zoomEn(P, px, py, f) { if (!isFinite(f) || f <= 0) return; const s = Math.min(ZMAX, Math.max(ZMIN, P.st.s * f)), wx = (px - P.st.x) / P.st.s, wy = (py - P.st.y) / P.st.s; P.st.s = s; P.st.x = px - wx * s; P.st.y = py - wy * s; vista(P); clearTimeout(P.tg); P.tg = setTimeout(() => guardar(P), 300); }
  // encajar en la vista todo (⇧1) o solo unas cajas (⇧2: lo seleccionado)
  function encajar(P, cajas = P.cajas || []) {
    const r = P.el.getBoundingClientRect();
    if (!cajas.length) { P.st.x = 40; P.st.y = 60; P.st.s = 1; return vista(P); }
    const w0 = cajaDe(cajas), s = Math.min(3, Math.max(ZMIN, Math.min((r.width - 80) / Math.max(w0.w, 1), (r.height - 150) / Math.max(w0.h, 1))));
    P.st.s = s; P.st.x = (r.width - w0.w * s) / 2 - w0.x * s; P.st.y = 56 + (r.height - 150 - w0.h * s) / 2 - w0.y * s; vista(P); guardar(P);
  }
  function nuevoTexto(P, w, txt = "") { antes(P); const t = { id: uid(), t: "tx", x: w.x, y: w.y - 14 / P.st.s, k: 1 / P.st.s, c: color, txt }; P.st.items.push(t); if (txt) selUno(P, t.id); pintarItems(P); guardar(P); if (!txt) setTimeout(() => editar(P, P.mundo.querySelector(`[data-id="${t.id}"]`)), 0); }
  function nuevaNota(P, w) { antes(P); const k = 1 / P.st.s, t = { id: uid(), t: "nt", x: w.x - 100 * k, y: w.y - 40 * k, k, bg: NOTA_BG[0], txt: "" }; P.st.items.push(t); selUno(P, t.id); ponerModo("mover"); pintarItems(P); guardar(P); setTimeout(() => editar(P, P.mundo.querySelector(`[data-id="${t.id}"]`)), 0); }
  // texto plano de un trozo de DOM editable (Safari y Chrome parten las líneas con <br>, <div> o «\n»)
  const plano = n => n.nodeType === 3 ? n.data : n.nodeName === "BR" ? "\n" : [...n.childNodes].map((c, i) => (i && /^(DIV|P)$/.test(c.nodeName) ? "\n" : "") + plano(c)).join("");
  function editar(P, n) {
    if (!n) return; const nota = n.classList.contains("nt"), tg = nota ? n.querySelector(".nt-t") : n;
    tg.contentEditable = "true"; n.classList.add("editando"); tg.focus(); const sel = getSelection(), rg = document.createRange(); rg.selectNodeContents(tg); rg.collapse(false); sel.removeAllRanges(); sel.addRange(rg);
    if (!tg.dataset.oye) { tg.dataset.oye = "1"; // se guarda mientras se escribe: sin botón y sin perder nada si el lienzo se repinta
      tg.addEventListener("input", () => { const it = P.st.items.find(t => t.id === n.dataset.id); if (!it) return; it.txt = tg.innerText.replace(/\n$/, ""); clearTimeout(P.tt); P.tt = setTimeout(() => guardar(P), 250); });
      // listas: «- », «• » o «1. » al principio + Intro sigue la lista; Intro en una línea con solo la marca la termina
      tg.addEventListener("keydown", e => { if (e.key !== "Enter" || e.shiftKey || e.isComposing) return; const s = getSelection(); if (!s.rangeCount) return;
        const r = s.getRangeAt(0).cloneRange(); r.setStart(tg, 0); const antesC = plano(r.cloneContents()), lin = antesC.slice(antesC.lastIndexOf("\n") + 1);
        const m = lin.match(/^(\s*)(?:([-–•*])|(\d+)([.)]))\s/); if (!m) return; e.preventDefault();
        if (!lin.slice(m[0].length).trim()) { for (let i = 0; i < lin.length; i++) document.execCommand("delete"); return; }
        document.execCommand("insertLineBreak"); document.execCommand("insertText", false, m[1] + (m[3] ? +m[3] + 1 + m[4] : m[2]) + " "); });
    }
    tg.addEventListener("blur", () => { tg.contentEditable = "false"; n.classList.remove("editando"); const it = P.st.items.find(t => t.id === n.dataset.id); if (!it) return; const v = tg.innerText.replace(/\n$/, "");
      if (!v.trim() && !nota) { P.st.items = P.st.items.filter(t => t !== it); n.remove(); P.grupo.delete(it.id); limpiarCx(P); unaSola(P); } else it.txt = v; guardar(P); medir(P); }, { once: true });
  }

  const moverD = (d, dx, dy) => d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m, a, b) => `${(+a + dx).toFixed(2)} ${(+b + dy).toFixed(2)}`);
  function ponerModo(m) { if (m !== "selec" && m !== "mover") panes.forEach(p => { if (p.grupo.size) { p.grupo.clear(); p.sel = null; } }); modo = m; pop = null; barra(); panes.forEach(asa); }
  // guías de alineación: si un borde o el centro de lo que mueves coincide (±5 px) con el de otra cosa visible, se pega y sale una línea
  function imanes(P, g, dx, dy, eje) {
    const cap = P.el.querySelector(".guias"), os = g.o.filter(o => o.c); if (!os.length) { cap.innerHTML = ""; return { dx, dy }; }
    const s = P.st.s, tol = 5 / s, W = P.el.clientWidth, H = P.el.clientHeight;
    const x0 = Math.min(...os.map(o => o.cx0)), y0 = Math.min(...os.map(o => o.cy0)), x1 = Math.max(...os.map(o => o.cx0 + o.c.w)), y1 = Math.max(...os.map(o => o.cy0 + o.c.h));
    const otros = (P.cajas || []).filter(c => c.t !== "cx" && !P.grupo.has(c.id) && c.x * s + P.st.x < W && (c.x + c.w) * s + P.st.x > 0 && c.y * s + P.st.y < H && (c.y + c.h) * s + P.st.y > 0);
    let bx = null, by = null;
    for (const c of otros) {
      if (eje !== "y") for (const a of [x0, (x0 + x1) / 2, x1]) for (const v of [c.x, c.x + c.w / 2, c.x + c.w]) { const d = v - (a + dx); if (Math.abs(d) < tol && (!bx || Math.abs(d) < Math.abs(bx.d))) bx = { d, v, c }; }
      if (eje !== "x") for (const a of [y0, (y0 + y1) / 2, y1]) for (const v of [c.y, c.y + c.h / 2, c.y + c.h]) { const d = v - (a + dy); if (Math.abs(d) < tol && (!by || Math.abs(d) < Math.abs(by.d))) by = { d, v, c }; }
    }
    if (bx) dx += bx.d; if (by) dy += by.d;
    let h = "";
    if (bx) { const t = Math.min(y0 + dy, bx.c.y), b = Math.max(y1 + dy, bx.c.y + bx.c.h); h += `<i style="left:${Math.round(bx.v * s + P.st.x)}px;top:${t * s + P.st.y}px;width:1px;height:${(b - t) * s}px"></i>`; }
    if (by) { const l = Math.min(x0 + dx, by.c.x), r = Math.max(x1 + dx, by.c.x + by.c.w); h += `<i style="top:${Math.round(by.v * s + P.st.y)}px;left:${l * s + P.st.x}px;height:1px;width:${(r - l) * s}px"></i>`; }
    cap.innerHTML = h; return { dx, dy };
  }
  const prepararO = P => P.st.items.filter(t => P.grupo.has(t.id) && !t.lk).map(t => { const c = P.cajas?.find(k => k.id === t.id); return { t, x0: t.t === "cx" ? t.bx : t.x, y0: t.t === "cx" ? t.by : t.y, d0: t.d, c, cx0: c?.x, cy0: c?.y }; });

  function escuchar(P) {
    const el = P.el, dedos = new Map(), toque = { t: 0, id: null, x: 0, y: 0 }; let gesto = null;
    const sinLargo = () => { if (gesto?.largo) { clearTimeout(gesto.largo); gesto.largo = 0; } };
    // deshace a medias lo que estaba haciendo un gesto (al llegar el segundo dedo o el lápiz)
    const anular = () => { if (!gesto) return; sinLargo();
      if (gesto.tipo === "trazo" || gesto.tipo === "forma") { P.st.items = P.st.items.filter(t => t !== gesto.t); P.hist.pop(); pintarItems(P); }
      if (gesto.tipo === "grupo") { if (gesto.movido || gesto.alt) { P.st.items = JSON.parse(P.hist.pop()); pintarItems(P); } else P.hist.pop(); P.arrastra = false; el.querySelector(".guias").innerHTML = ""; asa(P); }
      if (gesto.tipo === "goma" && !gesto.borro) P.hist.pop();
      if (gesto.tipo === "zona") el.querySelector(".zona").style.display = "none";
      if (gesto.tipo === "cx") { P.st.items = P.st.items.filter(t => t !== gesto.t); P.hist.pop(); destino(null); medir(P); }
      gesto = null; };
    const destino = id => { el.querySelectorAll(".cx-dest").forEach(n => n.classList.remove("cx-dest")); if (id) el.querySelector(`.it[data-id="${id}"],g[data-id="${id}"]`)?.classList.add("cx-dest"); };
    el.addEventListener("pointerdown", e => {
      if (e.target.closest("[contenteditable=true],[data-play]") || e.button === 2) return;
      const pen = e.pointerType === "pen";
      if (pen && !lapiz()) { localStorage.setItem(LAPIZ, "1"); barra(); } // primer Apple Pencil: desde ahora el dedo mueve y el lápiz dibuja
      if (!pen && gesto?.pen) return; // la palma mientras el lápiz trabaja: no cuenta
      if (pen && gesto && !gesto.pen) { anular(); dedos.clear(); }
      const ed = document.activeElement; if (ed?.isContentEditable && ed.closest(".it") && el.contains(ed)) ed.blur(); // tocar fuera cierra el texto (en el iPad no lo hace solo)
      if (!getSelection()?.isCollapsed) getSelection().removeAllRanges(); // que no quede texto elegido de antes (⌘C copiaría eso)
      if (activo !== P.i) { activo = P.i; marcarActivo(); }
      if (pop) { pop = null; barra(); } el.querySelector(".esc-m")?.remove(); el.querySelector('[data-z="escenas"]')?.setAttribute("aria-pressed", "false");
      parar(P); if (P.z?.raf) { cancelAnimationFrame(P.z.raf); P.z = null; }
      if (e.isPrimary || pen) dedos.clear();
      el.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (!pen && dedos.size >= 2 && gesto?.tipo !== "pellizco") { // pellizco: zoom y desplazamiento con dos dedos, en cualquier herramienta
        anular(); const [a, b] = [...dedos.values()].slice(-2); gesto = { tipo: "pellizco", d0: Math.hypot(a.x - b.x, a.y - b.y), m0: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, s0: P.st.s, x0: P.st.x, y0: P.st.y }; return;
      }
      // qué hace este puntero: el lápiz dibuja salvo con goma, selección, texto y las otras herramientas de dibujo; con lápiz visto, el dedo no dibuja
      let m = modo;
      if (pen) { if (!["borrar", "selec", "texto", "resaltar", "forma", "nota", "conector"].includes(m)) m = "lapiz"; }
      else if (e.pointerType === "touch" && lapiz() === "1" && ["lapiz", "resaltar", "forma", "borrar"].includes(m)) m = "mover";
      gesto = empezar(e, m); if (gesto) gesto.pen = pen;
    });
    function empezar(e, m) {
      const w = aMundo(P, e.clientX, e.clientY), it = e.target.closest(".it"), g = e.target.closest("g[data-id]"); let id = it?.dataset.id || g?.dataset.id;
      const pan = (idT = null) => { el.style.cursor = "grabbing"; return { tipo: "pan", id: idT, cx: e.clientX, cy: e.clientY, x0: P.st.x, y0: P.st.y, v: [] }; };
      if (espacio || e.button === 1) return pan();
      if (m === "lapiz" || m === "resaltar") { antes(P); const hl = m === "resaltar", t = { id: uid(), t: "tr", d: `M${f2(w.x)} ${f2(w.y)}`, w: (hl ? 16 : 3) / P.st.s, c: hl && color === PALETA[0] ? "#f2b705" : color };
        if (hl) t.hl = true; P.st.items.push(t); pintarTrazos(P); return { tipo: "trazo", t, ult: w, path: P.svg.querySelector(`g[data-id="${t.id}"] path.tr`), hit: P.svg.querySelector(`g[data-id="${t.id}"] path.hit`) }; }
      if (m === "forma") { antes(P); const t = { id: uid(), t: "tr", d: "", w: 3 / P.st.s, c: color }; P.st.items.push(t); return { tipo: "forma", t, a: w, cx: e.clientX, cy: e.clientY }; }
      if (m === "borrar") { antes(P); const gm = { tipo: "goma", cache: new Map(), ult: { x: e.clientX, y: e.clientY } }; goma(gm, e.clientX, e.clientY); return gm; }
      if (m === "texto") { e.preventDefault(); if (it && (it.classList.contains("tx") || it.classList.contains("nt"))) editar(P, it); else nuevoTexto(P, w); return null; }
      if (m === "nota") { e.preventDefault(); if (it?.classList.contains("nt")) editar(P, it); else nuevaNota(P, w); return null; }
      // conector: se arrastra desde una caja; al soltar sobre otra queda unido a ella; en vacío, ese extremo queda suelto
      if (m === "conector") { const de = id && !g?.classList.contains("cx") ? id : bajo(P, w, e.clientX, e.clientY); if (!de) return pan();
        antes(P); const t = { id: uid(), t: "cx", a: de, b: null, bx: w.x, by: w.y, c: color, w: 2.5 / P.st.s }; P.st.items.push(t); return { tipo: "cx", t, cx: e.clientX, cy: e.clientY, dest: null }; }
      // mover y seleccionar: tocar elige (con ⇧ suma o quita), arrastrar mueve todo lo elegido; ⌥ + arrastrar arrastra una copia
      // pinchar dentro del marco de lo seleccionado (aunque sea en un hueco) también lo coge: arrastrar lo mueve, soltar sin mover lo suelta
      let dentro = false;
      if (!id && (m === "mover" || m === "selec") && P.grupo.size && !e.shiftKey) { const cs = [...P.grupo].map(i => P.cajas?.find(x => x.id === i)).filter(Boolean);
        if (cs.length && !cs.every(c => c.t === "cx")) { const k = cajaDe(cs), mg = 6 / P.st.s; if (w.x >= k.x - mg && w.x <= k.x + k.w + mg && w.y >= k.y - mg && w.y <= k.y + k.h + mg) { id = cs[0].id; dentro = true; } } }
      if (id) {
        const t = P.st.items.find(x => x.id === id);
        if (e.shiftKey) { P.grupo.has(id) ? P.grupo.delete(id) : P.grupo.add(id); unaSola(P); asa(P); return null; }
        const previo = new Set(P.grupo);
        if (!P.grupo.has(id)) P.grupo = new Set([id]); unaSola(P);
        if (t?.lk && P.grupo.size === 1) { asa(P); return pan(id); } // bloqueado: se elige (sale el candado) pero no se mueve
        antes(P);
        if (e.altKey) { P.grupo = new Set(clonar(P, conCx(P, libres(P)), 0, 0)); unaSola(P); pintarItems(P); }
        const gg = { tipo: "grupo", id, dentro, alt: e.altKey, cx: e.clientX, cy: e.clientY, movido: false, o: prepararO(P) };
        // pulsación larga con el dedo: añade a lo elegido, como en Freeform
        if (e.pointerType === "touch") gg.largo = setTimeout(() => { if (gesto !== gg || gg.movido) return; gg.largo = 0; P.grupo = new Set([...previo, id]); unaSola(P); gg.o = prepararO(P); gg.hecho = true; navigator.vibrate?.(12); asa(P); }, 450);
        asa(P); return gg;
      }
      if (m === "selec") { if (!e.shiftKey) { P.grupo.clear(); P.sel = null; } asa(P); return { tipo: "zona", cx: e.clientX, cy: e.clientY, base: new Set(P.grupo) }; }
      if (P.grupo.size) { P.grupo.clear(); P.sel = null; asa(P); }
      return pan();
    }
    el.addEventListener("pointermove", e => {
      if (!dedos.has(e.pointerId)) return; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (!gesto) return;
      if (gesto.tipo === "pellizco" && dedos.size >= 2) { const [a, b] = [...dedos.values()].slice(-2), d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, r = el.getBoundingClientRect();
        const s = Math.min(ZMAX, Math.max(ZMIN, gesto.s0 * d / (gesto.d0 || 1))), wx = (gesto.m0.x - r.left - gesto.x0) / gesto.s0, wy = (gesto.m0.y - r.top - gesto.y0) / gesto.s0;
        P.st.s = s; P.st.x = m.x - r.left - wx * s; P.st.y = m.y - r.top - wy * s; vista(P); return; }
      if (gesto.tipo === "pan") { P.st.x = gesto.x0 + e.clientX - gesto.cx; P.st.y = gesto.y0 + e.clientY - gesto.cy; vista(P); gesto.v.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if (gesto.v.length > 6) gesto.v.shift(); return; }
      if (gesto.tipo === "trazo") { const w = aMundo(P, e.clientX, e.clientY), u = gesto.ult; if (Math.hypot(w.x - u.x, w.y - u.y) * P.st.s < 1.5) return;
        gesto.t.d += ` Q${f2(u.x)} ${f2(u.y)} ${f2((u.x + w.x) / 2)} ${f2((u.y + w.y) / 2)}`; gesto.ult = w; gesto.path.setAttribute("d", gesto.t.d); gesto.hit.setAttribute("d", gesto.t.d); return; }
      if (gesto.tipo === "forma") { gesto.t.d = dForma(forma, gesto.a, aMundo(P, e.clientX, e.clientY), e.shiftKey, P.st.s);
        if (!gesto.path) { pintarTrazos(P); gesto.path = P.svg.querySelector(`g[data-id="${gesto.t.id}"] path.tr`); gesto.hit = P.svg.querySelector(`g[data-id="${gesto.t.id}"] path.hit`); }
        gesto.path?.setAttribute("d", gesto.t.d); gesto.hit?.setAttribute("d", gesto.t.d); return; }
      if (gesto.tipo === "cx") { const w = aMundo(P, e.clientX, e.clientY); gesto.t.bx = w.x; gesto.t.by = w.y; const d = bajo(P, w, e.clientX, e.clientY, gesto.t.a);
        if (d !== gesto.dest) { gesto.dest = d; destino(d); } pintarCx(P); return; }
      if (gesto.tipo === "goma") { const u = gesto.ult, n = Math.max(1, Math.ceil(Math.hypot(e.clientX - u.x, e.clientY - u.y) / 5)); for (let k = 1; k <= n; k++) goma(gesto, u.x + (e.clientX - u.x) * k / n, u.y + (e.clientY - u.y) * k / n); gesto.ult = { x: e.clientX, y: e.clientY }; return; }
      if (gesto.tipo === "grupo") { let dx = (e.clientX - gesto.cx) / P.st.s, dy = (e.clientY - gesto.cy) / P.st.s;
        if (!gesto.movido && Math.hypot(e.clientX - gesto.cx, e.clientY - gesto.cy) < (e.pointerType === "touch" ? 8 : 3)) return;
        sinLargo(); if (!gesto.movido) { gesto.movido = true; P.arrastra = true; }
        let eje = null; if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) { dy = 0; eje = "x"; } else { dx = 0; eje = "y"; } } // ⇧: solo en horizontal o en vertical
        ({ dx, dy } = imanes(P, gesto, dx, dy, eje)); gesto.dx = dx; gesto.dy = dy;
        for (const o of gesto.o) { if (o.t.t === "cx") { if (!o.t.b) { o.t.bx = o.x0 + dx; o.t.by = o.y0 + dy; } } else if (o.t.t === "tr") P.svg.querySelector(`g[data-id="${o.t.id}"]`)?.setAttribute("transform", `translate(${dx} ${dy})`); else { o.t.x = o.x0 + dx; o.t.y = o.y0 + dy; const n = P.mundo.querySelector(`.it[data-id="${o.t.id}"]`); if (n) { n.style.left = o.t.x + "px"; n.style.top = o.t.y + "px"; } } if (o.c) { o.c.x = o.cx0 + dx; o.c.y = o.cy0 + dy; } }
        pintarCx(P); asa(P); return; }
      if (gesto.tipo === "zona") { const r = el.getBoundingClientRect(), z = el.querySelector(".zona"), l = Math.min(e.clientX, gesto.cx) - r.left, t = Math.min(e.clientY, gesto.cy) - r.top, w = Math.abs(e.clientX - gesto.cx), h = Math.abs(e.clientY - gesto.cy);
        Object.assign(z.style, { display: "block", left: l + "px", top: t + "px", width: w + "px", height: h + "px" });
        const a = aMundo(P, Math.min(e.clientX, gesto.cx), Math.min(e.clientY, gesto.cy)), b = aMundo(P, Math.max(e.clientX, gesto.cx), Math.max(e.clientY, gesto.cy)), lk = new Set(P.st.items.filter(t => t.lk).map(t => t.id));
        P.grupo = new Set([...gesto.base, ...(P.cajas || []).filter(c => !lk.has(c.id) && c.x < b.x && c.x + c.w > a.x && c.y < b.y && c.y + c.h > a.y).map(c => c.id)]); unaSola(P); asa(P); }
    });
    const fin = e => {
      dedos.delete(e.pointerId); el.style.cursor = "";
      if (!gesto) return;
      if (gesto.tipo === "pellizco") { if (dedos.size < 2) { gesto = null; guardar(P); } return; }
      if (gesto.pen && e.pointerType !== "pen") return;
      sinLargo();
      if (gesto.tipo === "trazo" && !/Q/.test(gesto.t.d)) { gesto.t.d += ` L${f2(+gesto.ult.x + .01)} ${f2(gesto.ult.y)}`; pintarItems(P); }
      if (gesto.tipo === "forma" && (!gesto.t.d || Math.hypot(e.clientX - gesto.cx, e.clientY - gesto.cy) < 4)) { P.st.items = P.st.items.filter(t => t !== gesto.t); P.hist.pop(); pintarTrazos(P); }
      if (gesto.tipo === "grupo") { P.arrastra = false; el.querySelector(".guias").innerHTML = "";
        if (!gesto.movido) { if (gesto.alt) { P.st.items = JSON.parse(P.hist.pop()); selUno(P, gesto.id); pintarItems(P); } else P.hist.pop();
          if (gesto.dentro) { if (e.type === "pointerup") { P.grupo.clear(); P.sel = null; } } else if (!gesto.hecho && P.grupo.size > 1 && e.type === "pointerup") { selUno(P, gesto.id); } } // tocar una cosa de un grupo deja solo esa
        else { for (const o of gesto.o) if (o.t.t === "tr") o.t.d = moverD(o.d0, gesto.dx, gesto.dy); pintarItems(P); }
        asa(P); }
      if (gesto.tipo === "zona") el.querySelector(".zona").style.display = "none";
      if (gesto.tipo === "goma" && !gesto.borro) P.hist.pop();
      if (gesto.tipo === "cx") { destino(null);
        if (Math.hypot(e.clientX - gesto.cx, e.clientY - gesto.cy) < 6) { P.st.items = P.st.items.filter(t => t !== gesto.t); P.hist.pop(); }
        else if (gesto.dest) { gesto.t.b = gesto.dest; delete gesto.t.bx; delete gesto.t.by; } }
      // doble toque (dedo, lápiz o ratón): sobre un texto o una nota lo abre para escribir; en vacío, con «mover», crea un texto
      const quieto = gesto.tipo === "grupo" ? !gesto.movido && !gesto.hecho : gesto.tipo === "pan" ? Math.hypot(e.clientX - gesto.cx, e.clientY - gesto.cy) < 8 : false;
      if (quieto && e.type === "pointerup") { const id = gesto.id ?? null, ya = performance.now();
        if (ya - toque.t < 420 && toque.id === id && Math.hypot(e.clientX - toque.x, e.clientY - toque.y) < 30) { toque.t = 0; gesto = null;
          if (id) { const n = P.mundo.querySelector(`.it.tx[data-id="${id}"],.it.nt[data-id="${id}"]`); if (n) editar(P, n); } else if (modo === "mover") nuevoTexto(P, aMundo(P, e.clientX, e.clientY));
          guardar(P); return; }
        Object.assign(toque, { t: ya, id, x: e.clientX, y: e.clientY }); }
      const tipo = gesto.tipo, v = gesto.v; gesto = null; guardar(P); if (tipo !== "pan") medir(P);
      if (tipo === "pan" && v?.length > 1) { // el lienzo sigue deslizándose un poco y frena solo
        const a = v[0], b = v.at(-1), dt = Math.max(16, b.t - a.t); let vx = (b.x - a.x) / dt * 16, vy = (b.y - a.y) / dt * 16;
        if (performance.now() - b.t < 80 && Math.hypot(vx, vy) > 2) { const paso = () => { vx *= .92; vy *= .92; P.st.x += vx; P.st.y += vy; vista(P); if (Math.hypot(vx, vy) > .4) P.inercia = requestAnimationFrame(paso); else { P.inercia = 0; guardar(P); } }; P.inercia = requestAnimationFrame(paso); } }
    };
    el.addEventListener("pointerup", fin); el.addEventListener("pointercancel", fin);
    // Rueda o dos dedos en el trackpad: mueven el lienzo. Pellizco del trackpad (llega con Ctrl) o Ctrl/⌘ + rueda: zoom.
    el.addEventListener("wheel", e => { e.preventDefault(); const r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) { const d = Math.max(-60, Math.min(60, e.deltaMode === 1 ? e.deltaY * 25 : e.deltaY)); zoomSuave(P, e.clientX - r.left, e.clientY - r.top, Math.exp(-d * (e.ctrlKey && !e.metaKey ? .012 : .004))); return; }
      const k = e.deltaMode === 1 ? 25 : 1, dx = (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * k, dy = (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * k;
      parar(P); P.st.x -= dx; P.st.y -= dy; vista(P); clearTimeout(P.tg); P.tg = setTimeout(() => guardar(P), 300); }, { passive: false });
    // Safari (iPad con trackpad, Mac): el pellizco llega como «gesture»; en pantalla táctil ya lo hacen los dedos, así que ahí solo se evita el zoom de la página
    let gs = null;
    el.addEventListener("gesturestart", e => { e.preventDefault(); gs = dedos.size >= 2 ? null : { s0: P.st.s, f: 1 }; }, { passive: false });
    el.addEventListener("gesturechange", e => { e.preventDefault(); if (!gs || dedos.size >= 2) return; const r = el.getBoundingClientRect(); zoomEn(P, e.clientX - r.left, e.clientY - r.top, e.scale / gs.f); gs.f = e.scale; }, { passive: false });
    el.addEventListener("gestureend", e => { e.preventDefault(); if (gs) guardar(P); gs = null; }, { passive: false });
    el.addEventListener("dragover", e => { if ([...e.dataTransfer.types].includes("Files")) { e.preventDefault(); el.classList.add("soltar"); } });
    el.addEventListener("dragleave", () => el.classList.remove("soltar"));
    el.addEventListener("drop", e => { el.classList.remove("soltar"); const f = [...e.dataTransfer.files].find(f => f.type.startsWith("image/")); if (!f) return; e.preventDefault(); activo = P.i; marcarActivo(); ponerFoto(P, f, aMundo(P, e.clientX, e.clientY)); });
    // goma: textos, notas, iconos, fotos y audios se van enteros; de los trazos solo el trozo que toca (radio 10 px de pantalla)
    function goma(gm, cx, cy) {
      let fuera = false;
      for (const n of document.elementsFromPoint(cx, cy)) { const d = n.closest?.(".it[data-id],g.cx[data-id]"); if (d && P.el.contains(d)) { const t = P.st.items.find(x => x.id === d.dataset.id); if (t && !t.lk) { P.st.items = P.st.items.filter(x => x !== t); d.remove(); P.grupo.delete(t.id); gm.borro = fuera = true; } } }
      const w = aMundo(P, cx, cy), r0 = 10 / P.st.s; let toco = false; const nuevos = [];
      for (const t of P.st.items) {
        if (t.t !== "tr" || t.lk) { nuevos.push(t); continue; }
        let c = gm.cache.get(t.d); if (!c) { const subs = polilinea(t.d), pts = subs.flat(); c = { subs, b: pts.length ? cajaDe(pts.map(q => ({ ...q, w: 0, h: 0 }))) : null }; gm.cache.set(t.d, c); }
        const r = r0 + t.w / 2;
        if (!c.b || w.x < c.b.x - r || w.x > c.b.x + c.b.w + r || w.y < c.b.y - r || w.y > c.b.y + c.b.h + r) { nuevos.push(t); continue; }
        const trozos = cortar(c.subs, w, r); if (!trozos) { nuevos.push(t); continue; }
        toco = true; trozos.forEach((pts, i) => nuevos.push({ ...t, id: i ? uid() : t.id, d: dPol(pts) }));
        if (!trozos.length) P.grupo.delete(t.id);
      }
      if (toco) { P.st.items = nuevos; gm.borro = true; pintarTrazos(P); }
      if (fuera || toco) { limpiarCx(P); medir(P); }
    }
  }
  function marcarActivo() { panes.forEach(p => p.el.classList.toggle("activo", p.i === activo)); }

  // vistas guardadas («escenas»): un marcador junto al zoom para volver a un sitio del lienzo
  function escenas(P) {
    const bt = P.el.querySelector('[data-z="escenas"]'); let m = P.el.querySelector(".esc-m"); if (m) { m.remove(); bt.setAttribute("aria-pressed", "false"); return; }
    m = document.createElement("div"); m.className = "esc-m"; P.el.appendChild(m); bt.setAttribute("aria-pressed", "true");
    m.addEventListener("pointerdown", e => e.stopPropagation());
    const pinta = () => { const es = P.st.escenas || [];
      m.innerHTML = `<b>Vistas guardadas</b>${es.length ? es.map((v, i) => `<div class="e"><button data-ir="${i}" title="Ir a esta vista">${esc(v.n)}</button><button data-quita="${i}" aria-label="Borrar la vista ${esc(v.n)}" title="Borrar">×</button></div>`).join("") : `<p>Guarda lo que estás viendo (sitio y zoom) para volver de un toque.</p>`}<form><input placeholder="Nombre" aria-label="Nombre de la vista"><button>Guardar</button></form>`; };
    m.addEventListener("submit", e => { e.preventDefault(); const n = m.querySelector("input").value.trim() || `Vista ${(P.st.escenas?.length || 0) + 1}`; (P.st.escenas ||= []).push({ n, x: P.st.x, y: P.st.y, s: P.st.s }); guardar(P); pinta(); });
    m.addEventListener("click", e => { const i = e.target.closest("[data-ir]")?.dataset.ir, q = e.target.closest("[data-quita]")?.dataset.quita;
      if (i != null) { const v = P.st.escenas[i]; m.remove(); bt.setAttribute("aria-pressed", "false"); volar(P, v.x, v.y, v.s); }
      else if (q != null) { P.st.escenas.splice(q, 1); guardar(P); pinta(); } });
    pinta();
  }

  // ── Barra de herramientas (flota: el zoom no le afecta) ──
  let herr = raiz.querySelector(".herr");
  if (op.barra) raiz.classList.add("lat");
  if (op.barra) { herr.remove(); herr = op.barra; herr.classList.add("herr", "lateral"); herr.setAttribute("role", "toolbar"); }
  let rec = null, fueEst = estrecho();
  const HERR = ["mover", "selec", "lapiz", "resaltar", "borrar", "texto", "nota", "forma", "conector"];
  const NOM = { mover: "Mover", selec: "Seleccionar", lapiz: "Lápiz", resaltar: "Resaltador", borrar: "Goma", texto: "Texto", nota: "Nota", forma: "Formas", conector: "Conector" };
  const TEC = { mover: "V", selec: "S", lapiz: "L", resaltar: "H", borrar: "E", texto: "T", nota: "N", forma: "R · O · A", conector: "C" };
  const NFORMA = { rect: "Rectángulo", elipse: "Elipse", flecha: "Flecha" }, TFORMA = { rect: "R", elipse: "O", flecha: "A" };
  const DIBUJO = ["lapiz", "resaltar", "texto", "forma", "conector"];
  function barra() {
    const b = (k, t, { pr, tit, ic = k, cls = "" } = {}) => `<button data-h="${k}"${cls ? ` class="${cls}"` : ""} aria-label="${t}" title="${tit || t}"${pr != null ? ` aria-pressed="${pr}"` : ""}>${ico(ic)}<span class="tl">${t}</span></button>`;
    const hb = k => b(k, NOM[k], { pr: modo === k, tit: `${NOM[k]} (${TEC[k]})` });
    const fb = f => `<button data-forma="${f}" class="fb solo" aria-label="${NFORMA[f]}" title="${NFORMA[f]} (${TFORMA[f]})" aria-pressed="${modo === "forma" && forma === f}">${ico("f-" + f)}<span class="tl">${NFORMA[f]}</span></button>`;
    const cols = PALETA.map(c => `<button class="lcol" data-col="${c}" style="--c:${c};background:${c}" aria-label="Color ${c}" aria-pressed="${c === color}"></button>`).join("");
    const est = estrecho(), uno = raiz.classList.contains("uno"), sl = lapiz();
    const audio = rec ? `<button data-h="audio" class="rec" aria-label="Parar la grabación">${ico("pausa")}<span>${est ? "" : "Parar "}${Math.floor(rec.seg / 60)}:${String(rec.seg % 60).padStart(2, "0")}</span></button>` : b("audio", "Audio");
    const iconosB = op.iconos ? "" : `<button data-h="iconos" aria-label="Iconos" title="Iconos" aria-pressed="${!!raiz.querySelector(".pnl-ic")}">${ICO.svgIcono("m-zanahoria", 20)}<span class="tl">Iconos</span></button>`;
    const unoB = b(uno ? "dos" : "uno", uno ? "Dos lienzos" : "Un lienzo", { cls: "solo" }), dedoB = sl ? b("dedo", "Dibujar con el dedo", { pr: sl === "dedo", cls: "solo", tit: "Con Apple Pencil el dedo solo mueve; actívalo para dibujar también con el dedo" }) : "";
    const desh = b("deshacer", "Deshacer", { cls: "solo", tit: "Deshacer (⌘Z)" }), sep = `<span class="sep"></span>`;
    if (est) { // móvil: lo de siempre a la vista y el resto en «Más» (cabe en 360 px)
      const enMas = ["resaltar", "nota", "forma", "conector"].includes(modo);
      herr.innerHTML = hb("mover") + (rec ? "" : hb("selec")) + hb("lapiz") + hb("borrar") + hb("texto")
        + (rec ? "" : `<button data-h="color" class="ccol" aria-label="Color" title="Color" aria-pressed="${pop === "color"}"><i style="background:${color}"></i></button>`)
        + audio + iconosB + desh + `<button data-h="mas" aria-label="Más herramientas" title="Más herramientas" aria-pressed="${enMas || pop === "mas"}">${ico(enMas ? (modo === "forma" ? "f-" + forma : modo) : "puntos")}</button>`;
    } else herr.innerHTML = HERR.map(hb).join("") + (modo === "forma" ? `<span class="br"></span>` + FORMAS.map(fb).join("") : "")
      + (op.barra || DIBUJO.includes(modo) ? `<span class="br"></span>` + cols : "")
      + sep + audio + b("foto", "Foto") + iconosB + sep + desh + unoB + dedoB;
    panes.forEach(p => p.el.dataset.modo = modo);
    pintarPop(est, { b, hb, fb, cols, unoB, dedoB });
  }
  function pintarPop(est, x) {
    let n = raiz.querySelector(".pop"); if (!pop || !est) { n?.remove(); return; }
    if (!n) { n = document.createElement("div"); raiz.appendChild(n); n.addEventListener("pointerdown", e => e.stopPropagation()); n.addEventListener("click", clicHerr); }
    n.className = "pop" + (pop === "color" ? " colores" : ""); n.setAttribute("role", "toolbar");
    n.innerHTML = pop === "color" ? x.cols : x.hb("resaltar") + x.hb("nota") + x.hb("conector") + FORMAS.map(x.fb).join("") + x.b("foto", "Foto") + x.unoB + x.dedoB;
  }
  async function clicHerr(e) {
    const c = e.target.closest("[data-col]"); if (c) { color = c.dataset.col; pop = null; return barra(); }
    const f = e.target.closest("[data-forma]"); if (f) { forma = f.dataset.forma; localStorage.setItem("lienzo-forma", forma); return ponerModo("forma"); }
    const h = e.target.closest("[data-h]")?.dataset.h; if (!h) return; const P = panes[activo];
    if (HERR.includes(h)) return ponerModo(h);
    if (h === "mas" || h === "color") { pop = pop === h ? null : h; return barra(); }
    pop = null;
    if (h === "dedo") { localStorage.setItem(LAPIZ, lapiz() === "dedo" ? "1" : "dedo"); return barra(); }
    if (h === "deshacer") { deshacer(P); return barra(); }
    if (h === "uno" || h === "dos") { raiz.classList.toggle("uno", h === "uno"); if (h === "uno") activo = 0; marcarActivo(); barra(); return; }
    if (h === "foto") { barra(); return fileIn.click(); }
    if (h === "iconos") { if (op.iconos) return op.iconos.querySelector("input")?.focus(); const pn = raiz.querySelector(".pnl-ic"); pn ? pn.remove() : panelIconos(); return barra(); }
    if (h === "audio") return rec ? pararGrab() : grabar();
  }
  function deshacer(P) { const v = P.hist.pop(); if (!v) return; P.st.items = JSON.parse(v); P.grupo = new Set([...P.grupo].filter(id => P.st.items.some(t => t.id === id))); unaSola(P); pintarItems(P); guardar(P); }
  herr.addEventListener("click", clicHerr);
  fileIn.addEventListener("change", async () => { const f = fileIn.files?.[0]; fileIn.value = ""; if (f) ponerFoto(panes[activo], f); });
  async function ponerFoto(P, f, c = centro(P)) {
    try { const r = await medios.reducirFoto(f, 1400), id = "lf-" + uid(); await medios.guardar(id, r.blob); const alto = 260 * r.h / r.w; antes(P); P.st.items.push({ id, t: "ft", x: c.x - 130 / P.st.s, y: c.y - (alto / 2) / P.st.s, k: 1 / P.st.s }); selUno(P, id); pintarItems(P); guardar(P); }
    catch (err) { aviso("No he podido abrir esa foto. Prueba con otra o haz una captura de ella."); } }
  // al pulsar varios iconos seguidos no se amontonan: cada uno busca el primer hueco libre en espiral alrededor del centro
  function hueco(P, c) { const paso = 84 / P.st.s, lado = 72 / P.st.s, mg = 6 / P.st.s, ocupado = (x, y) => (P.cajas || []).some(k => k.t !== "tr" && k.t !== "cx" && k.x < x + lado + mg && k.x + k.w > x - mg && k.y < y + lado + mg && k.y + k.h > y - mg);   // por cajas enteras: un texto largo también ocupa
    for (let r = 0; r < 8; r++) for (const i of [0, ...Array.from({ length: 2 * r }, (_, k) => (k % 2 ? -1 : 1) * Math.ceil((k + 1) / 2))]) for (const [dx, dy] of r ? [[r, i], [-r, i], [i, r], [i, -r]] : [[0, 0]]) { const x = c.x - 36 / P.st.s + dx * paso, y = c.y - 36 / P.st.s + dy * paso * .9; if (!ocupado(x, y)) return { x: x + 36 / P.st.s, y: y + 36 / P.st.s }; }
    return c; }
  // con «Con texto» marcado, a la derecha del icono va una caja de texto con su nombre, centrada en altura; quedan los dos elegidos.
  // El texto copia el formato del que ya hay en el lienzo: si todo va igual, ese tamaño y ese color; si hay varios, el tamaño más usado (en empate, el más parecido a un texto normal) y en negro.
  const conTexto = () => localStorage.getItem("lienzo-ic-texto") === "1";
  function formatoTexto(P) { const txs = P.st.items.filter(t => t.t === "tx" && t.txt?.trim()); if (!txs.length) return { k: 1 / P.st.s, c: PALETA[0] };
    const cuenta = new Map(); for (const t of txs) { const q = +t.k.toPrecision(3); cuenta.set(q, (cuenta.get(q) || 0) + 1); }
    const normal = 1 / P.st.s, lejos = q => Math.abs(Math.log(q / normal)); let k = txs.at(-1).k, n = 0; for (const [q, v] of cuenta) if (v > n || v === n && lejos(q) < lejos(k)) { n = v; k = q; }   // empate: el más parecido a un texto normal
    const cols = new Set(txs.map(t => t.c)); return { k, c: cuenta.size === 1 && cols.size === 1 ? txs[0].c : PALETA[0] }; }
  // con texto, los que se ponen tocando se apilan hacia abajo en una columna, para que el nombre de uno no pise al siguiente
  function huecoFila(P, c) { const paso = 84 / P.st.s, x0 = c.x - 60 / P.st.s, cs = P.cajas || []; let y = c.y;
    for (let i = 0; i < 40 && cs.some(k => k.t !== "cx" && k.x + k.w > x0 && k.y < y + paso * .45 && k.y + k.h > y - paso * .45); i++) y += paso * .5;
    return { x: c.x, y }; }
  function ponerIcono(P, n, c, nombre) { const f = nombre && conTexto() ? formatoTexto(P) : null; c ??= f ? huecoFila(P, { x: centro(P).x - 120 / P.st.s, y: centro(P).y }) : hueco(P, centro(P)); const id = uid(), s = P.st.s; antes(P);
    P.st.items.push({ id, t: "ic", n, c: PALETA[0], x: c.x - 36 / s, y: c.y - 36 / s, k: 1 / s }); selUno(P, id);
    if (f) { const tx = { id: uid(), t: "tx", x: c.x + 50 / s, y: c.y, k: f.k, c: f.c, txt: nombre }; P.st.items.push(tx); pintarItems(P);
      const nodo = P.mundo.querySelector(`.it.tx[data-id="${tx.id}"]`); if (nodo) tx.y = c.y - nodo.offsetHeight * tx.k / 2; P.sel = null; P.grupo = new Set([id, tx.id]); }
    pintarItems(P); asa(P); guardar(P); }
  // panel de iconos: buscar por nombre o por categoría; tocar uno lo pega en el centro de lo que ves; arriba, el estilo (dibujo o color)
  function panelIconos() {
    const pn = document.createElement("div"); pn.className = "pnl-ic" + (op.iconos ? " dentro" : ""); let cat = "";
    const conEstilo = typeof ICO.ponerEstilo === "function";
    pn.innerHTML = `<div class="cab"><input type="search" placeholder="Buscar: ajo, palillos, gamba…" aria-label="Buscar icono">${op.iconos ? "" : `<button class="x" aria-label="Cerrar">×</button>`}</div>${conEstilo ? `<div class="estilo" role="group" aria-label="Estilo de los iconos"><button data-est="dibujo">Dibujo</button><button data-est="color">Color</button></div>` : ""}<label class="contxt"><input type="checkbox"${conTexto() ? " checked" : ""}> Con texto <small>(pone el nombre al lado)</small></label><div class="cats"></div><div class="rej"></div>`;
    pn.querySelector(".contxt input").addEventListener("change", e => localStorage.setItem("lienzo-ic-texto", e.target.checked ? "1" : "0"));
    const marcaEst = () => pn.querySelectorAll("[data-est]").forEach(b => b.setAttribute("aria-pressed", String((ICO.estiloIconos?.() || "dibujo") === b.dataset.est)));
    // categorías en un desplegable: con 23 no caben en una fila y la fila no se podía recorrer con ratón
    const CATS = op.recetasIc?.length ? [["Recetas", op.recetasIc], ...ICO.CATEGORIAS] : ICO.CATEGORIAS;   // «Recetas»: un dibujo por receta (lo da la página)
    pn.querySelector(".cats").innerHTML = `<select aria-label="Categoría"><option value="">Todas las categorías (${CATS.reduce((a, [, xs]) => a + xs.length, 0)})</option>${CATS.map(([c, xs]) => `<option value="${esc(c)}">${esc(c)} (${xs.length})</option>`).join("")}</select>`;
    const pinta = () => { const q = pn.querySelector("input").value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      cat = pn.querySelector(".cats select").value; pn.querySelector(".rej").scrollTop = 0;
      pn.querySelector(".rej").innerHTML = CATS.filter(([c]) => !cat || c === cat).map(([c, xs]) => { const v = xs.filter(([id, n]) => { if (!q) return true; const t = n.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""), q1 = q.replace(/s$/, ""), q2 = q.replace(/es$/, "");
          return t.includes(q) || (q1.length > 2 && t.includes(q1)) || (q2.length > 2 && t.includes(q2)); }); return v.length ? `<h4>${esc(c)}</h4>` + v.map(([id, n]) => `<button data-ic="${id}" title="${esc(n)}" style="color:${color}">${ICO.svgIcono(id, 32)}<span>${esc(n)}</span></button>`).join("") : ""; }).join("") || `<p style="grid-column:1/-1;padding:12px">Ninguno con ese nombre.</p>`; };
    pn.addEventListener("input", pinta); // el desplegable también lanza «input»; «change» no, porque el buscador lo lanza al perder el foco y rehacía la rejilla en mitad del toque
    pn.addEventListener("click", async e => {
      if (e.target.closest(".x")) { pn.remove(); return barra(); }
      const es = e.target.closest("[data-est]"); if (es) { try { await ICO.ponerEstilo(es.dataset.est); } catch (err) {} marcaEst(); pinta(); panes.forEach(pintarItems); return barra(); }
      const b = e.target.closest("[data-ic]"); if (!b || arrastre?.soltado) return; ponerIcono(panes[activo], b.dataset.ic, undefined, b.title);
      if (!op.iconos && matchMedia("(max-width:760px)").matches) { pn.remove(); barra(); } });
    // arrastrar un icono hasta el lienzo: se suelta justo donde lo dejas
    let arrastre = null;
    pn.addEventListener("pointerdown", e => { e.stopPropagation(); const b = e.target.closest("[data-ic]"); if (!b || e.pointerType === "touch" && !op.iconos) return; arrastre = { n: b.dataset.ic, nom: b.title, x0: e.clientX, y0: e.clientY, g: null, soltado: false }; });
    addEventListener("pointermove", e => { if (!arrastre) return; if (!arrastre.g && Math.hypot(e.clientX - arrastre.x0, e.clientY - arrastre.y0) > 6) { arrastre.g = document.createElement("div"); arrastre.g.className = "fantasma"; arrastre.g.style.color = color; arrastre.g.innerHTML = ICO.svgIcono(arrastre.n, 56); document.body.appendChild(arrastre.g); }
      if (arrastre.g) { arrastre.g.style.left = e.clientX + "px"; arrastre.g.style.top = e.clientY + "px"; } });
    addEventListener("pointerup", e => { if (!arrastre) return; const a = arrastre; if (a.g) { a.g.remove(); a.soltado = true; const P = panes.find(p => { const r = p.el.getBoundingClientRect(); return p.el.offsetParent && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; });
        if (P) { activo = P.i; marcarActivo(); ponerIcono(P, a.n, aMundo(P, e.clientX, e.clientY), a.nom); } setTimeout(() => arrastre = null, 0); } else arrastre = null; });
    (op.iconos || raiz).appendChild(pn); marcaEst(); pinta();
  }
  const centro = P => { const r = P.el.getBoundingClientRect(); return aMundo(P, r.left + r.width / 2, r.top + r.height / 2); };

  // audio: se graba con el micro y, a la vez, se transcribe (si el navegador tiene reconocimiento de voz)
  async function grabar() {
    let st; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { aviso("Sin permiso para el micrófono: dalo en los ajustes del navegador."); return; }
    const mr = new MediaRecorder(st), trozos = []; mr.ondataavailable = e => e.data.size && trozos.push(e.data);
    rec = { mr, st, trozos, t0: Date.now(), seg: 0, txt: "", prov: "" }; mr.start();
    rec.tick = setInterval(() => { rec.seg = Math.round((Date.now() - rec.t0) / 1000); barra(); if (rec.seg >= 600) pararGrab(); }, 1000);
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) try { const r = new SR(); r.lang = "es-ES"; r.continuous = true; r.interimResults = true;
      r.onresult = ev => { let fin = "", prov = ""; for (const x of ev.results) (x.isFinal ? (fin += x[0].transcript + " ") : (prov += x[0].transcript)); rec && (rec.txt = fin.trim(), rec.prov = prov, burbuja()); };
      r.onerror = () => {}; r.onend = () => { if (rec && rec.sr === r) try { r.start(); } catch (e) {} }; rec.sr = r; r.start(); } catch (e) {}
    burbuja(); barra();
  }
  function burbuja() { let b = raiz.querySelector(".transc"); if (!rec) return b?.remove(); if (!b) { b = document.createElement("div"); b.className = "transc"; raiz.appendChild(b); } b.innerHTML = `<b>● Grabando</b> ${esc(rec.txt)} <span style="color:#8a857c">${esc(rec.prov)}</span>`; }
  async function pararGrab() {
    const r = rec; rec = null; clearInterval(r.tick); const sr = r.sr; r.sr = null; try { sr?.stop(); } catch (e) {}
    await new Promise(ok => { r.mr.onstop = ok; r.mr.stop(); }); r.st.getTracks().forEach(t => t.stop());
    const blob = new Blob(r.trozos, { type: r.mr.mimeType || "audio/webm" }), id = "la-" + uid(), P = panes[activo], c = centro(P);
    await medios.guardar(id, blob).catch(() => {});
    antes(P); P.st.items.push({ id, t: "au", x: c.x - 150 / P.st.s, y: c.y - 40 / P.st.s, k: 1 / P.st.s, dur: (Date.now() - r.t0) / 1000, txt: (r.txt + " " + r.prov).trim() }); selUno(P, id); pintarItems(P); guardar(P); burbuja(); barra();
  }
  let sonando = null;
  raiz.addEventListener("click", async e => { const b = e.target.closest("[data-play]"); if (!b) return;
    if (sonando) { sonando.a.pause(); sonando.b.innerHTML = ico("play"); if (sonando.id === b.dataset.play) { sonando = null; return; } }
    const blob = await leerM(b.dataset.play).catch(() => null); if (!blob) return aviso("Este audio no está en este dispositivo (ni en tu cuenta).");
    const a = new Audio(URL.createObjectURL(blob)); sonando = { a, b, id: b.dataset.play }; b.innerHTML = ico("pausa"); a.play(); a.onended = () => { b.innerHTML = ico("play"); sonando = null; }; });
  function aviso(t) { const n = document.createElement("div"); n.className = "transc"; n.textContent = t; raiz.appendChild(n); setTimeout(() => n.remove(), 2600); }

  // teclado: V mover · S seleccionar · L/P lápiz · H resaltador · E goma · T texto · N nota · C conector · R rectángulo · O elipse · A flecha
  // ⌘Z deshacer · ⌘A todo · ⌘D duplicar · ⌘C/⌘X/⌘V copiar, cortar y pegar (también entre los dos lienzos) · ⌘L bloquear
  // flechas empujan 1 px (⇧ 10) · ⇧1 ver todo · ⇧2 ver lo elegido · ] delante · [ detrás · Supr borrar · espacio + arrastrar mueve el lienzo
  // hay texto elegido fuera del lienzo (en la columna, en la página): ⌘C copia ese texto, no las cosas del lienzo
  const textoFuera = () => { const s = getSelection(); return !!(s && !s.isCollapsed && s.toString().trim() && !raiz.contains(s.anchorNode)); };
  const escribiendo = e => e.target.closest?.("input,textarea,select,[contenteditable=true],[contenteditable=plaintext-only]");
  const tecla = e => { if (!raiz.isConnected) return; if (escribiendo(e)) return; const P = panes[activo], cmd = e.metaKey || e.ctrlKey, k = e.key.toLowerCase(), hay = P.grupo.size > 0;
    if (e.code === "Space") { if (!espacio) { espacio = true; panes.forEach(p => p.el.classList.add("espacio")); } e.preventDefault(); return; }
    if (cmd && k === "z") { e.preventDefault(); if (!e.shiftKey) deshacer(P); return; } // ⌘⇧Z es «rehacer», que no hay: al menos, que no deshaga otra vez
    if (cmd && k === "a") { e.preventDefault(); if (modo !== "mover" && modo !== "selec") ponerModo("selec"); P.grupo = new Set(P.st.items.map(t => t.id)); unaSola(P); asa(P); return; }
    if (cmd && k === "d") { e.preventDefault(); duplicarSel(P); return; }
    if (cmd && k === "l") { if (hay) { e.preventDefault(); bloquearSel(P); } return; }
    if (cmd && (k === "c" || k === "x")) { if (!hay || textoFuera()) return; copiar(P); if (k === "x") borrarSel(P); return; } // sin preventDefault: así llega «copy» y deja texto en el portapapeles del sistema
    if (cmd && k === "v") { clearTimeout(pegarT); if (porta) pegarT = setTimeout(() => pegarInterno(panes[activo]), 80); return; } // si el sistema trae algo, «paste» decide antes
    if (e.shiftKey && !cmd && e.code === "Digit1") { e.preventDefault(); encajar(P); return; }
    if (e.shiftKey && !cmd && e.code === "Digit2") { e.preventDefault(); const cs = (P.cajas || []).filter(c => P.grupo.has(c.id)); if (cs.length) encajar(P, cs); return; }
    if (!cmd && (e.key === "]" || e.key === "[")) { if (hay) { e.preventDefault(); ordenSel(P, e.key === "]" ? 1 : -1); } return; }
    if (!cmd && e.key.startsWith("Arrow") && hay) { e.preventDefault(); empujar(P, e); return; }
    if (cmd || e.altKey) return;
    const fm = { r: "rect", o: "elipse", a: "flecha" }[k]; if (fm) { forma = fm; localStorage.setItem("lienzo-forma", fm); ponerModo("forma"); return; }
    const m = { v: "mover", s: "selec", l: "lapiz", p: "lapiz", h: "resaltar", t: "texto", e: "borrar", n: "nota", c: "conector" }[k]; if (m) { ponerModo(m); return; }
    if ((e.key === "Backspace" || e.key === "Delete") && hay) { e.preventDefault(); borrarSel(P); return; }
    if (e.key === "Escape") { P.sel = null; P.grupo.clear(); P.el.querySelector(".esc-m")?.remove(); ponerModo("mover"); return; }
    if (e.key === "+" || e.key === "-") { zoomSuave(P, P.el.clientWidth / 2, P.el.clientHeight / 2, e.key === "+" ? 1.5 : 1 / 1.5); }
  };
  const suelta = e => { if (e.code === "Space" && espacio) { espacio = false; panes.forEach(p => p.el.classList.remove("espacio")); } };
  const pega = e => { if (!raiz.isConnected || escribiendo(e)) return; clearTimeout(pegarT); const P = panes[activo], f = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith("image/"));
    if (f) { e.preventDefault(); return ponerFoto(P, f); } const t = e.clipboardData?.getData("text/plain");
    if (porta && (!t?.trim() || t === porta.txt)) { e.preventDefault(); return pegarInterno(P); } // lo que copiaste del lienzo
    if (t?.trim()) { e.preventDefault(); nuevoTexto(P, centro(P), t.trim()); } };
  // «copy»/«cut» (⌘C, ⌘X o el menú Edición): el sistema se queda con el texto de lo copiado; el lienzo, con las cosas
  const copia = e => { if (!raiz.isConnected || escribiendo(e) || textoFuera()) return; const P = panes[activo];
    if (!(porta && performance.now() - porta.t < 400)) { if (!copiar(P)) return; if (e.type === "cut") borrarSel(P); }
    e.clipboardData?.setData("text/plain", porta.txt); e.preventDefault(); };
  addEventListener("keydown", tecla); addEventListener("keyup", suelta); addEventListener("paste", pega); addEventListener("copy", copia); addEventListener("cut", copia);
  panes = [0, 1].map(i => crearPane(i, ids[i] || lienzos()[i]?.id || lienzos()[0].id));
  marcarActivo(); barra(); if (op.iconos) panelIconos();
  const ro = new ResizeObserver(() => { if (estrecho() !== fueEst) { fueEst = !fueEst; pop = null; barra(); } panes.forEach(p => { vista(p); medir(p); }); }); ro.observe(raiz);
  document.fonts?.ready.then(() => panes.forEach(medir));
  return { abrir: (id, i = activo) => { const j = panes.findIndex(p => p.id === id); if (j >= 0 && j !== i && !raiz.classList.contains("uno")) { activo = j; marcarActivo(); barra(); return; } abrir(i, id); }, activo: () => panes[activo].id, abiertos: () => panes.map(p => p.id), destruir: () => { ro.disconnect(); if (rec) pararGrab(); removeEventListener("keydown", tecla); removeEventListener("keyup", suelta); removeEventListener("paste", pega); removeEventListener("copy", copia); removeEventListener("cut", copia); if (op.barra) op.barra.innerHTML = ""; if (op.iconos) op.iconos.innerHTML = ""; } };
}
