// Contenido del modo guía de esta web (el motor está en guia.js; el formato, en GUIA.md).
// Selectores comprobados con Playwright en Mac (1440×900) y móvil (390×844). Si cambias la interfaz, corre test/salida/guia.mjs.
export const GUIA_COCINA = {
 "intro": "La web se ha puesto en negativo: así sabes que estás en la guía. Todo sigue funcionando y, cada vez que tocas algo, aquí al lado te digo qué es y qué opciones tiene. Si buscas cómo se hace algo, escríbelo aquí.",
 "piezas": {
  "cab.marca": {
   "sel": "#cab .m",
   "ruta": "*",
   "t": "Portada",
   "txt": "La palabra «Cocina» lleva siempre a la portada, que es Notas."
  },
  "cab.secciones": {
   "sel": "#cab nav",
   "ruta": "*",
   "t": "Secciones",
   "txt": "Las ocho partes de la web. La que estás viendo sale subrayada. En el móvil la fila se desliza de lado para ver las que no caben.",
   "haz": "Pruébalo: pulsa «Recetas»."
  },
  "cab.s-notas": {
   "sel": "#cab nav a[href='#/notas']",
   "ruta": "*",
   "t": "Notas",
   "txt": "Lienzos en blanco para apuntar, dibujar y pegar fotos, audios e iconos."
  },
  "cab.s-recetas": {
   "sel": "#cab nav a[href='#/recetas']",
   "ruta": "*",
   "t": "Recetas",
   "txt": "Todas las recetas, por orden alfabético y con filtros."
  },
  "cab.s-aprender": {
   "sel": "#cab nav a[href='#/aprender']",
   "ruta": "*",
   "t": "Aprender",
   "txt": "Platos que quieres que te salgan mejor, con tus intentos apuntados, e itinerarios para aprender poco a poco."
  },
  "cab.s-tecnica": {
   "sel": "#cab nav a[href='#/tecnica']",
   "ruta": "*",
   "t": "Técnica",
   "txt": "Catálogo de técnicas: qué son, cómo se hacen y con qué receta practicarlas."
  },
  "cab.s-vacio": {
   "sel": "#cab nav a[href='#/vacio']",
   "ruta": "*",
   "t": "Sous vide",
   "txt": "Tabla de temperaturas y tiempos para cocinar al vacío, con sus fuentes."
  },
  "cab.s-calc": {
   "sel": "#cab nav a[href='#/calc']",
   "ruta": "*",
   "t": "Calculadoras",
   "txt": "Cuentas de cocina: sal, salmuera, masas, moldes, conversiones y tiempos de pasteurizado."
  },
  "cab.s-compra": {
   "sel": "#cab nav a[href='#/compra']",
   "ruta": "*",
   "t": "Cenas",
   "txt": "Planea una cena con varios platos: la lista de la compra y el plan del día salen solos."
  },
  "cab.s-cocina": {
   "sel": "#cab nav a[href='#/cocina']",
   "ruta": "*",
   "t": "Mi cocina",
   "txt": "Fermentos en marcha con avisos, despensa y fichas de utensilios."
  },
  "cab.buscar": {
   "sel": "#q",
   "ruta": "*",
   "t": "Buscar",
   "txt": "Busca en toda la web y, si escribes un tiempo como «10 min», ofrece un temporizador. En el ordenador también se abre con ⌘K o «/».",
   "haz": "Pruébalo: púlsalo y escribe «curry»."
  },
  "cab.nube": {
   "sel": "#nube .nube-b",
   "ruta": "*",
   "t": "Tu cuenta",
   "txt": "Entra con tu cuenta de Google para guardar notas, cenas, Aprender, Mi cocina, favoritas y fotos, y verlas igual en todos tus dispositivos. Sin entrar, todo se queda solo en este navegador."
  },
  "global.aviso": {
   "sel": "#aviso:not([hidden])",
   "ruta": "*",
   "t": "Hoy toca",
   "txt": "Aviso con lo que toca hoy de tus fermentos en marcha. Sale arriba en todas las páginas menos en Mi cocina."
  },
  "global.aviso-hecho": {
   "sel": "#aviso [data-hecho]",
   "ruta": "*",
   "t": "Hecho",
   "txt": "Marca ese paso del fermento como hecho y el aviso desaparece."
  },
  "reloj.caja": {
   "sel": "#relojes .rlj",
   "ruta": "*",
   "t": "Temporizador",
   "txt": "Cuenta atrás que flota abajo a la derecha en todas las páginas, aunque recargues. Puedes tener varios; al acabar pita y parpadea."
  },
  "reloj.mas": {
   "sel": "#relojes [data-rmas]",
   "ruta": "*",
   "t": "Un minuto más",
   "txt": "Añade un minuto a ese temporizador."
  },
  "reloj.pausa": {
   "sel": "#relojes [data-rpausa]",
   "ruta": "*",
   "t": "Pausa",
   "txt": "Para la cuenta atrás; púlsalo otra vez para seguir."
  },
  "reloj.quitar": {
   "sel": "#relojes [data-rfuera]",
   "ruta": "*",
   "t": "Quitar",
   "txt": "Quita el temporizador. Cuando suena, vuelve a pitar cada 10 segundos durante un minuto o hasta que lo quites."
  },
  "paleta.caja": {
   "sel": "#paleta .pal",
   "ruta": "*",
   "t": "Buscador",
   "txt": "Escribe y elige un resultado para ir allí. Con el teclado: flechas para moverte, Intro para abrir y Esc para cerrar."
  },
  "paleta.campo": {
   "sel": "#paleta input",
   "ruta": "*",
   "t": "Qué buscas",
   "txt": "Busca por nombre, país, ingrediente o tipo. Con «10 min» te ofrece un temporizador; con una palabra, ver las recetas que la tienen en el título o añadirla a la despensa.",
   "haz": "Pruébalo: escribe «10 min»."
  },
  "paleta.extra": {
   "sel": "#paleta li [data-extra]",
   "ruta": "*",
   "t": "+ cena",
   "txt": "Añade esa receta a la cena elegida en Cenas y te lleva allí. En el ordenador, ⌘ + Intro hace lo mismo."
  },
  "notas.lienzos": {
   "sel": "#lz",
   "ruta": "notas",
   "t": "Tus lienzos",
   "txt": "La lista de lienzos, hojas infinitas para apuntar y dibujar. Pulsa uno para abrirlo (en el móvil salen como pestañas).",
   "haz": "Pruébalo: pulsa «Ideas sueltas»."
  },
  "notas.lienzo-actual": {
   "sel": "#lz a[aria-current='true']",
   "ruta": "notas",
   "t": "Lienzo abierto",
   "txt": "El lienzo que estás viendo sale marcado."
  },
  "notas.borrar": {
   "sel": "#lz .bz",
   "ruta": "notas",
   "t": "Borrar lienzo",
   "txt": "Borra el lienzo con todo lo que tiene. Antes pregunta en la misma fila; nada se borra sin confirmar."
  },
  "notas.nuevo": {
   "sel": "#nuevo",
   "ruta": "notas",
   "t": "Lienzo nuevo",
   "txt": "Crea un lienzo vacío y lo abre.",
   "haz": "Pruébalo: pulsa «+ Lienzo nuevo»."
  },
  "notas.lienzo": {
   "sel": ".pane.activo, .pane",
   "ruta": "notas",
   "t": "El lienzo",
   "txt": "La hoja de puntos. Arrastra para moverte; para acercar, usa la rueda con ⌘ (Ctrl en Windows). En el ordenador se ven dos lienzos a la vez.",
   "txtMovil": "La hoja de puntos. Arrastra para moverte y pellizca con dos dedos para acercar o alejar."
  },
  "notas.nombre": {
   "sel": ".pane.activo .nombre, .pane .nombre",
   "ruta": "notas",
   "t": "Nombre del lienzo",
   "txt": "Toca el nombre y cámbialo. Se guarda solo."
  },
  "notas.herramientas": {
   "sel": "#barra-l, .nts .herr",
   "ruta": "notas",
   "t": "Herramientas",
   "txt": "Lo que hace el dedo o el ratón en el lienzo: mover, seleccionar, dibujar, borrar, escribir… La elegida sale marcada; en el ordenador, cada una tiene su letra de atajo."
  },
  "notas.mover": {
   "sel": "[data-h='mover']",
   "ruta": "notas",
   "t": "Mover",
   "txt": "Arrastra para desplazarte por el lienzo y para mover lo que toques."
  },
  "notas.selec": {
   "sel": "[data-h='selec']",
   "ruta": "notas",
   "t": "Seleccionar",
   "txt": "Toca algo para elegirlo, o arrastra un recuadro para elegir varias cosas. Encima sale un menú negro con lo que puedes hacer."
  },
  "notas.lapiz": {
   "sel": "[data-h='lapiz']",
   "ruta": "notas",
   "t": "Lápiz",
   "txt": "Dibuja a mano alzada con el color elegido.",
   "haz": "Pruébalo: pulsa «Lápiz» y dibuja algo en el lienzo."
  },
  "notas.resaltar": {
   "sel": "[data-h='resaltar']",
   "ruta": "notas",
   "t": "Resaltador",
   "txt": "Trazo grueso y transparente que queda debajo de lo demás, para subrayar."
  },
  "notas.goma": {
   "sel": "[data-h='borrar']",
   "ruta": "notas",
   "t": "Goma",
   "txt": "De un dibujo borra solo el trozo que tocas; textos, notas, iconos, fotos y audios se borran enteros."
  },
  "notas.texto": {
   "sel": "[data-h='texto']",
   "ruta": "notas",
   "t": "Texto",
   "txt": "Toca el lienzo y escribe."
  },
  "notas.nota": {
   "sel": "[data-h='nota']",
   "ruta": "notas",
   "t": "Nota",
   "txt": "Pega una nota adhesiva de color en el sitio que toques, para escribir dentro."
  },
  "notas.formas": {
   "sel": "[data-h='forma'], .pop [data-forma='rect']",
   "ruta": "notas",
   "t": "Formas",
   "txt": "Rectángulo, elipse o flecha: arrastra para dibujarla. Con la tecla Mayúsculas (⇧) sale un cuadrado, un círculo o una flecha recta, horizontal o en diagonal."
  },
  "notas.conector": {
   "sel": "[data-h='conector']",
   "ruta": "notas",
   "t": "Conector",
   "txt": "Flecha que une dos cosas del lienzo y las sigue cuando las mueves. Arrastra de una a otra."
  },
  "notas.colores": {
   "sel": ".herr [data-h='color'], #barra-l .lcol",
   "ruta": "notas",
   "t": "Color",
   "txt": "Color de lo nuevo que dibujes o escribas: lápiz, resaltador, texto, formas, conectores e iconos.",
   "con": "#barra-l .lcol"
  },
  "notas.audio": {
   "sel": "[data-h='audio']",
   "ruta": "notas",
   "t": "Audio",
   "txt": "Graba una nota de voz de hasta 10 minutos y, si el navegador puede, la pasa a texto. Púlsalo otra vez para parar."
  },
  "notas.foto": {
   "sel": "[data-h='foto']",
   "ruta": "notas",
   "t": "Foto",
   "txt": "Pone una foto de tu dispositivo (o hecha con la cámara) en el centro de lo que ves."
  },
  "notas.iconos": {
   "sel": "#iconos-l, [data-h='iconos']",
   "ruta": "notas",
   "t": "Iconos",
   "txt": "Más de 400 dibujos de ingredientes y utensilios. Toca uno para ponerlo en el centro de lo que ves; en el ordenador también puedes arrastrarlo al lienzo.",
   "haz": "Pruébalo: busca «ajo» y toca el icono.",
   "con": ".pnl-ic"
  },
  "notas.iconos-buscar": {
   "sel": ".pnl-ic input",
   "ruta": "notas",
   "t": "Buscar icono",
   "txt": "Escribe un nombre (ajo, palillos, gamba…) y salen los iconos que coinciden."
  },
  "notas.iconos-estilo": {
   "sel": ".pnl-ic .estilo",
   "ruta": "notas",
   "t": "Dibujo o color",
   "txt": "Cambia el estilo de todos los iconos: de línea, en el color elegido, o a todo color."
  },
  "notas.iconos-cats": {
   "sel": ".pnl-ic .cats select",
   "ruta": "notas",
   "t": "Categorías",
   "txt": "Muestra solo una categoría de iconos (verduras, pescados, utensilios…)."
  },
  "notas.deshacer": {
   "sel": "[data-h='deshacer']",
   "ruta": "notas",
   "t": "Deshacer",
   "txt": "Deshace lo último que hiciste en el lienzo activo (⌘Z en el ordenador)."
  },
  "notas.uno": {
   "sel": "[data-h='uno'], [data-h='dos']",
   "ruta": "notas",
   "t": "Uno o dos lienzos",
   "txt": "Cambia entre ver un lienzo o dos lado a lado. En el ordenador, con dos abiertos puedes copiar de uno a otro con ⌘C y ⌘V."
  },
  "notas.mas": {
   "sel": "[data-h='mas']",
   "ruta": "notas",
   "t": "Más herramientas",
   "txt": "En el móvil, abre lo que no cabe en la barra: resaltador, nota, conector, formas, foto y ver uno o dos lienzos."
  },
  "notas.zoom": {
   "sel": ".pane.activo .zoom, .pane .zoom",
   "ruta": "notas",
   "t": "Barra del lienzo",
   "txt": "Vistas guardadas, zoom, ver todo y minimapa del lienzo."
  },
  "notas.marcador": {
   "sel": ".pane.activo [data-z='escenas'], .pane [data-z='escenas']",
   "ruta": "notas",
   "t": "Vistas guardadas",
   "txt": "Guarda el sitio y el zoom que estás viendo con un nombre, para volver ahí de un toque."
  },
  "notas.alejar": {
   "sel": ".pane.activo [data-z='menos'], .pane [data-z='menos']",
   "ruta": "notas",
   "t": "Alejar",
   "txt": "Aleja la vista para ver más lienzo."
  },
  "notas.porcentaje": {
   "sel": ".pane.activo .zoom span, .pane .zoom span",
   "ruta": "notas",
   "t": "Zoom",
   "txt": "El zoom actual. Tócalo para volver al 100 %."
  },
  "notas.acercar": {
   "sel": ".pane.activo [data-z='mas'], .pane [data-z='mas']",
   "ruta": "notas",
   "t": "Acercar",
   "txt": "Acerca la vista. Se puede llegar muy cerca para escribir en pequeño."
  },
  "notas.vertodo": {
   "sel": ".pane.activo [data-z='encajar'], .pane [data-z='encajar']",
   "ruta": "notas",
   "t": "Ver todo",
   "txt": "Ajusta la vista para que quepa todo lo que hay en el lienzo. No es pantalla completa."
  },
  "notas.minimapa": {
   "sel": ".pane.activo [data-z='mapa'], .pane [data-z='mapa']",
   "ruta": "notas",
   "t": "Minimapa",
   "txt": "Muestra u oculta un mapa pequeño del lienzo. Toca o arrastra en él para ir a otra zona."
  },
  "notas.mapa": {
   "sel": ".pane .mapa:not([hidden])",
   "ruta": "notas",
   "t": "El minimapa",
   "txt": "Todo el lienzo en pequeño; el recuadro es lo que ves ahora."
  },
  "notas.flecha": {
   "sel": ".pane .flecha",
   "ruta": "notas",
   "t": "Fuera de la vista",
   "txt": "Avisa de que hay algo fuera de la pantalla en esa dirección. Tócala para ir hasta ello."
  },
  "notas.msel": {
   "sel": ".pane .msel",
   "ruta": "notas",
   "t": "Menú de lo elegido",
   "txt": "Duplicar, traer delante o mandar detrás, agrandar o achicar, color, bloquear y borrar lo que has seleccionado."
  },
  "recetas.letras": {
   "sel": ".letras",
   "ruta": "recetas",
   "t": "Letras",
   "txt": "Toca una letra para saltar a las recetas que empiezan por ella. Las grises no tienen ninguna."
  },
  "recetas.contador": {
   "sel": ".letras > span",
   "ruta": "recetas",
   "t": "Cuántas salen",
   "txt": "Cuántas recetas cumplen los filtros que has puesto."
  },
  "recetas.indice": {
   "sel": ".indice",
   "ruta": "recetas",
   "t": "Índice",
   "txt": "Todas las recetas por orden alfabético, con su país. Las favoritas llevan ★. Toca una para abrirla."
  },
  "recetas.fila": {
   "sel": ".indice li a",
   "ruta": "recetas",
   "t": "Una receta",
   "txt": "Tócala para abrir la receta completa.",
   "haz": "Pruébalo: abre la primera."
  },
  "recetas.filtros": {
   "sel": "#filtros",
   "ruta": "recetas",
   "t": "Filtrar",
   "txt": "Tarjetas para quedarte solo con lo que buscas: origen, tipo, lo que lleva y cómo se hace. Si eliges varias, salen las recetas que cumplen todas (en el móvil, cada fila se desliza de lado)."
  },
  "recetas.filtro": {
   "sel": "#filtros .fz",
   "ruta": "recetas",
   "t": "Un filtro",
   "txt": "Cada tarjeta dice cuántas recetas quedarían. Tócala para activarla y otra vez para quitarla.",
   "haz": "Pruébalo: toca «Tailandia»."
  },
  "recetas.quitar": {
   "sel": "[data-fz-limpiar]",
   "ruta": "recetas",
   "t": "Quitar filtros",
   "txt": "Quita todos los filtros de golpe."
  },
  "recetas.busqueda": {
   "sel": ".qchip",
   "ruta": "recetas",
   "t": "Lo que buscaste",
   "txt": "El índice solo muestra las recetas con esa palabra en el título. Tócalo para quitar la búsqueda."
  },
  "receta.volver": {
   "sel": ".rec .meta a[href='#/recetas']",
   "ruta": "receta",
   "t": "Volver",
   "txt": "Vuelve al índice de recetas."
  },
  "receta.titulo": {
   "sel": ".rec h1",
   "ruta": "receta",
   "t": "La receta",
   "txt": "Nombre del plato, con su país y cuánto sale."
  },
  "receta.cocinar": {
   "sel": "[data-cocinar]",
   "ruta": "receta",
   "t": "Cocinar paso a paso",
   "txt": "Abre la receta a pantalla entera, un paso cada vez, en letra grande y con la pantalla siempre encendida. Si el navegador lo permite, te lee los pasos en voz alta.",
   "haz": "Pruébalo: pulsa «Cocinar paso a paso»."
  },
  "receta.favorita": {
   "sel": "[data-fav]",
   "ruta": "receta",
   "t": "Favorita",
   "txt": "Márcala como favorita: sale con ★ en el índice y en los buscadores, y en el filtro «Favoritas»."
  },
  "receta.cena": {
   "sel": "[data-acompra]",
   "ruta": "receta",
   "t": "Añadir a la cena",
   "txt": "Añade la receta a la cena elegida en Cenas, para que entre en la lista de la compra. Si ya está, te lleva a la cena."
  },
  "receta.aprender": {
   "sel": "[data-aaprender]",
   "ruta": "receta",
   "t": "Quiero aprenderla",
   "txt": "La apunta en Aprender para llevar tus intentos con nota."
  },
  "receta.intro": {
   "sel": ".rec .intro",
   "ruta": "receta",
   "t": "Qué es",
   "txt": "Presentación del plato y de dónde sale la receta."
  },
  "receta.para": {
   "sel": "#ing .pers",
   "ruta": "receta",
   "t": "Para cuántos",
   "txt": "Cambia el número de personas (o de tandas) y las cantidades se recalculan. Lo que no lleva cantidad, a ojo.",
   "haz": "Pruébalo: pulsa «+»."
  },
  "receta.ingredientes": {
   "sel": "#ing ul",
   "ruta": "receta",
   "t": "Ingredientes",
   "txt": "Lo que lleva, con cantidades en gramos y mililitros siempre que se puede."
  },
  "receta.ingrediente": {
   "sel": "#ing li[data-ingk]",
   "ruta": "receta",
   "t": "Tachar ingrediente",
   "txt": "Toca un ingrediente para tacharlo cuando lo tengas listo. Solo dura mientras tengas la página abierta.",
   "haz": "Pruébalo: toca el primero."
  },
  "receta.saber": {
   "sel": ".saber",
   "ruta": "receta",
   "t": "Historia",
   "txt": "De dónde viene el plato y en qué se parece esta receta a la versión tradicional. Toca cada título para abrirlo o cerrarlo."
  },
  "receta.pasos": {
   "sel": ".pas ol",
   "ruta": "receta",
   "t": "Elaboración",
   "txt": "Los pasos, en orden."
  },
  "receta.paso": {
   "sel": "li[data-pasoh]",
   "ruta": "receta",
   "t": "Marcar paso",
   "txt": "Toca un paso para tacharlo cuando lo termines. Solo dura mientras tengas la página abierta."
  },
  "receta.tiempo": {
   "sel": ".pas button.tmp",
   "ruta": "receta",
   "t": "Tiempo",
   "txt": "Los tiempos recuadrados ponen un temporizador al tocarlos. Aparece abajo a la derecha y sigue aunque cambies de página.",
   "haz": "Pruébalo: toca uno."
  },
  "receta.claves": {
   "sel": ".claves",
   "ruta": "receta",
   "t": "Claves",
   "txt": "Lo que hace que salga bien, y los avisos de seguridad."
  },
  "receta.notas": {
   "sel": "[data-mnota]",
   "ruta": "receta",
   "t": "Tus notas",
   "txt": "Apunta lo que cambiarías la próxima vez. Se guarda solo y puedes filtrar luego por «Con nota tuya»."
  },
  "receta.ultima": {
   "sel": ".ultima",
   "ruta": "receta",
   "t": "La última vez",
   "txt": "Cuándo la hiciste, en qué cena, para cuántos y qué tal fue. Sale de las cenas marcadas como hechas."
  },
  "ck.panel": {
   "sel": "#cocinar",
   "ruta": "cocinar",
   "t": "Modo cocinar",
   "txt": "Un paso cada vez, en grande, con la pantalla siempre encendida. Para cambiar de paso también puedes deslizar el dedo o usar las flechas del teclado."
  },
  "ck.paso": {
   "sel": "#cocinar .ck-p",
   "ruta": "cocinar",
   "t": "Paso actual",
   "txt": "El paso que toca, con su número. Desliza a izquierda o derecha para cambiar de paso."
  },
  "ck.siguiente": {
   "sel": "#cocinar .ck-b .sig",
   "ruta": "cocinar",
   "t": "Siguiente",
   "txt": "Pasa al paso siguiente. En el último, «¡Hecho!» cierra el modo cocinar.",
   "haz": "Pruébalo: pulsa «Siguiente»."
  },
  "ck.anterior": {
   "sel": "#cocinar [data-ckpaso='-1']",
   "ruta": "cocinar",
   "t": "Anterior",
   "txt": "Vuelve al paso anterior. En el primer paso sale apagado."
  },
  "ck.barra": {
   "sel": "#cocinar .ck-barra",
   "ruta": "cocinar",
   "t": "Por dónde vas",
   "txt": "Una raya por paso: las de antes, la actual y las que faltan. Toca una raya para saltar a ese paso."
  },
  "ck.ingredientes": {
   "sel": "#cocinar .ck-ing summary",
   "ruta": "cocinar",
   "t": "Ingredientes",
   "txt": "La lista de ingredientes, con las cantidades que elegiste en la receta (en una cena, no cuenta los comensales de la cena). Toca un ingrediente para tacharlo."
  },
  "ck.tmp": {
   "sel": "#cocinar .ck-tmp",
   "ruta": "cocinar",
   "t": "Temporizador del paso",
   "txt": "Pone un temporizador con el tiempo de este paso."
  },
  "ck.voz": {
   "sel": "#cocinar [data-ckvoz]",
   "ruta": "cocinar",
   "t": "Voz",
   "txt": "Te lee cada paso en voz alta y te escucha: di «siguiente», «atrás», «repite», «ingredientes» o «temporizador 5 minutos». Solo sale si el navegador lo permite; pide permiso para el micrófono."
  },
  "ck.vozsel": {
   "sel": "#cocinar [data-ckvozsel]",
   "ruta": "cocinar",
   "t": "Elegir voz",
   "txt": "Cambia la voz que lee los pasos; al elegir una, dice una frase de prueba. Se recuerda para la próxima vez."
  },
  "ck.cerrar": {
   "sel": "#cocinar .ck-der [data-ckfuera]",
   "ruta": "cocinar",
   "t": "Cerrar",
   "txt": "Sale del modo cocinar y vuelve a donde estabas (también con Esc)."
  },
  "ck.platos": {
   "sel": "#cocinar .ck-tabs",
   "ruta": "cocinar",
   "t": "Platos de la cena",
   "txt": "Al cocinar una cena entera, cada plato tiene su pestaña. Al acabar uno, «Siguiente plato» pasa al otro."
  },
  "ap.pestanas": {
   "sel": ".ap-tabs",
   "ruta": "aprender",
   "t": "Mis platos e Itinerarios",
   "txt": "Dos maneras de aprender: tus platos sueltos con sus intentos, o itinerarios largos por etapas."
  },
  "ap.anadir": {
   "sel": "[data-pick='aprender'] input",
   "ruta": "aprender",
   "t": "Quiero aprender…",
   "txt": "Escribe un plato y elígelo de la lista. Si no tiene receta, se apunta igual, sin receta."
  },
  "ap.practicando": {
   "sel": "h3.est",
   "ruta": "aprender",
   "t": "Practicando",
   "txt": "Los platos con algún intento apuntado. Al principio hay datos de ejemplo: puedes borrarlos o cambiarlos."
  },
  "ap.receta": {
   "sel": "section.ap .ver .tj",
   "ruta": "aprender",
   "t": "Su receta",
   "txt": "Abre la receta del plato, si está en la web."
  },
  "ap.intentos": {
   "sel": "section.ap .ints",
   "ruta": "aprender",
   "t": "Intentos",
   "txt": "Cada vez que lo haces: fecha, nota del 1 al 5 y qué cambiaste. Así se ve si mejoras."
  },
  "ap.apuntar": {
   "sel": "section.ap [data-apint]",
   "ruta": "aprender",
   "t": "Apuntar intento",
   "txt": "Abre una ficha para apuntar la nota, la fecha y qué hiciste.",
   "haz": "Pruébalo: pulsa «+ Apuntar intento»."
  },
  "ap.ya": {
   "sel": "section.ap [data-apya]",
   "ruta": "aprender",
   "t": "Ya me sale",
   "txt": "Pasa el plato a «Ya me sale». Puedes devolverlo a practicar cuando quieras."
  },
  "ap.quitar": {
   "sel": "section.ap [data-apquitar]",
   "ruta": "aprender",
   "t": "Quitar",
   "txt": "Quita el plato de Aprender con sus intentos. Lo hace al momento, sin preguntar."
  },
  "ap.estrenar": {
   "sel": ".qu",
   "ruta": "aprender",
   "t": "Por estrenar",
   "txt": "Platos apuntados que aún no has intentado. Cuando guardas el primer intento, pasan a «Practicando»."
  },
  "ap.form": {
   "sel": ".ap-form",
   "ruta": "aprender",
   "t": "Nuevo intento",
   "txt": "Elige una nota del 1 al 5 (es obligatoria), la fecha y escribe qué cambiaste. Luego, «Guardar intento»."
  },
  "ap.nota": {
   "sel": ".ap-form .ap-n",
   "ruta": "aprender",
   "t": "Nota",
   "txt": "Del 1 (mal) al 5 (perfecto). Sin nota no se guarda."
  },
  "ap.guardar": {
   "sel": "[data-apguardar]",
   "ruta": "aprender",
   "t": "Guardar intento",
   "txt": "Guarda el intento en la lista de ese plato."
  },
  "itl.lista": {
   "sel": ".it-lista",
   "ruta": "itinerarios",
   "t": "Itinerarios",
   "txt": "Caminos largos para aprender una cocina por etapas, de lo básico y barato a lo fino, practicando en casa."
  },
  "itl.tarjeta": {
   "sel": ".it-tj",
   "ruta": "itinerarios",
   "t": "Un itinerario",
   "txt": "Cuántas etapas y prácticas tiene, cuántas te salen ya y cuál toca ahora. Tócalo para abrirlo.",
   "haz": "Pruébalo: abre «Sushi»."
  },
  "it.volver": {
   "sel": ".it .volver",
   "ruta": "itinerario",
   "t": "Volver",
   "txt": "Vuelve a la lista de itinerarios."
  },
  "it.progreso": {
   "sel": ".it-res",
   "ruta": "itinerario",
   "t": "Tu progreso",
   "txt": "Cuántas prácticas te salen ya y cuántas pruebas llevas apuntadas."
  },
  "it.etapa": {
   "sel": ".it-e h2",
   "ruta": "itinerario",
   "t": "Etapa",
   "txt": "Cada etapa agrupa varias prácticas. A la derecha, cuántas ya te salen."
  },
  "it.objetivo": {
   "sel": ".it-obj",
   "ruta": "itinerario",
   "t": "Al acabar",
   "txt": "Lo que sabrás hacer cuando termines la etapa."
  },
  "it.practica": {
   "sel": "details.it-p.sig > summary, details.it-p > summary",
   "ruta": "itinerario",
   "t": "Práctica",
   "txt": "Un ejercicio concreto. La que toca ahora sale abierta y marcada «Ahora». Toca el título para abrir o cerrar cualquiera."
  },
  "it.enlaces": {
   "sel": "details.it-p[open] .it-ln",
   "ruta": "itinerario",
   "t": "Receta y técnica",
   "txt": "Enlaces a la receta y a la técnica que se practican aquí."
  },
  "it.apuntar": {
   "sel": "details.it-p[open] [data-itint]",
   "ruta": "itinerario",
   "t": "Apuntar prueba",
   "txt": "Apunta cómo te salió esta práctica: nota del 1 al 5, fecha y qué hiciste.",
   "haz": "Pruébalo: pulsa «+ Apuntar prueba»."
  },
  "it.form": {
   "sel": ".it .ap-form",
   "ruta": "itinerario",
   "t": "Nueva prueba",
   "txt": "Elige la nota (obligatoria), la fecha y escribe qué hiciste. Luego, «Guardar prueba»."
  },
  "it.ya": {
   "sel": "details.it-p[open] [data-itya]",
   "ruta": "itinerario",
   "t": "Ya me sale",
   "txt": "Marca la práctica como superada (✓). La siguiente pasa a ser la que toca."
  },
  "it.dibujo": {
   "sel": "details.it-p[open] .it-dib",
   "ruta": "itinerario",
   "t": "Dibujos",
   "txt": "Viñetas paso a paso que enseñan el gesto o la forma."
  },
  "it.fuentes": {
   "sel": ".it-e .fu",
   "ruta": "itinerario",
   "t": "Fuentes",
   "txt": "De dónde sale lo que se cuenta en la etapa."
  },
  "tec.buscar": {
   "sel": "[data-qt]",
   "ruta": "tecnica",
   "t": "Buscar técnica",
   "txt": "Escribe y la lista se filtra al momento."
  },
  "tec.niveles": {
   "sel": ".tec-f [data-nivel='']",
   "ruta": "tecnica",
   "t": "Dificultad",
   "txt": "Muestra solo las técnicas básicas, medias o avanzadas.",
   "con": ".tec-f [data-nivel]"
  },
  "tec.categoria": {
   "sel": ".tcat h2",
   "ruta": "tecnica",
   "t": "Categoría",
   "txt": "Las técnicas van agrupadas (cortes, calor seco, salsas, fermentar…), con cuántas hay en cada grupo."
  },
  "tec.tarjeta": {
   "sel": ".tt",
   "ruta": "tecnica",
   "t": "Una técnica",
   "txt": "Arriba, su dificultad y cuántas recetas la usan. Tócala para ver cómo se hace."
  },
  "ft.volver": {
   "sel": ".rec .meta a[href='#/tecnica']",
   "ruta": "tecnica-ficha",
   "t": "Volver",
   "txt": "Vuelve al catálogo de técnicas."
  },
  "ft.que": {
   "sel": ".rec .intro",
   "ruta": "tecnica-ficha",
   "t": "Qué es",
   "txt": "Para qué sirve la técnica y otros nombres con los que se conoce."
  },
  "ft.practica": {
   "sel": ".rec .ing",
   "ruta": "tecnica-ficha",
   "t": "Practícala con",
   "txt": "Recetas de la web que usan esta técnica, para practicarla."
  },
  "ft.quiero": {
   "sel": "[data-tecapr]",
   "ruta": "tecnica-ficha",
   "t": "Quiero practicarla",
   "txt": "La apunta en Aprender para llevar tus intentos."
  },
  "ft.como": {
   "sel": ".rec .pas",
   "ruta": "tecnica-ficha",
   "t": "Cómo se hace",
   "txt": "Los pasos de la técnica, en orden."
  },
  "ft.clave": {
   "sel": ".rec .claves",
   "ruta": "tecnica-ficha",
   "t": "La clave",
   "txt": "El detalle que más cuenta para que salga bien."
  },
  "sv.buscar": {
   "sel": "[data-qv]",
   "ruta": "vacio",
   "t": "Buscar",
   "txt": "Escribe lo que vas a cocinar (lengua, presa, huevo…) y la tabla se filtra.",
   "haz": "Pruébalo: escribe «huevo»."
  },
  "sv.grupos": {
   "sel": ".sv-g",
   "ruta": "vacio",
   "t": "Grupos",
   "txt": "Muestra solo vacuno, cerdo, pescado, huevos…"
  },
  "sv.fila": {
   "sel": "details.svf > summary",
   "ruta": "vacio",
   "t": "Una entrada",
   "txt": "Temperatura y tiempo de un vistazo. Tócala para ver cada punto, cómo prepararlo, cómo acabarlo y las fuentes."
  },
  "sv.puntos": {
   "sel": "details.svf[open] .pts",
   "ruta": "vacio",
   "t": "Puntos",
   "txt": "Cada punto de cocción con su temperatura y su tiempo."
  },
  "sv.tmp": {
   "sel": "details.svf[open] .tmp",
   "ruta": "vacio",
   "t": "Temporizador",
   "txt": "Pone un temporizador con el tiempo de ese punto."
  },
  "sv.foto": {
   "sel": "details.svf[open] .svadd",
   "ruta": "vacio",
   "t": "+ Foto",
   "txt": "Guarda una foto de cómo te quedó, junto a esa temperatura, para comparar la próxima vez."
  },
  "sv.pasteurizar": {
   "sel": ".sv-r a.tj",
   "ruta": "vacio",
   "t": "¿Cuánto para pasteurizar?",
   "txt": "Calculadora del tiempo según el grosor y la temperatura del baño."
  },
  "sv.reglas": {
   "sel": "details.regla",
   "ruta": "vacio",
   "t": "Reglas",
   "txt": "Normas de seguridad del cocinado al vacío. Toca cada una para leerla."
  },
  "calc.lista": {
   "sel": ".cnav",
   "ruta": "calc",
   "t": "Qué quieres saber",
   "txt": "Las calculadoras, agrupadas por pregunta. Elige una. En el móvil la fila se desliza de lado."
  },
  "calc.caja": {
   "sel": ".cbox",
   "ruta": "calc",
   "t": "La calculadora",
   "txt": "Cambia cualquier número y la respuesta se rehace sola."
  },
  "calc.campo": {
   "sel": ".cbox .cf input",
   "ruta": "calc",
   "t": "Datos",
   "txt": "Escribe tus cantidades. Los números que vienen puestos son solo de ejemplo."
  },
  "calc.chips": {
   "sel": ".cchips",
   "ruta": "calc",
   "t": "Valores típicos",
   "txt": "Pone de un toque un valor habitual."
  },
  "calc.resultado": {
   "sel": "#cr",
   "ruta": "calc",
   "t": "Respuesta",
   "txt": "El resultado, en una frase."
  },
  "calc.como": {
   "sel": ".cexp",
   "ruta": "calc",
   "t": "Cómo se calcula",
   "txt": "Tócalo para ver la fórmula y lo que conviene saber."
  },
  "calc.receta": {
   "sel": "[data-pick='calc'] input",
   "ruta": "calc",
   "t": "Receta",
   "txt": "Elige la receta, luego el ingrediente y cuánto tienes de él: te dice cuánto poner de lo demás."
  },
  "calc.tmp": {
   "sel": ".cbox .ctmp",
   "ruta": "calc",
   "t": "Temporizador",
   "txt": "Pone un temporizador con el tiempo que ha calculado."
  },
  "cn.cenas": {
   "sel": ".cenas:not(.pasadas)",
   "ruta": "compra",
   "t": "Tus cenas",
   "txt": "Las próximas cenas. La elegida sale marcada; toca otra para verla. Al empezar hay una de ejemplo."
  },
  "cn.nueva": {
   "sel": "[data-cnueva]",
   "ruta": "compra",
   "t": "Otra cena",
   "txt": "Crea una cena nueva, vacía, para 4.",
   "haz": "Pruébalo: pulsa «+ Otra cena»."
  },
  "cn.nombre": {
   "sel": ".cn-nom",
   "ruta": "compra",
   "t": "Nombre",
   "txt": "El nombre de la cena, en grande. Tócalo para cambiarlo."
  },
  "cn.fecha": {
   "sel": "[data-cfecha]",
   "ruta": "compra",
   "t": "Fecha y hora",
   "txt": "Con la hora, te dice a qué hora empezar cada plato. Con la fecha, puedes llevarla al calendario.",
   "con": "[data-chora]"
  },
  "cn.hecha": {
   "sel": "[data-checha]",
   "ruta": "compra",
   "t": "¿Ya la hicisteis?",
   "txt": "Márcala como hecha para apuntar qué tal fue cada plato y si sobró; pasa a «Ya hechas». Si no tenía fecha, se le pone la de hoy."
  },
  "cn.aporto": {
   "sel": ".aporto",
   "ruta": "compra",
   "t": "Qué haces tú",
   "txt": "Elige si haces toda la cena, la mitad, un cuarto o solo llevas un plato. Las cantidades se ajustan a tu parte."
  },
  "cn.comensales": {
   "sel": ".pers.grande",
   "ruta": "compra",
   "t": "Comensales",
   "txt": "Cuántos vais a ser. La lista de la compra se recalcula."
  },
  "cn.irlista": {
   "sel": "[data-irlista]",
   "ruta": "compra",
   "t": "Ir a la lista",
   "txt": "Baja hasta la lista de la compra."
  },
  "cn.anadir": {
   "sel": "[data-pick='cena'] input",
   "ruta": "compra",
   "t": "Añadir un plato",
   "txt": "Escribe (curry, tacos, salsa…) y elige de la lista. Con el campo vacío salen primero tus favoritas.",
   "haz": "Pruébalo: escribe «curry» y elige uno."
  },
  "cn.plato": {
   "sel": "li.pl:not(.otro)",
   "ruta": "compra",
   "t": "Un plato",
   "txt": "Cada plato de la cena. Toca el nombre para ver la receta; la × lo quita de la cena."
  },
  "cn.partes": {
   "sel": "li.pl .partes",
   "ruta": "compra",
   "t": "Cada uno come",
   "txt": "Cuánto de ese plato come cada persona: ración entera, media, un tercio o un cuarto. Debajo, cuántas veces se multiplica la receta."
  },
  "cn.yahecha": {
   "sel": "[data-yahecho]",
   "ruta": "compra",
   "t": "¿Ya está hecha?",
   "txt": "Si ese plato ya lo tienes hecho, sale de la lista de la compra y del plan."
  },
  "cn.otro": {
   "sel": "details.otro-d > summary",
   "ruta": "compra",
   "t": "Plato de otra persona",
   "txt": "Apunta un plato que trae alguien (postre, vino…). Cuenta para repartir raciones pero no entra en tu lista."
  },
  "cn.reparto": {
   "sel": ".reparto",
   "ruta": "compra",
   "t": "Reparto",
   "txt": "Explica cómo se ha repartido la ración entre los platos."
  },
  "cn.plan": {
   "sel": ".plan, .plan-h",
   "ruta": "compra",
   "t": "Plan del día",
   "txt": "Con la hora de la cena, a qué hora empezar cada plato según los tiempos de sus pasos. Lo de más de 6 horas sale aparte, en «Antes»."
  },
  "cn.cocinar": {
   "sel": "[data-ccocinar]",
   "ruta": "compra",
   "t": "Cocinar la cena",
   "txt": "Abre el modo cocinar con los platos que faltan por hacer, uno detrás de otro."
  },
  "cn.repetir": {
   "sel": "[data-crepetir]",
   "ruta": "compra",
   "t": "Repetir esta cena",
   "txt": "Crea una copia con los mismos platos para otro día."
  },
  "cn.calendario": {
   "sel": "[data-cics]",
   "ruta": "compra",
   "t": "Al calendario",
   "txt": "Descarga la cena como evento para tu calendario."
  },
  "cn.borrar": {
   "sel": "[data-cborrar]",
   "ruta": "compra",
   "t": "Borrar esta cena",
   "txt": "Borra la cena elegida. Lo hace al momento, sin preguntar."
  },
  "cn.lista": {
   "sel": "#lista-c",
   "ruta": "compra",
   "t": "Lista de la compra",
   "txt": "Todo lo que hace falta, sumado, por pasillos y con el plato de cada cosa. En el móvil está más abajo."
  },
  "cn.articulo": {
   "sel": "#lista-c label.art",
   "ruta": "compra",
   "t": "Lo tengo",
   "txt": "Marca lo que ya tienes en casa: baja al final de su grupo y deja de contar como «por comprar»."
  },
  "cn.ocultar": {
   "sel": "[data-cocultar]",
   "ruta": "compra",
   "t": "Ocultar lo que tengo",
   "txt": "Esconde de la lista lo que ya has marcado."
  },
  "cn.directo": {
   "sel": "[data-cdirecto]",
   "ruta": "compra",
   "t": "Compartir en directo",
   "txt": "Crea una lista que se actualiza sola en el móvil de cada uno: lo que marca una persona lo ven las demás. Hace falta entrar con Google."
  },
  "cn.compartir": {
   "sel": "[data-compartir]",
   "ruta": "compra",
   "t": "Compartir",
   "txt": "Manda la lista como texto por WhatsApp, correo u otra aplicación."
  },
  "cn.copiar": {
   "sel": "[data-copiar]",
   "ruta": "compra",
   "t": "Copiar",
   "txt": "Copia la lista como texto, para pegarla donde quieras."
  },
  "cn.valorar": {
   "sel": ".memo",
   "ruta": "compra",
   "t": "¿Qué tal?",
   "txt": "En una cena hecha, apunta qué tal salió cada plato y si sobró. La próxima vez que lo pongas, la web te lo recuerda."
  },
  "cn.comofue": {
   "sel": ".como-fue",
   "ruta": "compra",
   "t": "Cómo fue",
   "txt": "Quién vino y lo que quieras recordar de la cena."
  },
  "cn.pendiente": {
   "sel": ".valora",
   "ruta": "compra",
   "t": "¿Qué tal fue?",
   "txt": "Cenas con fecha pasada que no has marcado como hechas. «Apuntarlo» la marca y te lleva a valorarla."
  },
  "lv.entrar": {
   "sel": ".lv [data-nube='entrar']",
   "ruta": "lista",
   "t": "Entrar con Google",
   "txt": "La lista en directo solo se ve con una cuenta de Google. Entra y aparece."
  },
  "lv.enlace": {
   "sel": "[data-lvcompartir]",
   "ruta": "lista",
   "t": "Mandar el enlace",
   "txt": "Comparte el enlace de la lista. Quien lo abra y entre con su cuenta puede marcar y añadir."
  },
  "lv.anadir": {
   "sel": "[data-lvnuevo]",
   "ruta": "lista",
   "t": "Añadir",
   "txt": "Añade algo que no venía en la cena (pan, hielo…)."
  },
  "lv.articulo": {
   "sel": ".lv .lista label.art",
   "ruta": "lista",
   "t": "Comprado",
   "txt": "Márcalo al cogerlo. Los demás lo ven al momento; sin cobertura se manda al volver la red."
  },
  "lv.sync": {
   "sel": "[data-lvsync]",
   "ruta": "lista",
   "t": "Añadir lo que falte",
   "txt": "Si has cambiado la cena, añade a la lista lo nuevo."
  },
  "lv.despensa": {
   "sel": "[data-lvdesp]",
   "ruta": "lista",
   "t": "A la despensa",
   "txt": "Pasa lo comprado a tu despensa como «Hay»."
  },
  "mc.fermentos": {
   "sel": ".mc-f h2",
   "ruta": "cocina",
   "t": "Fermentos en marcha",
   "txt": "Lo que tienes fermentando o curando, con el día en que va y lo que toca hacer."
  },
  "mc.empezar": {
   "sel": ".empezar",
   "ruta": "cocina",
   "t": "Empezar",
   "txt": "Pulsa uno para ponerlo en marcha. Cada uno trae sus pasos y sus tiempos; cuando abras la web, arriba verás lo que toca."
  },
  "mc.desde": {
   "sel": "#f-inicio",
   "ruta": "cocina",
   "t": "Desde",
   "txt": "Fecha y hora en que lo empezaste. Cámbiala antes de pulsar si lo empezaste otro día."
  },
  "mc.fermento": {
   "sel": ".fer",
   "ruta": "cocina",
   "t": "Un fermento",
   "txt": "Desde cuándo está, una barra con lo que lleva, lo que toca hoy y lo siguiente."
  },
  "mc.hecho": {
   "sel": ".fer [data-hecho]",
   "ruta": "cocina",
   "t": "Hecho",
   "txt": "Marca ese paso como hecho."
  },
  "mc.terminar": {
   "sel": "[data-fterminar]",
   "ruta": "cocina",
   "t": "Terminar",
   "txt": "Lo da por acabado y pasa a «Terminados»."
  },
  "mc.despensa": {
   "sel": ".mc-d h2",
   "ruta": "cocina",
   "t": "Despensa",
   "txt": "Lo que tienes en casa. Lo que está como «Hay» sale ya marcado en la lista de la compra; lo de «Queda poco» o «Se acabó», en «Reponer»."
  },
  "mc.anadir": {
   "sel": "[data-pick='desp'] input",
   "ruta": "cocina",
   "t": "Añadir a la despensa",
   "txt": "Escribe un ingrediente y elígelo, o añádelo tal cual."
  },
  "mc.sugeridos": {
   "sel": ".sug",
   "ruta": "cocina",
   "t": "Lo más usado",
   "txt": "Los ingredientes que más se repiten en las recetas. Toca uno para añadirlo como «Hay».",
   "haz": "Pruébalo: toca «+ Sal»."
  },
  "mc.estado": {
   "sel": "ul.desp .dst",
   "ruta": "cocina",
   "t": "Estado en la despensa",
   "txt": "Cambia el estado de cada cosa de la despensa; la × la quita."
  },
  "mc.utensilios": {
   "sel": ".mc-u a.tj",
   "ruta": "cocina",
   "t": "Utensilios",
   "txt": "Fichas de utensilios: cuchillos, piedras, morteros, hierro, brasa… y cómo usarlos."
  },
  "ut.indice": {
   "sel": ".indice",
   "ruta": "utensilios",
   "t": "Utensilios",
   "txt": "Todos los utensilios por orden alfabético. Toca uno para ver para qué sirve y cómo se usa."
  },
  "ut.ficha": {
   "sel": "#ficha",
   "ruta": "utensilios",
   "t": "Resumen",
   "txt": "Al pasar el ratón por un utensilio, aquí sale su resumen."
  },
  "cab.guia": {
   "sel": "[data-guia]",
   "ruta": "*",
   "t": "La guía",
   "txt": "Este botón (o la tecla ?) pone la web en negativo y te explica cada cosa. Púlsalo otra vez para salir."
  },
  "cn.quitar": {
   "sel": "li.pl .x",
   "ruta": "compra",
   "t": "Quitar plato",
   "txt": "Quita ese plato de la cena. Lo hace al momento, sin preguntar."
  },
  "mc.quitar": {
   "sel": "[data-fquitar]",
   "ruta": "cocina",
   "t": "Quitar",
   "txt": "Quita el fermento de la lista. Lo hace al momento, sin preguntar."
  },
  "ap.borrarint": {
   "sel": "[data-apborrarint]",
   "ruta": "aprender",
   "t": "Borrar intento",
   "txt": "Borra ese intento. Lo hace al momento, sin preguntar."
  },
  "lv.limpiar": {
   "sel": "[data-lvlimpiar]",
   "ruta": "lista",
   "t": "Quitar lo comprado",
   "txt": "Borra de la lista lo que ya está marcado, para todos."
  },
  "calc.modo": {
   "sel": ".cmodo",
   "ruta": "calc",
   "t": "Cómo cuenta el %",
   "txt": "Si el porcentaje de tu receta es sobre el total (sal y agua) o solo sobre el agua. Cambia el resultado."
  },
  "ut.titulo": {
   "sel": ".rec h1",
   "ruta": "utensilio",
   "t": "Utensilio",
   "txt": "Nombre del utensilio. Debajo, para qué sirve y cómo se usa."
  },
  "ut.letras": {
   "sel": ".letras",
   "ruta": "utensilios",
   "t": "Letras",
   "txt": "Toca una letra para saltar a los utensilios que empiezan por ella."
  },
  "ut.contador": {
   "sel": ".letras > span",
   "ruta": "utensilios",
   "t": "Cuántos hay",
   "txt": "Cuántos utensilios hay en la lista."
  }
 },
 "paginas": [
  {
   "id": "cocinar",
   "nombre": "Modo cocinar",
   "resumen": "La receta a pantalla entera, un paso cada vez, con temporizadores y voz.",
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
   "resumen": "Lienzos en blanco para apuntar ideas, dibujar y pegar fotos, audios e iconos; es la portada.",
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
   "resumen": "Todas las recetas por orden alfabético, con filtros para encontrar lo que buscas.",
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
   "resumen": "Una receta completa: ingredientes que se recalculan, pasos que se marcan y temporizadores.",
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
   "ruta": "^#/(aprender|quiero)$",
   "nombre": "Aprender",
   "resumen": "Los platos que quieres que te salgan mejor, con cada intento apuntado y su nota.",
   "recorrido": [
    "ap.pestanas",
    "ap.anadir",
    "ap.practicando",
    "ap.intentos",
    "ap.apuntar",
    "ap.ya",
    "ap.estrenar"
   ],
   "url": "#/aprender"
  },
  {
   "id": "itinerarios",
   "ruta": "^#/aprender/itinerarios$",
   "nombre": "Itinerarios",
   "resumen": "Caminos largos para aprender una cocina por etapas, practicando en casa.",
   "recorrido": [
    "ap.pestanas",
    "itl.lista",
    "itl.tarjeta"
   ],
   "url": "#/aprender/itinerarios"
  },
  {
   "id": "itinerario",
   "ruta": "^#/aprender/itinerarios/[^/]+$",
   "nombre": "Itinerario",
   "resumen": "Las etapas y prácticas de un itinerario, con tus pruebas y lo que ya te sale.",
   "recorrido": [
    "it.progreso",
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
   "resumen": "Catálogo de técnicas de cocina, de lo básico a lo fino.",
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
   "nombre": "Técnica",
   "resumen": "Qué es una técnica, cómo se hace, la clave y con qué receta practicarla.",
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
   "resumen": "Temperaturas y tiempos para cocinar al vacío, con cómo acabar cada cosa.",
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
   "resumen": "Cuentas de cocina: una pregunta a la vez, con la respuesta en una frase.",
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
   "ruta": "^#/(compra|cenas)$",
   "nombre": "Cenas",
   "resumen": "Planea una cena: eliges platos y comensales, y salen la lista de la compra y el plan del día.",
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
   "nombre": "Lista compartida",
   "resumen": "Una lista de la compra en directo: lo que marca una persona lo ven las demás.",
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
   "resumen": "Fermentos en marcha con avisos de lo que toca cada día, despensa y fichas de utensilios.",
   "recorrido": [
    "mc.fermentos",
    "mc.empezar",
    "mc.desde",
    "mc.despensa",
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
   "resumen": "Fichas de los utensilios de cocina y cómo usarlos.",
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
   "resumen": "La ficha de un utensilio: para qué sirve y cómo se usa.",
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
   "para": "Las ocho partes, una a una, en un minuto.",
   "fin": "Esa es toda la web. Para cualquier duda, vuelve a la guía con el botón ? de arriba.",
   "pasos": [
    {
     "pieza": "cab.secciones",
     "t": "Las secciones",
     "txt": "La web tiene ocho partes. Te llevo por cada una; luego puedes volver a la que quieras desde esta fila."
    },
    {
     "ir": "#/notas"
    },
    {
     "pieza": "notas.lienzo",
     "t": "Notas",
     "txt": "La portada. Lienzos en blanco para apuntar a mano, dibujar y pegar fotos, audios e iconos."
    },
    {
     "ir": "#/recetas"
    },
    {
     "pieza": "recetas.indice",
     "t": "Recetas",
     "txt": "Todas las recetas de la A a la Z. Con los filtros te quedas con las de un país, un tipo o que lleven algo."
    },
    {
     "ir": "#/aprender"
    },
    {
     "pieza": "ap.pestanas",
     "t": "Aprender",
     "txt": "Los platos que quieres que te salgan mejor, con cada intento y su nota. En «Itinerarios», caminos largos por etapas."
    },
    {
     "ir": "#/tecnica"
    },
    {
     "pieza": "tec.categoria",
     "t": "Técnica",
     "txt": "Catálogo de técnicas: qué son, cómo se hacen y con qué receta practicarlas."
    },
    {
     "ir": "#/vacio"
    },
    {
     "pieza": "sv.fila",
     "t": "Sous vide",
     "txt": "Temperaturas y tiempos para cocinar al vacío, con sus fuentes y cómo acabar cada cosa."
    },
    {
     "ir": "#/calc"
    },
    {
     "pieza": "calc.caja",
     "t": "Calculadoras",
     "txt": "Cuentas de cocina: sal, salmueras, masas, moldes, conversiones. Cambias un número y la respuesta se rehace."
    },
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cn.cenas",
     "t": "Cenas",
     "txt": "Eliges platos y comensales y salen solos la lista de la compra y el plan del día."
    },
    {
     "ir": "#/cocina"
    },
    {
     "pieza": "mc.fermentos",
     "t": "Mi cocina",
     "txt": "Fermentos y curados en marcha, con aviso de lo que toca cada día, la despensa y los utensilios."
    },
    {
     "pieza": "cab.buscar",
     "t": "Buscar",
     "txt": "Para ir directo a cualquier cosa, escribe aquí su nombre."
    },
    {
     "pieza": "cab.guia",
     "t": "La guía",
     "txt": "Y aquí vuelves cuando tengas una duda. En cada página, «Enséñame esta página» o «¿Qué es esto?»."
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
     "txt": "Pulsa «Buscar».",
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
     "txt": "Toca una de las recetas de la lista para abrirla.",
     "espera": {
      "ruta": "^#/recetas/[^/]+$"
     }
    },
    {
     "pieza": "receta.titulo",
     "txt": "Ya estás en la receta. Con «← Recetas» vuelves al índice."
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
   "para": "Ver solo las recetas de un país, de un tipo o que llevan algo.",
   "pasos": [
    {
     "ir": "#/recetas"
    },
    {
     "pieza": "recetas.filtros",
     "txt": "Estas tarjetas filtran el índice. Cada una dice cuántas recetas quedarían."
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
     "txt": "Ahora el índice solo muestra esas recetas. Puedes sumar más filtros."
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
   "para": "Seguir una receta en grande, paso a paso, y si el navegador lo permite, con la voz.",
   "pasos": [
    {
     "ir": "#/recetas/curry-verde-tailandes"
    },
    {
     "pieza": "receta.para",
     "txt": "Elige para cuántas personas; las cantidades se recalculan."
    },
    {
     "pieza": "receta.cocinar",
     "txt": "Pulsa «Cocinar paso a paso».",
     "espera": {
      "existe": "#cocinar"
     }
    },
    {
     "pieza": "ck.paso",
     "txt": "Aquí está el paso que toca, en grande."
    },
    {
     "pieza": "ck.siguiente",
     "txt": "Pulsa «Siguiente» (o desliza el dedo) para avanzar.",
     "espera": {
      "existe": "#cocinar [data-ckpaso='-1']:not([disabled])"
     }
    },
    {
     "pieza": "ck.ingredientes",
     "txt": "Aquí tienes los ingredientes sin salir de la pantalla."
    },
    {
     "pieza": "ck.voz",
     "txt": "Con «Voz», te lee los pasos y puedes decir «siguiente» o «temporizador 5 minutos». Pide permiso para el micrófono."
    },
    {
     "pieza": "ck.cerrar",
     "txt": "Cuando acabes, cierra el modo cocinar.",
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
   "para": "Que la web te avise cuando pase un tiempo.",
   "pasos": [
    {
     "ir": "#/recetas/curry-verde-tailandes"
    },
    {
     "pieza": "receta.tiempo",
     "txt": "Los tiempos recuadrados ponen un temporizador. Toca uno.",
     "espera": {
      "existe": "#relojes .rlj"
     }
    },
    {
     "pieza": "reloj.caja",
     "txt": "Aquí cuenta atrás, en cualquier página. Al acabar pita y parpadea."
    },
    {
     "pieza": "reloj.pausa",
     "txt": "Puedes pausarlo o sumarle un minuto."
    },
    {
     "pieza": "cab.buscar",
     "txt": "Otra manera: pulsa «Buscar»…",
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
     "txt": "Con ✕ quitas un temporizador.",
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
   "t": "Planear una cena y sacar la lista de la compra",
   "para": "Elegir platos y comensales y tener la compra hecha sola.",
   "pasos": [
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cn.cenas",
     "txt": "Aquí están tus cenas. La de ejemplo sirve para curiosear."
    },
    {
     "pieza": "cn.nueva",
     "txt": "Pulsa «+ Otra cena» para empezar una tuya.",
     "espera": {
      "existe": ".platos .vacia"
     }
    },
    {
     "pieza": "cn.nombre",
     "txt": "Toca «Cena nueva» (en grande) y escribe el nombre que quieras."
    },
    {
     "pieza": "cn.comensales",
     "txt": "Pon cuántos vais a ser con − y +."
    },
    {
     "pieza": "cn.anadir",
     "txt": "Escribe «curry» y elige uno de la lista.",
     "espera": {
      "existe": "li.pl:not(.otro)"
     }
    },
    {
     "pieza": "cn.partes",
     "txt": "Elige cuánto de este plato come cada persona: ración entera, media, un tercio o un cuarto."
    },
    {
     "pieza": "cn.fecha",
     "txt": "Pon la hora y abajo saldrá el plan del día."
    },
    {
     "pieza": "cn.lista",
     "txt": "Esta es la lista de la compra, por pasillos. Marca lo que ya tienes."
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
   "para": "Que dos personas marquen la misma lista, cada una en su móvil.",
   "pasos": [
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cab.nube",
     "txt": "Primero entra con tu cuenta de Google.",
     "espera": {
      "existe": "#nube [data-nube='menu']"
     }
    },
    {
     "pieza": "cn.directo",
     "txt": "Pulsa «Compartir en directo» (o «Lista en directo» si ya la creaste). Si no sale, añade antes algún plato a la cena.",
     "espera": {
      "ruta": "^#/lista/[^/]+$"
     }
    },
    {
     "pieza": "lv.enlace",
     "txt": "Pulsa «Mandar el enlace» y envíaselo a la otra persona. Tendrá que entrar con su cuenta de Google."
    },
    {
     "pieza": "lv.articulo",
     "txt": "Marca cada cosa al cogerla; la otra persona lo ve al momento."
    },
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cn.copiar",
     "txt": "Sin cuenta: aquí, en Cenas, «Copiar» o «Compartir» sacan la lista como texto, pero no se actualiza sola."
    }
   ],
   "en": [
    "compra",
    "lista"
   ]
  },
  {
   "id": "valorar",
   "t": "Apuntar qué tal salió una cena",
   "para": "Recordar qué gustó y qué sobró para la próxima vez.",
   "pasos": [
    {
     "ir": "#/compra"
    },
    {
     "pieza": "cn.hecha",
     "txt": "Elige una cena con platos y pulsa «¿Ya la hicisteis?».",
     "espera": {
      "existe": ".memo"
     }
    },
    {
     "pieza": "cn.valorar",
     "txt": "En cada plato, elige qué tal salió y si sobró.",
     "espera": {
      "existe": ".memo button[aria-pressed='true']"
     }
    },
    {
     "pieza": "cn.comofue",
     "txt": "Apunta quién vino y lo que quieras recordar. Se guarda solo."
    },
    {
     "txt": "La cena pasa a «Ya hechas». En la receta saldrá cuándo la hiciste y qué tal fue.",
     "sel": ".cenas.pasadas",
     "t": "Ya hechas"
    }
   ],
   "en": [
    "compra"
   ]
  },
  {
   "id": "lienzo",
   "t": "Empezar un lienzo y dibujar o poner iconos",
   "para": "Apuntar una idea a mano, con dibujos e iconos.",
   "pasos": [
    {
     "ir": "#/notas"
    },
    {
     "pieza": "notas.nuevo",
     "txt": "Pulsa «+ Lienzo nuevo».",
     "espera": {
      "ruta": "^#/notas/(?!cena$|ideas$)[^/]+$"
     }
    },
    {
     "pieza": "notas.nombre",
     "txt": "Toca «Lienzo nuevo» y escribe un nombre."
    },
    {
     "pieza": "notas.lapiz",
     "txt": "Elige el lápiz.",
     "espera": {
      "existe": "[data-h='lapiz'][aria-pressed='true']"
     }
    },
    {
     "pieza": "notas.lienzo",
     "txt": "Dibuja algo arrastrando el dedo o el ratón.",
     "espera": {
      "existe": ".pane.activo svg g[data-id]"
     }
    },
    {
     "pieza": "notas.iconos",
     "txt": "Abre los iconos (en el ordenador ya están a la izquierda), busca uno y tócalo.",
     "espera": {
      "existe": ".pane .it.ic"
     }
    },
    {
     "pieza": "notas.deshacer",
     "txt": "Si algo no te gusta, deshazlo. Todo se guarda solo."
    }
   ],
   "en": [
    "notas"
   ]
  },
  {
   "id": "itinerario",
   "t": "Aprender con un itinerario",
   "para": "Practicar una cocina poco a poco y llevar la cuenta de cómo te sale.",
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
     "txt": "Va por etapas; cada una dice lo que sabrás hacer al acabarla."
    },
    {
     "pieza": "it.practica",
     "txt": "La práctica que toca ahora está abierta. Léela y practícala en casa."
    },
    {
     "pieza": "it.apuntar",
     "txt": "Después, pulsa «+ Apuntar prueba».",
     "espera": {
      "existe": ".it .ap-form"
     }
    },
    {
     "pieza": "it.form",
     "txt": "Elige una nota del 1 al 5, escribe qué hiciste y pulsa «Guardar prueba».",
     "espera": {
      "existe": "details.it-p[open] [data-itint]"
     }
    },
    {
     "pieza": "it.ya",
     "txt": "Cuando te salga bien, marca «✓ Ya me sale» y pasa a la siguiente."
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
   "para": "Saber cuánta sal echar sin hacer cuentas.",
   "pasos": [
    {
     "ir": "#/calc/salmuera"
    },
    {
     "pieza": "calc.lista",
     "txt": "Aquí eliges qué quieres saber. Ahora está abierta «Salmuera»."
    },
    {
     "pieza": "calc.campo",
     "txt": "Escribe cuánta agua vas a usar."
    },
    {
     "pieza": "calc.chips",
     "txt": "Elige un porcentaje o escríbelo."
    },
    {
     "pieza": "calc.modo",
     "txt": "Elige cómo cuenta tu receta el %: sobre el total o sobre el agua."
    },
    {
     "pieza": "calc.resultado",
     "txt": "Aquí está la sal que tienes que echar. Se rehace sola al cambiar un número."
    },
    {
     "pieza": "calc.como",
     "txt": "Si quieres saber de dónde sale, ábrelo."
    }
   ],
   "en": [
    "calc"
   ]
  },
  {
   "id": "fermento",
   "t": "Seguir un fermento con avisos",
   "para": "Ver cada día, al abrir la web, qué toca hacer con un fermento o un curado.",
   "pasos": [
    {
     "ir": "#/cocina"
    },
    {
     "pieza": "mc.desde",
     "txt": "Si lo empezaste otro día, cambia aquí la fecha."
    },
    {
     "pieza": "mc.empezar",
     "txt": "Pulsa el que vas a hacer.",
     "espera": {
      "existe": ".fers .fer"
     }
    },
    {
     "pieza": "mc.fermento",
     "txt": "Aquí ves en qué día va, lo que toca hoy y lo siguiente."
    },
    {
     "pieza": "cab.s-recetas",
     "txt": "Pulsa «Recetas»: si hay algo pendiente, arriba sale «Hoy toca»."
    }
   ],
   "en": [
    "cocina"
   ]
  },
  {
   "id": "cuenta",
   "t": "Guardar todo en tu cuenta",
   "para": "Tener tus notas, cenas, Aprender y Mi cocina en todos tus dispositivos.",
   "pasos": [
    {
     "pieza": "cab.nube",
     "txt": "Pulsa «Entrar» y elige tu cuenta de Google.",
     "espera": {
      "existe": "#nube [data-nube='menu']"
     }
    },
    {
     "pieza": "cab.nube",
     "txt": "Ya está: se guarda solo. Entra con la misma cuenta en el móvil o la tableta y verás lo mismo. Púlsalo para ver el estado o salir."
    }
   ],
   "en": []
  }
 ],
 "problemas": [
  {
   "t": "No veo mis cosas en otro móvil u ordenador",
   "pieza": "cab.nube",
   "claves": "guardar sincronizar perdido cuenta google otro dispositivo tablet",
   "txt": "Sin entrar con tu cuenta, todo se guarda solo en este navegador. Entra con la misma cuenta de Google en los dos sitios y verás lo mismo."
  },
  {
   "t": "He borrado algo sin querer",
   "claves": "borrar recuperar deshacer quitar perdido",
   "txt": "En un lienzo, «Deshacer» lo recupera (⌘Z en el ordenador). Las cenas, los platos de Aprender, sus intentos y los fermentos se borran al momento y no se pueden recuperar."
  },
  {
   "t": "El temporizador no suena",
   "claves": "pitar sonido alarma reloj volumen",
   "txt": "Sube el volumen. En el iPhone, con el modo silencio activado, puede no sonar. En el ordenador, si das permiso de notificaciones, te avisa aunque estés en otra pestaña."
  },
  {
   "t": "No sale «Voz» o no me oye",
   "claves": "voz microfono hablar escuchar leer",
   "txt": "«Voz» está dentro de «Cocinar paso a paso» y solo sale en navegadores que reconocen la voz (Chrome, Edge o Safari; no en Firefox). Pide permiso para el micrófono: si lo negaste, actívalo en los ajustes del navegador."
  },
  {
   "t": "La pantalla se apaga mientras cocino",
   "claves": "pantalla apagar bloquear dormir",
   "txt": "Usa «Cocinar paso a paso» en la receta: mientras está abierto, mantiene la pantalla encendida (si el navegador lo permite)."
  },
  {
   "t": "Las cantidades de la cena no me cuadran",
   "ir": "#/compra",
   "pieza": "cn.partes",
   "claves": "cantidades raciones comensales cuanto lista compra mucho poco",
   "txt": "Dependen de los comensales, de «Qué haces tú» (toda la cena, la mitad…) y de cuánto come cada persona de cada plato."
  },
  {
   "t": "La lista compartida no se actualiza",
   "claves": "lista directo compartir otra persona actualizar",
   "txt": "Las dos personas tienen que entrar con su cuenta de Google en la lista. Sin cobertura, lo que marcas se manda al volver la red."
  },
  {
   "t": "No encuentro una receta",
   "pieza": "cab.buscar",
   "claves": "buscar encontrar receta plato",
   "txt": "Pulsa «Buscar» y escribe parte del nombre, un ingrediente o el país. En Recetas también puedes filtrar por origen o tipo."
  },
  {
   "t": "Todo se ha puesto negro y amarillo",
   "pieza": "cab.guia",
   "claves": "colores negativo raro amarillo negro salir",
   "txt": "Es la guía. Para salir, pulsa la × del panel, la tecla Esc o este mismo botón ?."
  }
 ]
};
