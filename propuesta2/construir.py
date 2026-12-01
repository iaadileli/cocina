# Monta propuesta2/app.js: la lógica de ../app.js (guardar, nube, notas con audio, escalar, intentos) + vistas.js (estructura nueva).
import pathlib
aqui = pathlib.Path(__file__).parent
L = (aqui.parent / "app.js").read_text().split("\n")
def linea(pref): return next(i for i, l in enumerate(L) if l.startswith(pref))
a = L[:linea("// Filtros de la lista")]                                   # núcleo + tarjeta, recetasDe, idsRegion
c = L[linea("const cabTailandia"):linea("function vReceta(")]              # Tailandia: cabecera, ruta, regiones, origen
d = L[linea("const estrellas"):linea("// ── Router ──")]                 # intentos, notas con audio, despensa
e = L[linea("let ultimo"):linea("// Versión nueva")]                      # eventos de siempre
s = "\n".join(a + c + d)
for x, y in [('from "./datos-tailandia.js";', 'from "../datos-tailandia.js";'), ('from "./recetas.js";', 'from "../recetas.js";'), ('from "./audio.js";', 'from "../audio.js";')]:
    assert s.count(x) == 1, x; s = s.replace(x, y)
# datos opcionales: si un fichero aún no existe, la sección sale vacía
opc = '''const opc = async (p, k) => { try { return (await import(p))[k]; } catch (e) { return null; } };
const CLASIF = await opc("../propuesta/clasificacion.js", "CLASIF"), ETIQUETAS = await opc("../propuesta/etiquetas.js", "ETIQUETAS");
const PREGUNTAS = (await opc("../propuesta/preguntas.js", "PREGUNTAS")) || [], INGREDIENTES = (await opc("../propuesta/ingredientes.js", "INGREDIENTES")) || [], EQUIPO = (await opc("../propuesta/equipo.js", "EQUIPO")) || [];
'''
i = s.index('import * as audio from "../audio.js";') + len('import * as audio from "../audio.js";')
s = s[:i] + "\n" + opc + s[i:]
s += "\n" + (aqui / "vistas.js").read_text() + "\n" + "\n".join(e).replace('scrollTo(0, 0); ultimo = base;', 'ultimo = base;') + "\n// Propuesta: sin service worker.\n"
(aqui / "app.js").write_text(s)
print("ok", len(s.splitlines()))
