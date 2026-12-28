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

## Antes de escribir una receta: tres preguntas

1. **¿Ya existe?** Busca en `ejemplos/datos.js` por el plato y por el ingrediente principal. Si es el mismo plato hecho de otra manera, es una `variante` de la que hay, no una receta nueva.
2. **¿Tienes los libros?** Solo en el Mac (existe la carpeta `../recetas/biblioteca/`). Allí, antes de escribir nada:
   `python3 ../recetas/biblioteca/buscar.py "nombre del plato"` (y otra vez con el nombre en inglés o en su idioma).
   Dice qué libros lo traen y en qué línea de su `.txt` (`../recetas/ingestor/textos/`). Lee la receta en el libro y escribe desde ahí. La fuente va en `fuente`.
3. **¿No tienes los libros?** (móvil, web, otro ordenador). No busques en internet para suplirlos y no cites blogs. Escribe solo lo que sepas con seguridad, pon **`porContrastar: true`** en la receta y deja `fuente` sin poner (o solo con el organismo oficial que hayas comprobado). La web la enseña con «Pendiente de contrastar con los libros» al pie, y en el Mac se contrasta después. Dilo en la respuesta final: «Queda por contrastar con los libros».

La prueba `node test/recetas.mjs` **no deja publicar** una receta nueva que:
- no tenga `fuente` ni `porContrastar: true`;
- tenga un título con paréntesis, dos puntos o más de 40 letras;
- nombre un blog, una web de recetas, una red social o un medio en el texto, o ponga como fuente un blog genérico de recetas;
- no tenga `claves`, o hable de quien la pide («tu despensa», «propuesta mía»…).

Si falla por una de estas, arregla la receta; no toques la prueba ni añadas el id a `test/recetas-antiguas.mjs`.

## Cómo es una receta

Va como un objeto más al final de `PROPUESTAS`, en `ejemplos/datos.js` (la lista termina en `}];`). Copia el estilo de las que ya hay, por ejemplo `tacos-lengua`:

```js
{
  id: "palometa-nigiri-aburi",                  // minúsculas, sin tildes, con guiones; único
  titulo: "Nigiris de palometa en aburi",                // corto: sin paréntesis ni dos puntos, 40 letras como mucho
  sub: "", sale: "4 raciones",                  // «N raciones» → la web escala por comensales. Si es una tanda, «1 bote», «unos 500 g»…
  pais: "Japón",                                // uno de: Tailandia, Japón, España, Marruecos, Italia, Reino Unido, Bélgica, China, Grecia, Perú, México (o "")
  tipo: "pescados-y-mariscos",                  // salsas, carnes, bases, bebidas, verduras, pescados-y-mariscos, legumbres-y-tofu, fermentos, arroces, huevos, caldos-y-sopas, pastas, conservas-y-curados
  tags: ["receta", "japón", "pescados-y-mariscos", "propuesta"], uso: [],
  intro: ["Qué es el plato y cómo queda. Sin nombres de cocineros, blogs ni medios."],
  ing: [ { cant: "1 ×", txt: "palometa roja", nota: "entera, de 1–1,5 kg; en cuatro lomos (la cabeza y las espinas, para la sopa)" }, { cant: "", txt: "sal en escamas", nota: "" } ],
  pasos: [ { t: "Aburi", min: "", txt: "…" } ], // min = tiempo del paso («10 min», «2–3 min», «1 h», «30 s») → sale un botón de temporizador; "" si no tiene
  claves: ["…lo que hace que salga bien…"],
  fuente: ["Libro, autor (y capítulo o receta)", "AESAN: recomendación sobre anisakis"],   // sale al pie de la receta, como «Fuente»
  // porContrastar: true                        // en vez de fuente, cuando la escribes sin los libros delante (ver arriba)
}
```

- **Cantidades** en gramos y mililitros (`"200 g"`, `"15 ml"`). Las piezas van con `"2 ×"`, y `""` si es «al gusto». Así la lista de la compra suma y escala bien.
- **SIEMPRE recetas separadas.** Si se piden cuatro recetas, son cuatro recetas, aunque sean para la misma cena. Nunca se juntan en una.
- **Título corto.** Sin paréntesis ni dos puntos, 40 letras como mucho (la traducción o la explicación, «sopa de miso con cabezas y espinas», va en la intro). El nombre del plato y nada más: «Cottage pie», no «Cottage pie de ternera deshilachada»; «Tacos de lengua», no «Tacos de lengua (sous vide y plancha)». La técnica, el corte o el peso van en la intro o en la nota del ingrediente.
- **Misma receta, dos maneras → un interruptor, no dos recetas.** Si es el mismo plato con casi la misma lista de la compra y solo cambia cómo se hace (cigalas por la carne o por el caparazón; cottage pie en hebras o con carne picada), es **una** receta con `variantes`. Mira `cigalas-a-la-plancha`:
  ```js
  variantes: [
    { id: "carne", n: "Por la carne" },                                  // la primera es la receta tal cual
    { id: "caparazon", n: "Por el caparazón, sobre sal", cambia: { intro: […], ing: […], pasos: […], claves: […] } }   // las demás, lo que cambia (enteros)
  ]
  ```
  Antes de crear una receta nueva, mira si es otra manera de una que ya existe.
- **Una técnica distinta con otro resultado, una receta.** Cuando cambian el plato y la compra (nigiri aburi, yubiki, kobujime), cada preparación es su propia receta, completa y pensada para la pieza entera, para poder hacerla sola otro día.
  - Por ejemplo, «un lomo en aburi, otro en yubiki, otro en kobujime y otro natural» son **cuatro recetas**: `palometa-nigiri-aburi`, `-yubiki`, `-kobujime` y `-natural`, cada una para la palometa entera. Nunca una receta con «cuatro maneras».
  - Lo que comparten va en **su propia receta** y no se repite dentro de cada una: el arroz de sushi (`arroz-sushi`), un caldo, una masa, una salsa. Cada receta dice en su intro qué otra receta necesita.
  - Lo que se hace con lo que sobra, como una sopa con la cabeza y las espinas, es otra receta más.
  - La combinación del día («un lomo de cada manera») **no es una receta: es la cena**. Se monta con el enlace, dando a cada plato su parte (ver abajo).
  - Antes de crear una receta, busca si ya existe (`arroz-sushi`, salsas, caldos…) y úsala.
- **Ingredientes que suman bien:** el mismo ingrediente, escrito exactamente igual en todas las recetas (por ejemplo `"palometa roja"`, con el tamaño en la nota). Así, en una cena, la lista de la compra lo suma en una sola línea. No pongas comas en `txt`: la lista corta el nombre en la primera coma.
- **Dibujos: avisa siempre de los que faltan.** `node test/recetas.mjs` comprueba que cada ingrediente tiene dibujo en el panel de iconos de Notas y que cada receta tiene el suyo en la sección «Recetas» del panel.
  - «✗ … no tiene dibujo» (ingrediente): abre `test/ingredientes-iconos.mjs`. Si ya hay un dibujo que es esa misma cosa, añade una regla hacia él; si no, añade la regla hacia el más parecido marcada como `"pendiente"`.
  - «✗ … saldría en Despensa»: añade el ingrediente a su pasillo en `PASILLOS`, en `ejemplos/compra.js`.
  - «⚠ la receta … aún no tiene dibujo propio»: es normal en una receta nueva; sale con el dibujo de su tipo. No hace falta tocar nada.
  - Los dibujos nuevos solo se pueden hacer en el Mac (`herramientas/` no está en el repo). Por eso, **si queda algún «⚠» de dibujos, dilo en la respuesta final**: «Faltan los dibujos de: …».
- **Si estás en el Mac** (existe la carpeta `herramientas/`): antes de cualquier commit ejecuta `node test/iconos.mjs`. Cada «⚠» es un dibujo pendiente de una receta subida desde otro sitio: hazlo en ese mismo commit.
  - La línea «◦ Por contrastar con los libros» lista las recetas escritas sin biblioteca. Si te piden repasarlas, o si tocas una de ellas: búscala con `buscar.py`, corrige lo que no cuadre con el libro, pon su `fuente` y quita `porContrastar`. Si ningún libro la trae, se queda marcada y se dice.
  - Ingrediente: dibújalo en `herramientas/mios-iconos-4.mjs`, apúntalo en `herramientas/catalogo-iconos.mjs` y quita el `"pendiente"` de su regla.
  - Receta: asígnale un dibujo en `ejemplos/iconos-recetas.js`; si el plato se reconoce, dibújalo en `herramientas/mios-iconos-5.mjs`, y si no, usa el de su familia (las salsas van por color).
  - Después, `node herramientas/construir-iconos.mjs`, y mira cómo quedan antes de publicar.
- **No inventes.** Tiempos, temperaturas, proporciones y técnicas sacados de fuentes fiables. Si no lo sabes, dilo.
- **Fuentes, por este orden.** Primero, los libros. Después, lo que sepas con seguridad, sin necesidad de citar a nadie. De internet solo valen las webs de cocineros (un chef que explica su técnica), las de guías serias como Michelin, las de gente que hace pruebas con rigor y los organismos oficiales (AESAN, FSA, USDA, una denominación de origen). No valen los blogs genéricos de recetas ni los periódicos. Lo que cuenta es quién lo firma. En el Mac hay una biblioteca de libros de cocina ya pasada a texto (carpeta `recetas/ingestor/textos/`, hermana de este repo: un `.txt` por libro) con un índice de todas sus recetas: `python3 ../recetas/biblioteca/buscar.py "plato"`. Búscala siempre antes de escribir. Si ningún libro lo respalda, dilo en la respuesta y marca la receta con `porContrastar: true`, en vez de citar un blog.
- **Cada cifra, de su libro.** Si un tiempo, una temperatura o una proporción no sale del libro que citas, o lo quitas o dices en la respuesta de dónde sale. No mezcles la técnica de un libro con las cantidades de otro sin decirlo.
- **La fuente va al pie, no en el texto.** En el campo `fuente` (lista de textos): libro y autor, o el organismo. En `intro`, `pasos` y `claves` no se nombra a cocineros, restaurantes, blogs ni medios («la técnica de…», «como hace…»): se cuenta la receta y ya. Los organismos de seguridad alimentaria sí se pueden nombrar donde toca.
- **Seguridad alimentaria siempre:**
  - Pescado crudo o poco hecho: congelarlo antes por el anisakis. En casa, la AESAN recomienda −15 °C o menos al menos 4 días (contando 5 desde que entra en el congelador), o comprarlo ya congelado; comprueba que sigue así en aesan.gob.es. El soplete o un escaldado rápido no bastan: hace falta llegar a 60 °C en el centro durante 1 min. Que salga en `claves`.
  - Lo mismo con huevos crudos, curados y fermentos: lo que digan las fuentes oficiales.
- **Revisión doble:** cuando la receta esté escrita, pide a dos subagentes independientes que la revisen (datos, seguridad, que los pasos se entiendan y el orden de cocina) y comprueba tú lo que encuentren antes de aplicarlo.
- **Tono objetivo, como un libro de cocina.** Nada que hable de quien la pide:
  - ni «tu despensa», «lo que tienes», «lo que trajiste», «tu bote», «como te gusta»;
  - ni marcas de lo que haya en su casa. Por ejemplo, «gamba seca», no «gamba seca «papaya salad»». Una marca solo si la receta original la exige por un motivo técnico;
  - ni «propuesta mía» ni «sin probar en tu cocina».

  Las instrucciones en segunda persona («corta», «añade») sí.
- **Nada personal:** no pongas nombres de personas, firmas ni fechas de autoría. La web es pública.
- **No edites** `paginas-base.js` ni `ejemplos/limpias.js`: son ficheros generados.

## La cena: un enlace, no un fichero

Las cenas no viven en el repo, sino en el navegador y la cuenta de Google de quien usa la web. Para montar una cena, **da un enlace** que la crea al abrirlo:

```
https://iaadileli.github.io/cocina/#/nueva-cena?n=Sushi%20de%20palometa&c=4&f=2026-12-19&h=21:30&p=arroz-sushi:1,palometa-nigiri-natural:1/4,palometa-nigiri-aburi:1/4,palometa-nigiri-yubiki:1/4,palometa-nigiri-kobujime:1/4,sopa-palometa:1
```

- Parámetros:
  - `n`: nombre;
  - `c`: comensales;
  - `f`: fecha AAAA-MM-DD;
  - `h`: hora HH:MM;
  - `p`: los id de las recetas, separados por comas. Pueden ser nuevos o de los que ya existen (búscalos en las recetas).
    Cada uno puede llevar `:parte`, la ración por persona de ese plato: `:1` entera, `:1/2`, `:1/4`. Sin ella, la web reparte sola.
    Si es un lomo de cada manera, cada técnica va con `:1/4`; el arroz y la sopa, con `:1`. Así la lista pide **una** palometa, no cuatro.
- Solo `p` es obligatorio. Codifica los espacios como `%20`. Abrirlo dos veces no la duplica.
- Al abrirlo salen la cena, la lista de la compra por pasillos y el plan del día con la hora.
- Comprueba el enlace con `node test/recetas.mjs "<enlace>"` **antes** de darlo.

## Qué contestar al final (para leer en el móvil)

1. **Primero de todo, en el primer mensaje**, la lista de la compra para el mercado, agrupada y con cantidades (una sola vez cada cosa, aunque la usen varias recetas). No esperes a publicar para darla.
2. Al terminar:
   - el enlace de la cena (en un bloque de código);
   - el enlace de cada receta: `https://iaadileli.github.io/cocina/#/recetas/<id>`;
   - qué hay que hacer antes (congelar, curar, kobujime…) y cuándo;
   - si se ha publicado bien, con la prueba (la salida de `node test/recetas.mjs` y el `curl`).
