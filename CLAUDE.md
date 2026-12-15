# Cómo trabajar en esta web de cocina

Web estática (HTML y módulos JS, sin compilar) publicada con GitHub Pages **directamente desde `main`**:
lo que llega a `main` sale en la web en 1–3 minutos. Por eso hay que tener cuidado.
Dirección: https://iaadileli.github.io/cocina/

Responde siempre en español, de tú, claro y corto: quien te escribe suele estar en el mercado con el móvil.

## Regla de oro: nunca romper la web

1. Trabaja siempre en una **rama nueva**: `git checkout main && git pull && git checkout -b receta/AAAA-MM-DD-tema`.
2. Para añadir recetas toca **solo `ejemplos/datos.js`** (la lista `PROPUESTAS`). No toques nada más salvo que te lo pidan expresamente.
3. Antes de publicar, ejecuta `node test/recetas.mjs "<enlace de la cena>"`. Tiene que terminar en **«Todo bien»** y salir con código 0. No lo pases por `| tail` ni `| head`, porque esconden el código de salida. Los avisos «⚠» de recetas antiguas no importan; los «✗» sí.
4. Si hay Chromium, además: `python3 -m http.server 8765 &` y luego `node test/ejemplos.mjs n`, que también tiene que dar «Todo bien». Si no hay Chromium, basta con el paso 3.
5. Solo con todo en «Todo bien», haz el commit en la rama y llévalo a `main`: `git checkout main && git merge --ff-only <rama> && git push origin main`.
   - Si no puedes empujar a `main`, empuja la rama, abre un pull request y avisa: se aprueba con un toque desde la app de GitHub.
6. Después de publicar, espera a que salga (prueba cada 20 s, hasta 5 min) con
   `curl -s "https://iaadileli.github.io/cocina/ejemplos/datos.js?$(date +%s)" | grep -c '<id-de-la-receta>'`.
7. Si algo sale mal después de publicar: `git revert <commit> && git push origin main`. Se deshace y la web vuelve a estar como antes. Nunca uses `git push --force`.

## Cómo es una receta

Va como un objeto más al final de `PROPUESTAS`, en `ejemplos/datos.js` (la lista termina en `}];`). Copia el estilo de las que ya hay, por ejemplo `tacos-lengua`:

```js
{
  id: "palometa-sushi-cuatro-maneras",          // minúsculas, sin tildes, con guiones; único
  titulo: "Palometa roja en sushi, cuatro maneras",
  sub: "", sale: "4 raciones",                  // «N raciones» → la web escala por comensales. Si es una tanda, «1 bote», «unos 500 g»…
  pais: "Japón",                                // uno de: Tailandia, Japón, España, Italia, Reino Unido, Bélgica, China, Grecia, Perú, México (o "")
  tipo: "pescados-y-mariscos",                  // salsas, carnes, bases, bebidas, verduras, pescados-y-mariscos, legumbres-y-tofu, fermentos, arroces, huevos, caldos-y-sopas, pastas, conservas-y-curados
  tags: ["receta", "japón", "pescados-y-mariscos", "propuesta"], uso: [],
  intro: ["Propuesta mía, sin probar todavía en tu cocina. …de dónde sale (fuentes con nombre)…"],
  ing: [ { cant: "200 g", txt: "arroz de sushi", nota: "" }, { cant: "1 ×", txt: "palometa roja de 1–1,5 kg", nota: "entera; los lomos para sushi y la cabeza y espinas para la sopa" } ],
  pasos: [ { t: "Kobujime", min: "3 h", txt: "…" } ], // min = tiempo del paso («10 min», «2–3 min», «1 h», «30 s») → sale un botón de temporizador; "" si no tiene
  claves: ["…lo que hace que salga bien…"]
}
```

- **Cantidades** en gramos y mililitros (`"200 g"`, `"15 ml"`). Las piezas van con `"2 ×"`, y `""` si es «al gusto». Así la lista de la compra suma y escala bien.
- **Un plato por receta.** Si se pide «un lomo de cada manera», va en una receta con un paso por manera (cada uno con su tiempo). Lo que se hace aparte, como una sopa con las espinas, va en su propia receta, porque así cada plato entra solo en la cena.
- **No inventes.** Tiempos, temperaturas, proporciones y técnicas sacados de fuentes fiables y nombradas en `intro` (libros, Serious Eats, Just One Cookbook, Rocook, Baldwin para sous vide…). Si no lo sabes, dilo.
- **Seguridad alimentaria siempre:**
  - Pescado crudo o poco hecho: congelarlo antes por el anisakis. En casa, la AESAN recomienda −20 °C al menos 5 días (congelador de 3 estrellas o más), o comprarlo ya congelado; comprueba que sigue así en aesan.gob.es. El soplete o un escaldado rápido no bastan: hace falta llegar a 60 °C en el centro durante 1 min. Que salga en `claves`.
  - Lo mismo con huevos crudos, curados y fermentos: lo que digan las fuentes oficiales.
- **Revisión doble:** cuando la receta esté escrita, pide a dos subagentes independientes que la revisen (datos, seguridad, que los pasos se entiendan y el orden de cocina) y comprueba tú lo que encuentren antes de aplicarlo.
- **Nada personal:** no pongas nombres de personas, firmas ni fechas de autoría. La web es pública.
- **No edites** `paginas-base.js` ni `ejemplos/limpias.js`: son ficheros generados.

## La cena: un enlace, no un fichero

Las cenas no viven en el repo, sino en el navegador y la cuenta de Google de quien usa la web. Para montar una cena, **da un enlace** que la crea al abrirlo:

```
https://iaadileli.github.io/cocina/#/nueva-cena?n=Cena%20de%20palometa&c=4&f=2026-12-19&h=21:30&p=palometa-sushi-cuatro-maneras,sopa-palometa
```

- Parámetros:
  - `n`: nombre;
  - `c`: comensales;
  - `f`: fecha AAAA-MM-DD;
  - `h`: hora HH:MM;
  - `p`: los id de las recetas, separados por comas. Pueden ser nuevos o de los que ya existen (búscalos en las recetas).
- Solo `p` es obligatorio. Codifica los espacios como `%20`. Abrirlo dos veces no la duplica.
- Al abrirlo salen la cena, la lista de la compra por pasillos y el plan del día con la hora.
- Comprueba el enlace con `node test/recetas.mjs "<enlace>"` **antes** de darlo.

## Qué contestar al final (para leer en el móvil)

1. **Primero de todo, en el primer mensaje**, la lista de la compra para el mercado, agrupada y con cantidades. No esperes a publicar para darla.
2. Al terminar:
   - el enlace de la cena (en un bloque de código);
   - el enlace de cada receta: `https://iaadileli.github.io/cocina/#/recetas/<id>`;
   - qué hay que hacer antes (congelar, curar, kobujime…) y cuándo;
   - si se ha publicado bien, con la prueba (la salida de `node test/recetas.mjs` y el `curl`).
