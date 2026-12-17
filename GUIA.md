# Modo guía

La web se explica a sí misma. Un botón **?** (o la tecla `?`) la pone en **negativo**: lo claro pasa a oscuro y lo oscuro al color de la guía. Así se ve enseguida que estás en la guía. Lo que se explica en cada momento aparece **con sus colores de verdad**, recortado del negativo, y con un marco.

Debajo, la web sigue funcionando.

## Qué ofrece

0. **Tocar es preguntar.** Con la guía abierta, todo funciona como siempre y, además, cada cosa que tocas se explica en una ficha al lado de la guía:
   - qué es: si tocas algo de dentro, como el icono «Zanahoria», su nombre y de qué parte es («Es parte de Iconos»);
   - **lo que hay dentro**: las piezas que se ven dentro de lo tocado, que se pueden pulsar para bajar un nivel más;
   - **forma parte de**: la pieza que lo contiene, para subir un nivel.

   En el ordenador, la ficha va a la izquierda del panel. En el móvil va en la mitad de la pantalla contraria a donde has tocado, y el panel se pliega para dejar sitio. No hace falta escribir nada más: la ficha sale de las mismas piezas (`sel`, `con`, `t`, `txt`).
0. **¿Qué necesitas?** Un buscador arriba del panel. Busca a la vez en las tareas, en «Algo no va» y en las piezas de todas las páginas. Si lo que buscas está en otra página, te lleva y te lo señala.
1. **Enséñame esta página.** Un recorrido por las piezas de la pantalla en la que estás, en orden, con «Atrás» y «Siguiente» (también con las flechas del teclado).
2. **Tocar es preguntar.** Con la guía abierta, tocas cualquier cosa y al lado sale qué es; la web sigue funcionando. Si enciendes el interruptor **«Explícame sin que se active»** (un botón grande, fuera del panel y pegado encima de él; si el panel está plegado, encima de la pestaña «Guía»), los toques no llegan a la web, así que no se cambia nada por error (desplazarte sí funciona), y en el ordenador, al pasar el ratón, se marca con una línea discontinua lo que tiene explicación. Se apaga solo al salir de la guía.
3. **Quiero…** Tareas guiadas paso a paso, aunque crucen varias páginas. Si un paso pide que hagas algo (pulsar, escribir), la guía espera a que lo hagas y sigue sola. Las tareas terminadas quedan marcadas con ✓ en ese dispositivo.

4. **Algo no va.** Problemas, no funciones: «No veo mis cosas en otro móvil», «He borrado algo sin querer», «El temporizador no suena»…
5. **Seguir con…** Si dejas una tarea a medias, al volver a la guía te ofrece seguir por donde ibas. Si te vas de la página en mitad de un paso, la burbuja te dice dónde estaba y te ofrece «Llévame».

Para salir: la ×, `Esc` o el mismo botón **?**. `Esc` va por capas: primero cierra la explicación abierta, después sale de la guía; si la web tiene una ventana propia encima (un buscador), el `Esc` es para ella. El panel se puede plegar (–) y se queda como una pestaña «Guía». La pestaña, y el aviso de «¿Qué es esto?», buscan solos un sitio donde no tapen botones de la web.

El panel enseña primero lo de la página en la que estás («Aquí puedes»). El resto va plegado en «Todo lo que puedes hacer». El texto de bienvenida solo sale la primera vez.

## Cómo se pone en otra web

El motor es un solo fichero sin dependencias: `ejemplos/guia.js`. El contenido de cada web va aparte (aquí, `ejemplos/guia-cocina.js`).

```html
<button data-guia aria-label="Modo guía">?</button>
<script type="module">
  import { montarGuia } from "./guia.js";
  import { GUIA } from "./guia-contenido.js";
  montarGuia({ datos: GUIA, clave: "mi-web", colores: { luz: "#f2b705", tinta: "#111", papel: "#f7f7f4" } });
</script>
```

- Cualquier elemento con `data-guia` enciende y apaga la guía. Pueden ser varios, por ejemplo uno en la cabecera y otro dentro de una ventana que tape la cabecera.
- `colores.luz` es el color del negativo y de los marcos. Con fondo claro y letra oscura, el resultado es «letra del color de la guía sobre negro».
- `clave` separa lo guardado (tareas hechas, panel plegado) si hay varias webs en el mismo dominio.
- Opciones para que la guía conviva con la web:
  - `luz: () => color`: el color de la guía en cada momento. En la cocina es el de la sección (Notas amarillo, Recetas rojo, Aprender verde…). Lo que era del color de la sección pasa a negro, y el fondo pasa a negro con letra de ese color. Si el color es oscuro, el motor lo aclara para que se lea sobre negro.
  - `velos: "selector"`: los velos oscuros semitransparentes de la web, como el fondo del buscador. Con la guía se quitan; si no, el negativo los vuelve claros y se pierde el fondo negro.
  - `oscuros: "selector"`: las partes de la web que ya son oscuras, como una pantalla de cocinar en negro. Se invierten antes, para que en el negativo también queden sobre negro.
  - `encima: "selector"`: las ventanas de la web que, abiertas, tienen que verse, como el buscador. Mientras están abiertas, el panel se pliega solo a la pestaña «Guía» y vuelve al cerrarlas: **la guía nunca se va**.
  - `buscarWeb: { t: "en toda la cocina", ir: texto => … }`: el buscador de la guía ofrece también buscar el texto con el buscador de la web, por ejemplo un plato.

### El contenido

```js
export const GUIA = {
  intro: "Texto de arriba del panel (opcional).",
  piezas: {
    // clave libre; costumbre: «página.cosa». `sel` admite alternativas separadas por comas: vale la primera VISIBLE
    "cab.buscar":  { sel: "#q", ruta: "*", t: "Buscar", txt: "Qué es y para qué sirve, en una o dos frases.", haz: "Pruébalo: …" },
    "receta.ing":  { sel: "#ing", ruta: "receta", t: "Ingredientes", txt: "…", abrir: "details.ing" }, // `abrir`: lo que hay que pulsar/abrir antes para que se vea
    "notas.iconos": { sel: "#iconos-l", ruta: "notas", t: "Iconos", txt: "…", txtMovil: "texto distinto en el móvil", con: ".pnl-ic" } // `con`: lo que se despliega y entra en el recorte
  },
  paginas: [ // la primera que case manda: van de lo más concreto a lo más general
    { id: "cocinar", cuando: "#cocinar", nombre: "Modo cocinar", resumen: "…", recorrido: [ … ] }, // `cuando`: ventana sin ruta propia
    { id: "receta", ruta: "^#/recetas/.+", url: "#/recetas/una-de-ejemplo", nombre: "Una receta", resumen: "…", recorrido: ["receta.ing", …] } // `url`: a dónde ir para enseñar sus piezas desde el buscador
  ],
  tareas: [
    { id: "cena", t: "Planear una comida", para: "Una frase de para qué.", en: ["compra"], portada: false, // `en`: páginas donde sale en «Aquí puedes»; `portada`: sale en todas hasta que se hace
      pasos: [
        { ir: "#/compra" },                                                   // te lleva
        { pieza: "compra.anadir", haz: "Escribe «curry» y elige uno.", espera: { existe: ".pl" } }, // espera a que lo hagas
        { pieza: "compra.lista" },                                             // solo explica
        { sel: ".otra", t: "Título", txt: "Texto suelto, sin pieza." }
      ] }
  ],
  problemas: [
    { t: "El temporizador no suena", txt: "Qué hacer.", claves: "palabras para el buscador", pieza: "cab.x", ir: "#/ruta" } // pieza e ir, opcionales
  ]
};
```

Si una espera ya se cumple al llegar al paso, la guía sigue sola. Ojo con las esperas que pueden cumplirse sin hacer nada (porque ya había datos de antes): elige un selector que solo aparezca con la acción.

**Esperas:**
- `{ ruta: "regex" }`: hasta que la dirección case.
- `{ existe: "selector" }`: hasta que aparezca algo visible.
- `{ clic: true }`: hasta que pulses lo señalado.

**Reglas de escritura:**
- `t` de 1 a 4 palabras; `txt` de 1 a 2 frases; `haz` es una acción concreta.
- Se puede marcar en **negrita** con `**así**`.
- Tono de manual: de tú, sin nombres de personas, sin halagos.
- Si algo no está en pantalla, el recorrido se lo salta.

## Cómo escribir los textos: lenguaje humano

La guía la lee alguien que no es técnico y no ha usado nunca la web. Si un texto suena a manual o a programador, no sirve.

- **Título:** si en la pantalla hay una palabra escrita, el título es esa palabra tal cual («Lápiz», «+ Otra comida»). Si no la hay, nómbralo por lo que es para quien lo usa («Un alimento de la tabla»), nunca por cómo está hecho.
- **Prohibido:** entrada, pieza, elemento, componente, panel, campo, selector, modal, estado, sincronizar, caché, URL…
  - «Sección», «pestaña» o «navegador» solo si se explican en la misma frase. Por ejemplo: «este navegador (el programa con el que abres la web, como Safari o Chrome)».
- **Texto:** 1–3 frases. Primero qué es, luego para qué te sirve y, si hace falta, un detalle práctico.
  - Las ideas propias de la web se explican en llano la primera vez que salen. En la cocina: lienzo, itinerario, punto, calculadora, fermento.
- **La misma cosa, siempre con el mismo nombre**, y ese nombre es el que se ve en pantalla. Por ejemplo, «Resaltador» y no «fosforito», aunque se puede decir «el Resaltador (como un fosforito)».
- **No se pierden los avisos:** lo que se borra sin preguntar, lo que necesita cuenta o lo que no funciona en algún sitio.
- Antes de publicar, dos revisiones independientes. Una comprueba cada texto contra el código, porque reescribir para que suene humano puede volver falso un dato. La otra lee como alguien nuevo y marca lo que no se entiende o tiene dos nombres.

## Detalles técnicos

- **El negativo.** Son cuatro capas fijas encima de todo, con `mix-blend-mode`:
  1. `saturation` con gris, que pasa la página a blanco y negro;
  2. `difference` con blanco, que la invierte;
  3. `color-dodge` con gris oscuro, que sube los grises para que el texto secundario se lea;
  4. `multiply` con el color, que la convierte en duotono.

  Las capas tienen que ser **hijas directas de `<body>`**. Si algo entre medias crea un contexto de apilamiento, la mezcla deja de ver la página.
- **El hueco** es un `clip-path: path(evenodd, …)` que se recalcula en cada fotograma (`requestAnimationFrame`). Así sigue a lo señalado si haces scroll o si la web se repinta.
- **Qué es «visible».** Ocupa sitio, no está oculto y no lo tapa una ventana fija grande de la web (como una pantalla de cocinar o un buscador encima de todo).
- **Teclado y lectores.** Al encender, el foco pasa al panel; al apagar, vuelve al botón **?**. Panel, burbuja y explicación llevan rol y nombre. En un recorrido, las flechas ← → solo mueven la guía (no llegan a la web).
- **El buscador de la guía** ignora las palabras vacías («cómo», «para», «una»…) y mira también el campo opcional `claves` de tareas, problemas y piezas: palabras con las que alguien lo buscaría y que no están en el título.
- **«N pasos».** El botón «Enséñame esta página» cuenta solo las piezas que se ven ahora. Si una pieza buscada no está en pantalla, la guía lo dice en vez de terminar sin enseñar nada.
- **Lo fijo no se desplaza.** Si lo señalado es un elemento fijo (una cabecera), la guía no mueve la página.
- **Convivir con cosas flotantes de la web.** La web puede subir el panel con CSS (`.gu-panel{bottom:…}`) para que no tape algo suyo que haya que poder tocar; aquí, los temporizadores.
- **Navegadores.** Probado en Chromium y en WebKit (Safari), en Mac y en móvil, con `test/salida/guia.mjs`.
  - En macOS 14, el WebKit de Playwright necesita Playwright 1.59. Ruta: `PW_WEBKIT=…/playwright-core/index.mjs node test/salida/guia.mjs <url> webkit`.
