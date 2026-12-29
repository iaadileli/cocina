// Contenido del modo guía de esta web (el motor está en guia.js; el formato, en GUIA.md).
// Selectores comprobados con Playwright en Mac (1440×900) y móvil (390×844). Si cambias la interfaz, corre test/salida/guia.mjs.
export const GUIA_COCINA = {
 "intro": "Te doy la bienvenida a la guía. La web se ha puesto con el fondo negro, como un negativo de foto, para que se note que estás aquí. Todo sigue funcionando igual: toca lo que quieras y te cuento qué es y para qué sirve. Si quieres saber cómo se hace algo, escríbelo aquí y te lo busco.",
 "piezas": {
  "cab.marca": {
   "sel": "#cab .m",
   "ruta": "*",
   "t": "Cocina",
   "txt": "La palabra «Cocina», arriba del todo, te devuelve siempre al principio de la web, que son tus Notas."
  },
  "cab.secciones": {
   "sel": "#cab nav",
   "ruta": "*",
   "t": "Las secciones de arriba",
   "txt": "Las secciones son las partes de la web: Notas, Recetas, Aprender… Cada una guarda un tipo de cosa. La que estás viendo sale subrayada. Dentro de Aprender están Itinerarios, Mis platos, Retos y preguntas, Técnica y Sous vide, y dentro de Mi cocina, Calculadoras y Utensilios: salen en una fila pequeña justo debajo.",
   "haz": "Pruébalo: toca «Recetas» para ir a esa parte."
  },
  "cab.sub": {
   "sel": "#cab .subm",
   "ruta": "*",
   "t": "Lo que hay dentro de esta parte",
   "txt": "Aprender y Mi cocina tienen más de una página. En esta fila pequeña eliges cuál ver: en Aprender, Itinerarios, Mis platos, Retos y preguntas, Técnica o Sous vide; en Mi cocina, tu cocina, Calculadoras o Utensilios."
  },
  "cab.s-notas": {
   "sel": "#cab nav a[href='#/notas']",
   "ruta": "*",
   "t": "Notas",
   "txt": "Tus **lienzos**: hojas en blanco sin bordes donde apuntar, dibujar y pegar fotos, audios o iconos, como un cuaderno de cocina."
  },
  "cab.s-recetas": {
   "sel": "#cab nav a[href='#/recetas']",
   "ruta": "*",
   "t": "Recetas",
   "txt": "Aquí están todas las recetas, ordenadas de la A a la Z. Puedes filtrarlas para ver solo las que te interesan."
  },
  "cab.s-aprender": {
   "sel": "#cab nav a[href='#/aprender']",
   "ruta": "*",
   "t": "Aprender",
   "txt": "Los platos que quieres que te salgan mejor, con lo que vas apuntando de cada intento. También hay **itinerarios**: caminos por etapas para aprender una cocina, con prácticas ordenadas de lo básico a lo más fino."
  },
  "cab.s-tecnica": {
   "sel": "#cab a[href='#/tecnica']",
   "ruta": "*",
   "t": "Técnica",
   "txt": "Las técnicas de cocina explicadas una a una: qué son, cómo se hacen y con qué receta de la web puedes practicarlas."
  },
  "cab.s-vacio": {
   "sel": "#cab a[href='#/vacio']",
   "ruta": "*",
   "t": "Sous vide",
   "txt": "El **sous vide** es cocinar al vacío, en bolsa dentro de agua a temperatura exacta. Aquí tienes una tabla con la temperatura y el tiempo de cada alimento, y de dónde sale cada dato."
  },
  "cab.s-calc": {
   "sel": "#cab a[href='#/calc']",
   "ruta": "*",
   "t": "Calculadoras",
   "txt": "Una **calculadora** es una cuenta de cocina ya hecha: pones tus cantidades y te da el resultado. Hay para sal, salmueras, masas, moldes, cambiar de medida y cuánto pasteurizar, es decir, cuánto tiempo hace falta para que sea seguro comerlo."
  },
  "cab.s-compra": {
   "sel": "#cab nav a[href='#/compra']",
   "ruta": "*",
   "t": "Comidas",
   "txt": "Para preparar una comida de varios platos. Eliges los platos y la web te hace sola la lista de la compra y el plan del día."
  },
  "cab.s-cocina": {
   "sel": "#cab nav a[href='#/cocina']",
   "ruta": "*",
   "t": "Mi cocina",
   "txt": "Lo que pasa en tu cocina: los **fermentos** que tienes en marcha (cosas que reposan días, como un encurtido) con avisos, lo que tienes en la despensa y fichas de tus utensilios."
  },
  "cab.buscar": {
   "sel": "#q",
   "ruta": "*",
   "t": "Buscar",
   "txt": "Escribe lo que buscas y te lo encuentra en toda la web. Si escribes un tiempo, como «10 min», te ofrece poner un temporizador. En el ordenador también se abre con la tecla ⌘ (la de «cmd» del Mac) y la K a la vez, o con la tecla «/».",
   "haz": "Pruébalo: tócalo y escribe «curry»."
  },
  "cab.nube": {
   "sel": "#nube .nube-b",
   "ruta": "*",
   "t": "Tu cuenta",
   "txt": "Si entras con tu cuenta de Google, tus notas, comidas, favoritas, fotos y lo que apuntas en Aprender y Mi cocina se ven igual en todos tus aparatos. Si no, se queda solo en este navegador (el programa con el que abres la web, como Safari o Chrome)."
  },
  "global.aviso": {
   "sel": "#aviso:not([hidden])",
   "ruta": "*",
   "t": "Hoy toca",
   "txt": "Este aviso te recuerda lo que hoy tienes que hacer con tus fermentos en marcha. Sale arriba en todas las páginas, menos en Mi cocina."
  },
  "global.aviso-hecho": {
   "sel": "#aviso [data-hecho]",
   "ruta": "*",
   "t": "Hecho",
   "txt": "Púlsalo cuando ya hayas hecho ese paso del fermento: queda apuntado y el aviso desaparece."
  },
  "reloj.caja": {
   "sel": "#relojes .rlj",
   "ruta": "*",
   "t": "Temporizador",
   "txt": "Una cuenta atrás que se queda abajo a la derecha, vayas a la página que vayas, aunque vuelvas a cargar la web. Puedes tener varios a la vez; cuando acaba, pita y parpadea."
  },
  "reloj.mas": {
   "sel": "#relojes [data-rmas]",
   "ruta": "*",
   "t": "Un minuto más",
   "txt": "Le suma un minuto a ese temporizador, por si a lo que tienes al fuego le falta un poco."
  },
  "reloj.pausa": {
   "sel": "#relojes [data-rpausa]",
   "ruta": "*",
   "t": "Pausa",
   "txt": "Detiene la cuenta atrás. Púlsalo otra vez y sigue donde la dejaste."
  },
  "reloj.quitar": {
   "sel": "#relojes [data-rfuera]",
   "ruta": "*",
   "t": "Quitar",
   "txt": "Quita el temporizador. Cuando suena, vuelve a pitar cada 10 segundos durante un minuto, o hasta que lo quites con este botón."
  },
  "paleta.caja": {
   "sel": "#paleta .pal",
   "ruta": "*",
   "t": "Buscador",
   "txt": "Escribe lo que buscas y toca un resultado para ir allí. Con el teclado del ordenador: las flechas para moverte, Intro para abrir y Esc para cerrar."
  },
  "paleta.campo": {
   "sel": "#paleta input",
   "ruta": "*",
   "t": "Qué buscas",
   "txt": "Escribe un nombre, un país, un ingrediente o un tipo de plato. Si pones «10 min», te ofrece un temporizador. Con una palabra, te deja ver las recetas que la llevan en el título o añadirla a tu despensa.",
   "haz": "Pruébalo: escribe «10 min»."
  },
  "paleta.extra": {
   "sel": "#paleta li [data-extra]",
   "ruta": "*",
   "t": "+ A la comida",
   "txt": "Mete esa receta en la comida que tengas abierta en Comidas y te lleva allí. En el ordenador también puedes pulsar ⌘ e Intro a la vez."
  },
  "notas.lienzos": {
   "sel": "#lz",
   "ruta": "notas",
   "t": "La lista de tus lienzos",
   "txt": "Un **lienzo** es una hoja en blanco sin bordes para apuntar, dibujar y pegar cosas. Aquí tienes todos los tuyos: toca uno para abrirlo. En el móvil salen arriba, uno al lado de otro.",
   "haz": "Pruébalo: toca «Ideas sueltas»."
  },
  "notas.lienzo-actual": {
   "sel": "#lz a[aria-current='true']",
   "ruta": "notas",
   "t": "El lienzo que tienes abierto",
   "txt": "Sale marcado en la lista para que sepas en qué hoja estás."
  },
  "notas.borrar": {
   "sel": "#lz .bz",
   "ruta": "notas",
   "t": "Borrar este lienzo",
   "txt": "Tira el lienzo entero, con todo lo que tenga dentro. Antes te pregunta en esa misma línea: no se borra nada hasta que lo confirmas."
  },
  "notas.nuevo": {
   "sel": "#nuevo",
   "ruta": "notas",
   "t": "+ Lienzo nuevo",
   "txt": "Te da una hoja en blanco nueva y te la abre para que empieces a apuntar.",
   "haz": "Pruébalo: toca «+ Lienzo nuevo»."
  },
  "notas.lienzo": {
   "sel": ".pane.activo, .pane",
   "ruta": "notas",
   "t": "El lienzo",
   "txt": "Es la hoja donde apuntas y dibujas; el fondo lleva puntitos para guiarte. Arrastra para moverte por ella; para acercarte, gira la rueda del ratón con ⌘ pulsada (Ctrl en Windows). En el ordenador ves dos lienzos a la vez.",
   "txtMovil": "Es el lienzo, la hoja donde apuntas y dibujas. Arrastra con el dedo para moverte y pellizca con dos dedos para acercarte o alejarte."
  },
  "notas.nombre": {
   "sel": ".pane.activo .nombre, .pane .nombre",
   "ruta": "notas",
   "t": "El nombre del lienzo",
   "txt": "Toca el nombre y escribe el que quieras, por ejemplo «Comida del sábado». Se guarda solo, sin darle a nada."
  },
  "notas.herramientas": {
   "sel": "#barra-l, .nts .herr",
   "ruta": "notas",
   "t": "Las herramientas",
   "txt": "Eliges qué hace tu dedo o tu ratón sobre la hoja: mover, elegir cosas, dibujar, borrar, escribir… La que estás usando sale marcada. En el ordenador, cada una se elige también con una tecla."
  },
  "notas.mover": {
   "sel": "[data-h='mover']",
   "ruta": "notas",
   "t": "Mover",
   "txt": "Con esta elegida, arrastras para pasearte por la hoja, y si tocas algo, lo cambias de sitio. Si tienes varias cosas elegidas, basta con pinchar dentro de su recuadro y arrastrar: se mueven todas."
  },
  "notas.selec": {
   "sel": "[data-h='selec']",
   "ruta": "notas",
   "t": "Seleccionar",
   "txt": "Toca algo para elegirlo, o arrastra un recuadro alrededor para coger varias cosas a la vez. Encima te sale un menú negro con lo que puedes hacer con ellas. Para moverlas no hace falta cambiar de herramienta: pincha dentro del recuadro y arrastra. Un clic dentro, sin arrastrar, las suelta."
  },
  "notas.lapiz": {
   "sel": "[data-h='lapiz']",
   "ruta": "notas",
   "t": "Lápiz",
   "txt": "Para dibujar a mano, como con un boli, en el color que tengas elegido.",
   "haz": "Pruébalo: toca «Lápiz» y dibuja algo en la hoja."
  },
  "notas.resaltar": {
   "sel": "[data-h='resaltar']",
   "ruta": "notas",
   "t": "Resaltador",
   "txt": "Como un rotulador fosforito: hace un trazo gordo y transparente que queda por debajo de lo demás, para subrayar lo importante."
  },
  "notas.goma": {
   "sel": "[data-h='borrar']",
   "ruta": "notas",
   "t": "Goma",
   "txt": "Si borras un dibujo, solo quita el trozo que tocas. Los textos, notas, iconos, fotos y audios se van enteros de una vez."
  },
  "notas.texto": {
   "sel": "[data-h='texto']",
   "ruta": "notas",
   "t": "Texto",
   "txt": "Toca en cualquier sitio de la hoja y escribe lo que quieras."
  },
  "notas.nota": {
   "sel": "[data-h='nota']",
   "ruta": "notas",
   "t": "Nota",
   "txt": "Pega un pósit de color donde toques, para escribir dentro, como en la puerta de la nevera."
  },
  "notas.formas": {
   "sel": "[data-h='forma'], .pop [data-forma='rect']",
   "ruta": "notas",
   "t": "Formas",
   "txt": "Para dibujar un rectángulo, un óvalo o una flecha: arrastra sobre la hoja. Si mantienes pulsada la tecla de mayúsculas (⇧), sale un cuadrado, un círculo o una flecha bien recta, tumbada o en diagonal."
  },
  "notas.conector": {
   "sel": "[data-h='conector']",
   "ruta": "notas",
   "t": "Conector",
   "txt": "Una flecha que une dos cosas de la hoja y las sigue si las mueves, por ejemplo de un ingrediente a su receta. Arrastra de una cosa a la otra."
  },
  "notas.colores": {
   "sel": ".herr [data-h='color'], #barra-l .lcol",
   "ruta": "notas",
   "t": "Color",
   "txt": "El color de lo próximo que dibujes o escribas: lápiz, resaltador, texto, formas, conectores e iconos. Lo que ya está puesto no cambia: para eso, tócalo y usa el color de su menú negro.",
   "con": "#barra-l .lcol"
  },
  "notas.audio": {
   "sel": "[data-h='audio']",
   "ruta": "notas",
   "t": "Audio",
   "txt": "Graba una nota de voz de hasta 10 minutos y, si tu móvil u ordenador lo permite, la convierte en texto. Tócalo otra vez para dejar de grabar."
  },
  "notas.foto": {
   "sel": "[data-h='foto']",
   "ruta": "notas",
   "t": "Foto",
   "txt": "Pone en el centro de lo que estás viendo una foto de tu móvil u ordenador, o una que hagas en ese momento con la cámara."
  },
  "notas.iconos": {
   "sel": "#iconos-l, [data-h='iconos']",
   "ruta": "notas",
   "t": "Iconos",
   "txt": "Los **iconos** son más de 500 dibujitos para decorar o explicar tus notas: uno por cada receta de la web y, además, ingredientes y utensilios. Toca uno y aparece en el centro de lo que ves; en el ordenador también puedes arrastrarlo al lienzo.",
   "haz": "Pruébalo: busca «ajo» y toca el icono.",
   "con": ".pnl-ic"
  },
  "notas.iconos-buscar": {
   "sel": ".pnl-ic input",
   "ruta": "notas",
   "t": "Buscar un icono",
   "txt": "Escribe lo que buscas (ajo, palillos, gamba…) y te salen los iconos que encajan."
  },
  "notas.iconos-estilo": {
   "sel": ".pnl-ic .estilo",
   "ruta": "notas",
   "t": "Dibujo o color",
   "txt": "Cambia cómo se ven todos los iconos: solo con línea, en el color que tengas elegido, o a todo color."
  },
  "notas.iconos-texto": {
   "sel": ".pnl-ic .contxt",
   "ruta": "notas",
   "t": "Con texto",
   "txt": "Si lo marcas, cada icono que pongas llega con su nombre escrito a su derecha, en una caja de texto que puedes cambiar o borrar. El texto sale con el tamaño y el color del que ya tengas en el lienzo; si hay varios, con el tamaño que más uses y en negro. Quedan elegidos los dos, así que los mueves juntos."
  },
  "notas.atajos": {
   "sel": ".atajos",
   "ruta": "notas",
   "t": "Atajos de teclado",
   "txt": "La lista de teclas que hacen lo mismo que los botones, para ir más rápido con el teclado: **V** mover, **S** seleccionar, **T** texto… Ábrela cuando la necesites y vuelve a plegarla."
  },
  "notas.iconos-cats": {
   "sel": ".pnl-ic .cats select",
   "ruta": "notas",
   "t": "Tipos de icono",
   "txt": "Para ver solo un grupo de iconos: verduras, pescados, utensilios… El primero, **Recetas**, tiene un dibujo por cada receta de la web."
  },
  "notas.deshacer": {
   "sel": "[data-h='deshacer']",
   "ruta": "notas",
   "t": "Deshacer",
   "txt": "Quita lo último que hiciste en el lienzo en el que estás. En el ordenador, también con ⌘ y la tecla Z."
  },
  "notas.uno": {
   "sel": "[data-h='uno'], [data-h='dos']",
   "ruta": "notas",
   "t": "Uno o dos lienzos",
   "txt": "Para ver un solo lienzo o dos, uno al lado del otro. En el ordenador, con dos abiertos puedes copiar algo de uno (⌘ y C) y pegarlo en el otro (⌘ y V)."
  },
  "notas.mas": {
   "sel": "[data-h='mas']",
   "ruta": "notas",
   "t": "Más herramientas",
   "txt": "En el móvil no cabe todo abajo. Aquí está lo que falta: el Resaltador (como un fosforito), la Nota (un pósit), el Conector (flechas que unen cosas), las Formas, la Foto y ver uno o dos lienzos."
  },
  "notas.zoom": {
   "sel": ".pane.activo .zoom, .pane .zoom",
   "ruta": "notas",
   "t": "Los botones para moverte por la hoja",
   "txt": "Sirven para acercarte y alejarte, ver el lienzo entero de golpe, sacar un mapa pequeño de la hoja o guardar un sitio para volver a él."
  },
  "notas.marcador": {
   "sel": ".pane.activo [data-z='escenas'], .pane [data-z='escenas']",
   "ruta": "notas",
   "t": "Vistas guardadas",
   "txt": "Guarda con un nombre el trozo del lienzo que estás viendo, tan cerca o tan lejos como lo ves, para volver ahí de un toque. Como un marcapáginas."
  },
  "notas.alejar": {
   "sel": ".pane.activo [data-z='menos'], .pane [data-z='menos']",
   "ruta": "notas",
   "t": "Alejar",
   "txt": "Te aleja de la hoja para ver más cosas de una vez."
  },
  "notas.porcentaje": {
   "sel": ".pane.activo .zoom span, .pane .zoom span",
   "ruta": "notas",
   "t": "Lo cerca que estás",
   "txt": "El número dice cuánto te has acercado a la hoja. Tócalo para volver al tamaño normal (100 %)."
  },
  "notas.acercar": {
   "sel": ".pane.activo [data-z='mas'], .pane [data-z='mas']",
   "ruta": "notas",
   "t": "Acercar",
   "txt": "Te acerca a la hoja. Puedes acercarte mucho, para escribir en pequeño."
  },
  "notas.vertodo": {
   "sel": ".pane.activo [data-z='encajar'], .pane [data-z='encajar']",
   "ruta": "notas",
   "t": "Ver todo",
   "txt": "Coloca la vista para que te quepa en la pantalla todo lo que hay en el lienzo. No pone la web a pantalla completa."
  },
  "notas.minimapa": {
   "sel": ".pane.activo [data-z='mapa'], .pane [data-z='mapa']",
   "ruta": "notas",
   "t": "Minimapa",
   "txt": "Saca o esconde un mapa pequeño de toda la hoja. Toca o arrastra en el mapa para ir a otra parte."
  },
  "notas.mapa": {
   "sel": ".pane .mapa:not([hidden])",
   "ruta": "notas",
   "t": "El mapa pequeño",
   "txt": "Es todo el lienzo en pequeño. El recuadro marca el trozo que estás viendo ahora."
  },
  "notas.flecha": {
   "sel": ".pane .flecha",
   "ruta": "notas",
   "t": "Hay algo por aquí",
   "txt": "Esta flecha te avisa de que hay cosas fuera de la pantalla en esa dirección. Tócala y te lleva hasta ellas."
  },
  "notas.msel": {
   "sel": ".pane .msel",
   "ruta": "notas",
   "t": "El menú de lo que has elegido",
   "txt": "Lo que puedes hacer con lo que tienes elegido: duplicarlo, ponerlo encima o debajo de lo demás, agrandarlo o achicarlo, cambiarle el color, dejarlo fijo para no moverlo sin querer o borrarlo."
  },
  "recetas.letras": {
   "sel": ".letras",
   "ruta": "recetas",
   "t": "Las letras",
   "txt": "Toca una letra para ir a las recetas que empiezan por ella, como en una agenda. Las que salen en gris no tienen ninguna."
  },
  "recetas.contador": {
   "sel": ".letras > span",
   "ruta": "recetas",
   "t": "Cuántas recetas salen",
   "txt": "Te dice cuántas recetas quedan con lo que has elegido para filtrar."
  },
  "recetas.indice": {
   "sel": ".indice",
   "ruta": "recetas",
   "t": "La lista de recetas",
   "txt": "Todas las recetas por orden alfabético, con su país. Las que tienes como favoritas llevan una ★. Toca una para abrirla."
  },
  "recetas.fila": {
   "sel": ".indice li a",
   "ruta": "recetas",
   "t": "Una receta",
   "txt": "Tócala para abrirla y ver la receta entera.",
   "haz": "Pruébalo: abre la primera."
  },
  "recetas.filtros": {
   "sel": "#filtros",
   "ruta": "recetas",
   "t": "Filtrar recetas",
   "txt": "Tarjetas para quedarte solo con lo que te apetece: de dónde es, qué tipo de plato, qué lleva y cómo se hace. Si eliges varias, salen las recetas que cumplen todas. En el móvil, cada fila se desliza de lado."
  },
  "recetas.filtro": {
   "sel": "#filtros .fz",
   "ruta": "recetas",
   "t": "Una tarjeta de filtro",
   "txt": "Cada una dice cuántas recetas quedarían si la eliges. Tócala para elegirla y otra vez para quitarla.",
   "haz": "Pruébalo: toca «Tailandia»."
  },
  "recetas.quitar": {
   "sel": "[data-fz-limpiar]",
   "ruta": "recetas",
   "t": "Quitar filtros",
   "txt": "Quita de golpe todo lo que habías elegido para filtrar y vuelven a salir todas las recetas."
  },
  "recetas.busqueda": {
   "sel": ".qchip",
   "ruta": "recetas",
   "t": "Lo que has buscado",
   "txt": "La lista solo enseña las recetas que llevan esa palabra en el nombre. Toca la ✕ para quitar la búsqueda y verlas todas."
  },
  "receta.volver": {
   "sel": ".rec .meta a[href='#/recetas']",
   "ruta": "receta",
   "t": "Volver",
   "txt": "Te devuelve a la lista de todas las recetas, para elegir otra."
  },
  "receta.titulo": {
   "sel": ".rec h1",
   "ruta": "receta",
   "t": "El nombre del plato",
   "txt": "Cómo se llama el plato. Al lado (en el móvil, encima) verás de qué país es y para cuántos sale la receta."
  },
  "receta.cocinar": {
   "sel": "[data-cocinar]",
   "ruta": "receta",
   "t": "Cocinar paso a paso",
   "txt": "Pone la receta en grande, ocupando toda la pantalla, y te enseña un paso cada vez. La pantalla no se apaga mientras cocinas y, si tu móvil u ordenador lo permite, te lee los pasos en voz alta.",
   "haz": "Pruébalo: toca «Cocinar paso a paso»."
  },
  "receta.favorita": {
   "sel": "[data-fav]",
   "ruta": "receta",
   "t": "Favorita",
   "txt": "Toca para guardar esta receta entre tus **favoritas**. Desde entonces lleva una ★ en la lista de recetas y al buscar, y te sale con las demás al elegir la tarjeta «Favoritas»."
  },
  "receta.cena": {
   "sel": "[data-acompra]",
   "ruta": "receta",
   "t": "Añadir a la comida",
   "txt": "Mete este plato en la comida que tengas abierta en Comidas, y así sus ingredientes van a tu lista de la compra. Si ya estaba en esa comida, el botón te lleva a ella. Las comidas que ya marcaste como hechas no cuentan: si no hay ninguna abierta, crea una nueva."
  },
  "receta.comida-sel": {
   "sel": ".ac-sel",
   "ruta": "receta",
   "t": "A qué comida va",
   "txt": "Sale cuando tienes más de una comida pendiente: elige aquí a cuál quieres añadir el plato. Si solo tienes una, no aparece, porque no hay nada que elegir."
  },
  "receta.pieza": {
   "sel": ".pieza",
   "ruta": "receta",
   "t": "Ajustar a lo que pesa mi pieza",
   "txt": "Si tu pieza no pesa lo que dice la receta, elige el ingrediente, escribe cuánto tienes y toca «Ajustar»: todas las cantidades cambian en la misma proporción. Los tiempos de cocción no cambian en proporción, así que vigila el punto. «Quitar» vuelve a la receta original."
  },
  "receta.imprimir": {
   "sel": ".rec [data-imprimir]",
   "ruta": "receta",
   "t": "Imprimir",
   "txt": "Abre la ventana de imprimir del navegador con la receta limpia, sin menús ni botones. Desde ahí también puedes guardarla en PDF."
  },
  "receta.maneras": {
   "sel": ".vars",
   "ruta": "receta",
   "t": "Manera",
   "txt": "Algunas recetas se pueden hacer de dos maneras (las cigalas, **por la carne** o **por el caparazón**). Es la misma receta: eliges aquí y cambian los ingredientes, los pasos y la lista de la compra. Se queda como la dejes."
  },
  "receta.fuente": {
   "sel": ".rec .fuente",
   "ruta": "receta",
   "t": "Fuente",
   "txt": "De qué libro o de qué organismo sale la receta. Va aquí, al pie, y no en medio del texto."
  },
  "receta.bitacora": {
   "sel": ".bita",
   "ruta": "receta",
   "t": "Tu bitácora de esta receta",
   "txt": "Cada vez que la has hecho: el día, en qué comida, qué tal salió, lo que apuntaste para la próxima y tus fotos. Sale sola de las comidas que marcas como hechas y de los intentos de Aprender. Debajo, plegado, lo que apuntaste con otras recetas de la misma familia, por si te sirve aquí."
  },
  "receta.aprender": {
   "sel": "[data-aaprender]",
   "ruta": "receta",
   "t": "Quiero aprenderla",
   "txt": "Apunta este plato en Aprender, la parte de la web donde vas anotando cada vez que lo intentas y qué nota le pones, para ver cómo mejoras."
  },
  "receta.enmarcha": {
   "sel": "[data-enmarcha], .acc-r .bt-a",
   "ruta": "receta",
   "t": "Ponerla en marcha",
   "txt": "Sale en las recetas que tardan días u horas largas, como un fermento o un curado. Al tocarlo, la receta pasa a Mi cocina, que lleva la cuenta de los días y te avisa de lo que toca. Si ya está en marcha, el botón te lleva a verla."
  },
  "receta.intro": {
   "sel": ".rec .intro",
   "ruta": "receta",
   "t": "Qué es este plato",
   "txt": "Unas líneas para presentarte el plato y contarte de dónde sale la receta."
  },
  "receta.para": {
   "sel": "#ing .pers",
   "ruta": "receta",
   "t": "Para cuántos",
   "txt": "Cambia para cuántas personas (o cuántas tandas) cocinas y todas las cantidades se ajustan solas. Lo que no lleva cantidad se pone a ojo.",
   "haz": "Pruébalo: toca «+»."
  },
  "receta.ingredientes": {
   "sel": "#ing ul",
   "ruta": "receta",
   "t": "Ingredientes",
   "txt": "Todo lo que lleva el plato. Las cantidades van en gramos y mililitros siempre que se puede, para que lo peses y no tengas que adivinar."
  },
  "receta.ingrediente": {
   "sel": "#ing li[data-ingk]",
   "ruta": "receta",
   "t": "Tachar un ingrediente",
   "txt": "Toca un ingrediente para tacharlo cuando ya lo tengas pesado o preparado. Las tachaduras solo duran mientras tengas abierta esta página.",
   "haz": "Pruébalo: toca el primero."
  },
  "receta.saber": {
   "sel": ".saber",
   "ruta": "receta",
   "t": "La historia del plato",
   "txt": "De dónde viene el plato y en qué se parece o se diferencia esta receta de la de toda la vida. Toca cada título para abrirlo o cerrarlo."
  },
  "receta.pasos": {
   "sel": ".pas ol",
   "ruta": "receta",
   "t": "Elaboración",
   "txt": "Cómo se hace: los pasos, uno detrás de otro, en el orden en que los tienes que seguir."
  },
  "receta.paso": {
   "sel": "li[data-pasoh]",
   "ruta": "receta",
   "t": "Tachar un paso",
   "txt": "Toca un paso para tacharlo cuando lo termines, y así no pierdes el hilo. Las tachaduras solo duran mientras tengas abierta esta página."
  },
  "receta.tiempo": {
   "sel": ".pas button.tmp",
   "ruta": "receta",
   "t": "Un tiempo de cocción",
   "txt": "Cada tiempo que va dentro de un recuadro es un **temporizador**: tócalo y empieza a contar. Lo verás abajo a la derecha y sigue contando aunque te vayas a otra parte de la web.",
   "haz": "Pruébalo: toca uno."
  },
  "receta.claves": {
   "sel": ".claves",
   "ruta": "receta",
   "t": "Claves",
   "txt": "Los trucos que hacen que el plato salga bien y los avisos para cocinarlo sin peligro."
  },
  "receta.notas": {
   "sel": "[data-mnota]",
   "ruta": "receta",
   "t": "Tus notas",
   "txt": "Un hueco para escribir lo que cambiarías la próxima vez. Se guarda solo, sin darle a nada, y luego puedes ver todas las recetas que tienen nota tuya eligiendo «Con nota tuya»."
  },
  "receta.ultima": {
   "sel": ".ultima",
   "ruta": "receta",
   "t": "La última vez",
   "txt": "Te recuerda cuándo hiciste este plato, en qué comida, para cuántos y qué tal salió. Lo saca de las comidas que marcaste como hechas."
  },
  "ck.panel": {
   "sel": "#cocinar",
   "ruta": "cocinar",
   "t": "Modo cocinar",
   "txt": "La receta a pantalla completa, un paso cada vez y en letras grandes, y la pantalla no se apaga mientras cocinas. Para cambiar de paso puedes deslizar el dedo o, en el ordenador, usar las flechas."
  },
  "ck.paso": {
   "sel": "#cocinar .ck-p",
   "ruta": "cocinar",
   "t": "El paso que toca",
   "txt": "Lo que tienes que hacer ahora, con su número. Desliza el dedo a izquierda o derecha para ir al paso anterior o al siguiente."
  },
  "ck.siguiente": {
   "sel": "#cocinar .ck-b .sig",
   "ruta": "cocinar",
   "t": "Siguiente",
   "txt": "Pasa al paso siguiente. En el último pone «¡Hecho!»: al tocarlo se cierra el modo cocinar y vuelves a la receta. En una comida, si quedan platos, pone «Siguiente plato →».",
   "haz": "Pruébalo: toca «Siguiente» y mira cómo cambia el paso."
  },
  "ck.anterior": {
   "sel": "#cocinar [data-ckpaso='-1']",
   "ruta": "cocinar",
   "t": "← Anterior",
   "txt": "Vuelve al paso de antes, por si quieres releerlo. En el primer paso sale apagado porque no hay nada antes."
  },
  "ck.barra": {
   "sel": "#cocinar .ck-barra",
   "ruta": "cocinar",
   "t": "Por dónde vas",
   "txt": "Cada rayita es un paso de la receta: ves los que ya has hecho, el que toca ahora y los que faltan. Toca una rayita para saltar a ese paso."
  },
  "ck.ingredientes": {
   "sel": "#cocinar .ck-ing summary",
   "ruta": "cocinar",
   "t": "Ingredientes",
   "txt": "Los ingredientes de la receta, con las cantidades que pusiste en «Para cuántos». Ojo: si cocinas una comida entera, aquí no se ajustan a los comensales de esa comida. Toca un ingrediente para tacharlo cuando lo uses."
  },
  "ck.tmp": {
   "sel": "#cocinar .ck-tmp",
   "ruta": "cocinar",
   "t": "Temporizador",
   "txt": "Pone en marcha un temporizador con el tiempo que pide este paso, para que no tengas que mirar el reloj."
  },
  "ck.voz": {
   "sel": "#cocinar [data-ckvoz]",
   "ruta": "cocinar",
   "t": "Voz",
   "txt": "La web te lee cada paso en voz alta y te escucha: dile «siguiente», «atrás», «repite», «ingredientes» o «temporizador 5 minutos». Solo sale si tu móvil u ordenador lo permite, y te pide permiso para usar el micrófono."
  },
  "ck.vozsel": {
   "sel": "#cocinar [data-ckvozsel]",
   "ruta": "cocinar",
   "t": "Elegir voz",
   "txt": "Cambia la voz que te lee los pasos. Al elegir una, dice una frase para que la oigas. Se acuerda de tu elección para la próxima vez."
  },
  "ck.cerrar": {
   "sel": "#cocinar .ck-der [data-ckfuera]",
   "ruta": "cocinar",
   "t": "Cerrar ✕",
   "txt": "Sales del modo cocinar (la receta a pantalla completa) y vuelves a donde estabas. En el ordenador también puedes pulsar la tecla Esc."
  },
  "ck.platos": {
   "sel": "#cocinar .ck-tabs",
   "ruta": "cocinar",
   "t": "Los platos de la comida",
   "txt": "Cuando cocinas una comida entera, arriba sale un botón por plato para pasar de uno a otro. Al terminar un plato, «Siguiente plato» te lleva al que falta."
  },
  "ap.pestanas": {
   "sel": "#cab .subm",
   "ruta": "*",
   "t": "Las páginas de Aprender",
   "txt": "Aprender tiene cinco páginas, todas en esta fila. En «Itinerarios» sigues caminos por etapas para aprender una cocina. En «Mis platos» practicas platos sueltos y apuntas cada intento. «Retos y preguntas» guarda tus retos, tus dudas y tu glosario. Y «Técnica» y «Sous vide» son para consultar."
  },
  "ap.anadir": {
   "sel": "[data-pick='aprender'] input",
   "ruta": "aprender",
   "t": "Quiero aprender…",
   "txt": "Escribe aquí el plato que quieres que te salga bien y elígelo de la lista que aparece. Si la web no tiene su receta, se apunta igual, solo con el nombre."
  },
  "ap.practicando": {
   "sel": "h3.est",
   "ruta": "aprender",
   "t": "Practicando",
   "txt": "Los platos que ya has intentado al menos una vez. Al principio hay unos de ejemplo para que veas cómo queda: puedes borrarlos o cambiarlos."
  },
  "ap.receta": {
   "sel": "section.ap .ver .tj",
   "ruta": "aprender",
   "t": "Su receta",
   "txt": "Te lleva a la receta de este plato, si está en la web."
  },
  "ap.intentos": {
   "sel": "section.ap .ints",
   "ruta": "aprender",
   "t": "Tus intentos",
   "txt": "Cada vez que haces el plato queda aquí: el día, la nota que te pones del 1 al 5 y qué cambiaste. Mirándolos de un vistazo ves si vas mejorando."
  },
  "ap.apuntar": {
   "sel": "section.ap [data-apint]",
   "ruta": "aprender",
   "t": "Apuntar intento",
   "txt": "Acabas de hacer el plato: toca aquí y te sale una ficha para apuntar la nota, el día y qué hiciste.",
   "haz": "Pruébalo: toca «+ Apuntar intento»."
  },
  "ap.ya": {
   "sel": "section.ap [data-apya]",
   "ruta": "aprender",
   "t": "Ya me sale",
   "txt": "Cuando el plato ya te sale bien, tócalo y pasa al grupo «Ya me sale». Si quieres seguir practicándolo, lo puedes devolver cuando quieras."
  },
  "ap.quitar": {
   "sel": "section.ap [data-apquitar]",
   "ruta": "aprender",
   "t": "Quitar",
   "txt": "Saca el plato de Aprender junto con todos sus intentos apuntados. Ojo: se quita en el acto, sin preguntarte antes."
  },
  "ap.estrenar": {
   "sel": ".qu",
   "ruta": "aprender",
   "t": "Por estrenar",
   "txt": "Platos que te has apuntado pero todavía no has intentado. En cuanto guardes el primer intento, se mueven a «Practicando»."
  },
  "ap.form": {
   "sel": ".ap-form",
   "ruta": "aprender",
   "t": "Apuntar un intento nuevo",
   "txt": "Ponle una nota del 1 al 5 (sin nota no se puede guardar), elige el día y escribe qué cambiaste esta vez. Al terminar, toca «Guardar intento»."
  },
  "ap.nota": {
   "sel": ".ap-form .ap-n",
   "ruta": "aprender",
   "t": "La nota",
   "txt": "Cómo te ha salido, del 1 (mal) al 5 (perfecto). Hay que elegir una: sin nota, el intento no se guarda."
  },
  "ap.guardar": {
   "sel": "[data-apguardar]",
   "ruta": "aprender",
   "t": "Guardar intento",
   "txt": "Guarda lo que has apuntado y lo añade a la lista de intentos de ese plato."
  },
  "itl.lista": {
   "sel": ".it-lista",
   "ruta": "itinerarios",
   "t": "Itinerarios",
   "txt": "Un **itinerario** es un camino por etapas para aprender una cocina en casa: prácticas ordenadas (técnicas, utensilios y platos), de lo básico y barato a lo más fino."
  },
  "itl.tarjeta": {
   "sel": ".it-tj",
   "ruta": "itinerarios",
   "t": "Un itinerario",
   "txt": "Te dice cuántas etapas y prácticas tiene, cuántas te salen ya y cuál te toca ahora. Tócalo para abrirlo y empezar.",
   "haz": "Pruébalo: abre «Sushi»."
  },
  "it.volver": {
   "sel": ".it .volver",
   "ruta": "itinerario",
   "t": "Volver",
   "txt": "Te devuelve a la lista de itinerarios: los caminos por etapas para aprender una cocina."
  },
  "it.progreso": {
   "sel": ".it-res",
   "ruta": "itinerario",
   "t": "Cómo vas",
   "txt": "Un resumen de tu avance en este itinerario: cuántas prácticas ya te salen y cuántas veces has apuntado una prueba."
  },
  "it.sigue": {
   "sel": ".it-sigue",
   "ruta": "itinerario",
   "t": "Sigue por aquí",
   "txt": "La práctica que te toca: la primera que todavía no has marcado como «Ya me sale». Tócalo y la página baja hasta ella y la abre."
  },
  "it.indice": {
   "sel": ".it-idx",
   "ruta": "itinerario",
   "t": "Las etapas",
   "txt": "El índice del itinerario: cada etapa con las prácticas que ya te salen. La etapa en la que estás va subrayada. Toca una para bajar hasta ella."
  },
  "it.etapa": {
   "sel": ".it-e h2",
   "ruta": "itinerario",
   "t": "Una etapa",
   "txt": "El itinerario se divide en etapas, y cada una reúne varias prácticas. El número de la derecha te dice cuántas de ellas ya te salen."
  },
  "it.objetivo": {
   "sel": ".it-obj",
   "ruta": "itinerario",
   "t": "Al acabar",
   "txt": "Lo que sabrás hacer cuando termines esta etapa."
  },
  "it.practica": {
   "sel": "details.it-p.sig > summary, details.it-p > summary",
   "ruta": "itinerario",
   "t": "Una práctica",
   "txt": "Un ejercicio concreto para hacer en tu cocina: una técnica, un utensilio o un plato. La que te toca ahora aparece ya abierta y con la marca «Ahora». Toca el título de cualquiera para abrirla o cerrarla."
  },
  "it.enlaces": {
   "sel": "details.it-p[open] .fy-ficha",
   "ruta": "itinerario",
   "t": "La ficha",
   "txt": "Los datos de la práctica de un vistazo: lo que cuesta, los tiempos (cada uno es un temporizador: tócalo y empieza a contar) y los enlaces a la receta y a la técnica."
  },
  "it.cabecera": {
   "sel": "details.it-p[open] .fy-cab",
   "ruta": "itinerario",
   "t": "Qué vas a practicar",
   "txt": "En negro, la etapa, el nombre de la práctica y para qué sirve. Si tiene receta, abajo sale su dibujo."
  },
  "it.pasos": {
   "sel": "details.it-p[open] .fy-pasos",
   "ruta": "itinerario",
   "t": "Paso a paso",
   "txt": "Lo que hay que hacer, en pasos cortos y numerados, en el orden de la cocina."
  },
  "it.comprobacion": {
   "sel": "details.it-p[open] .fy-chk",
   "ruta": "itinerario",
   "t": "Comprobación",
   "txt": "En qué fijarte para saber si ha salido bien. Repásalo antes de apuntar la prueba."
  },
  "it.linea": {
   "sel": "details.it-p[open] .fy-linea",
   "ruta": "itinerario",
   "t": "En el tiempo",
   "txt": "Qué pasa en cada minuto del asado, según lo midió el libro: cuándo gotea, cuándo se da la vuelta y cuándo sale. En casa es una referencia: manda el color."
  },
  "it.mal": {
   "sel": "details.it-p[open] .fy-mal",
   "ruta": "itinerario",
   "t": "Así no",
   "txt": "Los errores más habituales de esta práctica, para reconocerlos."
  },
  "it.libros": {
   "sel": "details.it-p[open] .fy-nota",
   "ruta": "itinerario",
   "t": "Recuadros",
   "txt": "Aparte de los pasos: lo que dicen otros libros, para comparar, y los avisos de seguridad (en verde)."
  },
  "it.apuntar": {
   "sel": "details.it-p[open] [data-itint]",
   "ruta": "itinerario",
   "t": "Apuntar prueba",
   "txt": "Cuando hagas esta práctica, apunta aquí cómo te ha salido: una nota del 1 al 5, el día y qué hiciste.",
   "haz": "Pruébalo: toca «+ Apuntar prueba»."
  },
  "it.form": {
   "sel": ".it .ap-form",
   "ruta": "itinerario",
   "t": "Apuntar una prueba nueva",
   "txt": "Ponle una nota (sin nota no se puede guardar), elige el día y escribe qué hiciste. Al terminar, toca «Guardar prueba»."
  },
  "it.ya": {
   "sel": "details.it-p[open] [data-itya]",
   "ruta": "itinerario",
   "t": "Ya me sale",
   "txt": "Cuando esta práctica ya te sale bien, tócalo: queda marcada con ✓ y pasa a tocarte la siguiente."
  },
  "it.dibujo": {
   "sel": "details.it-p[open] .it-dib",
   "ruta": "itinerario",
   "t": "Dibujos",
   "txt": "Viñetas paso a paso que te enseñan con dibujos cómo se mueven las manos o qué forma tiene que quedar."
  },
  "it.fuentes": {
   "sel": ".it-e .fu",
   "ruta": "itinerario",
   "t": "Fuentes",
   "txt": "De dónde sale lo que se cuenta en esta etapa, por si quieres leer más."
  },
  "tec.buscar": {
   "sel": "[data-qt]",
   "ruta": "tecnica",
   "t": "Buscar una técnica",
   "txt": "Escribe, por ejemplo, «confitar», y la lista se va quedando al momento con las técnicas que coinciden."
  },
  "tec.niveles": {
   "sel": ".tec-f [data-nivel='']",
   "ruta": "tecnica",
   "t": "Dificultad",
   "txt": "Para ver solo las técnicas básicas, las medias o las avanzadas.",
   "con": ".tec-f [data-nivel]"
  },
  "tec.categoria": {
   "sel": ".tcat h2",
   "ruta": "tecnica",
   "t": "Un grupo de técnicas",
   "txt": "Las técnicas van juntas por familias (cortes, calor seco como asar u hornear, salsas, fermentar…), y al lado pone cuántas hay en cada una."
  },
  "tec.tarjeta": {
   "sel": ".tt",
   "ruta": "tecnica",
   "t": "Una técnica",
   "txt": "Arriba ves lo difícil que es y en cuántas recetas se usa. Tócala para ver cómo se hace paso a paso."
  },
  "ft.volver": {
   "sel": ".rec .meta a[href='#/tecnica']",
   "ruta": "tecnica-ficha",
   "t": "Volver",
   "txt": "Te lleva de vuelta a la lista de todas las técnicas."
  },
  "ft.que": {
   "sel": ".rec .intro",
   "ruta": "tecnica-ficha",
   "t": "Qué es",
   "txt": "Para qué sirve esta técnica y otros nombres con los que la puedes encontrar."
  },
  "ft.practica": {
   "sel": ".rec .ing",
   "ruta": "tecnica-ficha",
   "t": "Practícala con",
   "txt": "Recetas de la web en las que se usa esta técnica, para que la practiques cocinando algo de verdad."
  },
  "ft.quiero": {
   "sel": "[data-tecapr]",
   "ruta": "tecnica-ficha",
   "t": "Quiero practicarla",
   "txt": "La apunta en Aprender, donde puedes ir anotando cómo te sale cada vez que la intentas."
  },
  "ft.como": {
   "sel": ".rec .pas",
   "ruta": "tecnica-ficha",
   "t": "Cómo se hace",
   "txt": "Los pasos de la técnica, uno detrás de otro, en el orden en que se hacen."
  },
  "ft.clave": {
   "sel": ".rec .claves",
   "ruta": "tecnica-ficha",
   "t": "La clave",
   "txt": "El detalle que más importa para que te salga bien. Si te acuerdas de una sola cosa, que sea esta."
  },
  "sv.buscar": {
   "sel": "[data-qv]",
   "ruta": "vacio",
   "t": "Buscar",
   "txt": "Escribe lo que vas a cocinar (lengua, presa, huevo…) y en la tabla solo quedan los alimentos que coinciden.",
   "haz": "Pruébalo: escribe «huevo» y mira qué queda en la tabla."
  },
  "sv.grupos": {
   "sel": ".sv-g",
   "ruta": "vacio",
   "t": "Tipos de alimento",
   "txt": "Botones para ver solo un tipo de alimento: vacuno, cerdo, pescado, huevos… «Todo» vuelve a enseñarlos todos."
  },
  "sv.fila": {
   "sel": "details.svf > summary",
   "ruta": "vacio",
   "t": "Un alimento de la tabla",
   "txt": "Cada línea es un alimento, como una presa o un huevo, con la temperatura del agua y el tiempo que necesita. Tócala para ver sus **puntos**, cómo prepararlo y cómo terminarlo."
  },
  "sv.puntos": {
   "sel": "details.svf[open] .pts",
   "ruta": "vacio",
   "t": "Los puntos de este alimento",
   "txt": "El **punto** es cómo queda hecho. Aquí están las distintas maneras de hacer este alimento (más rosado, más tierno, más rápido…), cada una con la temperatura del agua y el tiempo que necesita."
  },
  "sv.tmp": {
   "sel": "details.svf[open] .tmp",
   "ruta": "vacio",
   "t": "Temporizador",
   "txt": "Pone en marcha un temporizador con el tiempo de ese punto, para que sepas cuándo sacarlo del agua."
  },
  "sv.foto": {
   "sel": "details.svf[open] .svadd",
   "ruta": "vacio",
   "t": "+ Foto",
   "txt": "Haz o elige una foto de cómo te quedó al cortarlo. Se guarda junto a esa temperatura, para comparar la próxima vez que lo cocines."
  },
  "sv.pasteurizar": {
   "sel": ".sv-r a.tj",
   "ruta": "vacio",
   "t": "¿Cuánto para pasteurizar?",
   "txt": "Una calculadora que te dice cuánto tiempo tiene que estar en el agua lo que cocinas para que sea seguro comerlo, según lo grueso que sea y la temperatura del agua."
  },
  "sv.reglas": {
   "sel": "details.regla",
   "ruta": "vacio",
   "t": "Reglas que no se saltan",
   "txt": "Las normas de seguridad para cocinar al vacío sin riesgo. Toca cada una para leerla entera."
  },
  "calc.lista": {
   "sel": ".cnav",
   "ruta": "calc",
   "t": "Qué quieres saber",
   "txt": "Una **calculadora** es una cuenta de cocina ya hecha. Aquí están todas, ordenadas por la pregunta que te resuelven: elige una. En el móvil, desliza la fila de lado para verlas todas."
  },
  "calc.caja": {
   "sel": ".cbox",
   "ruta": "calc",
   "t": "La calculadora",
   "txt": "Aquí haces la cuenta. Cambia cualquier número y la respuesta se vuelve a calcular sola, sin tener que pulsar nada."
  },
  "calc.campo": {
   "sel": ".cbox .cf input",
   "ruta": "calc",
   "t": "Tus cantidades",
   "txt": "Escribe aquí tus números. Los que vienen puestos son solo un ejemplo para que veas cómo funciona."
  },
  "calc.chips": {
   "sel": ".cchips",
   "ruta": "calc",
   "t": "Cantidades típicas",
   "txt": "Botones con las cantidades más habituales: toca uno y se pone solo, sin tener que escribirlo."
  },
  "calc.resultado": {
   "sel": "#cr",
   "ruta": "calc",
   "t": "Respuesta",
   "txt": "El resultado de la cuenta, dicho en una frase."
  },
  "calc.como": {
   "sel": ".cexp",
   "ruta": "calc",
   "t": "Cómo se calcula",
   "txt": "Tócalo para ver la cuenta que se hace por dentro y lo que conviene saber."
  },
  "calc.receta": {
   "sel": "[data-pick='calc'] input",
   "ruta": "calc",
   "t": "Ajustar una receta a lo que tienes",
   "txt": "Elige una receta, luego un ingrediente y cuánto tienes de él. Te dice cuánto tienes que poner de todo lo demás."
  },
  "calc.tmp": {
   "sel": ".cbox .ctmp",
   "ruta": "calc",
   "t": "Temporizador",
   "txt": "Pone una cuenta atrás con el tiempo que te acaba de calcular, para que no tengas que mirar el reloj."
  },
  "cn.cenas": {
   "sel": ".cenas:not(.pasadas)",
   "ruta": "compra",
   "t": "Tus próximas comidas",
   "txt": "Cada botón de esta fila es una comida que tienes planeada. La que estás viendo sale marcada; toca otra para verla. La primera vez hay una de ejemplo para que veas cómo funciona."
  },
  "cn.nueva": {
   "sel": "[data-cnueva]",
   "ruta": "compra",
   "t": "+ Otra comida",
   "txt": "Empieza a planear una comida nueva, todavía sin platos y pensada para 4 personas. Luego cambias el nombre, la fecha y los comensales.",
   "haz": "Pruébalo: toca «+ Otra comida» y verás una comida vacía."
  },
  "cn.nombre": {
   "sel": ".cn-nom",
   "ruta": "compra",
   "t": "El nombre de la comida",
   "txt": "Es el título de la comida, en letras grandes, por ejemplo «Comida del sábado». Tócalo y escribe encima para cambiarlo."
  },
  "cn.fecha": {
   "sel": "[data-cfecha]",
   "ruta": "compra",
   "t": "Fecha y hora",
   "txt": "Pon cuándo es la comida. Con la hora, la web te dice a qué hora tienes que empezar cada plato; con la fecha, puedes apuntarla en el calendario de tu móvil.",
   "con": "[data-chora]"
  },
  "cn.hecha": {
   "sel": "[data-checha]",
   "ruta": "compra",
   "t": "¿Ya la hicisteis?",
   "txt": "Tócalo cuando la comida ya haya pasado. Así puedes apuntar qué tal salió cada plato y si sobró, y la comida pasa a «Bitácoras». Si no tenía fecha, se le pone la de hoy."
  },
  "cn.lienzo": {
   "sel": ".lz-c",
   "ruta": "compra",
   "t": "El lienzo de esta comida",
   "txt": "Crea en Notas un **lienzo** con el nombre de la comida, y dentro la fecha y los platos que lleve, para que apuntes y dibujes lo que quieras sobre ella. Una vez creado, el botón te lleva a él."
  },
  "cn.memo-nota": {
   "sel": ".memo-n",
   "ruta": "compra",
   "t": "Para la próxima",
   "txt": "Sale en cada plato cuando marcas la comida como hecha. Escribe aquí qué cambiarías de **ese plato** la próxima vez. Lo verás en su receta, en «Tu bitácora», cuando vuelvas a abrirla."
  },
  "cn.fotos": {
   "sel": ".memo .svadd, .cf-f",
   "ruta": "compra",
   "t": "Fotos de la comida",
   "txt": "Con «+ Foto» guardas fotos de cada plato o de la mesa. Se hacen más pequeñas para que ocupen poco. Salen en la receta y en la bitácora. Toca una foto para verla grande o borrarla."
  },
  "cn.bitacora": {
   "sel": ".ir-bita",
   "ruta": "compra",
   "t": "Su página en la bitácora",
   "txt": "Abre la página de esta comida en la **bitácora**: lo que apuntaste de cada plato y las fotos en grande. Todas tus comidas hechas están en la pestaña «Bitácoras», arriba, dentro de Comidas: una tarjeta por comida."
  },
  "cn.aporto": {
   "sel": ".aporto",
   "ruta": "compra",
   "t": "Qué haces tú",
   "txt": "Elige si cocinas tú toda la comida, la mitad, un cuarto o si solo llevas un plato. Las cantidades de la compra se ajustan a lo que te toca hacer a ti."
  },
  "cn.comensales": {
   "sel": ".pers.grande",
   "ruta": "compra",
   "t": "Comensales",
   "txt": "Cuántas personas vais a cenar. Toca − o + y la lista de la compra cambia sola con las nuevas cantidades."
  },
  "cn.irlista": {
   "sel": "[data-irlista]",
   "ruta": "compra",
   "t": "Lista de la compra ↓",
   "txt": "Te lleva más abajo, hasta la lista de la compra de esta comida. El número dice cuántas cosas te faltan por comprar."
  },
  "cn.anadir": {
   "sel": "[data-pick='cena'] input",
   "ruta": "compra",
   "t": "Añadir un plato",
   "txt": "Escribe aquí lo que quieres cocinar (curry, tacos, una salsa…) y elige la receta de las que salen. Si no escribes nada, salen primero tus recetas favoritas.",
   "haz": "Pruébalo: escribe «curry» y elige uno de la lista."
  },
  "cn.plato": {
   "sel": "li.pl:not(.otro)",
   "ruta": "compra",
   "t": "Un plato de la comida",
   "txt": "Cada plato que vais a comer esa noche. Toca su nombre para ver la receta, o la × para quitarlo de la comida."
  },
  "cn.partes": {
   "sel": "li.pl .partes",
   "ruta": "compra",
   "t": "Cada uno come",
   "txt": "Cuánto de este plato le toca a cada persona: una ración entera, media, un tercio o un cuarto. Debajo verás cuántas veces tienes que hacer la receta para que llegue para todos."
  },
  "cn.yahecha": {
   "sel": "[data-yahecho]",
   "ruta": "compra",
   "t": "Ya lo tengo hecho",
   "txt": "Tócalo si este plato ya lo tienes hecho, por ejemplo de ayer. Deja de salir en la lista de la compra y en el plan del día."
  },
  "cn.otro": {
   "sel": "details.otro-d > summary",
   "ruta": "compra",
   "t": "+ Un plato que trae otra persona",
   "txt": "Apunta lo que trae otro invitado, como el postre o el vino. Se tiene en cuenta para repartir las raciones, pero no entra en tu lista de la compra."
  },
  "cn.reparto": {
   "sel": ".reparto",
   "ruta": "compra",
   "t": "Cómo se reparten las raciones",
   "txt": "Esta frase te explica cuánto de cada plato le toca a cada persona, según lo que cocines tú y los platos que haya. Puedes cambiarlo plato a plato."
  },
  "cn.plan": {
   "sel": ".plan, .plan-h",
   "ruta": "compra",
   "t": "Plan del día",
   "txt": "Si pones la hora de la comida, aquí ves a qué hora empezar cada plato, según lo que tarda cada paso de la receta. Lo que necesita más de 6 horas sale aparte, en «Antes»."
  },
  "cn.cocinar": {
   "sel": "[data-ccocinar]",
   "ruta": "compra",
   "t": "▶ Cocinar la comida",
   "txt": "Abre el modo cocinar, a pantalla completa y un paso cada vez, con los platos que te quedan por hacer, uno detrás de otro."
  },
  "cn.repetir": {
   "sel": "[data-crepetir]",
   "ruta": "compra",
   "t": "Repetir esta comida",
   "txt": "Hace una copia de esta comida con los mismos platos, para volver a prepararla otro día."
  },
  "cn.calendario": {
   "sel": "[data-cics]",
   "ruta": "compra",
   "t": "Añadir al calendario",
   "txt": "Te descarga la comida para añadirla al calendario de tu móvil u ordenador, con su fecha y su hora. Solo sale si la comida tiene fecha."
  },
  "cn.borrar": {
   "sel": "[data-cborrar]",
   "ruta": "compra",
   "t": "Borrar esta comida",
   "txt": "Borra la comida que estás viendo. Ojo: se borra al momento, sin preguntarte antes."
  },
  "cn.lista": {
   "sel": "#lista-c",
   "ruta": "compra",
   "t": "Lista de la compra",
   "txt": "Todo lo que necesitas para la comida, ya sumado y ordenado por pasillos del súper. Debajo de cada cosa pone para qué plato es. En el móvil la tienes más abajo."
  },
  "cn.articulo": {
   "sel": "#lista-c label.art",
   "ruta": "compra",
   "t": "Lo tengo",
   "txt": "Marca lo que ya tienes en casa. Esa cosa baja al final de su grupo y deja de contar como algo que te falta por comprar."
  },
  "cn.ocultar": {
   "sel": "[data-cocultar]",
   "ruta": "compra",
   "t": "Ocultar lo que ya tengo",
   "txt": "Esconde de la lista todo lo que ya has marcado como que lo tienes, para ver solo lo que te falta."
  },
  "cn.directo": {
   "sel": "[data-cdirecto]",
   "ruta": "compra",
   "t": "Compartir en directo",
   "txt": "Crea una lista de la compra compartida que cambia sola en el móvil de cada uno: si alguien marca algo, los demás lo ven al momento. Para usarla tienes que entrar con tu cuenta de Google."
  },
  "cn.compartir": {
   "sel": "[data-compartir]",
   "ruta": "compra",
   "t": "Enviar como texto",
   "txt": "Manda la lista de la compra como un mensaje de texto, por WhatsApp, por correo o por otra aplicación del móvil."
  },
  "cn.copiar": {
   "sel": "[data-copiar]",
   "ruta": "compra",
   "t": "Copiar como texto",
   "txt": "Sale en los navegadores que no saben enviar. Copia la lista de la compra como texto, para pegarla donde quieras, por ejemplo en una nota."
  },
  "cn.valorar": {
   "sel": ".memo",
   "ruta": "compra",
   "t": "¿Qué tal?",
   "txt": "Cuando la comida ya está hecha, apunta qué tal salió cada plato y si sobró. La próxima vez que pongas ese plato en una comida, la web te lo recuerda."
  },
  "cn.comofue": {
   "sel": ".como-fue",
   "ruta": "compra",
   "t": "Cómo fue",
   "txt": "Un sitio para apuntar quién vino y cualquier cosa que quieras recordar de esa comida."
  },
  "cn.pendiente": {
   "sel": ".valora",
   "ruta": "compra",
   "t": "¿Qué tal fue?",
   "txt": "Aviso de una comida que ya pasó y no has marcado como hecha. «Apuntarlo» la marca como hecha y te lleva a decir qué tal salió."
  },
  "lv.entrar": {
   "sel": ".lv [data-nube='entrar']",
   "ruta": "lista",
   "t": "Entrar con Google",
   "txt": "Esta lista de la compra solo se puede ver si entras con una cuenta de Google. Toca aquí, entra y la lista aparece."
  },
  "lv.enlace": {
   "sel": "[data-lvcompartir]",
   "ruta": "lista",
   "t": "Mandar el enlace",
   "txt": "Manda el enlace de esta lista a quien vaya a comprar contigo. Si lo abre y entra con su cuenta de Google, puede tachar cosas y añadir otras."
  },
  "lv.anadir": {
   "sel": "[data-lvnuevo]",
   "ruta": "lista",
   "t": "Añadir: pan, limas, hielo…",
   "txt": "Escribe aquí algo que quieras comprar y que no venía en los platos de la comida, como pan o hielo."
  },
  "lv.articulo": {
   "sel": ".lv .lista label.art",
   "ruta": "lista",
   "t": "Una cosa de la lista",
   "txt": "Márcala en cuanto la eches al carro. Los demás ven al instante que ya está cogida. Si te quedas sin cobertura, se avisa a los demás cuando vuelvas a tenerla."
  },
  "lv.sync": {
   "sel": "[data-lvsync]",
   "ruta": "lista",
   "t": "Añadir lo que falte de la comida",
   "txt": "Si has cambiado los platos de la comida después de hacer la lista, toca aquí y se añade a la lista lo que ahora falta."
  },
  "lv.despensa": {
   "sel": "[data-lvdesp]",
   "ruta": "lista",
   "t": "Lo comprado, a la despensa",
   "txt": "Al volver de la compra, apunta en tu despensa como «Hay» todo lo que has marcado como comprado."
  },
  "mc.fermentos": {
   "sel": ".mc-f h2",
   "ruta": "cocina",
   "t": "En marcha",
   "txt": "Lo que tienes ahora fermentando, curando o esperando, es decir, reposando horas o días hasta que esté. De cada cosa ves en qué día va y qué toca hacerle."
  },
  "mc.empezar": {
   "sel": ".empezar",
   "ruta": "cocina",
   "t": "Poner en marcha",
   "txt": "Toca lo que vas a empezar. Cada uno trae sus pasos y sus tiempos, y cuando abras la web verás arriba qué te toca hacer ese día. Si lo tuyo no está, escríbelo en «Otra cosa» con los días que dura, o ponlo en marcha desde su receta."
  },
  "mc.desde": {
   "sel": "#f-inicio",
   "ruta": "cocina",
   "t": "Desde",
   "txt": "El día y la hora en que lo empezaste. Si lo empezaste otro día, cámbialo antes de tocar el fermento, y los días se contarán bien."
  },
  "mc.fermento": {
   "sel": ".fer",
   "ruta": "cocina",
   "t": "Algo en marcha",
   "txt": "Una de las cosas que tienes en marcha: desde cuándo está, una barra que muestra cuánto lleva, lo que toca hoy y lo que viene después."
  },
  "mc.hecho": {
   "sel": ".fer [data-hecho]",
   "ruta": "cocina",
   "t": "Hecho",
   "txt": "Púlsalo cuando hayas hecho ese paso, para que quede apuntado."
  },
  "mc.terminar": {
   "sel": "[data-fterminar]",
   "ruta": "cocina",
   "t": "Terminar",
   "txt": "Púlsalo cuando esté listo: lo da por acabado y lo pasa a la lista de «Terminados»."
  },
  "mc.despensa": {
   "sel": ".mc-d h2",
   "ruta": "cocina",
   "t": "Despensa",
   "txt": "Lo que tienes en casa. Lo que marques como «Hay» sale ya marcado en la lista de la compra; lo que esté en «Queda poco» o «Se acabó» te sale en «Reponer», lo que hay que volver a comprar."
  },
  "mc.anadir": {
   "sel": "[data-pick='desp'] input",
   "ruta": "cocina",
   "t": "Añadir a la despensa",
   "txt": "Escribe un ingrediente y elígelo de la lista que sale, o añádelo tal como lo has escrito."
  },
  "mc.sugeridos": {
   "sel": ".sug",
   "ruta": "cocina",
   "t": "Lo más usado",
   "txt": "Los ingredientes que más salen en las recetas de la web. Toca uno y se añade a tu despensa como «Hay».",
   "haz": "Pruébalo: toca «+ Sal»."
  },
  "mc.estado": {
   "sel": "ul.desp .dst",
   "ruta": "cocina",
   "t": "Cuánto te queda",
   "txt": "Elige cómo vas de cada cosa de la despensa: si hay, si queda poco o si se acabó. La × la quita de la despensa."
  },
  "mc.utensilios": {
   "sel": ".mc-u a.tj",
   "ruta": "cocina",
   "t": "Utensilios",
   "txt": "Fichas de tus herramientas de cocina, con cómo usarlas: cuchillos, piedras de afilar, morteros, sartenes de hierro, la brasa…"
  },
  "ut.indice": {
   "sel": ".indice",
   "ruta": "utensilios",
   "t": "La lista de utensilios",
   "txt": "Todos los cacharros y herramientas de cocina por orden alfabético. Toca uno para ver para qué sirve y cómo se usa."
  },
  "ut.ficha": {
   "sel": "#ficha",
   "ruta": "utensilios",
   "t": "Resumen rápido",
   "txt": "En el ordenador, al pasar el ratón por encima de un utensilio, aquí te sale un resumen corto de lo que es."
  },
  "cab.idea": {
   "sel": "[data-idea]",
   "ruta": "*",
   "t": "Idea rápida",
   "txt": "Estés donde estés, tócalo y escribe: una idea, un enlace, algo que has probado. Se guarda como una nota en el lienzo **Ideas sueltas** de Notas, debajo de lo que ya haya. Si ese lienzo no existe, se crea."
  },
  "cu.pestana": {
   "sel": "#cab .subm a[href$='cuaderno']",
   "ruta": "*",
   "t": "Retos y preguntas",
   "txt": "Una página de Aprender: retos pequeños, las preguntas que se te quedan abiertas y tu glosario."
  },
  "cu.retos": {
   "sel": ".q-form:has([data-qrn])",
   "ruta": "cuaderno",
   "t": "Un reto",
   "txt": "Elige cuántas veces, de qué (cualquier receta, una familia como «arroces», una cocina como «Tailandia» o una receta concreta) y, si quieres, una fecha tope. **Cuenta solo**: suma cada comida que marcas como hecha y cada intento que apuntas, desde el día en que creas el reto."
  },
  "cu.preguntas": {
   "sel": ".q-form:has([data-qpt])",
   "ruta": "cuaderno",
   "t": "Una pregunta abierta",
   "txt": "Apunta lo que no entiendes en el momento en que te pasa. Si eliges una receta, la pregunta sale también en esa receta. En su tarjeta vas escribiendo lo que averiguas y la marcas como resuelta cuando lo tengas claro."
  },
  "cu.glosario": {
   "sel": ".q-form:has([data-qgp])",
   "ruta": "cuaderno",
   "t": "Mi glosario",
   "txt": "Las palabras que vas aprendiendo, explicadas con tus palabras. Quedan ordenadas por orden alfabético."
  },
  "cn.carta": {
   "sel": ".bt-carta",
   "ruta": "compra",
   "t": "Carta para la mesa",
   "txt": "Una hoja con el nombre de la comida, la fecha y cada plato con su dibujo, lista para imprimir o guardar en PDF y ponerla en la mesa. Las salsas y las bases van juntas en una línea al final. Dentro de la carta, **toca cualquier nombre para escribirlo a tu manera, o un dibujo para cambiarlo**: solo cambia ahí, la receta sigue llamándose igual. Con la **×** quitas un plato de la carta (por ejemplo el arroz de sushi); en la comida sigue estando y lo puedes volver a poner."
  },
  "cn.asa": {
   "sel": "li.pl [data-asa]",
   "ruta": "compra",
   "t": "Cambiar el orden",
   "txt": "Arrastra un plato por estos puntos para subirlo o bajarlo. Con el teclado, las flechas arriba y abajo. La carta para la mesa sigue ese orden."
  },
  "cn.gente": {
   "sel": ".gente-d",
   "ruta": "compra",
   "t": "Quién viene y qué no come",
   "txt": "Apunta a cada persona con lo que **no come**: toca una de la lista (vegano, vegetariano, lácteos, gluten…) o escribe cualquier ingrediente. Si no pones nombre, queda como «Un invitado». Se guarda para las próximas comidas: solo tienes que tocar su nombre. Si un plato lleva algo de eso, sale un aviso en rojo dentro del plato, y en la lista de la compra, junto a cada cosa que no come. Es una ayuda hecha con los nombres de los ingredientes: con una alergia, lee siempre las etiquetas."
  },
  "mc.copia": {
   "sel": ".mc-copia",
   "ruta": "cocina",
   "t": "Copia de seguridad",
   "txt": "«Descargar copia» guarda en un fichero todo lo tuyo: comidas, bitácora, despensa, Aprender, lienzos, fotos y notas de voz. «Restaurar una copia» lo vuelve a poner en este navegador; antes te dice qué trae el fichero y te avisa de que sustituye lo que hay ahora."
  },
  "cab.guia": {
   "sel": "[data-guia]",
   "ruta": "*",
   "t": "La guía",
   "txt": "Este botón (o la tecla ?) pone la web con el fondo negro, como un negativo de foto, y te explica cada cosa que tocas. Es lo que estás usando ahora. Tócalo otra vez para salir."
  },
  "cn.quitar": {
   "sel": "li.pl .x",
   "ruta": "compra",
   "t": "× Quitar el plato",
   "txt": "Quita este plato de la comida. Ojo: lo quita al momento, sin preguntarte antes."
  },
  "mc.quitar": {
   "sel": "[data-fquitar]",
   "ruta": "cocina",
   "t": "Quitar",
   "txt": "Borra el fermento de tu lista. Ojo: lo hace al momento, sin preguntarte antes."
  },
  "ap.borrarint": {
   "sel": "[data-apborrarint]",
   "ruta": "aprender",
   "t": "Borrar un intento",
   "txt": "La × borra ese intento de la lista. Ojo: se borra en el acto, sin preguntarte antes."
  },
  "lv.limpiar": {
   "sel": "[data-lvlimpiar]",
   "ruta": "lista",
   "t": "Quitar lo comprado",
   "txt": "Quita de la lista todo lo que ya está marcado como comprado. Se quita para todos los que comparten la lista."
  },
  "calc.modo": {
   "sel": ".cmodo",
   "ruta": "calc",
   "t": "Cómo cuenta el %",
   "txt": "Las recetas dan el porcentaje de sal de dos formas: sobre el total (sal y agua juntas) o solo sobre el agua. Elige la que usa tu receta, porque el resultado cambia."
  },
  "ut.fila": {
   "sel": ".indice li a",
   "ruta": "utensilios",
   "t": "Un utensilio",
   "txt": "Tócalo para abrir su ficha: para qué sirve y cómo se usa."
  },
  "ut.intro": {
   "sel": ".rec .intro",
   "ruta": "utensilio",
   "t": "Qué es",
   "txt": "Unas líneas sobre este utensilio: qué es y para qué sirve."
  },
  "ft.titulo": {
   "sel": ".rec h1",
   "ruta": "tecnica-ficha",
   "t": "El nombre de la técnica",
   "txt": "Cómo se llama esta técnica. Al lado (en el móvil, encima) verás de qué tipo es y su dificultad."
  },
  "ft.pasos": {
   "sel": ".pas ol",
   "ruta": "tecnica-ficha",
   "t": "Cómo se hace",
   "txt": "Los pasos de la técnica, en orden."
  },
  "ut.titulo": {
   "sel": ".rec h1",
   "ruta": "utensilio",
   "t": "El nombre del utensilio",
   "txt": "Cómo se llama esta herramienta de cocina. Debajo tienes para qué sirve y cómo se usa."
  },
  "ut.letras": {
   "sel": ".letras",
   "ruta": "utensilios",
   "t": "Las letras",
   "txt": "Toca una letra para ir a los utensilios que empiezan por ella, como en una agenda."
  },
  "ut.contador": {
   "sel": ".letras > span",
   "ruta": "utensilios",
   "t": "Cuántos hay",
   "txt": "Te dice cuántos utensilios hay en la lista."
  }
 },
 "novedades": [
  { "f": "2026-12-29a", "t": "Receta nueva: galette de patata", "txt": "Torta de patata con dos maneras: en láminas finas, por capas con mantequilla y tomillo, al horno; o rallada y hecha en sartén, crujiente por las dos caras. El interruptor «Manera» cambia la lista y los pasos.", "ir": "#/recetas/galette-de-patata" },
  { "f": "2026-12-28f", "t": "Clásicos de España y de Marruecos, y un repaso a todas las recetas", "txt": "Hay 19 recetas nuevas: tortilla de patatas, paella valenciana, arroz de marisco, croquetas, salmorejo, pisto, lentejas, cocido, pulpo á feira, marmitako, merluza en salsa verde, bacalao al pil-pil, pollo al ajillo, fabada y patatas a la riojana; y de Marruecos, cuscús, harira y tajín de pollo, además de falafel. La lista de recetas enseña ahora el tiempo de cada una, y las recetas con tres maneras o más traen una tabla que las compara. Se han repasado una por una las recetas que ya había.", "ir": "#/recetas" },
  { "f": "2026-12-28e", "t": "Dos bitácoras: la de las comidas y la de Aprender", "txt": "La bitácora de las comidas abre ahora con la última comida en grande, como una portada, y debajo las demás por meses. En Comidas se ven las tres últimas nada más entrar. Los intentos de «Mis platos» ya no salen ahí: tienen su propia bitácora, en Aprender › Bitácora.", "ir": "#/compra/bitacora" },
  { "f": "2026-12-28d", "t": "Cada bitácora, maquetada como una revista", "txt": "La página de una comida ya no abre con la foto a toda pantalla. Se maqueta sola como un artículo, con el mismo estilo que el resto de la web: el título, la foto, «Cómo fue», la carta y los ingredientes. Hay cuatro maquetaciones (foto al centro, a la derecha, a la izquierda, o ancha con barra al lado) y en el ordenador se cambia arriba a la derecha, en «Maquetación». Al tocar una foto se abre en grande: ahí «Girar» le da un cuarto de vuelta y puedes elegir si en la página sale entera o recortada. Para subir fotos, toca «Añadir fotos».", "ir": "#/compra/bitacora" },
  { "f": "2026-12-28c", "t": "Bitácoras, a la vista", "txt": "Dentro de Comidas hay ahora dos pestañas arriba: Comidas y Bitácoras. En Bitácoras están todas las comidas que ya hiciste, una tarjeta por comida, con sus fotos y lo que apuntaste. Para cambiar algo de una, ábrela y toca «Editar la comida».", "ir": "#/compra/bitacora" },
  { "f": "2026-12-28b", "t": "Desalar bacalao, ahora en Técnica", "txt": "El desalado del bacalao tiene su propia ficha en Técnica, paso a paso y con su fuente al pie: agua mineral, 4 días en la nevera sin cambiarla y 12 horas más con mucha agua nueva. La tortilla de bacalao enlaza a ella desde su primer paso, en sus cinco maneras.", "ir": "#/tecnica/desalar-bacalao" },
  { "f": "2026-12-28a", "t": "Tortilla de bacalao: cinco maneras", "txt": "La tortilla de bacalao tiene ahora cinco maneras en el interruptor: con cebolla, con ajetes y tres de cocineros, cada una con sus cantidades y su fuente al pie, para ver en qué se diferencian. El desalado del lomo sigue el método de un libro: 4 días en la nevera y 12 horas más con mucha agua.", "ir": "#/recetas/tortilla-bacalao" },
  { "f": "2026-12-27a", "t": "Brasa y Tailandia, repasadas", "txt": "Brasa se ha comprobado práctica por práctica contra los libros: el pollo, siempre a 74 °C en el centro; la sardina, destripada; la tare final, de un vaso limpio, y cómo llevar a una parrilla pequeña las distancias de una profesional. En Tailandia se ha revisado la seguridad con fuentes oficiales: el cerdo, a 70 °C; el pla ra, hervido; el arroz glutinoso, como mucho 2 horas fuera de la nevera. Sus recetas dicen ahora al pie que están pendientes de contrastar con un recetario tailandés.", "ir": "#/aprender" },
  { "f": "2026-12-26d", "t": "Sushi y Arroces, contrastados con los libros", "txt": "Los dos itinerarios se han repasado práctica por práctica contra los libros de cocina: cada cifra sale de un libro y lo que venía de blogs se ha quitado. En Sushi cambian el arroz, el afilado, el shime saba, el tamagoyaki, el zuke, el pulpo y la maduración. En Arroces, el caldo según el fuego que tengas, el arroz al horno, la costra, el negro y el allioli, y hay una práctica nueva: la salmorreta. Las recetas de arroz de sushi y de palometa también siguen ya a los libros.", "ir": "#/aprender" },
  { "f": "2026-12-26c", "t": "Recetas pendientes de contrastar", "txt": "Una receta escrita sin los libros delante lo dice al pie: «Pendiente de contrastar con los libros». Cuando se comprueba con un libro, el aviso se cambia por su fuente.", "ir": "#/recetas/arroz-sushi" },
  { "f": "2026-12-26b", "t": "Una página para cada comida en la bitácora", "txt": "La bitácora es ahora un índice con una tarjeta por comida. Al tocar una se abre su página: la foto de la mesa a todo lo ancho, lo que apuntaste, cada plato con su nota y sus fotos en grande, y abajo la comida anterior y la siguiente. Desde ahí también puedes añadir fotos.", "ir": "#/compra/bitacora" },
  { "f": "2026-12-26a", "t": "Fotos en pasarela", "txt": "Al abrir una foto en grande ya no hay que cerrarla para ver otra: pasa a la siguiente con las flechas, con las teclas ← → o deslizando el dedo. Abajo te dice por cuál vas y de qué plato es.", "ir": "#/compra/bitacora" },
  { "f": "2026-12-25a", "t": "Cambiar el dibujo de un plato en la carta", "txt": "En la carta para la mesa, toca el dibujo de un plato y elige otro: hay un buscador con todos los dibujos, primero los de las recetas. Solo cambia en esa carta; con «El de la receta» vuelve el suyo.", "pieza": "cn.carta" },
  { "f": "2026-12-22i", "t": "Aprender, sin pestañas repetidas", "txt": "Aprender se abre ahora por los itinerarios, que ya no salen dos veces. Las pestañas de dentro se han quitado: Itinerarios, Mis platos, Retos y preguntas, Técnica y Sous vide van en una sola fila. Cada itinerario tiene arriba un botón con la práctica que te toca y un índice de etapas.", "ir": "#/aprender" },
  { "f": "2026-12-22h", "t": "Arroces: todo al fuego y con mucho caldo", "txt": "El itinerario de arroces se ha rehecho sobre libros: un arroz seco base (200 g de arroz, 1.050 g de caldo, paella de 40 cm, 17 minutos), líneas de tiempo del fuego y del punto del grano, y tablas del meloso y el caldoso. Lo que otros libros hacen distinto va en su recuadro.", "ir": "#/aprender/itinerarios/arroces" },
  { "f": "2026-12-22g", "t": "Itinerario nuevo: brasa japonesa", "txt": "Siete etapas para una parrilla pequeña de carbón: el fuego, la sal, ensartar, marinados, tare, yakitori y concha y verdura. Cada práctica trae la pieza, la tabla del fuego y la línea de tiempo del asado.", "ir": "#/aprender/itinerarios/brasa" },
  { "f": "2026-12-22f", "t": "Los itinerarios, en la portada de Aprender", "txt": "Al entrar en Aprender, lo primero son los itinerarios (sushi, arroces, Tailandia), con cómo vas y la práctica que te toca.", "ir": "#/aprender" },
  { "f": "2026-12-22e", "t": "Ordenar los platos arrastrando", "txt": "En una comida, arrastra cada plato por los puntos de su izquierda para ponerlos en el orden que quieras. La carta sale en ese orden.", "pieza": "cn.asa" },
  { "f": "2026-12-22e", "t": "Qué no come cada invitado, a la vista", "txt": "Lista para elegir (vegano, vegetariano, lácteos, gluten…) y campo para escribir cualquier cosa. El aviso sale dentro de cada plato y también en la lista de la compra.", "pieza": "cn.gente" },
  { "f": "2026-12-22d", "t": "Itinerarios en fichas", "txt": "Cada práctica de los itinerarios (sushi, arroces valencianos y Tailandia) se lee ahora como una ficha de manual: cabecera con lo que vas a practicar, datos y temporizadores, pasos numerados, comprobación y recuadros aparte para lo que dicen los libros y la seguridad.", "ir": "#/aprender/itinerarios/sushi" },
  { "f": "2026-12-22c", "t": "Ensaladilla rusa: dos maneras", "txt": "La misma receta con interruptor: la de concurso (estilo Elkano Txiki) o la tradicional, como la pide el Observatorio de la Ensaladilla Rusa (ODER). Cada una con su lista de la compra.", "ir": "#/recetas/ensaladilla-elkano-txiki" },
  { "f": "2026-12-22b", "t": "Dos maneras, una receta", "txt": "Las cigalas a la plancha son ahora una sola receta con un interruptor: por la carne o por el caparazón. Cambian los pasos y la lista de la compra.", "ir": "#/recetas/cigalas-a-la-plancha" },
  { "f": "2026-12-22b", "t": "Títulos más cortos y fuente al pie", "txt": "«Cottage pie», «Tacos de lengua», «Huevos onsen»… sin coletillas. Y la fuente de cada receta va al final, no en el texto.", "ir": "#/recetas" },
  { "f": "2026-12-22a", "t": "Quitar platos de la carta", "txt": "En la carta para la mesa, la × de cada plato lo quita de la hoja. En la comida sigue estando, y abajo puedes volver a ponerlo.", "pieza": "cn.carta" },
  { "f": "2026-12-21a", "t": "Nombres a tu manera en la carta", "txt": "En la carta para la mesa, toca el nombre de un plato y escríbelo como quieras que salga. La receta no cambia.", "pieza": "cn.carta" },
  { "f": "2026-12-21a", "t": "Cada receta, su dibujo", "txt": "Los cuatro nigiris de palometa, cada salsa, los larb y los nam tok tenían el mismo dibujo. Ahora cada receta tiene el suyo.", "ir": "#/recetas" },
  { "f": "2026-12-19e", "t": "Ajustar a lo que pesa tu pieza", "txt": "En la receta, debajo de «Para»: dices cuánto pesa lo que tienes (la lengua, el morcillo…) y todo lo demás se ajusta.", "pieza": "receta.pieza" },
  { "f": "2026-12-19e", "t": "Carta para la mesa", "txt": "En cada comida, una hoja para imprimir con los platos y sus dibujos.", "pieza": "cn.carta" },
  { "f": "2026-12-19e", "t": "Imprimir una receta", "txt": "Botón «Imprimir» en cada receta: sale limpia, y también vale para guardarla en PDF.", "pieza": "receta.imprimir" },
  { "f": "2026-12-19d", "t": "Retos, preguntas y glosario", "txt": "En Aprender hay una pestaña nueva. Los retos («3 veces: arroces») cuentan solos lo que cocinas. Las preguntas abiertas se pueden enlazar a una receta. Y un glosario con tus palabras.", "ir": "#/aprender/cuaderno" },
  { "f": "2026-12-19d", "t": "Quién viene y qué no come", "txt": "En cada comida apuntas a tus invitados con lo que no comen. Si un plato lleva algo de eso, te avisa.", "pieza": "cn.gente" },
  { "f": "2026-12-19d", "t": "Idea rápida", "txt": "El botón negro «+» de arriba, junto a la guía, apunta una nota en «Ideas sueltas» sin salir de donde estás.", "pieza": "cab.idea" },
  { "f": "2026-12-19d", "t": "Copia de seguridad", "txt": "En Mi cocina, abajo: descarga todo lo tuyo en un fichero y restáuralo cuando quieras.", "pieza": "mc.copia" },
  { "f": "2026-12-19c", "t": "Bitácora", "txt": "Cada comida que marcas como hecha deja su entrada: qué tal salió cada plato, qué cambiarías y las fotos. Lo ves en la receta («Tu bitácora»), y todo junto, por meses, en la página Bitácora.", "ir": "#/compra/bitacora" },
  { "f": "2026-12-19c", "t": "Fotos en las comidas y en Aprender", "txt": "En una comida hecha, cada plato y la mesa tienen «+ Foto». En Aprender, cada intento también: así comparas un intento con otro, foto con foto.", "pieza": "cn.fotos" },
  { "f": "2026-12-19c", "t": "Lo aprendido con recetas parecidas", "txt": "En cada receta, debajo de su bitácora, salen los apuntes que dejaste en otras recetas de la misma familia (otros arroces, otros pescados…).", "pieza": "receta.bitacora" },
  { "f": "2026-12-19c", "t": "Últimos cambios", "txt": "Este botón. El punto rojo avisa de que hay cambios que aún no has visto.", "pieza": "" },
  { "f": "2026-12-19b", "t": "Lienzo de la comida", "txt": "En cada comida, «+ Crear lienzo» abre en Notas un lienzo con su nombre, la fecha y los platos.", "pieza": "cn.lienzo" },
  { "f": "2026-12-19b", "t": "Elegir comida desde la receta", "txt": "Si tienes varias comidas pendientes, en la receta sale un desplegable para elegir a cuál va el plato.", "pieza": "receta.comida-sel" },
  { "f": "2026-12-19a", "t": "El interruptor de la guía, en verde lima", "txt": "«Explícame sin que se active» va en un color que no usa ninguna sección, para que se vea siempre.", "pieza": "" },
  { "f": "2026-12-18", "t": "Iconos con su nombre y atajos a la vista", "txt": "En Notas, el check «Con texto» pone el nombre al lado del icono que arrastras. Debajo de las herramientas tienes la lista de atajos de teclado.", "pieza": "notas.iconos-texto" },
  { "f": "2026-12-18", "t": "Un dibujo por receta", "txt": "El panel de iconos de Notas tiene una sección «Recetas» con un dibujo para cada una.", "pieza": "notas.iconos-cats" }
 ],
 "paginas": [
  {
   "id": "cocinar",
   "nombre": "Modo cocinar",
   "resumen": "La receta a pantalla completa, un paso cada vez, con temporizadores y una voz que te la lee.",
   "recorrido": [
    "ck.paso",
    "ck.siguiente",
    "ck.barra",
    "ck.ingredientes",
    "ck.voz",
    "ck.cerrar"
   ],
   "cuando": "#cocinar"
  },
  {
   "id": "notas",
   "ruta": "^(#/?|#/notas(/.*)?)?$",
   "nombre": "Notas",
   "resumen": "Es lo primero que ves al entrar. Aquí tienes tus lienzos: hojas en blanco sin bordes para apuntar ideas, dibujar y pegar fotos, notas de voz y dibujitos.",
   "recorrido": [
    "cab.secciones",
    "notas.lienzos",
    "notas.nuevo",
    "notas.lienzo",
    "notas.herramientas",
    "notas.lapiz",
    "notas.iconos",
    "notas.zoom",
    "notas.deshacer"
   ],
   "url": "#/notas"
  },
  {
   "id": "recetas",
   "ruta": "^#/recetas$",
   "nombre": "Recetas",
   "resumen": "Todas las recetas por orden alfabético, con tarjetas para filtrar y encontrar justo lo que te apetece.",
   "recorrido": [
    "cab.buscar",
    "recetas.letras",
    "recetas.indice",
    "recetas.filtros",
    "recetas.filtro",
    "recetas.contador",
    "recetas.fila"
   ],
   "url": "#/recetas"
  },
  {
   "id": "receta",
   "ruta": "^#/recetas/[^/]+$",
   "nombre": "Receta",
   "resumen": "Una receta entera: las cantidades se ajustan a cuántos sois, puedes ir tachando pasos y los tiempos ponen un temporizador.",
   "recorrido": [
    "receta.titulo",
    "receta.cocinar",
    "receta.para",
    "receta.ingrediente",
    "receta.paso",
    "receta.tiempo",
    "receta.cena",
    "receta.favorita",
    "receta.notas"
   ],
   "url": "#/recetas/curry-verde-tailandes"
  },
  {
   "id": "aprender",
   "ruta": "^#/(aprender/platos|quiero)$",
   "nombre": "Mis platos",
   "resumen": "Los platos que quieres que te salgan mejor. Cada vez que los haces apuntas cómo te ha salido, con una nota, y ves si mejoras.",
   "recorrido": [
    "ap.anadir",
    "ap.practicando",
    "ap.intentos",
    "ap.apuntar",
    "ap.ya",
    "ap.estrenar"
   ],
   "url": "#/aprender/platos"
  },
  {
   "id": "cuaderno",
   "ruta": "^#/aprender/cuaderno$",
   "nombre": "Retos y preguntas",
   "resumen": "Retos pequeños que cuentan solos lo que cocinas, las preguntas que se te quedan abiertas y tu propio glosario.",
   "recorrido": [
    "cu.retos",
    "cu.preguntas",
    "cu.glosario"
   ],
   "url": "#/aprender/cuaderno"
  },
  {
   "id": "itinerarios",
   "ruta": "^#/aprender(/itinerarios)?$",
   "nombre": "Itinerarios",
   "resumen": "Caminos por etapas para aprender una cocina en casa, con prácticas ordenadas de lo básico y barato a lo más fino.",
   "recorrido": [
    "ap.pestanas",
    "itl.lista",
    "itl.tarjeta"
   ],
   "url": "#/aprender"
  },
  {
   "id": "itinerario",
   "ruta": "^#/aprender/itinerarios/[^/]+$",
   "nombre": "Itinerario",
   "resumen": "Un camino de platos ordenados para aprender una cocina, de más fácil a más difícil, por etapas. Aquí apuntas tus pruebas y marcas lo que ya te sale.",
   "recorrido": [
    "it.progreso",
    "it.sigue",
    "it.indice",
    "it.etapa",
    "it.objetivo",
    "it.practica",
    "it.enlaces",
    "it.apuntar",
    "it.ya"
   ],
   "url": "#/aprender/itinerarios/sushi"
  },
  {
   "id": "tecnica",
   "ruta": "^#/tecnica$",
   "nombre": "Técnica",
   "resumen": "Las formas de cocinar y preparar, explicadas: de lo más básico a lo más fino.",
   "recorrido": [
    "tec.buscar",
    "tec.niveles",
    "tec.categoria",
    "tec.tarjeta"
   ],
   "url": "#/tecnica"
  },
  {
   "id": "tecnica-ficha",
   "ruta": "^#/tecnica/[^/]+$",
   "nombre": "Una técnica",
   "resumen": "Una técnica de cocina explicada: qué es, cómo se hace paso a paso, el detalle clave y con qué receta practicarla.",
   "recorrido": [
    "ft.que",
    "ft.como",
    "ft.clave",
    "ft.practica",
    "ft.quiero",
    "ft.volver"
   ],
   "url": "#/tecnica/brunoise"
  },
  {
   "id": "vacio",
   "ruta": "^#/vacio(/[^/]+)?$",
   "nombre": "Sous vide",
   "resumen": "Temperaturas y tiempos para cocinar al vacío, en bolsa dentro de agua a temperatura exacta, y cómo terminar cada cosa.",
   "recorrido": [
    "sv.buscar",
    "sv.grupos",
    "sv.fila",
    "sv.pasteurizar",
    "sv.reglas"
   ],
   "url": "#/vacio"
  },
  {
   "id": "calc",
   "ruta": "^#/calc(/[^/]+)?$",
   "nombre": "Calculadoras",
   "resumen": "Cuentas de cocina ya hechas: eliges qué quieres saber, pones tus cantidades y te da la respuesta en una frase.",
   "recorrido": [
    "calc.lista",
    "calc.caja",
    "calc.campo",
    "calc.chips",
    "calc.resultado",
    "calc.como"
   ],
   "url": "#/calc"
  },
  {
   "id": "compra",
   "ruta": "^#/(compra|comidas)$",
   "nombre": "Comidas",
   "resumen": "Planea una comida: eliges los platos y cuántos vais a ser, y te salen la lista de la compra y a qué hora empezar cada plato.",
   "recorrido": [
    "cn.cenas",
    "cn.nueva",
    "cn.nombre",
    "cn.fecha",
    "cn.comensales",
    "cn.anadir",
    "cn.partes",
    "cn.lista",
    "cn.directo"
   ],
   "url": "#/compra"
  },
  {
   "id": "lista",
   "ruta": "^#/lista/[^/]+$",
   "nombre": "Lista de la compra compartida",
   "resumen": "Una lista de la compra para varias personas a la vez: lo que tacha una, las demás lo ven al momento.",
   "recorrido": [
    "lv.entrar",
    "lv.articulo",
    "lv.anadir",
    "lv.enlace"
   ]
  },
  {
   "id": "cocina",
   "ruta": "^#/cocina$",
   "nombre": "Mi cocina",
   "resumen": "Lo que pasa en tu cocina: fermentos en marcha con avisos de lo que toca cada día, tu despensa y fichas de utensilios.",
   "recorrido": [
    "mc.fermentos",
    "mc.empezar",
    "mc.desde",
    "mc.despensa",
    "mc.copia",
    "mc.anadir",
    "mc.sugeridos",
    "mc.utensilios"
   ],
   "url": "#/cocina"
  },
  {
   "id": "utensilios",
   "ruta": "^#/utensilios$",
   "nombre": "Utensilios",
   "resumen": "Fichas de los cacharros y herramientas de cocina: para qué sirve cada uno y cómo usarlo.",
   "recorrido": [
    "ut.letras",
    "ut.indice",
    "ut.ficha"
   ],
   "url": "#/utensilios"
  },
  {
   "id": "utensilio",
   "ruta": "^#/utensilios/[^/]+$",
   "nombre": "Utensilio",
   "resumen": "La ficha de una herramienta de cocina: para qué sirve y cómo se usa.",
   "recorrido": [
    "ut.titulo"
   ],
   "url": "#/utensilios/aeropress-go"
  }
 ],
 "tareas": [
  {
   "id": "vuelta",
   "portada": true,
   "t": "Vuelta rápida por toda la web",
   "para": "Te enseño todas las partes de la web, una detrás de otra. Se tarda un minuto.",
   "fin": "Esa es toda la web. Para cualquier duda, vuelve a la guía con el botón ? de arriba.",
   "pasos": [
    {
     "pieza": "cab.secciones",
     "t": "Las partes de la web",
     "txt": "La web tiene cinco partes, y sus nombres salen en esta fila de arriba: Notas, Recetas, Aprender, Comidas y Mi cocina. Dentro de Aprender y de Mi cocina hay alguna más. Te llevo por todas y luego vuelves a la que quieras tocando su nombre."
    },
    {
     "ir": "#/notas"
    },
    {
     "pieza": "notas.lienzo",
     "t": "Notas",
     "txt": "Es lo primero que ves al entrar. Aquí tienes lienzos, que son hojas en blanco sin bordes, para apuntar a mano, dibujar y pegar fotos, audios o iconos de ingredientes."
    },
    {
     "ir": "#/recetas"
    },
    {
     "pieza": "recetas.indice",
     "t": "Recetas",
     "txt": "Todas las recetas, ordenadas de la A a la Z. Con las tarjetas de filtro te quedas solo con las de un país, las de un tipo o las que llevan un ingrediente."
    },
    {
     "ir": "#/aprender"
    },
    {
     "pieza": "ap.pestanas",
     "t": "Aprender",
     "txt": "Lo primero son los itinerarios: caminos por etapas para aprender una cocina, con prácticas ordenadas de lo básico a lo más fino. En la fila pequeña de arriba están también «Mis platos», donde apuntas los platos sueltos que quieres que te salgan mejor, y «Retos y preguntas»."
    },
    {
     "ir": "#/tecnica"
    },
    {
     "pieza": "tec.categoria",
     "t": "Técnica",
     "txt": "Las técnicas de cocina explicadas: qué es cada una, cómo se hace y con qué receta practicarla."
    },
    {
     "ir": "#/vacio"
    },
    {
     "pieza": "sv.fila",
     "t": "Sous vide",
     "txt": "Sous vide es cocinar al vacío, en agua a una temperatura exacta. Aquí tienes temperaturas y tiempos para cada cosa, de dónde salen y cómo terminarla."
    },
    {
     "ir": "#/calc"
    },
    {
     "pieza": "calc.caja",
     "t": "Calculadoras",
     "txt": "Cuentas de cocina ya hechas: la sal, las salmueras, las masas, el tamaño de los moldes o pasar de una medida a otra. Cambias un número y la respuesta cambia sola."
    },
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cn.cenas",
     "t": "Comidas",
     "txt": "Eliges los platos de una comida y cuántos vais a ser, y la web te saca sola la lista de la compra y el plan del día."
    },
    {
     "ir": "#/cocina"
    },
    {
     "pieza": "mc.fermentos",
     "t": "Mi cocina",
     "txt": "Tus fermentos y curados en marcha (cosas que reposan días para cambiar de sabor, como un encurtido), con aviso de lo que toca cada día. También tu despensa y tus utensilios."
    },
    {
     "pieza": "cab.buscar",
     "t": "Buscar",
     "txt": "Si quieres ir directo a algo, toca «Buscar» y escribe su nombre."
    },
    {
     "pieza": "cab.guia",
     "t": "La guía",
     "txt": "Y aquí vuelves cuando tengas una duda. En cada página tienes «Enséñame esta página»; y si tocas cualquier cosa de la web, te digo qué es."
    }
   ]
  },
  {
   "id": "buscar",
   "t": "Buscar una receta",
   "para": "Encontrar cualquier cosa de la web escribiendo su nombre.",
   "pasos": [
    {
     "pieza": "cab.buscar",
     "txt": "Toca «Buscar», arriba.",
     "espera": {
      "existe": "#paleta:not([hidden])"
     }
    },
    {
     "pieza": "paleta.campo",
     "txt": "Escribe «curry».",
     "espera": {
      "existe": "#paleta li [data-extra]"
     }
    },
    {
     "pieza": "paleta.caja",
     "txt": "Te salen las recetas que coinciden. Toca una para abrirla.",
     "espera": {
      "ruta": "^#/recetas/[^/]+$"
     }
    },
    {
     "pieza": "receta.titulo",
     "txt": "Ya estás dentro de la receta. Para volver a la lista de todas, toca «← Recetas»."
    }
   ],
   "portada": true,
   "en": [
    "recetas",
    "notas"
   ]
  },
  {
   "id": "filtrar",
   "t": "Encontrar recetas con filtros",
   "para": "Ver solo las recetas de un país, de un tipo o que llevan un ingrediente.",
   "pasos": [
    {
     "ir": "#/recetas"
    },
    {
     "pieza": "recetas.filtros",
     "txt": "Estas tarjetas sirven para quedarte solo con las recetas que buscas. Cada una dice cuántas recetas quedarían si la eliges."
    },
    {
     "pieza": "recetas.filtro",
     "txt": "Toca una tarjeta, por ejemplo «Tailandia».",
     "espera": {
      "existe": "#filtros .fz[aria-pressed='true']"
     }
    },
    {
     "pieza": "recetas.contador",
     "txt": "Ahora solo ves esas recetas. Si tocas más tarjetas, salen las que cumplen todas."
    },
    {
     "pieza": "recetas.fila",
     "txt": "Toca una receta para abrirla.",
     "espera": {
      "ruta": "^#/recetas/[^/]+$"
     }
    }
   ],
   "en": [
    "recetas"
   ]
  },
  {
   "id": "cocinar",
   "t": "Cocinar una receta paso a paso",
   "para": "Seguir una receta en letra grande, un paso cada vez y, si tu móvil u ordenador lo permite, con la voz: te lee los pasos y tú le hablas.",
   "pasos": [
    {
     "ir": "#/recetas/curry-verde-tailandes"
    },
    {
     "pieza": "receta.para",
     "txt": "Pon para cuántas personas vas a cocinar y las cantidades cambian solas."
    },
    {
     "pieza": "receta.cocinar",
     "txt": "Toca «Cocinar paso a paso».",
     "espera": {
      "existe": "#cocinar"
     }
    },
    {
     "pieza": "ck.paso",
     "txt": "La receta ocupa toda la pantalla y aquí ves, en grande, el paso que toca ahora."
    },
    {
     "pieza": "ck.siguiente",
     "txt": "Toca «Siguiente →» para pasar al próximo paso. También puedes deslizar el dedo.",
     "espera": {
      "existe": "#cocinar [data-ckpaso='-1']:not([disabled])"
     }
    },
    {
     "pieza": "ck.ingredientes",
     "txt": "Aquí tienes los ingredientes a mano, sin salir de esta pantalla."
    },
    {
     "pieza": "ck.voz",
     "txt": "Si tocas «Voz», te lee los pasos en voz alta y le puedes decir «siguiente» o «temporizador 5 minutos». Te pedirá permiso para usar el micrófono."
    },
    {
     "pieza": "ck.cerrar",
     "txt": "Cuando acabes, toca «Cerrar ✕» para volver a la receta.",
     "espera": {
      "clic": true
     }
    }
   ],
   "portada": true,
   "en": [
    "receta",
    "cocinar"
   ]
  },
  {
   "id": "temporizador",
   "t": "Poner un temporizador",
   "para": "Que la web te avise cuando pase un tiempo, por ejemplo el de una cocción.",
   "pasos": [
    {
     "ir": "#/recetas/curry-verde-tailandes"
    },
    {
     "pieza": "receta.tiempo",
     "txt": "En la receta, los tiempos que van dentro de un recuadro ponen un temporizador al tocarlos. Toca uno.",
     "espera": {
      "existe": "#relojes .rlj"
     }
    },
    {
     "pieza": "reloj.caja",
     "txt": "Aquí va la cuenta atrás. Se queda a la vista aunque cambies de página, y al acabar pita y parpadea."
    },
    {
     "pieza": "reloj.pausa",
     "txt": "Con «❚❚» lo paras un momento y con «+1» le sumas un minuto."
    },
    {
     "pieza": "cab.buscar",
     "txt": "Hay otra manera de ponerlo: toca «Buscar»…",
     "espera": {
      "existe": "#paleta:not([hidden])"
     }
    },
    {
     "pieza": "paleta.campo",
     "txt": "…escribe «10 min» y elige «Temporizador de 10:00».",
     "espera": {
      "existe": "#relojes .rlj + .rlj"
     }
    },
    {
     "pieza": "reloj.quitar",
     "txt": "Para quitar un temporizador, toca su «✕».",
     "espera": {
      "clic": true
     }
    }
   ],
   "en": [
    "receta",
    "calc",
    "vacio"
   ]
  },
  {
   "id": "cena",
   "t": "Planear una comida y sacar la lista de la compra",
   "para": "Eliges los platos y cuántos vais a ser, y la lista de la compra se hace sola.",
   "pasos": [
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cn.cenas",
     "txt": "Aquí están tus comidas. La que viene de ejemplo sirve para curiosear sin miedo."
    },
    {
     "pieza": "cn.nueva",
     "txt": "Toca «+ Otra comida» para empezar una tuya.",
     "espera": {
      "existe": ".platos .vacia"
     }
    },
    {
     "pieza": "cn.nombre",
     "txt": "Toca donde pone «Comida nueva», en letra grande, y escribe el nombre que quieras."
    },
    {
     "pieza": "cn.comensales",
     "txt": "Pon cuántos vais a ser con los botones − y +."
    },
    {
     "pieza": "cn.anadir",
     "txt": "Escribe «curry» y elige uno de la lista que sale.",
     "espera": {
      "existe": "li.pl:not(.otro)"
     }
    },
    {
     "pieza": "cn.partes",
     "txt": "Elige cuánto come cada persona de este plato: una ración entera, media, un tercio o un cuarto."
    },
    {
     "pieza": "cn.fecha",
     "txt": "Pon a qué hora es la comida y abajo te sale el plan del día: a qué hora empezar cada plato."
    },
    {
     "pieza": "cn.lista",
     "txt": "Esta es la lista de la compra, ordenada por pasillos del súper. Marca lo que ya tienes en casa."
    }
   ],
   "portada": true,
   "en": [
    "compra"
   ]
  },
  {
   "id": "compartir",
   "t": "Compartir la lista para comprar entre dos",
   "para": "Que dos personas vayan marcando la misma lista de la compra, cada una en su móvil.",
   "pasos": [
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cab.nube",
     "txt": "Primero toca «Entrar» y elige tu cuenta de Google.",
     "espera": {
      "existe": "#nube [data-nube='menu']"
     }
    },
    {
     "pieza": "cn.directo",
     "txt": "Toca «Compartir en directo» (o «Lista en directo», si ya la habías creado). Si no te sale, añade antes algún plato a la comida.",
     "espera": {
      "ruta": "^#/lista/[^/]+$"
     }
    },
    {
     "pieza": "lv.enlace",
     "txt": "Toca «Mandar el enlace» y envíaselo a la otra persona. Ella también tendrá que entrar con su cuenta de Google."
    },
    {
     "pieza": "lv.articulo",
     "txt": "Marca cada cosa cuando la metas en el carro: la otra persona lo ve en su móvil al momento."
    },
    {
     "ir": "#/compra"
    },
    {
     "sel": "[data-compartir], [data-copiar]",
     "t": "Mandarla como texto",
     "txt": "Si no quieres entrar con tu cuenta: aquí, en Comidas, este botón saca la lista como texto para mandarla o pegarla donde quieras. Esa lista no se va poniendo al día sola."
    }
   ],
   "en": [
    "compra",
    "lista"
   ]
  },
  {
   "id": "valorar",
   "t": "Apuntar qué tal salió una comida",
   "para": "Acordarte de qué gustó y qué sobró para la próxima vez.",
   "pasos": [
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cn.hecha",
     "txt": "Elige una comida que tenga platos y toca «¿Ya la hicisteis?».",
     "espera": {
      "existe": ".memo"
     }
    },
    {
     "pieza": "cn.valorar",
     "txt": "En cada plato, elige qué tal salió y si sobró comida.",
     "espera": {
      "existe": ".memo button[aria-pressed='true']"
     }
    },
    {
     "pieza": "cn.comofue",
     "txt": "Apunta quién vino y lo que quieras recordar. Se guarda solo, sin darle a ningún botón."
    },
    {
     "txt": "La comida pasa a **Bitácoras**, la pestaña de arriba, dentro de Comidas. Cuando abras la receta de cada plato, verás cuándo lo hiciste y qué tal te salió.",
     "sel": ".pasadas-d",
     "t": "Bitácoras"
    }
   ],
   "en": [
    "compra"
   ]
  },
  {
   "id": "lienzo",
   "t": "Empezar un lienzo y dibujar o poner iconos",
   "para": "Apuntar una idea a mano en un lienzo, que es una hoja en blanco sin bordes, dibujando y poniendo iconos de ingredientes.",
   "pasos": [
    {
     "ir": "#/notas"
    },
    {
     "pieza": "notas.nuevo",
     "txt": "Toca «+ Lienzo nuevo».",
     "espera": {
      "ruta": "^#/notas/(?!comida$|ideas$)[^/]+$"
     }
    },
    {
     "pieza": "notas.nombre",
     "txt": "Toca donde pone «Lienzo nuevo» y escribe un nombre para él."
    },
    {
     "pieza": "notas.lapiz",
     "txt": "Toca el lápiz para elegirlo.",
     "espera": {
      "existe": "[data-h='lapiz'][aria-pressed='true']"
     }
    },
    {
     "pieza": "notas.lienzo",
     "txt": "Dibuja algo arrastrando el dedo o el ratón por la hoja.",
     "espera": {
      "existe": ".pane.activo svg g[data-id]"
     }
    },
    {
     "pieza": "notas.iconos",
     "txt": "Toca la zanahoria («Iconos»), busca uno y tócalo para ponerlo en el lienzo. En el ordenador ya salen a la izquierda.",
     "espera": {
      "existe": ".pane .it.ic"
     }
    },
    {
     "pieza": "notas.deshacer",
     "txt": "Si algo no te gusta, toca la flecha de deshacer. No tienes que guardar nada: todo se guarda solo."
    }
   ],
   "en": [
    "notas"
   ]
  },
  {
   "id": "itinerario",
   "t": "Aprender con un itinerario",
   "para": "Un itinerario es un camino por etapas para aprender una cocina en casa: prácticas ordenadas (técnicas, utensilios y platos), de lo básico y barato a lo más fino. Vas practicando y apuntas qué tal te sale.",
   "pasos": [
    {
     "ir": "#/aprender/itinerarios"
    },
    {
     "pieza": "itl.tarjeta",
     "txt": "Abre un itinerario, por ejemplo «Sushi».",
     "espera": {
      "ruta": "^#/aprender/itinerarios/[^/]+$"
     }
    },
    {
     "pieza": "it.etapa",
     "txt": "Está dividido en etapas, y cada una te dice qué sabrás hacer al terminarla."
    },
    {
     "pieza": "it.practica",
     "txt": "La práctica que te toca ahora ya está abierta. Léela y hazla en casa."
    },
    {
     "pieza": "it.apuntar",
     "txt": "Cuando lo hayas probado, toca «+ Apuntar prueba».",
     "espera": {
      "existe": ".it .ap-form"
     }
    },
    {
     "pieza": "it.form",
     "txt": "Ponte una nota del 1 al 5, escribe qué hiciste y toca «Guardar prueba».",
     "espera": {
      "existe": "details.it-p[open] [data-itint]"
     }
    },
    {
     "pieza": "it.ya",
     "txt": "Cuando te salga bien, toca «✓ Ya me sale» y pasas a la siguiente práctica."
    }
   ],
   "en": [
    "aprender",
    "itinerarios",
    "itinerario"
   ]
  },
  {
   "id": "calcular",
   "t": "Calcular la sal de una salmuera",
   "para": "Saber cuánta sal echar al agua sin hacer tú las cuentas.",
   "pasos": [
    {
     "ir": "#/calc/salmuera"
    },
    {
     "pieza": "calc.lista",
     "txt": "En esta fila eliges qué quieres calcular. Ahora está abierta la de «Salmuera»."
    },
    {
     "pieza": "calc.campo",
     "txt": "Escribe cuánta agua vas a usar."
    },
    {
     "pieza": "calc.chips",
     "txt": "Toca uno de los porcentajes de sal más habituales o escribe el tuyo."
    },
    {
     "pieza": "calc.modo",
     "txt": "Elige cómo cuenta tu receta el porcentaje: sobre el total de agua y sal, o solo sobre el agua. El resultado cambia."
    },
    {
     "pieza": "calc.resultado",
     "txt": "Aquí tienes la sal que tienes que echar. Si cambias un número, esto cambia solo."
    },
    {
     "pieza": "calc.como",
     "txt": "Si quieres ver de dónde sale la cuenta, ábrelo aquí."
    }
   ],
   "en": [
    "calc"
   ]
  },
  {
   "id": "fermento",
   "t": "Seguir un fermento con avisos",
   "para": "Un fermento es algo que reposa días para cambiar de sabor, como un encurtido. Cada vez que abras la web, verás qué te toca hacer con él ese día.",
   "pasos": [
    {
     "ir": "#/cocina"
    },
    {
     "pieza": "mc.desde",
     "txt": "Si lo empezaste otro día, cambia aquí la fecha y la hora antes de seguir."
    },
    {
     "pieza": "mc.empezar",
     "txt": "Toca el fermento o el curado que vas a hacer.",
     "espera": {
      "existe": ".fers .fer"
     }
    },
    {
     "pieza": "mc.fermento",
     "txt": "Aquí ves cuántos días lleva, lo que toca hacer hoy y lo que viene después."
    },
    {
     "pieza": "cab.s-recetas",
     "txt": "Toca «Recetas»: si tienes algo pendiente, arriba te sale «Hoy toca»."
    }
   ],
   "en": [
    "cocina"
   ]
  },
  {
   "id": "cuenta",
   "t": "Guardar todo en tu cuenta",
   "para": "Ver tus notas, tus comidas, lo de Aprender y lo de Mi cocina igual en el móvil, la tableta y el ordenador.",
   "pasos": [
    {
     "pieza": "cab.nube",
     "txt": "Toca «Entrar» y elige tu cuenta de Google.",
     "espera": {
      "existe": "#nube [data-nube='menu']"
     }
    },
    {
     "pieza": "cab.nube",
     "txt": "Ya está: a partir de ahora todo se guarda solo. Entra con la misma cuenta en el móvil o la tableta y verás lo mismo. Si vuelves a tocar este botón, ves cómo va el guardado o sales de tu cuenta."
    }
   ],
   "en": []
  }
 ],
 "problemas": [
  {
   "t": "No veo mis cosas en otro móvil u ordenador",
   "pieza": "cab.nube",
   "claves": "guardar sincronizar perdido cuenta google otro dispositivo tablet movil ordenador portatil ipad desaparecido no aparece mis notas comidas entrar iniciar sesion",
   "txt": "Si no entras con tu cuenta, todo se queda guardado solo en este navegador (el programa con el que abres la web, como Safari o Chrome). En otro aparato, o con otro navegador, no lo verás. Toca «Entrar» con la misma cuenta de Google en los dos sitios y verás lo mismo."
  },
  {
   "t": "He borrado algo sin querer",
   "claves": "borrar recuperar deshacer quitar perdido borrado eliminar sin querer error volver atras comida fermento lienzo",
   "txt": "En un lienzo, «Deshacer» lo recupera (en el ordenador, también con ⌘ y la tecla Z). Pero las comidas, los platos de Aprender, sus intentos, las pruebas de los itinerarios y los fermentos se borran al momento y no hay forma de recuperarlos."
  },
  {
   "t": "El temporizador no suena",
   "claves": "pitar sonido alarma reloj volumen temporizador no suena pita aviso silencio iphone notificaciones",
   "txt": "Sube el volumen. En el iPhone, si tienes el modo silencio puesto, puede que no suene. En el ordenador, si le dejas mandarte avisos, te avisa aunque estés en otra pestaña o en otro programa."
  },
  {
   "t": "No sale «Voz» o no me oye",
   "claves": "voz microfono hablar escuchar leer micrófono no me oye entiende hablarle dictar manos libres permiso",
   "txt": "«Voz» está dentro de «Cocinar paso a paso» y solo sale si abres la web con Chrome, Edge o Safari (en Firefox no). Te pide permiso para usar el micrófono: si le dijiste que no, tienes que permitirlo en los ajustes de ese programa."
  },
  {
   "t": "La pantalla se apaga mientras cocino",
   "claves": "pantalla apagar bloquear dormir se apaga bloquea apagarse mientras cocino encendida",
   "txt": "Abre la receta con «Cocinar paso a paso». Mientras esté abierto, la pantalla se queda encendida, si tu móvil u ordenador lo permite."
  },
  {
   "t": "Las cantidades de la comida no me cuadran",
   "ir": "#/compra",
   "pieza": "cn.partes",
   "claves": "cantidades raciones comensales cuanto lista compra mucho poco demasiado sobra falta gramos personas ingredientes comida",
   "txt": "Las cantidades dependen de cuántos vais a ser, de lo que hayas elegido en «Qué haces tú» (toda la comida, la mitad…) y de cuánto come cada persona de cada plato."
  },
  {
   "t": "La lista compartida no se actualiza",
   "claves": "lista directo compartir otra persona actualizar no cambia se ve pareja compra entre dos cobertura red sin internet",
   "txt": "Las dos personas tienen que haber entrado con su cuenta de Google en la lista. Si te quedas sin cobertura, lo que marques se manda en cuanto vuelvas a tener red."
  },
  {
   "t": "No encuentro una receta",
   "pieza": "cab.buscar",
   "claves": "buscar encontrar receta plato donde esta busqueda ingrediente pais filtro no aparece",
   "txt": "Toca «Buscar» y escribe parte del nombre, un ingrediente o el país. En Recetas también puedes usar las tarjetas de filtro para ver solo las de un origen o un tipo."
  },
  {
   "t": "Todo se ha puesto negro",
   "pieza": "cab.guia",
   "claves": "colores negativo raro amarillo negro salir guia ayuda quitar cerrar volver normal pantalla rara",
   "txt": "Es la guía, que pone la web con el fondo negro, como un negativo de foto, para que sepas que estás en ella. Para salir, toca la × de esta ventana, pulsa la tecla Esc o vuelve a tocar el botón ?."
  }
 ]
};
