// Preguntas resueltas sacadas de las conversaciones de cocina (1-dic-2026).
// Corregidas con las revisiones A y B (inventario/preguntas-correcciones.md). Sin `duda` pendientes.
export const PREGUNTAS = [
  {
    "id": "pla-ra-casero-se-puede",
    "pregunta": "¿Se puede hacer pla ra (pescado fermentado tailandés) en casa, y cómo hacerlo con seguridad?",
    "respuesta": [
      "Se puede, pero no lo recomendamos en casa. Es una fermentación de pescado de meses, sin oxígeno, y no existe un método casero validado: si la sal no llega a todo el pescado o una parte queda fuera del líquido, hay riesgo de botulismo. Además, el pla ra de pescado de agua dulce es la vía clásica de la duela hepática (*Opisthorchis viverrini*), un parásito que la fermentación no elimina de forma fiable. Lo sensato es usar pla ra embotellado y cocido.",
      "El pla ra es pescado de agua dulce fermentado con mucha sal y salvado de arroz tostado. La sal impide que el pescado se pudra y deja trabajar a las enzimas del propio pescado y a las bacterias lácticas, que lo van deshaciendo. El salvado aporta azúcares para la fermentación y ese aroma tostado característico.",
      "Hay dos estilos: pla ra nua, de fermentación más corta, con trozos de pescado todavía enteros (para guisos y jaew); y pla ra tua, de fermentación larga, de seis meses a un año o más, con el pescado casi disuelto: lo que se usa es el líquido, y es el del som tum.",
      "La proporción tradicional en peso es 3 partes de pescado de agua dulce limpio, 1 de sal y 1 de salvado de arroz tostado. Quien lo haga no puede saltarse estas reglas: la sal no se reduce nunca, porque es lo que frena al botulismo; todo el pescado tiene que quedar sumergido en su propio líquido, y si falta, se completa con una salmuera igual de salada, nunca más floja; y se fermenta en un sitio fresco, entre 18 y 25 °C, nunca en un lugar caluroso (jamás por encima de 35 °C).",
      "Nunca se come crudo ni se prueba del tarro. Antes de comerlo hay que hervirlo siempre, al menos 10 minutos a fuego vivo, que es como se hace el nam pla ra: el hervor destruye la toxina botulínica y mata los parásitos del pescado de agua dulce.",
      "El olor no sirve como indicador, porque el pla ra bueno huele fatal por definición, y el gas tampoco, porque fermenta. Tíralo entero, sin probarlo, si ves moho (pelusa o manchas verdes, negras o rosas), si el pescado ha quedado fuera del líquido o si tienes cualquier duda.",
      "Si lo compras embotellado, mira que la etiqueta diga que está cocido o pasteurizado; si no lo dice, hiérvelo igual que el casero."
    ],
    "tema": "seguridad",
    "recetas": [
      "larb-nam-tok-pla-ra",
      "som-tum"
    ],
    "fuente": "«Som tum» · 31-oct-2026",
    "fecha": "31-oct-2026"
  },
  {
    "id": "kapi-tostar-antes",
    "pregunta": "¿Hay que tostar el kapi (pasta de gamba fermentada) antes de usarlo?",
    "respuesta": [
      "Mejor tostarlo siempre antes de usarlo, sobre todo si no lo vas a cocinar: envuelve una cucharada en papel de aluminio y pásala 2-3 minutos por sartén seca, por los dos lados. Gana mucho aroma y es más seguro, porque es una pasta fermentada que no ha pasado por calor.",
      "Hay kapi de «receta dulce» (สูตรกะปิหวาน), para salsas de mojar y arroz salteado, y de «receta para curry» (สูตรกะปิแกง), para pastas de curry y sopas."
    ],
    "tema": "seguridad",
    "recetas": [
      "kapi-tostado",
      "nam-prik-kapi",
      "khao-khluk-kapi",
      "kaeng-som"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "pla-ra-embotellado-hervir",
    "pregunta": "¿El pla ra que se compra embotellado hay que hervirlo?",
    "respuesta": [
      "El pla ra de botella sazonado (น้ำปลาร้าปรุงรส) suele venir cocido y listo para usar: es la base del som tum de Isan, del jaew y del larb. Si la etiqueta dice que está cocido o pasteurizado (ต้มสุก, ปรุงสุก, «cooked», «pasteurized»), se usa tal cual. Si no lo dice, hiérvelo al menos 10 minutos antes de usarlo, igual que el casero.",
      "Huele muy fuerte en la botella; en el plato se integra. Una vez abierta, a la nevera."
    ],
    "tema": "seguridad",
    "recetas": [
      "som-tum",
      "jaew",
      "larb-nam-tok-pla-ra"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "comida-callejera-segura",
    "pregunta": "¿Cómo saber si un puesto de comida callejera es seguro?",
    "respuesta": [
      "Come donde haya cola de gente local. Es el mejor indicador que existe: rotación alta significa producto fresco; nada lleva horas ahí. Un puesto vacío a la hora de comer, aunque tenga buena pinta, es peor apuesta.",
      "Que lo cocinen delante de ti. Lo que sale del wok al momento, muy caliente, es lo más seguro del puesto: el fuego fuerte mata casi todas las bacterias, aunque no esteriliza (no destruye esporas ni toxinas que ya estuvieran). El riesgo está en lo que ya está cocinado y esperando a temperatura ambiente, no en lo que sale de la sartén.",
      "Ojo con lo frío y lo crudo: ensaladas como el som tum, larb, mariscos crudos, salsas que llevan rato fuera. Elígelos en sitios con movimiento. Con el marisco expuesto sobre hielo, comprueba que el hielo esté generoso y no derretido en un charco.",
      "El pollo hervido que cuelga en el mostrador (como en el khao man gai) está a temperatura ambiente, y con más de 30 °C, si pasa ahí muchas horas, pueden crecer bacterias como el estafilococo, cuya toxina no se destruye ni recalentando. El arroz tiene un riesgo parecido (Bacillus cereus) si se queda tibio mucho rato.",
      "Lo que lo hace razonablemente seguro: mucho movimiento (cada pollo dura poco colgado, y a la hora de comer es cuando más rotación hay); el pollo se ve recién hecho, jugoso, brillante, sin la piel reseca ni oscurecida; el arroz sale humeante de una olla caliente, no de una bandeja tibia. Si hay moscas en la vitrina, poca gente o el pollo tiene aspecto reseco, mejor otro sitio.",
      "La opción más segura sin cambiar de sitio: khao man gai thot (ข้าวมันไก่ทอด), con pollo frito al momento y muy caliente."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Thailandia» · 18-ago-2026 y conversación sin título público · 14-nov-2026",
    "fecha": "14-nov-2026"
  },
  {
    "id": "amino-sauce-con-miel",
    "pregunta": "¿Se puede hacer una amino sauce con miel?",
    "respuesta": [
      "La miel no sirve como base de amino sauce porque no tiene proteína, es azúcar casi puro. Pero funciona de dos maneras muy distintas.",
      "Como añadido a una salsa ya hecha: un toque de miel al final redondea y equilibra la sal. Eso es cocina, no fermentación.",
      "Como conservante, la miel pura funciona: tiene tan poca agua libre que las bacterias no crecen. Pero eso vale solo para la miel sola.",
      "En cuanto metes algo fresco y húmedo (ajo, guindilla, koji), la miel se diluye y deja de proteger. La miel y el ajo pueden llevar esporas de *Clostridium botulinum*, y una mezcla húmeda, sin sal, sin oxígeno y poco ácida es justo el escenario del botulismo. No hay un método validado para fermentar ajo en miel a temperatura ambiente, así que no lo recomendamos. Si lo haces, guárdalo siempre en la nevera y gástalo en pocos días; si burbujea, la tapa se abomba, huele mal o tienes cualquier duda, tíralo sin probarlo. Echarle vinagre a ojo cuando ya burbujea no lo hace seguro.",
      "Lo que no se debe hacer nunca es sustituir la sal por miel en una amino sauce. La sal es la que protege esos meses.",
      "La miel, sola o en preparados, no se da a bebés de menos de 1 año (AESAN)."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "amino-sauce-problemas-moho",
    "pregunta": "¿Qué puede salir mal en una amino sauce y cómo se reconoce?",
    "respuesta": [
      "Una película blanca, lisa y fina en la superficie, a veces arrugada, es levadura kahm: no es peligrosa, se retira con una cuchara limpia y se vigila. Cualquier pelusa algodonosa, sea del color que sea, y cualquier mancha verde, negra, azul o rosa es moho: se tira todo el bote, no basta con quitar la capa.",
      "Se evita presionando bien la mezcla para que no queden bolsas de aire y cubriendo la superficie con una capa fina de sal.",
      "Si huele a acetona o a disolvente, hay demasiada levadura: suele ser falta de sal o exceso de calor. Si huele a podrido, no se arregla añadiendo sal: se tira.",
      "La primera tanda sabe rara al abrirla. La versión vegetal a temperatura ambiente necesita meses (ver la pregunta sobre temperatura y tiempo): no la des por terminada antes de tiempo."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "amino-sauce-porcentaje-sal",
    "pregunta": "¿Qué porcentaje de sal lleva una amino sauce y sobre qué peso se calcula?",
    "respuesta": [
      "Mínimo un 10 % de sal sobre el peso total del bote, y de ahí no se baja: es lo que mantiene segura una amino sauce vegetal que fermenta meses a temperatura ambiente. Entre el 10 y el 12 % va más lenta, pero más segura, y aguanta años.",
      "Calcúlala siempre sobre el peso total del bote, koji, base y agua incluidos, no solo sobre la base. Es el error más común: si la calculas sobre koji y base y luego añades agua, te quedas corto de sal, y ahí se cuelan los mohos.",
      "Con bases secas que necesitan mucha agua (pipas, por ejemplo) se nota todavía más. Regla si hay que añadir agua: por cada 10 ml de agua extra, 1 g más de sal."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026; «Mizozuke en bolsa de zip» · 3-oct-2026 y 13-oct-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "hamburguesa-madurada-shio-koji",
    "pregunta": "¿Se puede madurar carne con shio koji y luego picarla para hamburguesa?",
    "respuesta": [
      "Si maduras una pieza entera con shio koji y luego la cocinas, no hay riesgo: el exterior, que es donde están las bacterias, se cocina al pasarla por la plancha.",
      "Si la picas y te la comes poco hecha, el tema cambia. Al picar repartes por toda la masa las bacterias que estaban solo en la superficie. En una hamburguesa poco hecha eso es un riesgo real, picada en casa y madurada todavía más.",
      "Dos salidas seguras: o hamburguesa bien hecha, con el centro a 71 °C (USDA, carne picada); o, si se quiere jugosa, madurar la pieza entera, dorarla a fuego muy fuerte por todas las caras y solo entonces picarla.",
      "El proceso: untar la pieza con shio koji, un par de días en nevera, limpiarla bien del exceso de pasta, dorarla entera por todas las caras, enfriarla, picarla con la picadora bien limpia y fría, y a la plancha. Sin ese dorado previo, la hamburguesa tiene que llegar a 71 °C en el centro.",
      "La carne picada poco hecha no es para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas: para ellos, siempre bien hecha."
    ],
    "tema": "seguridad",
    "recetas": [
      "shio-koji"
    ],
    "fuente": "«Testing connection» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "misozuke-reutilizar-miso",
    "pregunta": "¿Se puede reutilizar el miso de un misozuke?",
    "respuesta": [
      "El que has usado con verduras aguanta una o dos tandas más, aunque cada vez estará más aguado y flojo.",
      "El que ha estado con pescado o carne cruda no lo vuelvas a usar para nada que se coma crudo. Si quieres aprovecharlo, que sea en algo que vaya a hervir, como una sopa o un guiso.",
      "Si reutilizas el miso de una tanda de verdura, habrá soltado agua y estará más aguado. Escúrrele el líquido que tenga la bolsa y, si lo notas muy flojo, añádele una cucharada de miso nuevo para reforzarlo. Así te aguanta bien esas una o dos tandas."
    ],
    "tema": "seguridad",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "queso-leche-cruda",
    "pregunta": "¿Qué cambia y qué riesgos tiene hacer queso con leche cruda?",
    "respuesta": [
      "El cloruro cálcico, fuera: la cruda conserva el calcio intacto. El fermento mesófilo pasa a opcional, porque la leche cruda ya trae su propia flora láctica viva. Aun así conviene añadirlo: la flora salvaje es una lotería, y el mesófilo da una ventaja de arranque a las bacterias buenas y hace el resultado mucho más fiable. Los mohos (candidum, roqueforti) hay que inocularlos aparte igualmente.",
      "La leche cruda puede traer Listeria, E. coli o Salmonella, y el camembert, al ser blando y de corteza húmeda, es precisamente el tipo de queso donde la Listeria se encuentra más a gusto. Fíate del origen (higiene de ordeño, animales sanos, controles), cuida la cadena de frío y trabaja todo muy limpio. Embarazadas, niños pequeños, mayores y personas inmunodeprimidas no deben tomar quesos blandos de leche cruda (AESAN).",
      "Transporte: bolsa isoterma con acumulador de frío. En la nevera, a 4 °C, y úsala cuanto antes, idealmente en dos o tres días.",
      "Termización, recomendable para empezar: calientas la leche a unos 63-65 °C durante unos segundos, no más, y enfrías rápido. No es pasteurizar (pasteurizar es 72 °C durante 15 segundos o 63 °C durante 30 minutos, y mata casi todo). Baja mucho la carga de patógenos peligrosos pero respeta buena parte de la flora y las enzimas que dan sabor. Luego enfrías hasta la temperatura de cuajado, unos 30-32 °C en un azul.",
      "Un termómetro de cocina decente, de sonda, no es negociable: en el queso la temperatura lo es todo."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Dónde comprar fermentos para queso en Madrid» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "anchoas-anisakis",
    "pregunta": "¿Hay que congelar el bocarte antes de hacer anchoas en salazón caseras?",
    "respuesta": [
      "La AESAN recomienda congelar previamente el pescado para salazones caseras: a -20 °C, al menos 5 días, en un congelador de tres o cuatro estrellas.",
      "Una cura larga de meses con sal saturada reduce muchísimo el riesgo, pero en casa no controlas las condiciones como una fábrica.",
      "Congelar altera un poco la textura, pero con una cura tan larga la diferencia es pequeña. Lo recomendable es hacerlo, y antes del desangrado.",
      "Además, la frescura no es un detalle: un pescado azul que ha pasado horas sin frío acumula histamina, y eso la sal no lo arregla. Llévalo del mercado a casa con hielo."
    ],
    "tema": "seguridad",
    "recetas": [
      "anchoas-salazon"
    ],
    "fuente": "«Proceso tradicional para hacer anchoas caseras» · 17-sep-2026",
    "fecha": "17-sep-2026"
  },
  {
    "id": "bonito-en-aceite-casero",
    "pregunta": "¿Cómo se hace bonito en aceite casero y cómo se conserva con seguridad?",
    "respuesta": [
      "El bonito del norte bueno y a buen precio es de agosto-septiembre (la costera va de junio a octubre). Pides ventresca o lomo, lo cueces en salmuera al 5-6 % unos 20-25 minutos, lo dejas enfriar entero (no lo desmigues en caliente, se rompe), lo limpias de piel y sangacho y lo cubres de aceite.",
      "Semiconserva: tarro, aceite y nevera, a 4 °C o menos. El pescado cocido bajo aceite es un medio sin oxígeno donde algunas bacterias del botulismo pueden crecer incluso en frío, así que gástalo pronto: 10 días como máximo (regla de los 10 días de la FSA británica para alimentos refrigerados sin aire). Para más tiempo, congélalo en porciones. Es lo recomendable la primera vez.",
      "Conserva de despensa: solo con una olla de conserva a presión con manómetro o pesa (una olla exprés de cocina no sirve) y el procedimiento validado del USDA/NCHFP para atún: tarros de medio litro o menos, 100 minutos a 10 libras de presión con pesa u 11 con manómetro al nivel del mar (más en altitud). El baño maría no vale, no llega a la temperatura necesaria, y el pescado en aceite es el escenario clásico del botulismo. Si no tienes ese equipo, semiconserva o congelador."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Cocina» · 28-ago-2026",
    "fecha": "28-ago-2026"
  },
  {
    "id": "boquerones-vinagre-anisakis",
    "pregunta": "¿Hay que congelar los boquerones antes de hacerlos en vinagre?",
    "respuesta": [
      "Sí. Congelación obligatoria a -20 °C cinco días antes, sin excusas: el ácido no mata el anisakis.",
      "En septiembre-octubre entra el bocarte pequeño de otoño: no sirve para salazón larga, pero es exactamente el calibre bueno para boquerones en vinagre."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Cocina» · 28-ago-2026",
    "fecha": "28-ago-2026"
  },
  {
    "id": "fritos-y-cancer",
    "pregunta": "¿Los fritos son cancerígenos?",
    "respuesta": [
      "Decir que los fritos son cancerígenos «en general» es exagerar. Al freír se forman algunos compuestos problemáticos, pero dependen de qué fríes y cómo:",
      "- **Acrilamida.** Se forma en alimentos ricos en almidón por encima de unos 120 °C: patatas, pan, galletas, café. La IARC la clasifica como «probablemente cancerígena» (grupo 2A). El pescado casi no tiene almidón: en un pescadito rebozado solo la aporta la harina.",
      "- **Aminas heterocíclicas e hidrocarburos aromáticos.** Salen al someter carne o pescado a mucha temperatura; más en la brasa y la plancha muy hecha que en una fritura rápida.",
      "- **Aceite reutilizado o recalentado.** Es el factor que más pesa: acumula compuestos polares y aldehídos. Los humos de freír a alta temperatura son un riesgo para quien los respira a diario en cocinas mal ventiladas.",
      "La cohorte EPIC-España (unas 40.000 personas, BMJ 2012) no encontró más enfermedad coronaria ni mortalidad en quienes comían más fritos en aceite de oliva o girasol (midió corazón y mortalidad, no cáncer). La evidencia sobre fritos y cáncer es débil e inconsistente.",
      "Lo que importa: estado del aceite (oscuro, espeso, rancio o humeante: mal asunto), mejor dorado que tostado o quemado, y la frecuencia. El verdadero coste de la fritura son las calorías y la sal."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Riesgo de los alimentos fritos versus cigarrillos» · 11-sep-2026",
    "fecha": "11-sep-2026"
  },
  {
    "id": "alitas-sous-vide-y-luego-brasa",
    "pregunta": "¿Se pueden hacer las alitas en sous vide en casa y terminarlas en la brasa? ¿Abiertas o cerradas?",
    "respuesta": [
      "**Sous vide sí, pero cocinándolas del todo y cerradas, no semicocinadas ni abiertas.**",
      "Semicocinadas no: si las dejas a medias, las enfrías, las transportas y luego las rematas, has pasado por la zona de peligro de temperatura más rato del que interesa. Lo suyo es cocinarlas enteras, enfriarlas rápido en agua con hielo y llevarlas bien frías en nevera portátil.",
      "La piel que sale de la bolsa es flácida: sécalas obsesivamente, déjalas un rato destapadas en frío y a una zona **rabiosa** de la brasa.",
      "Temperatura: a 70-74 °C salen muy blandas; para conservar mordida, **~64-65 °C durante hora y media o dos horas**.",
      "Abiertas tipo tebasaki en pincho es una técnica de fuego directo: van **directas a la brasa**, por las dos caras hasta que la piel cruja, y el tare solo en los últimos 2-3 minutos. El híbrido (abiertas + sous vide + dorado suave) junta lo peor de cada método."
    ],
    "tema": "seguridad",
    "recetas": [
      "tare-yakitori"
    ],
    "fuente": "«Lista de compra para fin de semana en el campo» · 1-jul-2026",
    "fecha": "1-jul-2026"
  },
  {
    "id": "tortilla-poco-cuajada-salmonela",
    "pregunta": "¿Es segura una tortilla de patatas poco cuajada?",
    "respuesta": [
      "El huevo crudo o poco hecho fue durante mucho tiempo un riesgo serio de salmonela. En España los brotes de verano por mayonesa casera fueron un clásico durante años, y la normativa sanitaria de los noventa llegó a obligar a la hostelería a usar huevo pasteurizado en las preparaciones que no alcanzaran una temperatura alta en el centro.",
      "Lo que cambió fue todo el sistema: los programas de control de salmonela en las granjas de la Unión Europea (en gallinas ponedoras, desde 2008), la cadena de frío, la trazabilidad.",
      "Con la salmonela no basta con que el huevo **toque** los 63 grados; cuenta temperatura por tiempo. A 63 grados hace falta mantenerlo un rato; a temperaturas más altas, mucho menos. Con 30 o 40 segundos por lado, el centro probablemente no llega a pasteurizarse del todo. Pero con los huevos que se venden hoy en España el riesgo es bajo, aunque no cero.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "seguridad",
    "recetas": [],
    "fuente": "«Estudiar gastronomía» · 12-oct-2026",
    "fecha": "12-oct-2026"
  },
  {
    "id": "envasado-al-vacio-conserva",
    "pregunta": "¿El envasado al vacío conserva por sí solo pastas y salsas húmedas?",
    "respuesta": [
      "No. El envasado al vacío no conserva por sí solo nada húmedo: lo que conserva es el frío. Además, sin aire, una pasta o una salsa húmeda fuera de la nevera es justo el ambiente donde crece el botulismo. Así que el vacío siempre va combinado con nevera o congelador, nunca en la despensa.",
      "Un truco para las pastas húmedas: si las envasas al vacío tal cual, la máquina chupa el líquido y no sella bien. Por eso primero las congelas en porciones (en una cubitera o en bolitas sobre papel de horno) y luego envasas al vacío los cubitos ya duros."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "conservar-thua-nao",
    "pregunta": "¿Cómo se conservan los discos de soja fermentada thua nao?",
    "respuesta": [
      "Lo mejor: al vacío y al congelador, en paquetes de 2 o 3 discos. Así solo abres lo que vas a usar. Cada vez que los sacas al aire cogen humedad, y con la humedad se ablandan y pueden enmohecerse.",
      "Son frágiles y el vacío puede partirlos. Usa el modo suave o pulsado, si tu máquina lo tiene, o para la succión antes del final. Si alguno se rompe no pasa nada, porque luego se machacan igualmente.",
      "No los tuestes ni los muelas antes de guardarlos: en polvo pierden el aroma enseguida. Guárdalos enteros y tuesta cada vez lo que vayas a usar: se tuestan directamente congelados.",
      "Duración: más de un año en el congelador sin problema.",
      "Para usarlos: pasa un disco por la llama del fuego, o por sartén seca, 20-30 segundos por lado, hasta que huela tostado y se vuelva quebradizo. No lo quemes. Luego desmenúzalo y machácalo hasta hacerlo polvo."
    ],
    "tema": "conservacion",
    "recetas": [
      "thua-nao-tostado",
      "nam-prik-thua-nao",
      "nam-ngiao"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "conservar-gamba-seca",
    "pregunta": "¿Cómo se conserva la gamba seca?",
    "respuesta": [
      "Al vacío y al congelador, en porciones de 50 g. Se usan directamente congeladas, sin descongelar.",
      "Fuera del frío se ponen rancias y cogen olor en unas semanas. Congeladas aguantan un año.",
      "Si alguna cáscara agujerea la bolsa, métela antes en una bolsita fina de papel.",
      "Si no la vas a congelar, guárdala en la nevera en un bote cerrado: tiene bastante sal, pero aun así se pone rancia a temperatura ambiente."
    ],
    "tema": "conservacion",
    "recetas": [
      "som-tum"
    ],
    "fuente": "«Thailandia» · 25-nov-2026 y «Som tum» · 1-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "conservar-kapi-y-nam-prik",
    "pregunta": "¿Cómo se conservan el kapi (pasta de gamba), los nam prik de bote y las salsas tailandesas en botella?",
    "respuesta": [
      "Kapi: en la nevera, con su tapa y cada bote dentro de una bolsa con cierre zip o de un táper, porque el olor se pega a todo. Es tan salado que aguanta muchos meses. No hace falta congelarlo ni envasarlo al vacío. Usa siempre una cuchara limpia y seca para sacarlo.",
      "Nam prik noom y nam prik kung siap: sin abrir, como indique la etiqueta (algunos van en nevera desde el principio). Abierto, en la nevera, 2-3 semanas. Para que duren más, congélalos en porciones con la cubitera y luego al vacío. El kung siap congela perfecto; el noom pierde algo de textura, pero queda bien.",
      "Pla ra en botella: cerrada, en un armario; abierta, en la nevera. Mete cada botella en una bolsa zip, porque el olor sale por el tapón.",
      "Salsa de pescado: cerrada, en un armario. Abierta aguanta fuera, pero en la nevera se oscurece y se vuelve más fuerte mucho más despacio; mejor en la nevera. Ninguna necesita vacío.",
      "Nam prik pao en sobre y sazonadores tipo Maggi: en un armario, cerrados."
    ],
    "tema": "conservacion",
    "recetas": [
      "kapi-tostado",
      "nam-prik-noom",
      "nam-prik-kapi"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "conservar-grasa-de-cangrejo",
    "pregunta": "¿Cómo se conserva la grasa de cangrejo en tarro (pu ong, ong mun pu) y cómo saber si está bien?",
    "respuesta": [
      "Guárdalo como indique la etiqueta. Si pone que va en nevera, si se vendía refrigerado o si pone «fresco» (สด), a la nevera desde la compra; si siendo así te lo vendieron sin frío, no lo comas. Solo si la etiqueta dice que se conserva a temperatura ambiente va al armario, cerrado, fresco y a oscuras, hasta la fecha que indique. Mientras siga sellado, el vacío no aporta nada.",
      "Si no tiene fecha, o es corta, congélalo en porciones: cucharadas en una cubitera, se congelan, se sacan y se envasan los cubitos al vacío. Duración: 2-3 meses en el congelador.",
      "Al abrirlo, comprueba tres cosas; si falla cualquiera, a la basura sin probarlo: que la tapa no esté abombada; que al abrir no salga gas ni líquido a presión; que huela a cangrejo y a mar, no a agrio ni a podrido. Si tiene burbujas o moho, también fuera.",
      "Abierto: en la nevera, bien tapado, 5-7 días como mucho. Es grasa de marisco y se estropea rápido una vez abierta. Si no te lo vas a acabar en esa semana, congela el resto el mismo día que lo abras, en cubitos envasados al vacío.",
      "Calienta siempre lo que vayas a comer hasta que burbujee, y no vuelvas a congelar lo descongelado."
    ],
    "tema": "conservacion",
    "recetas": [
      "nam-prik-ong"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "conservar-nam-poo",
    "pregunta": "¿Qué es el nam poo y cómo se guarda?",
    "respuesta": [
      "Es cangrejo de arrozal machacado entero, colado y cocido durante horas hasta quedar una pasta negra y espesa, como melaza. Es terroso, amargo y fermentado. Está cocinado y se usa en muy poca cantidad. No hay que confundirlo con la grasa de cangrejo (มันปู, mun poo), que es naranja.",
      "En la nevera: como está cocido y muy concentrado, aguanta varios meses.",
      "Las tapas de rosca de esos botes no suelen cerrar del todo y el olor es muy fuerte. Dos opciones: pasarlo a un tarro de cristal con cierre hermético, o dejarlo en su bote y meterlo en una bolsa con cierre zip, o envasado al vacío con el bote dentro, para que el vacío sujete la tapa.",
      "Si no lo vas a gastar en unos meses, congélalo. No necesitas porcionarlo: es tan denso que congelado puedes rascarlo con una cucharilla.",
      "Saca siempre con cuchara limpia y seca. Si ves moho o huele agrio, en vez de a marisco tostado, fuera."
    ],
    "tema": "conservacion",
    "recetas": [
      "nam-prik-nam-poo",
      "som-tum",
      "nam-ngiao"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "koji-seco-conservar-abierto",
    "pregunta": "¿Cómo se conserva un paquete de koji seco una vez abierto?",
    "respuesta": [
      "El paquete pone «guardar en lugar fresco». Cerrado aguanta bastante, pero una vez abierto guárdalo en la nevera o incluso en el congelador, que así no pierde actividad."
    ],
    "tema": "conservacion",
    "recetas": [
      "shio-koji"
    ],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "amino-sauce-ausencia-nevera",
    "pregunta": "¿Qué se hace con una amino sauce en marcha si hay que ausentarse varias semanas?",
    "respuesta": [
      "Mejor la nevera. A 4–5 °C la fermentación casi se detiene: las enzimas siguen trabajando, pero muy despacio. Al volver se saca, vuelve a temperatura ambiente y sigue donde estaba.",
      "Fuera de la nevera se podría, porque un miso aguanta meses sin tocarlo, pero esta mezcla es más húmeda, y la superficie mojada es donde aparecen la levadura blanca (kahm) y los mohos si nadie remueve. Con una base grasa, la nevera también frena la oxidación.",
      "Antes de irte: remuévela bien y vuelve a apretarla para que no queden bolsas de aire; limpia las paredes del bote por encima de la mezcla con papel de cocina, porque ahí empieza el moho; pon film pegado a la superficie y cierra sin apretar del todo la tapa, que aún puede soltar gas.",
      "Al volver, si hay una capa blanca fina y plana en la superficie, es kahm: se retira con una cuchara y se sigue. Si hay moho con pelusa, verde, negro o rosa, no se juega.",
      "Con un 10 % de sal aguanta unas escapadas de cuatro o cinco días sin remover."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Mizozuke en bolsa de zip» · 13-oct-2026 y 1-oct-2026",
    "fecha": "13-oct-2026"
  },
  {
    "id": "koji-casero-secar-congelar",
    "pregunta": "¿Cómo se seca o se conserva el koji recién cultivado?",
    "respuesta": [
      "Secarlo es quitarle la humedad sin pasarse de temperatura, porque si se calienta mucho se matan las enzimas.",
      "Opción fácil: extenderlo en una bandeja en capa fina y dejarlo secar al aire, en un sitio ventilado y a temperatura ambiente, uno o dos días, removiendo de vez en cuando. Opción rápida: deshidratador u horno, siempre por debajo de cuarenta grados.",
      "Una vez seco, en un bote hermético: en la nevera aguanta meses, y congelado prácticamente indefinido.",
      "Sécalo pronto, en cuanto esté en su punto de pelusa blanca. Si se deja más tiempo en caliente, el moho esporula, se pone verdoso o amarillento y amarga.",
      "También se puede saltar el secado: fresco envasado al vacío y al congelador aguanta perfectamente, y muchas veces conserva mejor las enzimas. El frío frena, pero no deshace: si ya está esporulando, congelarlo solo congela ese estado. Hay que envasarlo en su punto."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Testing connection» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "yemas-curadas-marinada-reutilizar",
    "pregunta": "¿Se puede reutilizar la marinada de las yemas curadas y cuánto aguanta?",
    "respuesta": [
      "Sin hervirla, no la reutilices: ha estado en contacto con yema cruda, y cada tanda le mete proteína y agua.",
      "Si quieres reutilizarla, cuélala con un colador fino después de cada uso, llévala a hervor, déjala enfriar y guárdala en la nevera, en un tarro limpio y bien cerrado. Así, como mucho una o dos tandas más. El hervido le quita algo del aroma del sake y del mirin: rectifica con un chorrito de cada uno.",
      "Señales para tirarla: si huele agrio o raro, si ha perdido el olor limpio a soja, si hay burbujas o espuma en superficie, o si se ha vuelto turbia y espesa.",
      "Si se rebaja con agua o dashi disuelto, ya no aguanta semanas: úsala en dos o tres días como mucho, en nevera, y no la reutilices más de una tanda. Rebaja solo la cantidad que vayas a usar.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "conservacion",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 22-sep-2026",
    "fecha": "22-sep-2026"
  },
  {
    "id": "yemas-curadas-conservar",
    "pregunta": "¿Cuánto se conservan las yemas curadas una vez sacadas de la marinada?",
    "respuesta": [
      "Escurridas y en un táper cerrado, tres o cuatro días en la nevera. La sal que ya absorbieron sigue actuando, así que van apretándose: a los tres días ya no son cremosas, están más densas. No es que se estropeen, es que cambian.",
      "Cubiertas de aceite en un tarro pequeño (oliva suave o girasol) aguantan algo más, 4 o 5 días en la nevera: aísla del aire y frena la deshidratación. Sin aceite, film pegado sobre la superficie y táper pequeño y hermético cubre perfectamente 24 o 48 horas.",
      "Si se aprietan demasiado, se cortan en láminas finas sobre pasta o arroz.",
      "Congelar se puede, pero la yema curada sale con textura arenosa: para rallar vale, para comer cremosa no.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "conservacion",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 23-sep-2026",
    "fecha": "23-sep-2026"
  },
  {
    "id": "misozuke-conservar-despues",
    "pregunta": "¿Cómo se guarda el misozuke una vez sacado del miso y cuánto aguanta?",
    "respuesta": [
      "Sacarlo del miso al llegar al punto es lo que para el reloj: mientras siga ahí dentro, el curado avanza.",
      "Retira el miso con el canto de una cuchara o con los dedos, devolviéndolo a la bolsa. Luego un enjuague rápido bajo el grifo con agua fría, tres o cuatro segundos por pieza, solo para arrastrar la película que queda. No los dejes en remojo ni los frotes mucho.",
      "Después, secar a conciencia con papel de cocina, por las dos caras. Así aguanta 3 o 4 días en nevera en buenas condiciones. Hasta cinco todavía se come, pero ya notas que va perdiendo crujiente y soltando agua.",
      "Si puedes, pon un papel de cocina en el fondo del táper: el agua que suelte acumulada abajo es lo que lo ablanda. Y guárdalo en mitades enteras, sin cortar en rodajas. Cuanta menos superficie expuesta, mejor aguanta. Lo cortas justo antes de comerlo."
    ],
    "tema": "conservacion",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 2-oct-2026",
    "fecha": "2-oct-2026"
  },
  {
    "id": "miso-cuanto-dura",
    "pregunta": "¿Cuánto dura el miso abierto y cerrado, y cómo se guarda?",
    "respuesta": [
      "El miso no se estropea fácilmente: es un producto fermentado y salado, está diseñado para durar. Una vez abierto, en la nevera y bien tapado, dura tranquilamente un año. Se va oscureciendo poco a poco porque sigue madurando, y el shiro va perdiendo ese color claro y ganando intensidad. No es que se eche a perder, es que cambia.",
      "Un paquete de miso sin abrir en la nevera puede estar años perfectamente. El reloj serio empieza a contar cuando lo abres; cerrado está en las mejores condiciones posibles, sin oxígeno entrando.",
      "Truco: aplana la superficie del miso en el bote con una cuchara y ponle encima un papel film tocando directamente la pasta, sin aire entre medias. Así se oxida mucho menos y mantiene el color.",
      "El aka (rojo) aguanta todavía mejor: tiene más sal y ya salió de fábrica con mucha más fermentación encima."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "miso-blanco-oscurecido",
    "pregunta": "Mi miso blanco se ha oscurecido en la nevera: ¿se ha estropeado?",
    "respuesta": [
      "El shiro miso, abierto y en nevera durante año y medio, sigue madurando. La reacción de Maillard no para, aunque sea en frío, y el miso se va oscureciendo y concentrando poco a poco. El sabor va en la misma dirección: menos dulce, más profundo, más tostado. No está estropeado; es miso madurado.",
      "La sal no sube como en un aka de verdad, porque la sal de salida era la del blanco y eso no cambia con el tiempo.",
      "Huélelo y pruébalo con el dedo. Si sabe a miso, salado y con fondo dulzón, adelante sin miedo. Si huele a disolvente o a alcohol fuerte, eso ya sería otra cosa y lo tirarías.",
      "Ese miso más hondo luce mucho en sopa de miso o en berenjena al horno."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "amazake-para-encurtir",
    "pregunta": "¿Se puede encurtir verdura o huevo en amazake?",
    "respuesta": [
      "El amazake por sí solo no es un medio de curado, no lleva sal, así que no conserva. Para enterrar verdura lo suyo es mezclarlo con sal, un cinco por ciento del peso, o combinarlo con miso a partes iguales. Ahí ya tienes el amazake-zuke de verdad.",
      "Si lleva miso no añades más sal: el miso ya lleva bastante. La sal aparte solo la necesitas si vas a usar amazake solo, sin miso. Dos caminos distintos, no se suman.",
      "La mezcla de amazake y miso da un lecho mucho más dulce y suave que el miso solo. Encurte un poco más despacio, pero el sabor es más complejo. Verduras que van muy bien: daikon, nabo, zanahoria, pepino, apio y col china. También sirve para huevo y para pescado, pero ese lecho no se reutiliza: tíralo después.",
      "El lecho de verduras se reutiliza menos que el miso solo: dos o tres tandas y se agota, porque el amazake diluye la sal y las verduras sueltan agua encima. Sabrás que está pasado cuando huela a alcohol o a vinagre, se vuelva muy líquido o empiece a burbujear. Ahí lo tiras.",
      "Truco: entre tanda y tanda, saca los trozos de verdura sueltos y añade un par de cucharadas de miso fresco, así le repones la sal y le estiras la vida."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "nukadoko-mantenimiento-problemas",
    "pregunta": "¿Cómo se mantiene un nukadoko y qué hacer si sale capa blanca, moho u olor raro?",
    "respuesta": [
      "Remover a fondo, una o dos veces al día: coges desde el fondo y lo subes, oxigenas toda la masa y vuelves a alisar. Si no lo haces, en el fondo prosperan bacterias anaerobias que dan olor a podrido o a queso rancio.",
      "Calor: por encima de 28 °C el lecho se acidifica y se descontrola. En verano, a la nevera, y ahí basta remover cada 2-3 días. En invierno, a temperatura ambiente sin problema.",
      "Agua acumulada: las verduras sueltan líquido. Retíralo con papel de cocina, una esponja limpia o un vaso agujereado que hundes y vacías. Si retiras mucha agua, repones algo de sal.",
      "Sal: cada vez que notes los encurtidos sosos, añade una cucharadita. Salvado fresco: cada 3-4 semanas, o cuando la masa esté demasiado húmeda, añade un par de puñados de nuka con su sal proporcional.",
      "Capa blanca en la superficie: es levadura kahm, inofensiva. Si es fina, la mezclas hacia dentro; si es gruesa y huele a disolvente, la retiras y aireas más.",
      "Moho verde, negro o rosa peludo: si es puntual, retira esa zona con margen generoso; si es extenso, entra en profundidad o vuelve, descarta el lecho.",
      "Olor a alcohol o acetona: exceso de temperatura o falta de sal y de removido. Demasiado ácido: añade salvado fresco, sal y una cucharada de mostaza en polvo; y remueve más a menudo.",
      "Si pasa muchos días sin remover a temperatura ambiente, lo normal es que se eche a perder. El olor correcto es fresco y terroso, con un punto dulce; si huele a podrido, a la basura."
    ],
    "tema": "conservacion",
    "recetas": [
      "nukadoko"
    ],
    "fuente": "«Hacer nukadoko casero en España» · 18-sep-2026",
    "fecha": "18-sep-2026"
  },
  {
    "id": "queso-curado-madurar-en-casa",
    "pregunta": "¿Dónde se madura un queso curado en casa si no hay bodega?",
    "respuesta": [
      "La nevera normal está a cuatro o cinco grados y demasiado seca; lo ideal son diez a trece grados con un ochenta y cinco por ciento de humedad.",
      "Apaños: una nevera de vino, que va justo en ese rango, o una nevera vieja con un termostato externo. Y si no, en la nevera normal metes el queso en una caja de plástico con la tapa entreabierta y un paño húmedo dentro. Funciona, aunque madura más lento por el frío: cuenta tres meses en vez de dos.",
      "Hay que darle la vuelta a diario la primera semana, y luego cada dos o tres días.",
      "En vez de corteza natural, que con poca humedad se agrieta, úntalo con aceite de oliva cada semana, o usa cera de quesero. Así evitas que se seque por fuera antes de madurar por dentro."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "anchoas-madurar-sin-bodega",
    "pregunta": "¿Se pueden madurar las anchoas en la nevera? ¿Y si no hay ningún sitio fresco en casa?",
    "respuesta": [
      "La maduración no se hace en la nevera. La salazón tradicional madura en bodega, a unos 15-18 °C. A 4 °C las enzimas del propio pescado apenas trabajan, así que al cabo de un año tendrías un bocarte salado pero pálido y sin el sabor profundo de una buena anchoa. La nevera llega al final, cuando ya las has fileteado y puesto en aceite.",
      "Si solo tienes la nevera normal, funciona y es segura: a 4-8 °C el pescado no se estropea, pero la maduración casi se detiene. Alargarla a 18-24 meses mejora algo, pero no llega al nivel de una madurada a 16 °C.",
      "Opción intermedia: haces la salazón en primavera, la tienes en la nevera durante el verano y en octubre la pasas al rincón más fresco de casa (una habitación sin calefacción, un armario en pared norte o un trastero). Queda mejor que solo nevera, pero peor que con temperatura controlada.",
      "Por encima de 20-22 °C la cosa se acelera y aumenta el riesgo.",
      "Para un resultado excelente sin bodega, la única vía es el control de temperatura: un aparato que mantenga unos 16 °C."
    ],
    "tema": "conservacion",
    "recetas": [
      "anchoas-salazon"
    ],
    "fuente": "«Proceso tradicional para hacer anchoas caseras» · 17-sep-2026",
    "fecha": "17-sep-2026"
  },
  {
    "id": "cebolla-encurtida-citricos",
    "pregunta": "¿Cuánto dura una cebolla encurtida con cítricos y vinagre, y hay que ponerle sal?",
    "respuesta": [
      "Con tanto cítrico fresco dura menos en nevera, una semana o diez días como mucho. Si la quieres más duradera, sube la proporción de vinagre.",
      "El zumo de naranja rebaja la agresividad del vinagre y aporta dulzor sin azúcar añadido. El vinagre de arroz es suave y redondo; el de sidra le da carácter afrutado.",
      "La sal saca agua y redondea el sabor, pero ablanda algo la cebolla: media cucharadita para tres cebollas. Sin sal queda más crujiente, más viva.",
      "Para variar: unas bayas de pimienta, un poco de orégano mexicano o media hoja de laurel le van muy bien sin taparle el cítrico."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "mejillones-escabeche-cuanto-dura",
    "pregunta": "¿Cuánto dura un escabeche de mejillones casero?",
    "respuesta": [
      "En la nevera, bien cubierto por el escabeche, trátalo como cualquier marisco cocinado: consúmelo en 3 o 4 días (USDA, comida cocinada en nevera). El mejillón es un alimento poco ácido y, sin medir la acidez del escabeche, no se puede contar con que el vinagre lo conserve más tiempo.",
      "Para guardarlo más, congélalo. No lo esterilices al baño maría: el marisco poco ácido solo se esteriliza con seguridad a presión y con un procedimiento validado. Para tenerlo en la despensa, mejor comprarlo en lata."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Asando calabazas de cacahuete» · 30-sep-2026",
    "fecha": "30-sep-2026"
  },
  {
    "id": "conservar-almejas-hasta-el-dia-siguiente",
    "pregunta": "¿Cómo se conservan unas almejas compradas hoy para cocinarlas mañana?",
    "respuesta": [
      "Las almejas están **vivas** y tienes que mantenerlas vivas hasta mañana. Si se mueren antes, no se pueden comer.",
      "1. **En la nevera, en la parte más fría**, a unos **2-4 °C**: frío para que estén aletargadas y gasten poca energía, pero sin congelarse.",
      "2. **En un bol o fuente, nunca cerradas herméticamente ni en una bolsa de plástico anudada.** Necesitan respirar. Tampoco las dejes en el agua de la bolsa de la pescadería.",
      "3. **Cúbrelas con un paño de cocina húmedo** (o papel de cocina mojado y escurrido). Vuelve a mojar el paño si lo ves seco.",
      "4. **Sin agua y sin agua dulce.** No las dejes sumergidas en agua del grifo toda la noche: el agua dulce las mata. Tampoco las purgues hoy y las dejes en agua salada toda la noche.",
      "Nada de congelarlas vivas: congeladas pierden mucho y cambia la textura.",
      "Al día siguiente, purga en agua con sal (~35 g/L) unas 3 horas, en oscuridad, cambiando el agua un par de veces. Descarta las que estén **abiertas y no se cierren** al darles un golpecito, las de concha rota y las que pesen rarísimo (suele ser arena)."
    ],
    "tema": "conservacion",
    "recetas": [
      "spaghetti-alle-vongole"
    ],
    "fuente": "«Spaghetti a las almejas y entrantes italianos» · 27-jun-2026",
    "fecha": "27-jun-2026"
  },
  {
    "id": "recongelar-crema-de-legumbres",
    "pregunta": "¿Se puede volver a congelar una crema de legumbres que ya se ha descongelado?",
    "respuesta": [
      "Sí, puedes volver a congelarla, pero depende de cómo la hayas descongelado. Y hervirla muchas veces no sirve de nada: con una vez basta, y hacerlo más veces solo empeora el sabor y la textura.",
      "**En la nevera, y hace uno o dos días como mucho:** no hay problema. La comida descongelada en frío no ha pasado por la zona de temperatura en la que crecen las bacterias (entre 5 y 60 °C, más o menos). Técnicamente podrías volver a congelarla incluso sin hervirla.",
      "**Fuera de la nevera, en la encimera varias horas:** aquí sí hay riesgo. Las legumbres y los guisos son el terreno favorito de bacterias como *Clostridium perfringens* y *Bacillus cereus*. Algunas generan toxinas o esporas que **no se destruyen al hervir**. Si ha estado más de 2 horas fuera de la nevera ya descongelada (1 hora si hace más de 32 °C), tírala: ni recongelar ni guardarla para los próximos días (USDA).",
      "**Si todavía tiene hielo y está fría**, puedes volver a meterla al congelador sin hervirla: mientras conserve cristales de hielo o siga a temperatura de nevera, se puede recongelar. Comprueba la parte que ya se ha ablandado: si está fría como recién sacada de la nevera, adelante; si la capa exterior está líquida y templada, ese tiempo cuenta como tiempo fuera de la nevera: con más de 2 horas así, tírala.",
      "**Cómo hacerlo bien:** 1) Caliéntala hasta que hierva de verdad, por toda la olla, un par de minutos removiendo. 2) **Enfríala rápido**: que baje de temperatura en una o dos horas (olla en el fregadero con agua fría y hielo, o repartida en recipientes pequeños). 3) **Congélala en raciones individuales**, para sacar solo lo que vas a comer.",
      "Lo que se pierde al recongelar es sobre todo calidad, no seguridad. Hazlo solo una vez; más ciclos ya son pedirle demasiado."
    ],
    "tema": "conservacion",
    "recetas": [],
    "fuente": "«Recongelar crema de judías descongelada» · 28-sep-2026",
    "fecha": "28-sep-2026"
  },
  {
    "id": "lengua-ternera-brasa-como-cocer",
    "pregunta": "¿Cómo se prepara la lengua de ternera para hacerla a la brasa (por ejemplo, para un nam tok)?",
    "respuesta": [
      "La parte trasera, la más ancha, es la mejor: tiene más grasa infiltrada y es más tierna. La punta es más magra y firme; aprovéchala picada para un larb o en un guiso.",
      "Opción 1, cocción previa y brasa (la más tierna). Cocer la lengua entera: al vacío a 70 °C durante 24 horas (queda tierna pero entera, sin deshacerse; a 68 °C durante 48 horas queda todavía más melosa), o hervida a fuego suave 2,5–3 horas, con sal, jengibre, cebolleta y unos granos de pimienta, hasta que un pincho entre sin resistencia.",
      "Pelar en caliente: la piel gruesa sale casi sola mientras está tibia; en frío se agarra mucho más. Enfriar en la nevera unas horas, para que se corte limpia. Cortar la parte trasera en filetes de 1–1,5 cm. Brasa muy fuerte, 1–2 minutos por lado, solo para dorar y ahumar el exterior, porque ya está cocinada. Cortar en láminas y aliñar; como la lengua es grasa, sube un poco la lima.",
      "Opción 2, cruda y en lonchas finas (estilo gyutan japonés): pela la lengua en crudo semicongelada, quitando la piel con un cuchillo fino; corta la parte trasera en lonchas de 3–5 mm; brasa muy fuerte, 30–60 segundos por lado. La textura es firme y elástica, con mordida: si buscas ternura, no es esta.",
      "La lengua suelta mucha gelatina al cocerse: guarda el líquido de cocción, sirve como caldo para el jugo del nam tok."
    ],
    "tema": "tecnica",
    "recetas": [
      "nam-tok-lengua"
    ],
    "fuente": "«Som tum» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "nam-tok-con-atun-o-pato",
    "pregunta": "¿Se puede hacer nam tok con magret de pato o con atún?",
    "respuesta": [
      "Con magret queda muy bien; tiene más lógica que con atún.",
      "Nam tok (น้ำตก) significa «cascada» y hace referencia al jugo que gotea de la carne mientras se asa. La esencia del plato es carne a la brasa, con grasa, punto rosado y algo de ahumado, aliñada tibia con lima, chile, arroz tostado y hierbas. El magret cumple todo eso: es carne roja, admite un punto rosado y tiene una capa de grasa que, bien tostada, hace el papel del cuello de cerdo. En Isan, además, el larb y el nam tok de pato (ลาบเป็ด, larb pet) existen de verdad.",
      "El atún, al ser magro, no tiene grasa que tostar ni jugo que soltar, así que el resultado se acerca más a un yam (ensalada aliñada) o a un tataki con aliño tailandés que a un nam tok. Puede estar rico, pero pierde lo que define al plato. Si el atún va crudo por dentro, tiene que haber estado congelado antes a −20 °C al menos 5 días (AESAN, anisakis).",
      "Como el pato es más graso que el cerdo, pásate ligeramente con la lima y las hierbas. El punto tiene que ser rosado; pasado, el magret se vuelve correoso."
    ],
    "tema": "tecnica",
    "recetas": [
      "nam-tok-magret"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "leche-de-coco-no-se-separa",
    "pregunta": "¿Por qué la nata de la leche de coco no se separa al freírla para el curry, y qué hacer?",
    "respuesta": [
      "La técnica: abre la lata sin agitar, saca la nata espesa de arriba y fríela sola a fuego medio hasta que se separe el aceite y se vuelva brillante, unos 5 minutos. Primero espesa, luego se vuelve granulosa y al final aparece un aceite claro en los bordes. Entonces metes la pasta y la cocinas en esa grasa 2-3 minutos hasta que huela a especia tostada y no a crudo.",
      "Si tu leche de coco lleva goma guar o polisorbato, no se va a separar nunca, por mucho que la tengas al fuego: los emulgentes están ahí precisamente para impedirlo. Si a los 8 minutos sigue siendo una crema homogénea, no insistas: añade una cucharada de aceite neutro, fríe la pasta en ese aceite y sigue. Sale un escalón por debajo, pero es mejor que reducir la leche hasta quemarla.",
      "Por eso conviene leche de coco entera sin estabilizantes (que en la lata se separe la nata). Chaokoh y Aroy-D rompen bien; las de supermercado occidental, rara vez.",
      "Una vez montado el curry, no hiervas a borbotones: la leche de coco se rompe en grumos y la salsa pierde el cuerpo sedoso."
    ],
    "tema": "tecnica",
    "recetas": [
      "curry-verde-tailandes"
    ],
    "fuente": "«Cocina» · 20-oct-2026",
    "fecha": "20-oct-2026"
  },
  {
    "id": "pollo-khao-man-gai-partes-o-sous-vide",
    "pregunta": "Para el khao man gai, ¿mejor pollo entero, por partes o al sous vide?",
    "respuesta": [
      "Por partes tiene sentido: si escalfas solo contramuslos, todas las piezas son iguales y se hacen igual. Así evitas el problema de fondo del pollo entero, que la pechuga se pasa mientras el muslo se termina de hacer. Con hueso, en el caldo justo por debajo del hervor, unos 20–25 minutos, hasta 75–80 °C junto al hueso. Después, a agua con hielo unos minutos para que la carne quede firme y jugosa.",
      "Sous vide: da la mejor textura y no se pasa nunca. Contramuslo sin piel a 65 °C durante 2–3 horas: queda tierno y jugoso, sin hebras. A 68–70 °C queda más suelto, más de «deshacerse». La pechuga, a 60–63 °C: a esas temperaturas la seguridad depende del tiempo y del grosor, porque el centro tiene que llegar a la temperatura del baño y mantenerse ahí; sigue una tabla de pasteurización por grosor y, en la duda, alarga el tiempo.",
      "El sous vide tiene una pega para este plato: el khao man gai sale de escalfar el pollo, y ese caldo es el que cuece el arroz y el que se sirve en el cuenco aparte. Con la bolsa no queda caldo. Se arregla haciendo el caldo aparte con carcasas o alitas, jengibre y cebolleta, y cociendo el arroz con ese caldo y grasa de pollo. El jugo que suelta la bolsa, al caldo, pero hirviéndolo: a 65 °C no está cocinado.",
      "Para el día a día, contramuslos con hueso escalfados en el caldo: más sencillo, y sacas caldo y pollo a la vez. Para la textura perfecta, sous vide para el pollo y el caldo aparte.",
      "Si se escalfa el pollo con el agua hirviendo fuerte, la carne queda seca y fibrosa: el agua tiene que apenas temblar. Y 66 °C en pollo solo es seguro si se mantiene ahí un buen rato (el escalfado lento lo consigue); no vale sacarlo al llegar a esa temperatura. La sal va al final, no antes: con salmuera larga la carne sale elástica y salada."
    ],
    "tema": "tecnica",
    "recetas": [
      "nam-jim-khao-man-gai"
    ],
    "fuente": "«sesión en el ordenador» · 27-nov-2026 y «Som tum» · 15-nov-2026",
    "fecha": "27-nov-2026"
  },
  {
    "id": "moo-krob-piel-no-se-infla",
    "pregunta": "¿Por qué no se infla la piel de la panceta crujiente (moo krob)?",
    "respuesta": [
      "Si hay una zona que no se infla, casi siempre es porque la piel no estaba lo bastante seca. Hay que contar con un día de antelación para secar la piel, y no sale perfecto a la primera.",
      "En horno: bandeja de papel de aluminio alrededor de la pieza dejando la piel al aire y bien nivelada; piel cubierta con una capa de sal gruesa; 75–90 minutos a 160 °C. Después se retira la costra de sal, se sube a 240 °C (o grill) y se asa 20–30 minutos más, vigilando, hasta que la piel se ampolle entera. Si alguna zona se oscurece demasiado, se protege con un trozo de aluminio.",
      "En kamado u otra barbacoa cerámica: cocción indirecta a unos 160 °C con la piel hacia arriba y, al final, abrir las rejillas para subir por encima de 250 °C e inflar la piel."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Som tum» · 21-nov-2026",
    "fecha": "21-nov-2026"
  },
  {
    "id": "shio-koji-tiempo-marinado",
    "pregunta": "¿Cuánto tiempo hay que marinar con shio koji?",
    "respuesta": [
      "Depende bastante de lo que sea.",
      "Para pollo o cerdo, de una noche a un día entero, de doce a veinticuatro horas. Ahí es donde mejor funciona, porque las enzimas tienen tiempo de ablandar la fibra.",
      "Para pescado, mucho menos: de treinta minutos a unas pocas horas, y como máximo una noche. La carne del pescado es delicada y si te pasas se vuelve blanda, casi pastosa.",
      "Para verduras, de treinta minutos a un par de horas, según lo grueso que lo cortes.",
      "Con media hora ya notas diferencia en casi todo. No es como una marinada de ácido, aquí el efecto empieza enseguida. Todo en la nevera, y hay que retirar el exceso antes de cocinar para que no se queme.",
      "Cantidad orientativa: aproximadamente un 10 % del peso del alimento (100 g de pollo, 10 g de shio koji). Se quema antes por los azúcares, así que usa fuego algo más suave."
    ],
    "tema": "tecnica",
    "recetas": [
      "shio-koji"
    ],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "shio-koji-retirar-exceso",
    "pregunta": "¿Cómo se retira el exceso de shio koji antes de cocinar: con agua o con un trapo?",
    "respuesta": [
      "Para carne y pescado, con retirarlo a mano o con el dorso de un cuchillo suele bastar, y así conservas el sabor. Si lo enjuagas bajo el grifo, sécalo muy bien con papel después, porque si va húmedo a la sartén no se dora, se cuece. Enjuaga solo cuando el marinado ha sido largo o ha quedado muy pegado.",
      "En verduras encurtidas es distinto: ahí sí conviene un enjuague rápido o al menos sacudir bien el koji, porque si no quedan demasiado saladas.",
      "Para verdura que va al horno (calabaza, por ejemplo): con un trapo o papel de cocina, o directamente con los dedos. Nada de agua. La calabaza es porosa y absorbe humedad: si la mojas, entra al horno húmeda, se cuece al vapor en vez de asarse y no coge el dorado caramelizado. Y además arrastras parte del sabor.",
      "Lo que quitas son los granos enteros que se quedan pegados por fuera, porque esos sí se queman y amargan. La capa fina y líquida que ha penetrado se queda: esa es la que da el umami."
    ],
    "tema": "tecnica",
    "recetas": [
      "shio-koji"
    ],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "kojizuke-que-verduras",
    "pregunta": "¿Qué verduras sirven para encurtir en koji (kojizuke) y se comen crudas o cocinadas?",
    "respuesta": [
      "Kojizuke (麹漬け) significa «encurtido o marinado en koji» y es el término genérico: el sanpachi-zuke y el bettara-zuke son tipos concretos de kojizuke.",
      "Las que mejor funcionan son las de textura firme y con agua: pepino, daikon o nabo, zanahoria, col y repollo, apio, calabacín y berenjena. También rábano y coliflor. Las de hoja fina tipo lechuga no valen, se deshacen.",
      "Saca agua a la verdura primero: sálala con un 2–3 % de su peso (500 g de pepino, 10–15 g de sal) y déjala unas horas con algo de peso encima. Escúrrela bien. Si no lo haces, la verdura suelta agua, diluye la pasta y el encurtido queda aguado y soso.",
      "Tiempos orientativos en la nevera: pepino, de medio día a un día; zanahoria, nabo o col, de 1 a 3 días; daikon, de 3 a 5 días.",
      "Se comen en crudo. El kojizuke de verduras es un encurtido: se come tal cual como guarnición, frío y crujiente, acompañando arroz o como aperitivo. Cosa distinta es usar el shio koji como aliño rápido, media hora sobre calabacín o berenjena y luego a la plancha: ahí ya no es un encurtido, es un condimento.",
      "La pasta puede reutilizarse dos o tres veces, pero cada tanda la va aguando. Cuando esté líquida o huela raro, se tira."
    ],
    "tema": "tecnica",
    "recetas": [
      "shio-koji"
    ],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "shio-koji-calabaza-horno",
    "pregunta": "¿Cómo se usa el shio koji con calabaza al horno?",
    "respuesta": [
      "Se usa el shio koji como aliño, no como fermento. Cortas la calabaza como quieras, en gajos o en dados, y la untas con shio koji, más o menos un diez por ciento del peso. Dejas que repose entre treinta minutos y una hora. Luego un chorro de aceite y al horno.",
      "Baja la temperatura respecto a lo normal, unos 180 °C en vez de doscientos y pico. El koji lleva azúcares y la calabaza ya es dulce de por sí, así que se dora muy rápido y puede amargar. Y retira el exceso de pasta antes de meterla, que los granos de arroz sueltos se queman enseguida.",
      "Para encurtirla en crudo, en cambio, hay que pelarla y cortarla: por fuera no sirve de nada, la piel es impermeable y el koji no penetra. En láminas finas de 2–3 mm o en bastones pequeños queda crujiente y dulce."
    ],
    "tema": "tecnica",
    "recetas": [
      "shio-koji"
    ],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "amino-sauce-citricos",
    "pregunta": "¿Sirven los cítricos en una fermentación con koji?",
    "respuesta": [
      "Los cítricos funcionan por acidez: bajan el pH por debajo de cuatro y medio y ahí ya no crecen ni el botulismo ni la mayoría de patógenos.",
      "Pero con el koji hay un choque: las enzimas del koji se desactivan en medio muy ácido. Trabajan bien en pH neutro o ligeramente ácido, y si les metes zumo de limón de entrada, las paras en seco y no rompen nada. Como base de fermentación no sirven.",
      "Donde sí brillan es al final, sobre la salsa ya terminada o sobre el shio koji. Ahí el cítrico aporta frescura y levanta el umami. Es lo que hace el ponzu: salsa de soja con zumo de cítrico, dashi y un poco de mirin.",
      "Otra cosa es la piel, no el zumo. La piel de cítrico seca sí aguanta dentro de un fermento porque no aporta agua ni acidez, solo aceites esenciales. Funciona bien en un miso o en un nuka doko."
    ],
    "tema": "tecnica",
    "recetas": [
      "ponzu-casera"
    ],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "amino-sauce-temperatura-tiempo",
    "pregunta": "¿Cuánto tarda una amino sauce vegetal y cómo influye la temperatura?",
    "respuesta": [
      "Con la sal al 10 % del total como mínimo, la temperatura manda sobre el tiempo. Orientativo: a 15 °C, un año; a 20 °C, unos seis meses; a 30 °C, unos tres. Despacio sale más complejo. Una despensa fresca va bien; evita los sitios calurosos, y con menos del 10 % de sal no la dejes a temperatura ambiente.",
      "Mantenimiento: remover con cuchara limpia cada día la primera semana y luego una o dos veces por semana.",
      "Con bases grasas como las pipas de calabaza, mejor no alargarla: a partir de un par de meses ya está buena, y mejor 2–3 meses que 8, por la grasa que puede enranciarse."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026; «Testing connection» · 4-oct-2026; «Mizozuke en bolsa de zip» · 3-oct-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "amino-sauce-rendimiento",
    "pregunta": "¿Cuánta salsa sale de una amino sauce con 200 g de koji?",
    "respuesta": [
      "Con 100 g de koji por bote, a partes iguales con 100 g de base cocida, unos 200 g de sólido más el agua: al colar salen 60 u 80 ml de salsa. Menos de un vasito.",
      "Con los 200 g enteros en un solo bote salen unos 150 ml.",
      "Por eso, para comparar dos salsas, mejor montar cada bote con 200 g de koji."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 25-sep-2026",
    "fecha": "25-sep-2026"
  },
  {
    "id": "amino-sauce-moler-pipas",
    "pregunta": "¿Hay que moler las pipas o semillas para una amino sauce? ¿Cómo?",
    "respuesta": [
      "Sí. El koji trabaja por contacto: sus enzimas solo atacan la superficie de lo que tocan. Si la pipa va entera, solo fermenta por fuera. Al triturarla se multiplica la superficie.",
      "El punto es triturarlas gruesas, tipo arena húmeda, no hacerlas crema fina: si se convierten en pasta, la grasa se separa y va peor.",
      "En batidora, no triturarlas solas en seco mucho rato, porque se convierten en una pasta aceitosa. O unos golpes pulsando hasta arena gruesa, o triturarlas junto con el garbanzo y un poco de agua. El koji y la sal no se trituran: se mezclan enteros al final.",
      "En un mortero japonés (suribachi) se controla mejor el grano. Tostadas quedan más quebradizas y se machacan mejor. Orden: tostar, dejar enfriar, triturar."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Testing connection» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "amino-sauce-agua-coccion-garbanzo",
    "pregunta": "¿Se puede usar el agua de cocción de los garbanzos en una amino sauce?",
    "respuesta": [
      "Sí, y tiene un punto a favor: lleva almidón y algo de sabor del garbanzo (el aquafaba), así que aporta cuerpo. Hay que contar esa agua dentro del peso total para el cálculo de la sal, igual que el agua normal.",
      "Si salió muy espesa o con mucha espuma, se puede mezclar mitad de cocción y mitad de agua limpia.",
      "El garbanzo se escurre bien, que no chorree, pero no hace falta que quede reseco, porque luego se añade agua a propósito."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Testing connection» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "amino-sauce-cocer-garbanzos",
    "pregunta": "¿Cómo se cuecen los garbanzos para una amino sauce?",
    "respuesta": [
      "Si no están en remojo, no los cuezas en seco: tardan muchísimo y se cuecen de forma desigual. Atajo: hiérvelos 2 minutos, apaga el fuego, déjalos tapados una hora en esa agua, escúrrelos y cuécelos normal.",
      "La tradición española dice que el garbanzo va con el agua ya hirviendo. La diferencia real es pequeña, y aquí da igual, porque se van a triturar. Lo único que importa es que queden muy blandos.",
      "Agua sin sal: la sal se controla luego con el porcentaje del total. Cocción lenta, a fuego suave: en olla normal, entre 1,5 y 2,5 horas; en olla exprés, unos 20–25 minutos desde que sube la válvula. Punto: que se deshaga al apretarlo entre dos dedos sin ninguna resistencia.",
      "Deja que se enfríen antes de mezclarlos con el koji. Por encima de unos 60 °C se matan las enzimas del koji. Tienen que estar tibios o a temperatura ambiente; lo mismo con el caldo.",
      "200 g de garbanzo cocido salen de unos 85–90 g de garbanzo seco."
    ],
    "tema": "tecnica",
    "recetas": [
      "garbanzos-cocidos"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 13-oct-2026",
    "fecha": "13-oct-2026"
  },
  {
    "id": "cultivar-koji-vigilancia",
    "pregunta": "¿Hay que vigilar el koji día y noche durante las 48 horas de incubación?",
    "respuesta": [
      "El objetivo es mantener el arroz alrededor de treinta grados, entre veintiocho y treinta y dos. No se trata de calentar, se trata de no dejar que se enfríe al principio y de no dejar que se recaliente después. El propio hongo genera calor al crecer, y en la segunda mitad del proceso el arroz sube solo, hasta cuarenta grados o más. Por encima de cuarenta y dos se muere. Por eso se remueve cada pocas horas y se extiende en capa fina: para bajarle la fiebre.",
      "Las primeras veinte horas son tranquilas. Después, cuando el hongo arranca y genera calor, conviene mirarlo cada cuatro o cinco horas, incluida una vez de madrugada. No son cuarenta y ocho horas en vela, es una noche interrumpida.",
      "El termómetro va clavado en el arroz, que es donde importa la temperatura, no en el aire. La caja tiene que respirar, porque el hongo consume oxígeno.",
      "Pasos a grandes rasgos: arroz al vapor, suelto y firme; enfriar por debajo de cuarenta grados (si está caliente se matan las esporas); espolvorear el tane-koji y mezclar; envolver en paño húmedo a unos treinta grados; unas cuarenta y ocho horas, removiendo cada vez que lo revises a partir de la hora veinte; listo cuando está cubierto de pelusa blanca y huele dulce, a castaña o a champiñón.",
      "Tíralo entero si aparecen manchas negras, rosas, rojas o naranjas, si huele a amoniaco fuerte o a podrido, o si está viscoso. Usa siempre tane-koji comprado a un proveedor fiable."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026; «Testing connection» · 4-oct-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "salsa-soja-casera-que-hace-falta",
    "pregunta": "¿Qué hace falta para hacer salsa de soja (shoyu) casera?",
    "respuesta": [
      "Es el proyecto más exigente de los fermentos con koji: hace falta hacer koji primero, y no el koji de arroz.",
      "Tane-koji específico de shoyu (Aspergillus sojae, o una cepa de oryzae seleccionada para soja, con mucha más actividad proteasa). Soja seca y trigo, a partes iguales en peso. Sal sin yodar, agua y un recipiente grande.",
      "El koji de shoyu: remojar la soja una noche y cocerla hasta que se aplaste entre los dedos, mejor a presión. Tostar el trigo hasta que huela a pan y partirlo grueso, sin molerlo a harina. Mezclar, enfriar a unos treinta y cinco grados, inocular y a la caja a treinta grados. Este se lleva tres días, no dos, y sí se deja esporular: acaba verde amarillento, y eso es lo correcto.",
      "El moromi: el koji terminado se mezcla con salmuera al veintitrés por ciento, más o menos una parte de koji por una y media de salmuera, para que el líquido del moromi quede en torno al diecisiete o dieciocho por ciento de sal (sobre el peso total son unos catorce). No bajes de ahí: con menos sal se estropea durante los meses de fermentación. Recipiente grande, tapado pero no hermético, a temperatura ambiente. Remover a diario la primera semana y luego una vez por semana. Mínimo seis meses; brilla al año o a los dos. Al final se prensa con tela y se calienta a ochenta grados un momento para pasteurizar."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 25-sep-2026",
    "fecha": "25-sep-2026"
  },
  {
    "id": "vinagre-casero-desde-vino-o-sidra",
    "pregunta": "¿Cómo se hace vinagre casero partiendo de vino, sidra o cerveza?",
    "respuesta": [
      "El vinagre tiene dos fases: fermentación alcohólica (una levadura convierte el azúcar en alcohol) y fermentación acética (la bacteria Acetobacter convierte ese alcohol en ácido acético). La segunda necesita oxígeno: por eso el vinagre se hace en un recipiente ancho, tapado solo con un paño, nunca cerrado.",
      "El atajo es partir de un alcohol ya hecho y saltarse la primera fase. Vino tinto o blanco rebajado con agua hasta unos siete grados de alcohol, porque por encima de diez la bacteria no trabaja. Se añade un arrancador: un vinagre sin pasteurizar con su madre, dos dedos por cada litro. Recipiente ancho, paño, sitio templado entre veinticinco y treinta grados, y de tres semanas a tres meses.",
      "Con sidra natural sale vinagre de sidra casero, y con cerveza, vinagre de malta.",
      "En la fase acética se forma una película en superficie, la madre: no se rompe ni se tira, es lo que está trabajando.",
      "El vinagre casero tiene una acidez desconocida: úsalo para aliñar y cocinar, pero no para conservas ni encurtidos que se vayan a guardar fuera de la nevera. Para eso hace falta vinagre comercial con al menos un 5 % de acidez (NCHFP/USDA)."
    ],
    "tema": "tecnica",
    "recetas": [
      "vinagre-frutas"
    ],
    "fuente": "«Usos del koji de arroz seco» · 23-sep-2026",
    "fecha": "23-sep-2026"
  },
  {
    "id": "yemas-curadas-tiempos",
    "pregunta": "¿Cómo cambia una yema curada en soja según el tiempo de marinado?",
    "respuesta": [
      "No es fermentación propiamente dicha, es curado por ósmosis: la sal y el azúcar sacan agua de la yema y la dejan más densa.",
      "De cuatro a seis horas queda todavía líquida por dentro, para reventar sobre arroz caliente. De doce a veinticuatro horas es el punto clásico, densa y untuosa, tipo caramelo salado. Más de dos días se vuelve firme y se puede cortar en láminas; para rallarla como bottarga hace falta un curado en sal largo y un secado (ver la pregunta sobre curar yemas para rallar).",
      "Truco: ponlas sobre film en un cuenco pequeño en vez de sueltas en el líquido, así no se deforman ni se rompen.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 22-sep-2026",
    "fecha": "22-sep-2026"
  },
  {
    "id": "yemas-curadas-mas-untuosas",
    "pregunta": "¿Cómo se consigue una yema curada más untuosa?",
    "respuesta": [
      "Marinada fría, de la nevera. Todo el curado en frío, nunca a temperatura ambiente: la sal penetra más despacio y la yema suelta menos agua.",
      "Diluir la mezcla con dashi o incluso con agua, un treinta por ciento. Menos sal disponible significa menos deshidratación. Se pierde algo de intensidad, pero se mantiene la cremosidad.",
      "Bajar el tiempo, no subirlo. Si a cuatro horas ya está un pelín apretada, prueba tres.",
      "Usa huevos lo más frescos posible y a temperatura de nevera: la yema fresca tiene la membrana más fuerte.",
      "El método más untuoso: yema a 63 °C en el sous vide, cuarenta y cinco minutos (se pueden meter los huevos enteros con cáscara y separar la yema después, con baño de agua con hielo al sacarlos), y luego cuatro horas en la marinada fría. A esa temperatura la yema cuaja justo hasta textura de crema espesa.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 22-sep-2026",
    "fecha": "22-sep-2026"
  },
  {
    "id": "yemas-curadas-marinar-menos-y-reposar",
    "pregunta": "¿Se pueden marinar las yemas menos tiempo y dejarlas reposar uno o dos días antes de comerlas?",
    "respuesta": [
      "Sí. El curado no se para al sacarlas del líquido: la sal que ya entró sigue redistribuyéndose hacia dentro. En la marinada entra sal y sale agua; fuera, solo se reparte la sal de la capa exterior hacia el centro. La yema se iguala de sabor pero pierde mucha menos agua.",
      "Dos horas de marinada más un día o dos de reposo dan una yema más homogénea y menos apretada que cuatro horas seguidas en líquido. A los tres días ya no se gana nada, solo empiezan a apretarse.",
      "No se consigue la misma intensidad: dos horas meten menos sal total. Lo mejor de ambos: tres horas de marinada y un día de reposo.",
      "Para el reposo: escurridas, táper hermético y pequeño, nevera, y film pegado sobre la superficie. No deben quedar nadando en marinada dentro del táper, porque siguen curándose.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 23-sep-2026",
    "fecha": "23-sep-2026"
  },
  {
    "id": "yemas-curadas-lavar-al-sacar",
    "pregunta": "¿Hay que lavar las yemas curadas al sacarlas de la marinada?",
    "respuesta": [
      "Escurrir y ya está, nada de lavar. Si las pasas por agua les quitas la capa de sabor, y además la yema es frágil y se rompe.",
      "Con una cuchara con agujeros o una normal: métela por debajo de la yema y sube en vertical, sin arrastrar por el fondo del cuenco. Déjalas un momento apoyadas para que caiga el exceso; si queda mucho líquido, apoya la cuchara un segundo sobre papel de cocina, sin tocar la yema con el papel.",
      "Para servir, el mismo cuidado: cuchara, nunca dedos ni pinzas.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 23-sep-2026",
    "fecha": "23-sep-2026"
  },
  {
    "id": "misozuke-en-bolsa-zip",
    "pregunta": "¿Se puede hacer misozuke en una bolsa zip en vez de en un recipiente?",
    "respuesta": [
      "Sí, y de hecho es una de las mejores formas de hacerlo. En Japón mucha gente prepara el misozuke en bolsa en vez de en recipiente.",
      "Gastas mucho menos miso. En un táper tienes que llenar el espacio alrededor del alimento. En la bolsa, al sacar el aire, el miso se pega a la superficie y basta con una capa fina.",
      "El contacto es uniforme. Sin aire de por medio, el miso toca todo el alimento y el curado sale parejo. Además puedes masajear la bolsa desde fuera para repartirlo sin tocar nada.",
      "Es limpio y ocupa poco. La bolsa se queda plana en la nevera y no tienes que fregar recipientes empapados de miso.",
      "Seca bien el alimento. El agua diluye el miso y lo estropea antes. A las verduras con mucha agua (pepino, nabo, daikon) les viene bien un poco de sal y reposar 20–30 minutos antes. Luego las escurres y las secas.",
      "Mete el alimento y el miso en la bolsa, saca todo el aire y cierra. Truco: sumerge la bolsa abierta en agua hasta casi el cierre y el agua empuja el aire fuera. Es el mismo método que se usa para el sous vide casero. Siempre en la nevera.",
      "Tiempos orientativos: pepino, rábano, zanahoria, de 12 horas a 2 días (cuanto más tiempo, más salado y más blando); tofu firme y bien prensado, de 1 a 3 días; yemas de huevo, de 1 a 3 días (no se cocinan: ver el aviso del final); pescado (salmón, bacalao, caballa), de 1 a 3 días; cerdo o pollo, de 1 a 2 días.",
      "Retira el miso antes de cocinar pescado o carne, con papel o pasándolos rápido por agua. El azúcar del miso se quema enseguida en la plancha o el grill, y la superficie se pone negra antes de que el interior esté hecho. Hazlo a fuego medio.",
      "El miso que ha estado con carne, pescado o huevo crudos no se reutiliza para nada que se coma crudo; solo se reaprovecha el de verduras, siempre en la nevera.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "misozuke-vs-nukadoko",
    "pregunta": "¿En qué se diferencia el misozuke del nukazuke (encurtido en salvado de arroz)?",
    "respuesta": [
      "No funcionan igual, aunque se parezcan en la idea.",
      "En el nukadoko el salvado de arroz está vivo: tiene lactobacilos y levaduras fermentando. Por eso el pepino va entero, le frotas sal antes y lo entierras en la cama, y por eso el curado puede ser de unas horas a un día. Es un ecosistema que tienes que remover a diario para oxigenarlo, y que alimentas con cada tanda.",
      "En el misozuke el miso ya está fermentado: no está trabajando sobre el pepino, lo que hace es deshidratarlo por ósmosis y traspasarle sabor. Es un proceso mucho más pasivo y de contacto directo, por eso importa tanto la superficie expuesta. Y es también por eso que el miso de verduras se agota en dos o tres tandas (el que ha estado con carne o pescado crudos no se reutiliza para nada que se coma crudo), mientras que un nukadoko bien cuidado dura años."
    ],
    "tema": "tecnica",
    "recetas": [
      "misozuke-pepino",
      "nukadoko"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "misozuke-pepino-corte",
    "pregunta": "¿Cómo se corta el pepino para misozuke? ¿Se puede poner entero?",
    "respuesta": [
      "Enteros no se recomienda. El miso no penetra bien a través de la piel entera: quedaría el exterior salado y el centro soso y crudo, sin ese punto translúcido y denso que debería tener.",
      "Para pepino libanés, el corte ideal es a lo largo por la mitad, de punta a punta, sin pelar. Si el pepino es gordito, en cuartos a lo largo; si es fino, con las mitades vas sobrado.",
      "¿Por qué así y no en rodajas? Porque dejas una cara de carne abierta al miso y la otra protegida por la piel. El miso entra por donde debe, de forma controlada, y la piel hace de freno para que no se pase de salado. Las rodajas se cortan al final, después de curar.",
      "Si el pepino tiene pepitas blandas en el centro, ráspalas con una cucharilla. Son agua pura y es lo que apelmaza el curado.",
      "Y sala las mitades antes, unos 20 o 30 minutos; luego las escurres y las secas bien. Esa agua que sueltan es la que diluye el miso y lo echa a perder."
    ],
    "tema": "tecnica",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "misozuke-pepino-tiempo",
    "pregunta": "¿Cuánto tiempo hay que dejar el pepino en el miso?",
    "respuesta": [
      "El punto bueno del pepino libanés en mitades está entre las 12 y las 24 horas: la carne todavía cruje, el centro ya ha cogido el dulzor salado del miso y el color se ha puesto translúcido en el borde.",
      "Si hay que decir un momento exacto, a las 18 horas. Es cuando el sabor ya ha penetrado más allá de la superficie pero el pepino no ha soltado tanta agua como para quedarse flácido.",
      "A partir de las 24 horas empieza a cambiar de carácter: se vuelve más salado, más denso, más chicloso, y pierde el frescor. A los tres días es otra cosa: un encurtido fuerte de los de acompañar arroz blanco a bocaditos pequeños.",
      "Tres días es demasiado para el pepino. Si no se va a poder sacar a tiempo, lo mejor es preparar la mezcla de miso y guardarla en la nevera (aguanta semanas) y cortar y salar el pepino el día que se vaya a montar."
    ],
    "tema": "tecnica",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "misozuke-sal-de-mas",
    "pregunta": "Me he pasado con la sal del salado previo del pepino: ¿tiene arreglo?",
    "respuesta": [
      "Lo arreglas con el enjuague. Pasados los 30 minutos, enjuágalos un poco más a conciencia de lo normal bajo el grifo, frotándolos con los dedos para arrastrar bien toda la sal superficial.",
      "La sal de más que hayan absorbido es mínima, porque en 30 minutos lo que hace la sal sobre todo es extraer agua por ósmosis, no meterse dentro. Lo que de verdad salaría es dejarla puesta y encima meterle el miso.",
      "Si al probarlos los notas un pelín salados, un remojo corto en agua fría de cinco minutos y listo.",
      "Como referencia: el salado previo va en torno al 2 % del peso del pepino; pasarse un punto se nota, pero no es un desastre y se corrige con el enjuague."
    ],
    "tema": "tecnica",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "misozuke-sugar-snaps",
    "pregunta": "¿Se pueden hacer sugar snaps (guisante de vaina comestible) en misozuke? ¿Crudos o escaldados?",
    "respuesta": [
      "Sí, y quedan muy bien: el dulzor natural con el miso es una combinación estupenda. Mejor escaldarlos antes, no cocinarlos después: el misozuke se come tal cual, frío, y si lo pasas por la sartén pierdes el crujiente y el miso se quema enseguida por los azúcares.",
      "Escaldado: entre 1 minuto y 1 minuto y medio en agua hirviendo con sal (eso sustituye el salado previo). La pared es gruesa y con 45 segundos se queda cruda y cerosa. Prueba: saca uno al minuto, al hielo, y muérdelo. Tiene que estar crujiente pero con la vaina ya flexible. El agua con hielo justo después es imprescindible.",
      "Ábrelos por la costura recta (la del hilo) con la punta del cuchillo, sin separar las dos mitades del todo, para que el miso entre también por dentro. Quítales el hilo antes de escaldarlos. Sécalos muy bien.",
      "Tiempo en el miso: unas 8-12 horas. Empieza a probar a las 8 y, si les falta, déjalos hasta las 12. Pasado eso empiezan a ablandarse.",
      "Con el tirabeque plano se puede, aunque el margen es mínimo (2-4 horas como mucho) y el resultado tiene menos gracia: es casi todo piel y apenas tiene carne. Se impregna enseguida, pero también se pasa enseguida."
    ],
    "tema": "tecnica",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 2-oct-2026",
    "fecha": "2-oct-2026"
  },
  {
    "id": "misozuke-huevo-cocido",
    "pregunta": "¿Cómo se hace el huevo cocido en miso: con o sin cáscara y cuánto se cuece?",
    "respuesta": [
      "Sin cáscara. Pelado y bien seco, y lo untas de miso o lo envuelves en una gasa con el miso alrededor. Dos o tres días en la nevera y sale con la yema cremosa y un sabor a queso curado.",
      "No pases de tres o cuatro días: la yema no está cuajada del todo y el huevo va pelado. Si lo quieres más firme y salado, cuécelo hasta cuajar la yema (8–9 minutos) y entonces aguanta hasta una semana en la nevera (USDA, huevo cocido).",
      "Cocción: ni crudo ni muy hecho. Seis o siete minutos desde que el agua hierve, y luego directo a agua con hielo para cortar la cocción y que se pele fácil. Seis para yema más melosa, siete si lo quieres algo más firme, que aguanta mejor la manipulación.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "misozuke-berenjena",
    "pregunta": "¿Se puede poner berenjena cruda en miso?",
    "respuesta": [
      "La berenjena cruda tal cual no: es esponjosa, chupa el miso y suelta agua, y algunas son algo amargas.",
      "Primera opción, sin cocción: cortas la berenjena en rodajas o bastones, la sales generosamente, la dejas media hora en un colador con un peso encima, y luego la enjuagas y la secas muy bien. Así pierde agua y amargor y queda lista para el miso.",
      "Segunda opción, escaldada: la metes en agua hirviendo treinta segundos, no más, sacas, a agua con hielo, y secas a conciencia. Queda más tierna.",
      "La primera aguanta mejor la textura. Lo mismo vale para el calabacín si lo quieres menos crudo."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "amazake-con-koji-seco",
    "pregunta": "¿Cómo se hace amazake con koji seco y para qué sirve?",
    "respuesta": [
      "Cueces arroz, unos trescientos gramos en seco, y lo dejas templar hasta sesenta grados, ni un grado más porque matas las enzimas. Le mezclas trescientos gramos de koji seco y unos cuatrocientos mililitros de agua tibia.",
      "Lo difícil es mantenerlo entre cincuenta y cinco y sesenta grados durante ocho o diez horas: olla de cocción lenta en posición warm, yogurtera, u horno a la temperatura mínima con la puerta entreabierta. Remueves un par de veces.",
      "Con sous vide es lo ideal: la mezcla en un bote de cristal o en una bolsa, y el baño a cincuenta y ocho grados durante ocho o diez horas. Si usas bote, no lo cierres del todo, que puede coger presión. También al vacío, pero sella con poca succión (modo húmedo o pulsos), porque la mezcla es líquida, y deja la bolsa algo holgada, que la mezcla se expande un poco.",
      "Sale dulcísimo, sin azúcar añadido. Se come y se bebe: en Japón es una bebida tradicional, se toma caliente en invierno, a veces con un poco de jengibre rallado. Y es un endulzante: en batidos, en postres, en masas de pan, en adobos para carne, donde ablanda y carameliza al dorar."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "queso-curado-que-necesito",
    "pregunta": "¿Qué hace falta para hacer un queso curado en casa (tipo manchego)?",
    "respuesta": [
      "Con cuajo solo sale un queso fresco tipo Burgos, sin fermento. Para algo curado sí necesitas fermento láctico, un mesófilo, que es el que acidifica la leche y da el sabor.",
      "La leche: fresca pasteurizada, nunca UHT, porque la UHT no cuaja bien.",
      "Tres cosas distintas: el cuajo coagula; el fermento mesófilo acidifica y da sabor; y el cloruro cálcico compensa el calcio que la pasteurización y el frío vuelven insoluble, para que la cuajada quede firme. Van aparte y se echan en momentos distintos. Y sal, preferiblemente sin yodar.",
      "El proceso: calientas la leche a treinta y dos grados, echas el fermento y esperas cuarenta y cinco minutos, luego el cuajo y otros cuarenta y cinco hasta que cuaje. Cortas la cuajada en cubos pequeños, la calientas despacio hasta treinta y ocho grados removiendo, desueras, prensas unas horas, salas en salmuera, y a madurar a 10–14 °C (no en la nevera) con humedad alta. Dos meses mínimo para algo tipo manchego.",
      "Un apaño para el mesófilo: suero de mantequilla fermentado (buttermilk) con cultivos vivos. El yogur no sirve como sustituto: sus fermentos son termófilos y dan otro resultado."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "queso-acido-citrico",
    "pregunta": "¿Se puede hacer queso curado cuajando la leche con ácido cítrico?",
    "respuesta": [
      "Ahí ya no es queso curado, es otra cosa. El ácido cítrico coagula por acidez directa, sin fermentación, y eso es lo que se hace con la mozzarella casera o el paneer.",
      "El problema: no hay bacterias trabajando, así que no hay desarrollo de sabor con el tiempo. Un queso así no madura, se seca y punto.",
      "Para fresco sirve; para curado no hay atajo, necesitas el fermento sí o sí."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "feta-casero",
    "pregunta": "¿Se puede hacer queso feta en casa y con qué leche?",
    "respuesta": [
      "Sí, y es de los más agradecidos: no necesita prensa ni cámara de maduración.",
      "Mismo arranque, leche a treinta grados, fermento mesófilo, cuajo. Pero la cuajada la cortas en cubos más grandes y no la calientas; la escurres colgada en un paño unas horas, la cortas en bloques y la metes en salmuera fría. En una semana ya está comestible, y madura en la nevera normal, dentro de su salmuera. No hay corteza que cuidar.",
      "El feta griego auténtico es de oveja casi siempre, o una mezcla de oveja y cabra: lleva un mínimo de setenta por ciento de oveja. De vaca sale más soso y más gomoso, aunque funciona.",
      "Si no hay oveja, tira de cabra, o mezcla cabra y vaca a partes iguales: la cabra da esa acidez punzante y el toque caprino; la vaca aporta cuerpo y suaviza. Y sube un poco la sal de la salmuera, un siete por ciento, que el feta es salado de verdad."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "queso-azul-madurar-sin-cueva",
    "pregunta": "¿Cómo se madura un queso azul en casa sin cueva?",
    "respuesta": [
      "El azul necesita temperatura de 10-13 °C (la nevera a 4 °C es demasiado fría, el moho no tira; la cocina, demasiado calor) y humedad altísima, del 90-95 %. Si el queso se seca, el moho no crece y se agrieta la corteza.",
      "La solución real: una vinoteca eléctrica barata, que enfría justo a 10-14 °C. Dentro, el queso en un táper grande con tapa sin cerrar del todo, dejando una rendija, con un platito de agua o un paño húmedo. Abres a diario para ventilar y secar la condensación de la tapa, que si no se encharca y salen mohos feos.",
      "Apaño sin vinoteca: el cajón de las verduras de la nevera, la zona menos fría, con el táper y su humedad igual. El moho irá más lento y tendrás menos control, pero se puede.",
      "El pinchado: cuando el queso lleva unos días y la corteza empieza a afirmarse, lo atraviesas de lado a lado con una aguja de tejer limpia o una brocheta, por varios sitios. El Penicillium roqueforti necesita oxígeno: por esos canales se extiende hacia dentro formando las vetas azules. Sin pinchar no hay azul por dentro.",
      "Un azul tipo gorgonzola dolce pide de unas semanas a dos-tres meses. Se vigila, se voltea y se limpian mohos indeseados de la corteza (los grises o negros se frotan con salmuera)."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Dónde comprar fermentos para queso en Madrid» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "anchoas-epoca-y-equipo",
    "pregunta": "¿Cuál es la mejor época para hacer anchoas en salazón en casa y qué equipo hace falta?",
    "respuesta": [
      "La buena es la costera del bocarte del Cantábrico: de marzo a junio, con el pico en abril y mayo. Es cuando la anchoa viene grande (25-35 piezas/kg, ideal 30-40 g por pieza) y con el punto justo de grasa: suficiente para que madure untuosa, no tanta como para que se enrancie.",
      "El bocarte de otoño es más pequeño y flojo: sirve para freír o para boquerones en vinagre (congelados antes a −20 °C al menos 5 días, AESAN), no para salazón larga. Mínimo 6 meses de maduración, lo bueno son 8-12. A los 3 meses ya se come, pero sabe a pescado salado, no a anchoa.",
      "Recipiente inerte: lata tradicional de anchoas (se venden vacías, de 2-5 kg), cubo de plástico alimentario, o tarros de cristal de boca ancha. Nunca aluminio desnudo ni acero sin recubrir.",
      "Disco de presión (un plato de porcelana o una tapa de madera/PP que entre justo por la boca) y peso: 3-5 kg por cada 5 kg de pescado. La presión compacta, expulsa agua y evita bolsas de aire. Bandeja debajo: va a rezumar salmuera durante semanas.",
      "Sal marina gruesa: calcula 1 kg de sal por cada kg de pescado. Báscula y termómetro.",
      "Sitio de maduración: 12-16 °C estables y oscuridad. Una vinoteca puesta a 14 °C. La nevera normal (4-5 °C) también vale, pero madura muy lento: necesitarás un año o más.",
      "Para la fase final: cuchillo pequeño flexible, pinzas, paños de lino o algodón para secar los lomos, aceite de oliva suave (arbequina o incluso girasol si quieres que no tape), tarros pequeños.",
      "Rendimiento realista: de 5 kg de bocarte fresco sacas unos 2 kg de lomos limpios.",
      "Seguridad: la AESAN recomienda congelar el pescado para salazones caseras a −20 °C durante al menos 5 días antes de salarlo (anisakis): en casa la sal no garantiza eliminarlo. Y la anchoa es pescado azul: si pasa horas sin frío acumula histamina, que no se elimina ni con la sal ni con la congelación. Cómprala del día y llévala a casa con hielo."
    ],
    "tema": "tecnica",
    "recetas": [
      "anchoas-salazon"
    ],
    "fuente": "«Cocina» · 28-ago-2026",
    "fecha": "28-ago-2026"
  },
  {
    "id": "tsukemono-tipos",
    "pregunta": "¿Qué tipos de encurtido japonés (tsukemono) hay?",
    "respuesta": [
      "El shiozuke, solo sal, el más básico de todos. El suzuke, en vinagre de arroz, rápido y ácido. El shoyuzuke, en salsa de soja; en horas ya tienes sabor. El kasuzuke, en el orujo del sake; sale dulce y ligeramente alcohólico, muy bueno con pescado. El karashizuke, en mostaza japonesa. Y el koji-zuke, con shio-koji.",
      "El amazake-zuke, en arroz fermentado dulce, muy suave. El misozuke, en miso. El nukazuke, en salvado de arroz fermentado.",
      "Y luego el umezuke, las ciruelas en sal que dan el umeboshi, y el takuan, daikon secado al sol y enterrado en nuka.",
      "Fuera de Japón: el confitado en sal, tipo limones marroquíes, o enterrar en azúcar, Comparten la idea de usar sal o azúcar para sacar agua y frenar microbios."
    ],
    "tema": "tecnica",
    "recetas": [
      "nukadoko",
      "misozuke-pepino"
    ],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "purgar-almejas-noche-nevera",
    "pregunta": "¿Se pueden dejar las almejas soltando arena toda la noche en la nevera?",
    "respuesta": [
      "Mejor no toda la noche, y menos en la nevera. Las almejas están vivas, y para purgarse bien tienen que estar **activas**: filtrando agua, abriendo y cerrando, expulsando la arena. El frío de la nevera (4 °C) las aletarga y filtran mucho menos.",
      "Una noche entera (8-10 horas) es demasiado tiempo en agua estancada. Consumen el oxígeno, el agua se vicia, y empiezas a tener bajas. Las que mueren estropean el agua y el resto lo pasa peor; una almeja muerta antes de cocinar no se come. Antes de cocinar, tira las que estén abiertas y no se cierren al darles un golpecito y las de concha rota.",
      "**Lo que sí funciona:** purga a temperatura ambiente (en una zona fresca de la cocina, no al sol ni cerca del fuego), en agua fría con sal —unos 35 g por litro, que imite el agua de mar— durante **2 a 4 horas**. Si el agua queda muy turbia, la cambias a mitad.",
      "Nevera para **guardar** (en seco, con paño), temperatura ambiente para **purgar** (en agua salada, pocas horas). No mezcles las dos cosas.",
      "**Con mucho calor (casi 40 °C):** dejar las almejas en agua a temperatura ambiente es buscarse problemas: el agua se vicia rapidísimo y empiezas a tener bajas en una o dos horas. Entonces mételas en agua fría con sal (35 g/litro) **dentro de la nevera**, y dales más tiempo: **3 o 4 horas** en vez de las 2 que bastarían a temperatura ambiente. Saca el bol 20-30 minutos antes de cocinar. Si tienes una zona de la casa que no pase de 20-22 °C, ahí podrías hacer las 2-3 horas estándar."
    ],
    "tema": "tecnica",
    "recetas": [
      "spaghetti-alle-vongole"
    ],
    "fuente": "«Pasta fresca o seca para spaghetti con vongole» · 22-jun-2026",
    "fecha": "22-jun-2026"
  },
  {
    "id": "purgar-almejas-agua-con-gas",
    "pregunta": "¿Es verdad que las almejas se purgan mejor con agua con gas?",
    "respuesta": [
      "Es uno de esos trucos que circulan mucho pero que no se sostiene bien. La almeja purga filtrando agua **de mar**, es decir, salada. El agua con gas no tiene sal (o lleva un poco de sodio, pero nada parecido a la salinidad marina). Una almeja estresada en agua que no le va se cierra para protegerse, justo lo contrario de lo que quieres.",
      "Además el CO₂ desplaza el oxígeno del agua. Una almeja viva necesita oxígeno para seguir filtrando; en agua carbonatada se asfixia antes.",
      "El truco de la **harina de maíz o un poco de harina normal** en el agua salada es popular, pero no está demostrado que ayude: con agua bien salada y dándoles tiempo basta.",
      "Lo probado: agua fría, sal a 35 g/litro imitando el mar, a oscuras (y con calor, en la nevera)."
    ],
    "tema": "tecnica",
    "recetas": [
      "spaghetti-alle-vongole"
    ],
    "fuente": "«Pasta fresca o seca para spaghetti con vongole» · 22-jun-2026",
    "fecha": "22-jun-2026"
  },
  {
    "id": "purgar-berberechos-temperatura",
    "pregunta": "Para purgar berberechos en un sitio fresco y oscuro, ¿sirve la nevera o es demasiado frío?",
    "respuesta": [
      "La nevera funciona, pero el frío fuerte ralentiza el filtrado: a 4 °C suelta la arena más despacio. Lo ideal para purgar rápido es agua fresca pero no helada, 15-18 °C.",
      "Si la temperatura ambiente se va a 24-25 °C, el berberecho purga rápido pero se estresa y empieza a morirse antes de tiempo.",
      "- **Cocina fresca** (18-20 °C): déjalos fuera, es lo óptimo.",
      "- **Si hace calor en casa:** a la nevera, y alarga el tiempo: 2-3 horas en vez de 1.",
      "Tápalos con un **paño húmedo**, no con film ni tapa cerrada: necesitan oxígeno para seguir filtrando.",
      "Tiene que ser agua salada (unos 30 g de sal por litro): un chorrito de agua dulce mata el proceso."
    ],
    "tema": "tecnica",
    "recetas": [
      "berberechos-al-vapor"
    ],
    "fuente": "«Berberechos al vapor clásicos» · 20-jun-2026",
    "fecha": "20-jun-2026"
  },
  {
    "id": "galeras-mejor-forma-de-cocinarlas",
    "pregunta": "¿Cuál es la mejor forma de cocinar galeras: plancha, horno, sous vide o cocidas?",
    "respuesta": [
      "La mejor opción son **cocidas en agua con sal**, y muy de cerca **a la plancha o a la brasa**.",
      "**Cocidas.** Una cocción corta en agua bien salada (60 g/l, más que el mar) la sazona por dentro, cuaja la carne justo y hace que se despegue del caparazón. El choque en agua helada corta la cocción y evita que la carne se vuelva harinosa. Unos 4 litros de agua por kilo; 1 minuto desde que vuelve a hervir (90 s si son grandes, 45 s si son muy pequeñas).",
      "No uses una olla pequeña con menos agua: si el hervor tarda mucho en volver, las galeras se cuecen a medias en agua caliente y la carne queda blanda y se pega al caparazón.",
      "**Plancha o brasa.** Muy caliente, sal gorda, un hilo de aceite, 1,5-2 minutos por lado. Ayuda cortar con tijeras los bordes laterales del caparazón antes.",
      "**Horno.** A 220 °C sobre sal gorda, unos 5-6 minutos. Correcto, pero menos tostado y más fácil que se resequen.",
      "**Sous vide.** No merece la pena: a 52-55 °C la carne no se suelta del caparazón, las espinas perforan las bolsas y no ganas nada frente a una cocción de un minuto.",
      "Tienen que estar vivas o recién sacadas: la galera se estropea rapidísimo y huele a amoniaco en cuanto pasa de punto."
    ],
    "tema": "tecnica",
    "recetas": [
      "galeras-cocidas"
    ],
    "fuente": "«Mejores formas de cocinar galeras» · 15-sep-2026",
    "fecha": "15-sep-2026"
  },
  {
    "id": "chipirones-a-la-plancha",
    "pregunta": "¿Cuáles son las claves para hacer chipirones a la plancha?",
    "respuesta": [
      "Límpialos: retira la pluma transparente, las vísceras y la piel morada (opcional). Sécalos muy bien con papel: la humedad es el enemigo de una buena plancha.",
      "La plancha tiene que estar **muy caliente**: si no humea, no está lista. Un hilo fino de aceite de oliva.",
      "No los muevas: 1-2 minutos por cada lado. **2-3 minutos en total** suele ser suficiente; si te pasas, se vuelven gomas.",
      "Sal justo al final (si la añades antes, sueltan agua). Ajo muy fino y perejil al servir; limón en la mesa.",
      "Si son grandes, unos cortes superficiales evitan que se enrosquen."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Chipirones a la plancha perfectos» · 21-may-2026",
    "fecha": "21-may-2026"
  },
  {
    "id": "limpiar-sepia-pequena",
    "pregunta": "¿Hay que limpiar las sepias muy pequeñas (sepionet)?",
    "respuesta": [
      "Con sepias muy pequeñas la limpieza es mínima y muchas veces ni hace falta abrirlas.",
      "**Enteras (plancha, fritas):** enjuágalas bien; la pluma interna es blandita y se come sin problema. Como mucho, presiona el cuerpo para sacar restos de arena o vísceras.",
      "**Para limpiarlas del todo:** saca la plumilla interna, retira las vísceras tirando de la cabeza y quita la boca (el pico) del centro de los tentáculos. La piel en las muy pequeñas no suele quitarse."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Limpieza de sepia» · 2-jun-2026",
    "fecha": "2-jun-2026"
  },
  {
    "id": "rodaballo-al-horno-tiempo",
    "pregunta": "¿Qué tiempo y temperatura para un rodaballo entero de 1250 g al horno?",
    "respuesta": [
      "**190 °C, calor arriba y abajo, 22-28 minutos.**",
      "El rodaballo no es de grosor uniforme: el lomo central de una pieza de 1250 g tiene unos 3-4 cm, y esa zona manda. Regla práctica para pescado plano: unos 7 minutos por cada centímetro de grosor máximo a 190 °C, no por peso.",
      "**No pases de 200 °C**: a 220 °C se reseca y pierde su textura gelatinosa.",
      "**Punto: 55-58 °C en el centro**, en la parte más gruesa pegada a la espina. Si el rodaballo es salvaje y no ha estado congelado, llévalo a 60 °C en el centro (AESAN, anisakis: 60 °C al menos 1 minuto); el de piscifactoría puede quedarse en 55-58 °C. Por encima de 62-63 °C se aprieta y suelta agua. Sin termómetro: cuando la carne junto a la cabeza se despega de la espina con facilidad, está.",
      "Cama de patata panadera y cebolla horneada sola 20-25 min antes (la patata cruda no se hace en 25 min). Riégalo a media cocción."
    ],
    "tema": "tecnica",
    "recetas": [
      "rodaballo-al-horno"
    ],
    "fuente": "«Rodaballo al horno: tiempo y temperatura» · 10-jun-2026",
    "fecha": "10-jun-2026"
  },
  {
    "id": "urta-al-horno-sin-escamas",
    "pregunta": "¿Pasa algo si a la urta (o un pescado para horno) le han quitado las escamas?",
    "respuesta": [
      "No pasa nada. Para hacerla al horno sobre cama de patatas es justo lo que quieres, porque te vas a comer la piel.",
      "Donde las escamas importan es **a la sal**: hacen de barrera para que la sal no penetre y la piel se despegue entera. Sin escamas tiende a quedar salada. Apaños: envolverla antes en papel de horno (o en hojas de lechuga) y no pasarse de tiempo, unos 20-25 minutos a 200 °C para una pieza de kilo y poco.",
      "Al horno sin sal: 2-3 cortes por lado, cama de patata precocinada 15-20 min, aceite y un chorro de vino blanco o fino, regar con su jugo; si se seca, papel de aluminio a mitad. **180-190 °C y 25-30 minutos** para 1-1,5 kg; está cuando la carne junto a la espina se separa fácilmente y deja de verse translúcida."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Urta sin escamas para horno» · 3-oct-2026",
    "fecha": "3-oct-2026"
  },
  {
    "id": "freir-pescadito-crujiente",
    "pregunta": "¿Cómo se fríe el pescadito para que quede crujiente?",
    "respuesta": [
      "Mezcla mitad harina de trigo semolada (la «especial pescado») y mitad de garbanzo, sal justo antes de enharinar, sacude bien el exceso, aceite de oliva suave a 180-190 °C y en tandas pequeñas para que no baje la temperatura. Escurrir en rejilla, nunca en papel dentro de un plato hondo, o se reblandece.",
      "Si es congelado al natural, descongélalo en la nevera y sécalo muy bien con papel: si queda húmedo no cruje. Unos 1-2 minutos a 180 °C, hasta dorado, y rectifica de sal al sacarlo si hace falta. La bolsa ya enharinada se fríe sin descongelar, 1-2 minutos a 180-190 °C."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Alternativas legales para hacer chanquetes» · 14-sep-2026",
    "fecha": "14-sep-2026"
  },
  {
    "id": "vitello-tonnato-con-solomillo",
    "pregunta": "¿Se puede hacer el vitello tonnato con solomillo? ¿Qué tiempos?",
    "respuesta": [
      "Si haces el solomillo como el redondo de la receta, lo destrozas. El redondo es magro y duro, por eso se cuece 75-90 min. El solomillo es la pieza más tierna y magrísima: hervido ese tiempo queda seco y gris. Con solomillo se hace poco hecho, se enfría y se fetea fino, estilo roast beef.",
      "**Manda la temperatura interior:** poco hecho, sácalo a ~50 °C; al punto rosa (lo ideal aquí), a ~52-54 °C; a ~58 °C ya es demasiado para fetearlo fino en frío. Sube 2-3 °C reposando.",
      "**Sellar + horno:** sella la pieza entera en sartén muy caliente, todas las caras, 8-10 min en total; al horno a 200 °C hasta ~52 °C en el centro (10-15 min para 5-6 cm de grueso); reposa 10 min y enfría del todo en nevera (mínimo 3-4 h).",
      "**Sous vide:** 54 °C, 1-2 h, sellado rápido y a enfriar.",
      "Ternera o vaca: tiempos y temperaturas idénticos; cambia el sabor."
    ],
    "tema": "tecnica",
    "recetas": [
      "vitello-tonnato"
    ],
    "fuente": "«Spaghetti a las almejas y entrantes italianos» · 27-jun-2026",
    "fecha": "27-jun-2026"
  },
  {
    "id": "solomillo-poco-hecho-sin-horno",
    "pregunta": "¿Cómo se hace un solomillo poco hecho sin horno?",
    "respuesta": [
      "Pochándolo en caldo aromático a baja temperatura, la técnica original del vitello tonnato.",
      "1. Séllalo entero en sartén bien caliente con un hilo de aceite, todas las caras, 8-10 min en total (pochado solo quedaría pálido y soso).",
      "2. Pásalo a la olla con el caldo a **60-65 °C, que nunca hierva**, sumergido del todo.",
      "3. Hasta que el centro llegue a **~53 °C**: para medio kilo y 5-6 cm de grueso, 30-45 min.",
      "4. Reposo y enfriado completo en nevera (mínimo 3-4 h).",
      "Hace falta termómetro: con el caldo a 60-65 °C la carne acaba igualándose con él y pasaría de los 53 °C buscados, así que hay que sacarla a tiempo. Para un método casi a prueba de fallos, pon el caldo a 54-55 °C y deja la carne más tiempo, controlando el caldo con el termómetro.",
      "Alternativa con más costra: sellar, fuego al mínimo, sartén tapada, girando cada 2-3 min hasta ~52 °C (8-15 min); el punto queda menos uniforme.",
      "Comerlo poco hecho es razonable en una pieza entera e intacta, dorada por fuera: en el músculo entero las bacterias están en la superficie. No en carne mechada, pinchada o tiernizada. Para embarazadas, mayores o personas inmunodeprimidas, 63 °C en el centro (USDA)."
    ],
    "tema": "tecnica",
    "recetas": [
      "vitello-tonnato"
    ],
    "fuente": "«Spaghetti a las almejas y entrantes italianos» · 27-jun-2026",
    "fecha": "27-jun-2026"
  },
  {
    "id": "crestas-de-gallo-limpiar",
    "pregunta": "¿Cómo se preparan las crestas de gallo antes de cocinarlas?",
    "respuesta": [
      "Dos pasos de limpieza que se repiten en casi todas las cocinas:",
      "1. **Escaldar** en agua hirviendo 1-5 minutos.",
      "2. **Pelar la piel exterior** con un cuchillo (es como pelar la lengua de ternera). En la cocina francesa se frotan con sal gorda en un paño para quitar la piel residual.",
      "En la versión francesa, antes se pinchan y se dejan desangrar en agua fría toda la noche, en la nevera, cambiando el agua; luego se cuecen 10 minutos y después en un blanc (agua, harina, limón y sal gorda).",
      "Guisadas «como callos» (Cuenca y Zamora): se cuecen limpias en agua con sal y laurel ~1 hora (olla exprés acelera) hasta que estén tiernas.",
      "Las de gallo son mejores que las de gallina porque son más grandes."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Recetas de cestas de gallo de cocinas del mundo» · 1-jun-2026",
    "fecha": "1-jun-2026"
  },
  {
    "id": "lengua-sous-vide-textura-firme",
    "pregunta": "¿A qué temperatura y tiempo se hace la lengua de ternera en sous vide para que quede firme, no cremosa?",
    "respuesta": [
      "Bajar la temperatura y alargar el tiempo: **65 °C durante 30 horas**, tierna pero con consistencia; se corta limpia en lonchas o tacos.",
      "Más firme: **63 °C y 36 h**. Algo más tierna pero con cuerpo: **68 °C / 24 h**. Por encima de 70 °C entra en territorio gelatinoso-cremoso.",
      "Especias por lengua (al vacío todo se intensifica): 10-12 granos de pimienta negra, 3-4 de pimienta de Jamaica, 2-3 dientes de ajo aplastados, 3-4 bayas de enebro y un chorrito de aceite. Sin sal si viene de salmuera. Sécala antes de embolsar.",
      "Al terminar, enfríala en agua con hielo dentro de la bolsa antes de pelar: la piel sale como un guante."
    ],
    "tema": "tecnica",
    "recetas": [
      "nam-tok-lengua"
    ],
    "fuente": "«💬 Quiero hacer unas lenguas de t…» · 26-may-2026",
    "fecha": "26-may-2026"
  },
  {
    "id": "tomahawk-temperatura-centro",
    "pregunta": "¿A qué temperatura tiene que estar el centro de un tomahawk?",
    "respuesta": [
      "- Poco hecho: 50-52 °C",
      "- Al punto poco (el clásico para chuletón): 54-57 °C",
      "- Al punto: 58-62 °C",
      "- Al punto pasado: 63-68 °C",
      "- Hecho: más de 70 °C",
      "**Sácalo antes por el arrastre térmico:** una pieza tan gruesa sube 3-6 °C reposando. Para 55 °C final, retíralo a 50-51 °C.",
      "**Reposo** de 8-10 minutos tapado holgado con papel de aluminio.",
      "**Dos fases:** reverse sear (horno a 100-120 °C hasta cerca del objetivo y luego sellado fuerte) o sellado primero y luego zona indirecta. Todo a fuego directo fuerte queda quemado por fuera y crudo por dentro.",
      "Clava la sonda en la parte más gruesa sin tocar el hueso, que da lecturas falsas."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Temperatura ideal para cocinar tomahawk» · 4-jul-2026",
    "fecha": "4-jul-2026"
  },
  {
    "id": "chuleton-a-la-brasa",
    "pregunta": "¿Qué hay que tener en cuenta para hacer chuletones de ternera a la brasa?",
    "respuesta": [
      "Calcula unos 400 g de chuletero con hueso por adulto y la mitad por niño.",
      "**Sácala de la nevera 1 hora antes**, mínimo: carne grande y fría por dentro = exterior carbonizado y centro frío.",
      "**Sal: o con antelación o justo al momento.** Con antelación (de 1 hora a la víspera, en la nevera y sin tapar) no reseca: la sal se reabsorbe y sazona por dentro. Lo que no conviene es salar 10-30 minutos antes: la superficie se moja y cuesta hacer costra.",
      "**Brasa fuerte para marcar y luego zona menos caliente** para terminar las piezas gordas sin quemarlas.",
      "**Reposo** de 5 minutos tapada con papel de aluminio antes de cortar.",
      "Durante el asado no se le echa nada, ni agua ni aceite: enfriarías la brasa, harías vapor y te cargarías la costra."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Lista de compra para fin de semana en el campo» · 30-jun-2026",
    "fecha": "30-jun-2026"
  },
  {
    "id": "grasa-para-smashburger",
    "pregunta": "¿Cuánta grasa hay que añadir a la carne picada para una smashburger al 25 %?",
    "respuesta": [
      "Fórmula: grasa a añadir = peso de la carne × (% objetivo − % actual) ÷ (% de grasa del sebo − % objetivo). Ejemplo: 1 kg de carne con un 20 % de grasa, para llegar al 25 %, con sebo de un 85 % de grasa: 1000 × 0,05 ÷ 0,60 ≈ 85 g. Si la carne viene magra, hará falta bastante más. Más del 25-26 % es mucho para una smashburger.",
      "Con ternera (no vacuno mayor), que es más magra, mejor no quedarse corto.",
      "Mejor **sebo de riñonada** que tocino: funde mejor y no mete sabor a cerdo.",
      "No amases, mezcla lo justo para repartir el sebo, y todo bien frío hasta la plancha."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Cálculo de grasa para Smashburger» · 29-sep-2026",
    "fecha": "29-sep-2026"
  },
  {
    "id": "piel-de-pollo-crujiente-sarten-hierro",
    "pregunta": "¿Cómo se consigue la piel del contramuslo muy crujiente en sartén de hierro y vitrocerámica?",
    "respuesta": [
      "Cocción en frío y paciencia.",
      "**Antes:** seca la piel con papel, sálala y, si puedes, déjala destapada en la nevera 2-4 horas (o toda la noche).",
      "**Fuego:** sartén **fría**, sin aceite (o una gota), piel abajo, y entonces enciendes. En escala de 1 a 9: arranca en **5** unos 3-4 minutos y baja a **3-4**. La grasa tiene que fundir antes de que la piel se tueste; con fuego fuerte de entrada queda una capa gomosa debajo.",
      "**Peso encima** (otra sartén, un cazo con agua) para que toque entera.",
      "**Tiempos:** 15-20 minutos piel abajo sin tocarlo; vuelta, a 6, y 3-5 minutos por el lado de la carne. Total 20-25 min.",
      "La vitro tiene mucha inercia con hierro: si se te va, levanta la sartén 30 segundos. Burbujeo constante tipo fritura suave es lo correcto; crepitar violento es demasiado.",
      "Reposo de 5 minutos **sobre rejilla, piel arriba**. Punto interno: 80-82 °C; es muslo, tiene colágeno."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Piel de pollo crujiente en sartén de hierro» · 7-ago-2026",
    "fecha": "7-ago-2026"
  },
  {
    "id": "tare-yakitori-como-de-liquido",
    "pregunta": "¿El tare del yakitori es un líquido para mojar o una salsa para napar al final?",
    "respuesta": [
      "Para mojar: el bote de tare al lado de la brasa, sumerges el pollo, escurres, a la brasa a que se lacree, y repites. No es pincelar una salsa espesa tipo barbacoa americana.",
      "El tare de esos puestos no es agua: tiene cuerpo, es ligeramente almibarado, chorrea pero deja película. Si está aguado no se agarra y no lacrea. Por eso se reduce: **napa apenas el dorso de la cuchara pero aún cae con facilidad**.",
      "En los puestos japoneses ese tare lleva años vivo y se enriquece con grasa y jugos; uno recién hecho arranca más limpio y va cogiendo cuerpo esa misma noche. En casa, moja solo pollo ya casi hecho, nunca crudo; si quieres guardar el tare, al terminar llévalo a hervor, enfríalo y a la nevera; si no, tíralo (USDA: no reutilizar marinadas sin hervirlas).",
      "El tare entra al final, cuando el pollo ya está prácticamente hecho, dos o tres pasadas: el azúcar y el mirin se queman rápido sobre brasa viva y amargan."
    ],
    "tema": "tecnica",
    "recetas": [
      "tare-yakitori"
    ],
    "fuente": "«Lista de compra para fin de semana en el campo» · 1-jul-2026",
    "fecha": "1-jul-2026"
  },
  {
    "id": "que-echar-a-cada-cosa-en-la-brasa",
    "pregunta": "¿Qué se le echa durante la brasa al pescado, a la verdura, a la carne y al pollo?",
    "respuesta": [
      "- **Pescado gelatinoso o de piel gruesa (rodaballo, besugo, lubina):** agua de Lourdes o emulsión de aceite, agua y vinagre: hay colágeno y jugos que ligan.",
      "- **Tirabeques y guisantes:** aceite, no agua. La vaina ya tiene su humedad; el aceite conduce el calor y ayuda a dorar. Sal gorda, fuego fuerte y muy rápido. Escamas de sal y unas gotas de limón al final.",
      "- **Carne (chuletón):** nada, ni agua ni aceite. Su grasa infiltrada la lubrica sola; el líquido enfriaría la brasa y se cargaría la costra.",
      "- **Pollo:** adobo antes de la brasa y, en yakitori, el tare al final."
    ],
    "tema": "tecnica",
    "recetas": [
      "tare-yakitori"
    ],
    "fuente": "«Lista de compra para fin de semana en el campo» · 2-jul-2026",
    "fecha": "2-jul-2026"
  },
  {
    "id": "mollejas-de-pollo-sous-vide",
    "pregunta": "¿Se pueden hacer mollejas de pollo en sous vide y luego dorarlas? ¿Cuánto tiempo?",
    "respuesta": [
      "Sí, y es la mejor manera: son pura fibra con muchísimo colágeno y necesitan cocción larga.",
      "- **75 °C durante 12-24 h:** textura tipo confit, se cortan con tenedor pero mantienen mordida.",
      "- **68 °C durante 24-36 h:** más rosadas y firmes.",
      "El colágeno se va convirtiendo en gelatina más deprisa cuanto más alta es la temperatura: por encima de unos 68 °C basta con los tiempos de arriba; por debajo de 65 °C haría falta muchísimo más tiempo para ablandarlas.",
      "Para el crujiente: sécalas obsesivamente (o 30-60 min destapadas en la nevera), sartén de hierro casi humeando, sin moverlas los primeros 60-90 s, 2-3 minutos en total y sin amontonar.",
      "Cocinadas y sin abrir la bolsa aguantan 4-5 días en la nevera; enfría las bolsas en agua con hielo."
    ],
    "tema": "tecnica",
    "recetas": [
      "mollejas-pollo-sous-vide"
    ],
    "fuente": "«Mollejas de pollo al sous vide» · 7-jul-2026",
    "fecha": "7-jul-2026"
  },
  {
    "id": "remojo-de-fabes",
    "pregunta": "¿Cuál es la mejor manera de poner en remojo unas fabes?",
    "respuesta": [
      "Doce horas en agua fría abundante, y poco más. Pero hay matices que marcan la diferencia:",
      "**Tiempo:** 10-12 h. Menos y quedan duras por dentro; más de 14-16 h y empiezan a fermentar, se agrian y la piel se despega al cocer.",
      "**Agua:** fría, del tiempo, y muy generosa: triplican su volumen, así que unos 3 litros por cada 500 g. Si asoman por encima, se arrugan y se rompen luego.",
      "**Temperatura:** si hace calor en casa, mételas en la nevera. La fermentación es el enemigo número uno del remojo largo.",
      "**Bicarbonato:** con fabes buenas y agua blanda no hace falta. Solo si el agua es muy dura o la legumbre vieja, una pizca; de más, deshace la piel y deja regusto jabonoso.",
      "**Tira el agua de remojo** y enjuágalas. Ahí se van buena parte de los oligosacáridos responsables de los gases.",
      "**La sal:** la tradición asturiana dice remojo sin sal, porque supuestamente endurece la piel. La ciencia dice justo lo contrario: una salmuera floja (unos 5 g de sal por litro) hace que el sodio desplace el calcio y el magnesio de la pectina de la piel, y esta queda más tierna y se rompe menos. Si nunca lo has hecho, pruébalo primero con medio kilo antes de jugártela en una fabada para invitados.",
      "**Lo que de verdad decide el resultado:** lo que rompe la piel es el hervor fuerte y prolongado. Arranca la cocción en agua nueva fría (tira la del remojo); el «susto» tradicional con un chorrito de agua fría cuando rompen a hervir corta el hervor; y mantén un temblor mínimo, nunca borbotón. Y no remuevas con cuchara: mueve la cazuela en vaivén.",
      "Si las fabes son de cosecha vieja, ningún remojo te va a salvar. Mira la fecha de envasado antes de comprarlas, porque ahí se juega medio plato."
    ],
    "tema": "tecnica",
    "recetas": [
      "fabes-con-verduras"
    ],
    "fuente": "«Remojo perfecto de fabes» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "legumbres-que-no-se-ablandan",
    "pregunta": "¿Por qué las judías blancas o las fabes se quedan duras o arenosas por mucho que se cuezan?",
    "respuesta": [
      "Casi siempre son tres culpables. Uno: el agua dura (la de muchas zonas del Levante, del sureste o de Baleares), porque el calcio endurece la piel; se arregla con una pizca de bicarbonato en el remojo o cociendo con agua embotellada de mineralización débil.",
      "Dos: el ácido al principio (tomate, vino, vinagre): frena el ablandamiento, así que añádelo al final. La sal no endurece: puede ir en el remojo y en la cocción.",
      "Y tres, el más frecuente: legumbre vieja. Si la faba lleva dos años en el almacén, no hay cocción que la salve. Una faba de hace un año ya no es nueva: no está mala, pero la piel se ha deshidratado y se resiste a rehidratar por mucho remojo que le des.",
      "Para esas: bicarbonato en el remojo, media cucharadita, agua embotellada, y cocción muy larga, dos horas o más si hace falta, asustándolas con un chorrito de agua fría cada media hora. Y nada ácido hasta el final.",
      "Si a las dos horas siguen duras, añade otra media cucharadita de bicarbonato y dales otra hora larga. Si a las tres horas y media siguen duras, cámbialas de plan: pásalas por la batidora con su caldo y te queda un puré o una crema.",
      "Si al apretarlas tienen textura arenosa, eso no es crudo: es legumbre vieja; la piel se rehidrató pero el interior se queda harinoso. Ya no va a mejorar por mucho que cuezas, solo se van a romper. Tritúralas en crema y ese toque arenoso desaparece.",
      "El alga kombu, puesta desde el principio, aporta umami (que ablande la legumbre no está demostrado); al triturar, sácala, que es correosa."
    ],
    "tema": "tecnica",
    "recetas": [
      "fabes-con-verduras",
      "garbanzos-cocidos"
    ],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "tapar-legumbres",
    "pregunta": "¿Hay que tapar la olla al cocer legumbres?",
    "respuesta": [
      "Depende de lo que busques. Tapadas se cuecen antes y pierden menos agua, que es lo que interesa casi siempre.",
      "Destapadas, en cambio, el caldo se reduce y espesa, y eso es lo que hace una fabada con su caldo meloso. Por eso las recetas tradicionales van destapadas o semitapadas.",
      "Regla: tapa al principio para que arranquen, y destapa la última media hora si quieres el caldo más ligado."
    ],
    "tema": "tecnica",
    "recetas": [
      "fabes-con-verduras"
    ],
    "fuente": "«Receta de habas en remojo» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "katsuobushi-en-guiso",
    "pregunta": "¿Cómo se añade katsuobushi a un guiso de legumbres o una crema sin que queden escamas?",
    "respuesta": [
      "El katsuobushi va justo al final: apagas el fuego, echas un puñado, dejas cinco minutos en infusión y lo cuelas antes de triturar. Si lo hierves se pone amargo. Kombu y katsuobushi juntos es básicamente hacerle un dashi a las legumbres.",
      "Con las legumbres dentro no puedes colar nada. Solución fácil: mete el katsuobushi en una bolsita de infusión, un filtro de té, un filtro de café (doblado y grapado o atado con hilo) o un trozo de gasa atado. Lo dejas cinco minutos y lo sacas entero.",
      "La opción más limpia: sacas un cazo de caldo, lo llevas casi a hervor, apagas, echas las escamas, cinco minutos, cuelas por el filtro de café y devuelves ese caldo a la olla."
    ],
    "tema": "tecnica",
    "recetas": [
      "fabes-con-verduras"
    ],
    "fuente": "«Receta de habas en remojo» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "garbanzos-agua-fria-o-caliente",
    "pregunta": "¿Los garbanzos se ponen a cocer en agua fría o caliente, y cómo quedan perfectos?",
    "respuesta": [
      "La tradición española manda echar el garbanzo en agua hirviendo y la alubia en agua fría. Es una costumbre muy asentada, pero no hay pruebas sólidas de que cambie mucho el resultado: pesan mucho más la calidad y la edad del garbanzo, el remojo y la dureza del agua.",
      "**El remojo (la noche antes, 8-12 h):** en abundante agua, que los cubra de sobra porque doblan volumen. Échale sal: alrededor de 10-15 g por litro, más un pellizco de bicarbonato (media cucharadita por litro). Lo de «no eches sal que se endurecen» es un mito: el sodio desplaza parte del calcio y el magnesio de las paredes celulares de la piel, y se ablandan mejor al cocer. No te pases con el bicarbonato o sabrán a jabón y quedarán pastosos. Si tu agua es muy dura, el bicarbonato ayuda todavía más.",
      "**La cocción:** escurre el agua de remojo y enjuaga. Pon a hervir agua nueva (o mejor caldo) y, cuando rompa el hervor fuerte, echa los garbanzos. Que no dejen de estar cubiertos. Baja a fuego suave, un hervor tranquilo y constante. Espuma la superficie al principio.",
      "**Sal en la cocción: sí, desde el principio o casi.** Lo que sí endurece de verdad es el ácido, así que el tomate, el vinagre o el limón van al final, cuando el garbanzo ya está tierno.",
      "Si sigues la tradición y necesitas reponer líquido, añade agua **hirviendo** para no cortar el hervor.",
      "Tiempo: en olla normal, entre 1 h 30 y 2 h 30 según el garbanzo (el pico pardal es más rápido, el castellano grande tarda más). En olla exprés, 20-35 min desde que sube la válvula.",
      "**Cómo saber que están:** un garbanzo perfecto se aplasta sin esfuerzo entre lengua y paladar, cremoso, sin punto harinoso ni «arenilla» en el centro. Prueba varios, no uno solo.",
      "El garbanzo del año (cosecha reciente) cuece mucho mejor que uno viejo de dos temporadas. Uno viejo puede no ablandar por mucho que hagas todo bien."
    ],
    "tema": "tecnica",
    "recetas": [
      "garbanzos-cocidos"
    ],
    "fuente": "«Los garbanzos cuando se ponen…» · 8-jul-2026",
    "fecha": "8-jul-2026"
  },
  {
    "id": "caldo-de-pollo-espuma-blanca",
    "pregunta": "Al hacer caldo de pollo sale espuma y se pone blanquecino: ¿hay que tirarlo? ¿Fuego fuerte o suave?",
    "respuesta": [
      "**No lo tires.** Ese tono blanquecino y las motitas blancas son proteínas de la carne (sobre todo albúmina) que se coagulan con el calor y salen a la superficie como espuma. No es suciedad ni significa que esté mal. Si has escaldado antes las piezas y tirado esa primera agua, es más que suficiente; repetirlo solo le quita sabor.",
      "**Fuego suave, sin duda.** Con hervor fuerte la grasa se rompe en gotitas diminutas y se mezcla con el agua (se emulsiona): eso lo vuelve blanco y opaco, más turbio y con un sabor algo más «grasiento». Con un chup-chup suave, con burbujitas que apenas rompen la superficie, la grasa se queda arriba, la espuma se puede retirar y el caldo queda claro y más fino.",
      "Sube hasta que arranque a hervir, baja enseguida al mínimo que mantenga ese borboteo flojo y ve quitando la espuma durante los primeros 20-30 minutos.",
      "**Tiempo:** entre 1,5 y 3 horas. Cuanto más hueso y carcasa, más tiempo aguanta y mejora. Si son piezas con mucha carne, sácalas a los 45-60 minutos, desmígala y devuelve los huesos a la olla. Echa la sal al final, porque al reducirse se concentra. Al terminar, cuélalo y enfríalo rápido: repártelo en recipientes bajos o pon la olla en un baño de agua con hielo, y a la nevera antes de 2 horas. Ya frío, la grasa se solidifica arriba y la quitas de una pieza. Al recalentarlo, que hierva.",
      "Solo con pollo sale más plano, más neutro: una buena base para luego llevarlo a donde quieras; en ese caso, no lo sales hasta saber para qué lo vas a usar."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«(sin título)» · 26-nov-2026",
    "fecha": "26-nov-2026"
  },
  {
    "id": "agua-arroz-roto-arrocera",
    "pregunta": "¿Cuánta agua lleva el arroz roto en arrocera?",
    "respuesta": [
      "El arroz roto absorbe más o menos lo mismo que el entero; al estar partido suelta más almidón y se pasa antes. En cazo, entre 1,25 y 1,5 de agua por cada medida de arroz, unos 12-15 minutos a fuego suave y tapado.",
      "En arrocera casi no se pierde agua por evaporación. Con 20 minutos de remojo, el 1 a 1 puede ir bien, y como mucho 1,2 si lo quieres algo más tierno. El arroz roto tiende a quedar pegajoso, así que mejor quedarse cortos que pasarse.",
      "En peso: con remojo, entre 1,05 y 1,2 ml de agua por gramo de arroz (para 350 g, entre 370 y 420 ml)."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«(sin título)» · 26-nov-2026",
    "fecha": "26-nov-2026"
  },
  {
    "id": "curar-yema-para-rallar",
    "pregunta": "¿Cuánto tarda en curarse una yema de huevo en sal para poder rallarla?",
    "respuesta": [
      "Para rallarla necesitas el curado largo: **unos 5–7 días en la sal y después secarla**. Así queda firme como un queso curado. Si la sacas antes, no se ralla y se aplasta.",
      "**24–48 horas**: cremosa por dentro y con una piel firme; sirve entera sobre un plato o una tostada, no para rallar. **3–4 días**: firme y gomosa; se puede cortar en láminas finas. **5–7 días más un secado**: dura y rallable.",
      "Cómo: mezcla 200 g de sal fina con 150 g de azúcar (da para 4–6 yemas; el azúcar suaviza el golpe salino). Pon la mitad en un recipiente, haz huecos con la base de un huevo, coloca las yemas sin romperlas y cúbrelas con el resto. Nevera entre 5 y 7 días, dándoles la vuelta con cuidado a mitad. Sácalas, quita la sal con un pincel, pásalas rápido por agua fría y sécalas.",
      "Para que queden rallables: **horno** 1,5–2 horas a 60–65 ºC, con la puerta entreabierta si no baja tanto; o **nevera** envueltas en una gasa unos 7 días más (más lento, resultado más uniforme).",
      "La yema sigue estando cruda: la sal la deshidrata, pero no la cocina. Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas. Una vez curadas, aguantan varias semanas en la nevera en un recipiente cerrado. Rállalas con un Microplane justo al servir."
    ],
    "tema": "tecnica",
    "recetas": [
      "ensaladilla-elkano-txiki",
      "yemas-curadas-soja"
    ],
    "fuente": "«Mejores ensaladillas rusas de España» · 3-oct-2026",
    "fecha": "3-oct-2026"
  },
  {
    "id": "patata-para-ensaladilla",
    "pregunta": "¿Cómo se trata la patata para una buena ensaladilla rusa?",
    "respuesta": [
      "Cocerla entera y con piel, pelarla templada y aliñarla en templado.",
      "**Cuécelas por separado** si usas dos variedades (una harinosa y otra firme tipo Monalisa): no se hacen al mismo ritmo.",
      "**Con piel, enteras y empezando en agua fría.** Con piel, para que no se encharquen: la patata pelada absorbe agua y luego no admite mayonesa. Enteras y de tamaño parecido, para que se hagan a la vez. En agua fría, para que el calor entre de forma gradual. Con el agua salada, unos 10 g de sal por litro (con piel penetra poco; el aliño en templado es el que la sazona por dentro).",
      "**Hervor suave y punto exacto:** 20 a 30 minutos según el tamaño, pero fíate de la puntilla y no del reloj. Están listas cuando la puntilla entra y sale sin resistencia pero la patata no se abre. La harinosa puede ir un pelín más hecha.",
      "**Escurre y deja que se oreen** un par de minutos en el colador para que se evapore la humedad de la superficie.",
      "**Pélalas templadas:** cuando puedas tocarlas sin quemarte, la piel sale casi sola.",
      "**Corta según la función:** la firme en dados limpios de 1–1,5 cm (da estructura); la harinosa más irregular o desmigada con un tenedor (se funde con la mayonesa y hace de «pegamento»).",
      "**Aliña en templado:** mientras la patata está tibia, sal, un chorrito de aceite de oliva, si quieres unas gotas de vinagre, y parte de la mayonesa. La patata templada absorbe el aliño hacia dentro; fría, solo lo recubre por fuera. Nunca caliente del todo, porque podría cortar la mayonesa.",
      "**Mezcla con cuidado,** con espátula y movimientos envolventes, nunca batiendo.",
      "**Errores típicos:** cocerla pelada y cortada en dados para ganar tiempo; meterla en la nevera antes de aliñarla; usar patata nueva o cerosa para todo (queda bonita pero no liga).",
      "**Alternativa:** asar la patata entera con piel en el horno a unos 180 ºC, una hora aproximadamente según el tamaño. Se concentra más el sabor y no hay riesgo de que se aguache.",
      "Una vez montada, a la nevera enseguida y tapada, y no la dejes en la mesa fuera de la nevera. Si la mayonesa es casera: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "ensaladilla-elkano-txiki"
    ],
    "fuente": "«Mejores ensaladillas rusas de España» · 3-oct-2026",
    "fecha": "3-oct-2026"
  },
  {
    "id": "huevos-onsen-irregulares",
    "pregunta": "¿Por qué los huevos onsen a baja temperatura no salen siempre iguales, y qué temperatura y tiempo usar?",
    "respuesta": [
      "**68 °C durante 35 minutos**, y luego baño de hielo: es lo que más se acerca al huevo de las cadenas japonesas de gyudon (Matsuya, Sukiya).",
      "El centro del huevo tarda en torno a media hora en igualarse con el baño. Por debajo de ese tiempo estás en zona transitoria, donde el resultado depende mucho de la temperatura inicial del huevo, del tamaño y de cuántos metas. **Cocinar un poco de más es lo que da repetibilidad.**",
      "**68 °C / 30–35 min** → yema cuajada pero cremosa, clara lechosa y semilíquida. **67 °C / 35 min** → un pelín más tembloroso. **65 °C / 45–60 min** → yema espesa, tipo crema pastelera, y clara muy tierna. **70 °C** → la clara pierde la fluidez y queda tierna; la yema, más firme.",
      "Las cinco variables: 1) **Calibración del aparato**: los circuladores domésticos tienen errores de ±1 °C, y en este rango 1 °C lo cambia todo; mide el baño con un termómetro independiente. 2) **Peso del huevo**: si mezclas tamaños en la misma tanda, sale desigual. 3) **Masa térmica**: 12 huevos son ~750 g entrando de golpe; usa mínimo 5–6 L de agua, rejilla o cesta sin apilarlos, y **cuenta el tiempo desde que el baño recupera la temperatura**. 4) **Temperatura inicial**: siempre ambiente o siempre nevera, pero consistente. 5) **El frío posterior**: guardados en nevera quedan más firmes; se recupera buena parte de la textura templándolos a 60 °C 15–20 min.",
      "Antes de cascarlo, agita el huevo unas 10 veces: así la clara no se queda pegada a la cáscara.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "huevos-onsen"
    ],
    "fuente": "«Huevos onsen a baja temperatura como Matsuya» · 13-sep-2026",
    "fecha": "13-sep-2026"
  },
  {
    "id": "huevo-hanjuku-oyakodon",
    "pregunta": "¿Cómo se consigue el huevo medio cuajado (hanjuku) del oyakodon?",
    "respuesta": [
      "Lo que separa un oyakodon bueno de uno mediocre es **el punto del huevo**. Tiene que quedar *hanjuku*: medio cuajado, sedoso, casi como una crema, con la capa de arriba todavía brillante y un pelín líquida.",
      "Se bate poco (quieres ver vetas de clara y yema, no una mezcla uniforme), se echa en dos tandas (dos tercios primero, tapado 1 minuto; el resto por encima, tapado y con el fuego apagado 30 segundos) y **no se remueve nunca** una vez dentro.",
      "Se hace de ración en ración en sartén pequeña: el margen entre «perfecto» y «pasado» son 15-20 segundos, y eso no lo controlas en una sartén grande con cuatro raciones a la vez.",
      "El pollo tiene que estar hecho por dentro (74 °C en el centro, USDA) antes de echar el huevo: con el huevo encima ya no se puede comprobar. Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "tecnica",
    "recetas": [
      "oyakodon"
    ],
    "fuente": "«Receta tradicional de la salsa del olla codón» · 25-jun-2026",
    "fecha": "25-jun-2026"
  },
  {
    "id": "coccion-soba-trigo-sarraceno",
    "pregunta": "¿Cuánto se cuecen los soba 100 % trigo sarraceno?",
    "respuesta": [
      "Los soba 100 % trigo sarraceno (*juwari soba*) son más delicados que los normales porque no llevan harina de trigo que los ligue. **4-5 minutos** en abundante agua hirviendo, sin sal (los soba no se salan).",
      "Usa bastante agua y que esté hirviendo fuerte antes de echarlos. Remueve suavemente al principio. Pruébalos a partir del minuto 3: tiernos pero con un poquito de mordida.",
      "En cuanto estén, escúrrelos y **enjuágalos con agua muy fría** frotándolos con las manos para quitar el almidón: les da la textura resbaladiza y firme. Si quieres, baño en agua con hielo y escurre bien.",
      "Guarda un poco del agua de cocción (*sobayu*) para mezclarla al final con el tsuyu sobrante y bebértela."
    ],
    "tema": "tecnica",
    "recetas": [
      "tsuyu-zaru-soba"
    ],
    "fuente": "«Salsa tsuyu para zaru soba» · 13-may-2026",
    "fecha": "13-may-2026"
  },
  {
    "id": "cortar-judias-verdes-sichuan",
    "pregunta": "¿Cómo se cortan las judías verdes para el salteado en seco de Sichuan (gan bian si ji dou)?",
    "respuesta": [
      "La versión más tradicional es con las judías enteras y largas, solo despuntadas: la técnica del salteado en seco busca conservar la carnosidad de la vaina y conseguir la piel arrugada por fuera y el interior tierno. Les cortas las dos puntas y quitas la hebra lateral si la tienen.",
      "Cortadas en trozos de cinco a ocho centímetros, rectas o en diagonal, es muy habitual en restaurantes, para comerlas mejor con palillos y acelerar la cocción. Es auténtico, pero es una adaptación práctica.",
      "Lo que no es típico es el corte longitudinal (abiertas en tiras finas): pierden la carnosidad, quedan secas y correosas, casi como una chip, y sueltan el agua enseguida sin hacer la piel abollada.",
      "Sécalas muy bien después de lavarlas: si les queda agua, al freírlas en seco saltará el aceite.",
      "La pimienta de Sichuan es esencial (da el hormigueo «ma»); la verdura encurtida (ya cai) se puede omitir."
    ],
    "tema": "tecnica",
    "recetas": [
      "judias-verdes-sichuan"
    ],
    "fuente": "«Búsqueda de una receta perdida» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "pimientos-padron-sin-freir",
    "pregunta": "¿Cómo se hacen pimientos de Padrón sin freírlos?",
    "respuesta": [
      "La plancha (o una sartén de fondo grueso, mejor de hierro) es la mejor opción.",
      "**Sartén o plancha muy caliente, casi humeando.** A fuego medio se cuecen en lugar de tostarse y quedan blandos y aguados. Quieres que la piel se ampolle y coja puntos negros rápido.",
      "**Poco aceite.** Una cucharada escasa de oliva; puedes mezclarlos con el aceite en un bol antes y echarlos casi en seco.",
      "**Secos y enteros.** Si los lavas, sécalos bien. No los pinches ni les quites el rabo.",
      "**Sin tocarlos demasiado.** En una sola capa, 2-3 minutos quietos hasta que un lado esté ampollado; luego volteando, unos 5-7 minutos en total. Si tienes tapa, tápalos el último minuto.",
      "**Sal en escamas al final,** fuera del fuego. Así cruje y se nota.",
      "Extra: un chorrito de aceite crudo, o unas gotas de soja y sésamo (es básicamente un shishito de izakaya), o ajo laminado dorado en el aceite al principio."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Pimientos de padrón a la plancha» · 14-jul-2026",
    "fecha": "14-jul-2026"
  },
  {
    "id": "calabaza-asada-boca-abajo",
    "pregunta": "¿La calabaza se asa boca abajo o envuelta en papel de aluminio?",
    "respuesta": [
      "Ambas funcionan, pero buscan cosas distintas. El papel de aluminio cuece al vapor: queda tierna pero pálida, sin tostado. Boca abajo, la cara cortada toca la bandeja y ahí se produce la caramelización.",
      "Para dos calabazas cacahuete de unos 1.100 g: pártelas por la mitad a lo largo, quita las pepitas, pincela con aceite y sal, y ponlas boca abajo sobre papel de horno a 200 °C con calor arriba y abajo, unos 45 a 50 minutos; dales la vuelta hacia el minuto 35, con la cara cortada hacia arriba, para que se seque y se tueste también la superficie. Están cuando un cuchillo entra sin resistencia en la parte gruesa. Si las mitades salen desiguales, la más gruesa tarda un poco más.",
      "Con ventilador, baja a unos 180 °C: el aire cocina más rápido y se puede secar por fuera antes de estar tierna dentro.",
      "Si te gusta con mantequilla, ponla al final, cuando ya esté dorada, para no perder el tostado."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Asando calabazas de cacahuete» · 30-sep-2026",
    "fecha": "30-sep-2026"
  },
  {
    "id": "coliflor-entera-asada",
    "pregunta": "¿Cómo se asa una coliflor entera para que quede tierna por dentro y dorada?",
    "respuesta": [
      "Entera necesita unos 50 minutos a 200 °C. Píntala bien de aceite por todos lados.",
      "Para que quede tierna dentro: unos 20 minutos envuelta en papel de aluminio (hace de vapor) y luego unos 30 minutos más al aire para que se dore. O diez minutos de vapor o hervido antes de meterla.",
      "Sin envolver en ningún momento queda dorada; envuelta todo el tiempo queda tierna pero blanca y sosa."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Asando calabazas de cacahuete» · 30-sep-2026",
    "fecha": "30-sep-2026"
  },
  {
    "id": "sal-al-final-asados",
    "pregunta": "¿Pasa algo por echar la sal al final al asar verduras?",
    "respuesta": [
      "No pasa nada, funciona perfectamente. Al final la notas más, porque queda en la superficie y no se disuelve en el jugo.",
      "Si la echas antes, sazona algo más hacia dentro; en el dorado la diferencia es mínima."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Asando calabazas de cacahuete» · 30-sep-2026",
    "fecha": "30-sep-2026"
  },
  {
    "id": "caramelizar-piquillos-de-bote",
    "pregunta": "¿Cómo se caramelizan unos pimientos del piquillo de bote?",
    "respuesta": [
      "Lo primero: **escúrrelos muy bien y sécalos con papel de cocina**; si los echas mojados se cuecen en vez de caramelizarse.",
      "Sartén amplia a fuego medio, un buen chorro de aceite de oliva y los piquillos abiertos o en tiras, unos minutos sin tocarlos demasiado hasta que se doren por los bordes. Añade una cucharadita de azúcar moreno por bote, o un poco de miel, y un chorrito de vinagre de Jerez (corta el dulzor). Baja el fuego y deja reducir diez o quince minutos hasta que el líquido sea un jarabe espeso. Sal al final.",
      "**Sin azúcar:** los piquillos tienen bastante azúcar propio; a fuego suave, veinte minutos o más, se doran solos. Vinagre de Jerez al final.",
      "**Con cebolla:** cebolla en juliana fina pochada a fuego muy bajo 25-30 minutos, luego los piquillos otros quince minutos juntos: queda casi una mermelada salada. Aguanta días en la nevera.",
      "**Rápida:** sartén caliente, piquillos secos 4-5 minutos, una cucharadita de miel, un chorrito de vinagre y dos minutos más. Sal fuera del fuego."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Cajón desastre» · 31-ago-2026",
    "fecha": "31-ago-2026"
  },
  {
    "id": "te-flojo-mas-sabor",
    "pregunta": "Un té (oolong) sale demasiado suave: ¿más hoja o más tiempo?",
    "respuesta": [
      "Sube los gramos, no el tiempo: por ejemplo, de **3 a 4 g** con los mismos 200 ml y los mismos 3 minutos.",
      "Más hoja da **más sabor y más cuerpo**. Más tiempo saca también más taninos: el té sale más fuerte pero también más **astringente y amargo**. Si después de subir la hoja se queda corto, súbele 30 segundos.",
      "Antes, mira dos cosas: **la temperatura** (si dejas el agua reposar un rato después del hervidor, ya está más fría y el té sale flojo) y **calentar la tetera**: una tetera de acero fría le quita varios grados al agua. Échale antes un chorro de agua hirviendo, muévela y tírala.",
      "En el oolong la hoja enrollada tarda en abrirse, así que **la segunda infusión suele salir con más sabor que la primera**.",
      "La temperatura que manda es la del paquete. En oolong no hay una única: los más verdes y florales van a 85-90 °C; los más oxidados o tostados, como un Da Hong Pao, aguantan 95-100 °C. Más caliente saca más sabor y cuerpo, y algo más de astringencia.",
      "Sin hervidor con temperatura: cuando hierva, déjalo con la tapa abierta 1-2 minutos y tendrás unos 90 °C."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Tés de calidad online» · 24-nov-2026",
    "fecha": "24-nov-2026"
  },
  {
    "id": "gongfu-cha",
    "pregunta": "¿Qué es el gongfu cha y cómo se hace paso a paso?",
    "respuesta": [
      "Es como se hace tradicionalmente el té en China: mucha hoja, poca agua y muchas infusiones de pocos segundos.",
      "**Ventajas:** cada infusión sabe distinta (primero el aroma, luego el dulzor y el cuerpo, al final el retrogusto); más intensidad sin amargor, porque la infusión dura tan poco que sacas mucho sabor y casi nada de taninos; y las hojas rinden más: con 5 g puedes sacar seis, ocho o diez tazas pequeñas.",
      "**Paso a paso:** 1) Calienta el recipiente con agua hirviendo y tírala. 2) Unos 5 g de hoja por cada 100 ml de agua. 3) Enjuaga la hoja: echa agua, espera unos 5 segundos y tírala. 4) Primera infusión: agua casi hirviendo para el oolong y el pu-erh, unos 10 a 15 segundos, y sirve todo. 5) Las siguientes: alarga cada vez unos 5 o 10 segundos; cuando se quede flojo, incluso un minuto. 6) Para cuando ya no sepa a nada.",
      "Truco: huele la tapa vacía después de cada infusión; ahí se queda el aroma más concentrado.",
      "No sirve para té de hoja rota: suelta todo en segundos y se cuela por todas partes."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Tés de calidad online» · 24-nov-2026",
    "fecha": "24-nov-2026"
  },
  {
    "id": "te-negro-hoja-rota",
    "pregunta": "¿Cómo se prepara un té negro de hoja rota (B.O.P.) y cómo saber si ha salido bien?",
    "respuesta": [
      "**B.O.P.**, *Broken Orange Pekoe*, quiere decir **hoja rota**: más superficie en contacto con el agua, así que suelta el sabor **mucho más rápido y más fuerte** que la hoja entera.",
      "Ejemplo de etiqueta: 2-3 g por 250 ml, a 90-95 °C, 3-5 minutos. Para 200 ml: 2,5 g, agua a 95 °C (hierve y espera unos 30 segundos), 3 minutos con la tetera calentada antes. ¿Flojo? Sube la hoja antes que el tiempo. ¿Muy fuerte o áspero? Baja a 2 minutos y medio: con hoja rota, a partir de 4-5 minutos se pone tánico.",
      "Una infusión, como mucho dos. Admite un chorro de leche.",
      "**Con la tapa puesta:** el té negro necesita mantener el calor.",
      "**El color:** en su punto queda **rojizo cobrizo, oscuro pero transparente** a contraluz, con un borde dorado anaranjado donde la capa es más fina. Si sale casi negro y opaco, se ha pasado. Si sale ámbar claro, se ha quedado corto.",
      "El polvo de hoja que se cuela al fondo es normal, pero ese poso sigue soltando taninos: no apures el final de la taza, o sírvelo por un colador fino."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Tés de calidad online» · 24-nov-2026",
    "fecha": "24-nov-2026"
  },
  {
    "id": "tapar-el-te",
    "pregunta": "¿El té se infusiona tapado o destapado?",
    "respuesta": [
      "Depende del té. **Tapada para los tés que necesitan calor, destapada (o entreabierta) para los verdes delicados.**",
      "**Tapada: oolong, pu-erh, negros.** Quieren temperatura alta y estable para abrirse, sobre todo las hojas enrolladas o prensadas. Destapado, en recipientes pequeños, el agua pierde temperatura enseguida y el té sale flojo.",
      "**Destapada: verdes.** Con la tapa puesta, el vapor se queda dentro y «cuece» la hoja: se pone amarillenta, pierde el aroma fresco y el té sabe a verdura hervida. Por eso en China los verdes se suelen preparar en vaso alto de cristal, destapados, y a menos temperatura (75-80 °C).",
      "**Blancos:** silver needle, destapado o con la tapa entreabierta; blancos prensados o añejos, tapados como un oolong.",
      "Una tetera de acero guarda mucho el calor: bueno para oolong y pu-erh, malo para blancos y verdes delicados."
    ],
    "tema": "tecnica",
    "recetas": [],
    "fuente": "«Tés de calidad online» · 24-nov-2026",
    "fecha": "24-nov-2026"
  },
  {
    "id": "hervir-agua-cafe-te",
    "pregunta": "¿El agua para café o té hay que hervirla o no?",
    "respuesta": [
      "Para café, entre 90 y 96 °C: hierve el agua y espera unos 30-60 segundos. Con tuestes oscuros, más bien en la parte baja; con tuestes claros, casi hirviendo.",
      "Hervirla una vez y dejarla templar no arruina nada, y rehervirla apenas cambia: lo que más cuenta es partir de agua fresca y de buena calidad.",
      "Para té, lo que cuenta es la temperatura: verde a 70 u 80 grados, blanco a 80, oolong sobre 90; el agua hirviendo solo vale para negros y algunos pu-erh. El sencha bueno se hace a 70 grados, incluso a 60 si es de primera cosecha.",
      "Método práctico: dos partes de agua hirviendo y una de agua fría te dejan sobre los 70 grados. Que el agua fría sea de la misma calidad."
    ],
    "tema": "tecnica",
    "recetas": [
      "cafe-aeropress"
    ],
    "fuente": "«Receta de café perfecto en Aeropress» · 28-sep-2026",
    "fecha": "28-sep-2026"
  },
  {
    "id": "aeropress-tiempo-y-molienda",
    "pregunta": "¿Cuánto tiempo se deja el café en la Aeropress y qué pasa si está molido para émbolo?",
    "respuesta": [
      "Unos 30 segundos de humedecido más un minuto de infusión, y luego presionas durante 30 segundos: alrededor de dos minutos en total. Si lo quieres más suave, acorta la infusión a 45 segundos.",
      "Cinco minutos en Aeropress sobreextrae bastante: sale amargo o demasiado fuerte.",
      "Si viene molido fino tipo espresso, acorta la infusión a 45 segundos. Si está molido para émbolo (más grueso), alarga: dos minutos de infusión en vez de uno. Si sale flojo, dos minutos y medio; si sale áspero, bájalo.",
      "El café molido pierde aroma en cuestión de días: mejor en grano y molido al momento; si lo compras molido, guárdalo en un bote hermético y opaco, lejos del calor."
    ],
    "tema": "tecnica",
    "recetas": [
      "cafe-aeropress"
    ],
    "fuente": "«Receta de café perfecto en Aeropress» · 28-sep-2026",
    "fecha": "28-sep-2026"
  },
  {
    "id": "khao-khua-que-es",
    "pregunta": "¿Qué es el khao khua y cómo se hace en casa?",
    "respuesta": [
      "El khao khua (ข้าวคั่ว) es arroz glutinoso crudo, tostado en sartén seca hasta quedar dorado oscuro y luego molido grueso. Es un ingrediente, no un plato: se espolvorea sobre el nam tok, el larb y algunas salsas como el jaew.",
      "Hace tres cosas a la vez: aroma (un tostado profundo, entre palomitas, cereal tostado y frutos secos), textura (al molerlo grueso queda un punto arenoso y crujiente que contrasta con la carne) y cuerpo (absorbe parte del jugo de la carne y del aliño y lo espesa ligeramente para que se pegue a las láminas).",
      "Se hace con arroz glutinoso, y no con arroz normal, porque tuesta más uniforme y da un aroma más dulce y redondo. Algunas cocineras añaden al tostar un poco de citronela, hojas de lima kaffir o galanga.",
      "Tuesta el arroz a fuego medio-bajo, removiendo sin parar, unos 10–12 minutos, hasta que tenga un color tostado uniforme. Déjalo enfriar y muélelo en el mortero o en un molinillo de café, sin dejarlo hecho polvo fino. Guárdalo en un bote hermético; pierde aroma en pocas semanas, así que mejor hacerlo en tandas pequeñas.",
      "Se tuesta en crudo: el grano seco, tal cual sale del paquete, sin cocer ni remojar. Si lo cueces antes, no se tuesta; se quema por fuera y queda chicloso por dentro.",
      "Qué arroz sirve: vale si pone glutinous rice, sweet rice o sticky rice, o en tailandés ข้าวเหนียว (khao niao); lo ideal es el de grano largo de Tailandia o Laos. Vale, con matiz, el glutinoso japonés (mochigome): tuesta bien, pero el aroma es algo más suave. No vale la harina de arroz glutinoso (se quema enseguida y no da textura), ni el arroz jazmín ni el arroz normal (tuestan, pero el resultado es más seco y menos aromático). Un glutinoso tailandés de grano largo sirve a la vez para el khao khua y para cocer al vapor."
    ],
    "tema": "ingredientes",
    "recetas": [
      "khao-khua",
      "nam-tok-jugoso-neng",
      "larb-nam-tok-pla-ra",
      "jaew"
    ],
    "fuente": "«Som tum» · 31-oct-2026",
    "fecha": "31-oct-2026"
  },
  {
    "id": "judias-mungo-mango-sticky-rice",
    "pregunta": "¿Qué son las judías crujientes que lleva por encima el mango sticky rice y cómo se hacen?",
    "respuesta": [
      "Son judías mungo peladas y partidas, fritas hasta quedar crujientes: en tailandés, ถั่วทองทอด (thua thong thot, «judías doradas fritas»). También aparecen como ถั่วเขียวซีกทอด (thua khiao siik thot).",
      "La judía mungo pelada y partida se encuentra en tiendas asiáticas o indias, donde se llama moong dal (la amarilla).",
      "1. Remójalas en agua unas 2 horas. 2. Escúrrelas y sécalas muy bien con un paño. 3. Fríelas en aceite a fuego medio unos 4–5 minutos, hasta que estén doradas y crujientes. 4. Escúrrelas sobre papel y sálalas un poco.",
      "Se guardan crujientes varios días en un bote hermético. Si no quieres freír, hay quien las tuesta en sartén seca, aunque quedan menos crujientes."
    ],
    "tema": "ingredientes",
    "recetas": [
      "judias-mungo"
    ],
    "fuente": "«Som tum» · 16-nov-2026",
    "fecha": "16-nov-2026"
  },
  {
    "id": "chile-seco-molido-chino-o-tailandes",
    "pregunta": "¿Vale el chile seco molido chino de bolsa para la cocina tailandesa, o hace falta otro?",
    "respuesta": [
      "El chino vale, pero no es exactamente lo mismo. El chile seco molido tailandés, พริกป่น (prik pon), se hace con chile seco tostado en sartén seca antes de molerlo. Ese tostado le da un sabor ahumado y a tostado que es parte del nam tok, del larb y del jaew. El chino de bolsa grande normalmente está molido sin tostar: pica, pero sabe plano, a chile crudo seco.",
      "Opciones, de peor a mejor: 1. El chino tal cual: funciona y pica, pero le falta el sabor tostado. 2. El chino tostado por ti: en sartén seca, a fuego medio-bajo y sin parar de remover, 1-2 minutos, hasta que se oscurezca un poco y huela a tostado; antes de que humee, sácalo a un plato, porque se quema en segundos. Abre la ventana: el humo de chile hace toser. 3. Prik pon de tienda tailandesa: busca พริกป่น en la etiqueta; tiene que ser rojo oscuro tirando a marrón y oler a tostado al abrirlo. Si es rojo vivo y no huele a nada, está sin tostar. 4. Hacerlo tú con chile entero (chino o tailandés พริกแห้ง, prik haeng): tuéstalo entero hasta que esté crujiente y algo oscuro, déjalo enfriar y machácalo en el mortero, grueso, con las semillas. Es la mejor opción.",
      "Evita el gochugaru coreano: es dulce, afrutado y apenas pica. Evita también los que vengan mezclados con sal, ajo o aceite, y las mezclas para mojar con comino, sésamo y glutamato. Tampoco pimentón de la Vera: ahúma con un sabor muy español que no pinta nada aquí.",
      "Para comprar chile entero, mejor chiles pequeños: son lo más parecido al prik kee nu haeng tailandés (ojo de pájaro seco). Los chiles más largos y suaves no sirven para el polvo picante, pero sí para remojar y machacar en pastas.",
      "Conservación: el polvo pierde el aroma en pocas semanas. Tuesta y muele poco cada vez, y guarda la bolsa grande o los chiles enteros en el congelador, envasados al vacío."
    ],
    "tema": "ingredientes",
    "recetas": [
      "prik-pon",
      "nam-tok-jugoso-neng",
      "larb-nam-tok-pla-ra",
      "jaew"
    ],
    "fuente": "«Thailandia» · 25-nov-2026 y 26-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "salsa-khao-man-gai-sin-tao-jiao",
    "pregunta": "Para la salsa del khao man gai, ¿se puede sustituir el tao jiao (pasta de soja amarilla tailandesa) por doenjang, miso o pasta china?",
    "respuesta": [
      "Tao jiao (เต้าเจี้ยว): granos de soja amarilla enteros en salmuera. Es salado, algo dulce, limpio y bastante suave. Doenjang (된장): pasta coreana fermentada mucho más tiempo, sin granos enteros; más salada, más oscura y mucho más terrosa y «funky», con un punto casi a queso curado. Con doenjang la salsa sale más pesada y con sabor coreano: el jengibre y el vinagre quedan tapados.",
      "Si la haces con doenjang: usa 30 g en vez de 45 g; diluye más, con 30 ml de caldo o agua; sube un poco el azúcar (15-20 g) y el vinagre (20 ml); pon más jengibre (25-30 g); machácala bien hasta que no queden grumos.",
      "Opciones, por orden: 1. Tao jiao Healthy Boy (yellow bean sauce, bote de tapa amarilla; en tailandés เต้าเจี้ยว ตราเด็กสมบูรณ์), en tiendas asiáticas. 2. Pasta china 黄豆酱 (huang dou jiang) de Haday: el tao jiao tailandés viene de las pastas de soja amarilla del sur de China; son parientes directos, soja amarilla fermentada con sus granos, y se parece mucho más al tao jiao que el miso o el doenjang. 3. Miso japonés claro (shiro o awase): más suave y más dulce que el doenjang. 4. El doenjang con los ajustes de arriba.",
      "Con miso: 40 g de miso claro (o 35 g si es awase, algo más salado), más 5-10 ml de salsa de soja normal para el punto salado y líquido que da la salmuera del tao jiao; con shiro, 5 g de azúcar, porque ya es dulce; con awase, 10 g. Saldrá más lisa y algo más suave, pero el sabor queda muy cerca.",
      "Con la Haday: es más oscura y espesa, con un sabor más tostado y acaramelado, y lleva algo de harina de trigo (gluten). Pon la misma cantidad, 45 g, y aplasta un poco los granos; el caldo te va a hacer falta: 15-20 ml. Prueba antes de poner todo el azúcar: esta ya es algo dulce, así que empieza con 5 g y ve subiendo. Si la notas pesada, sube un poco el vinagre y el jengibre.",
      "Si la salsa queda aguada, lo más fácil es añadir una cucharadita más de la pasta (miso o tao jiao), bien disuelta. Calentarla un minuto para que reduzca también vale, aunque el ajo y el jengibre pierden algo de frescura."
    ],
    "tema": "ingredientes",
    "recetas": [
      "nam-jim-khao-man-gai"
    ],
    "fuente": "«Thailandia» · 26-nov-2026",
    "fecha": "26-nov-2026"
  },
  {
    "id": "mejor-corte-nam-tok",
    "pregunta": "¿Qué corte de carne es mejor para un nam tok: presa, pluma, secreto, lagarto, entraña, entrecot…?",
    "respuesta": [
      "Cerdo: la presa. Es la que más se parece al cuello de cerdo tailandés (kor moo). Está entre la paleta y el principio del lomo, junto al cuello; pieza gruesa, muy veteada, jugosa y con algo de mordida. Aguanta la brasa fuerte y se puede cortar en láminas finas sin que se seque.",
      "Pluma (punta del lomo, cerca del cuello): muy buena, pero distinta: más delicada y menos mordida. Se hace en pocos minutos y es fácil pasarla.",
      "Secreto (lámina entre el tocino del lomo y la paleta): la más grasa, fibrosa y con mucho sabor. Con la lima y la salsa de pescado puede quedar algo grasienta; luce más como kor moo yang con jaew que como ensalada.",
      "Lagarto (tira estrecha pegada a las costillas del lomo): la menos indicada. Al cortarla en láminas queda en hebras. Está mejor muy hecha, crujiente y entera, como picoteo con jaew.",
      "Otras: cabecero de lomo (o aguja), el cuello tal cual, más barato y algo menos jugoso que la presa, perfecto para practicar; abanico, fino, graso y sabroso, funciona bien si lo cortas fino en contra de la fibra.",
      "Ternera: la entraña es la de más sabor, pero no la más tierna; tiene fibra larga, y si te pasas de punto o la cortas a favor de la fibra, queda como un chicle. Si buscas que esté blanda casi con seguridad, lomo alto (entrecot) o chuleta: tierna, con grasa infiltrada, y la brasa corta le sienta perfecta; sin hueso es más práctico. Lomo bajo, casi igual de tierno, algo más magro. Solomillo: el más tierno, pero tiene poca grasa y poco sabor, y en el nam tok queda soso.",
      "Punto: con ibérico, sácalo a unos 62–65 °C en el centro, que quede jugoso y apenas rosado. Corte: siempre en contra de la fibra y en láminas finas; en el secreto y el lagarto la fibra cambia de dirección, así que mírala antes de cortar. Ese corte es lo que más diferencia marca entre una carne tierna y un trozo de goma.",
      "La grasa del ibérico se mantiene blanda aunque la carne se temple, y eso le va muy bien al nam tok, que se come templado. Con cerdo blanco, la grasa se endurece antes."
    ],
    "tema": "ingredientes",
    "recetas": [
      "nam-tok-jugoso-neng",
      "kor-moo-yang",
      "larb-nam-tok-pla-ra"
    ],
    "fuente": "«Som tum» · 21-nov-2026 y 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "te-tailandes-color-naranja",
    "pregunta": "¿De dónde sale el color naranja del té tailandés (cha yen) y qué té usar?",
    "respuesta": [
      "El naranja no es del té. Es colorante alimentario, Amarillo Ocaso FCF (E110) y a veces tartracina. El té de debajo es un negro tipo Assam de grado polvo, de los baratos, a veces con anís estrellado, vainilla, canela o maíz tostado molido según la marca. La dominante es ChaTraMue (ชาตรามือ), la de la mano en la bolsa.",
      "No uses té bueno: el cha thai está calibrado para un negro de grado polvo, muy oxidado y agresivo, que aguanta cinco minutos de infusión sin desmoronarse y tiene cuerpo suficiente para atravesar la leche condensada. Un Assam de hoja entera decente se pierde ahí dentro.",
      "El E110 está autorizado en la UE pero lleva advertencia obligatoria en etiqueta por posibles efectos sobre la atención en niños.",
      "Para hacerlo, el «calcetín» de tela (ถุงชา, thung cha) importa: permite pasar la infusión de una jarra a otra desde alto varias veces, lo que extrae lo que queda en la hebra, airea el líquido, le quita el filo astringente y lo enfría. Un colador de malla cuela el té pero no permite tirarlo."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Thailandia» · 9-nov-2026",
    "fecha": "9-nov-2026"
  },
  {
    "id": "khao-man-gai-vs-hainanese",
    "pregunta": "¿Qué diferencia hay entre el khao man gai tailandés y el Hainanese chicken rice?",
    "respuesta": [
      "No son dos platos: son el mismo plato con dos nacionalidades. ข้าวมันไก่ es literalmente «arroz-grasa-pollo». Es el calco tailandés de la receta hainanesa, traída por los emigrantes de Hainán a finales del XIX o principios del XX. El antepasado de los dos es el pollo de Wenchang (文昌鸡), de la isla de Hainán: una raza concreta, escalfada entera y servida templada con arroz cocido en su propio caldo.",
      "La salsa es lo que más cambia. El tailandés lleva una sola salsa, con tao jiao (soja amarilla fermentada), jengibre, ajo, chile ojo de pájaro, soja oscura, vinagre y azúcar: salada, terrosa y con fondo fermentado. El de Singapur lleva tres: una de chile fresco con lima, una de jengibre con cebolleta en aceite caliente y una de soja dulce oscura; es más fresco y aromático, menos fermentado.",
      "El pollo: en Singapur, al sacarlo del escalfado lo hunden en agua helada. Eso contrae la piel, detiene la cocción y hace que el colágeno subcutáneo cuaje en una lámina gelatinosa, que es el criterio con el que se juzga allí. En Tailandia eso no se hace casi nunca y el pollo se sirve templado: son dos objetivos distintos, no una ejecución peor.",
      "Más diferencias: en Tailandia, pepino a montones y cilantro (el pepino es el único elemento fresco y hace el trabajo que en Singapur hace la salsa de chile); caldo con calabaza de invierno o daikon; y existe la variante con pollo frito (ข้าวมันไก่ทอด). En Singapur se riega el pollo con aceite de sésamo y soja ligera, y el pandan en el arroz se considera imprescindible.",
      "El baño de hielo actúa sobre todo en la piel; si vas a comer el pollo sin piel, cuécelo igualmente con ella y quítala al final: queda más jugoso. Escalfado suave, sí, pero el pollo tiene que llegar a 74 °C en la parte más gruesa (USDA)."
    ],
    "tema": "ingredientes",
    "recetas": [
      "nam-jim-khao-man-gai"
    ],
    "fuente": "«Thailandia» · 9-nov-2026 y «Som tum» · 15-nov-2026",
    "fecha": "9-nov-2026"
  },
  {
    "id": "sustituir-chile-ojo-de-pajaro",
    "pregunta": "Si no encuentras chile ojo de pájaro, ¿qué chile fresco usar y en qué cantidad?",
    "respuesta": [
      "Cualquier chile sirve; ajusta la cantidad según lo que pique el tuyo. Si es jalapeño o un chile verde largo, pica menos que el ojo de pájaro: pon uno entero, con semillas. Si es guindilla, pica parecido, así que usa dos o tres. Si es habanero, cuidado: pica muchísimo y sabe afrutado, así que con un trocito pequeño basta.",
      "Los «mini chiles» puntiagudos de tienda asiática (尖椒) de 4–6 cm, algo más largos que el ojo de pájaro tailandés (prik kee noo, de 2–3 cm), sirven: en som tum se usan verdes y rojos indistintamente. Al estar cultivados en otro sitio, el picante puede variar.",
      "Antes de usarlo, pruébalo: muerde un trocito de la punta. Si pica mucho, usa las cantidades de la receta tal cual; si pica menos, pon uno o dos chiles más. El picante cambia mucho entre variedades.",
      "Si te pasas de picante en una salsa, un poco más de caldo y una pizca de azúcar lo suavizan. La próxima vez, quita las venas blancas de dentro, que es donde se concentra el picante, y con ellas las semillas, que se impregnan de él.",
      "Para guardarlos, congélalos enteros en una bolsa: se usan directamente congelados y conservan el picante."
    ],
    "tema": "ingredientes",
    "recetas": [
      "som-tum",
      "prik-nam-pla",
      "nam-jim-khao-man-gai"
    ],
    "fuente": "«Som tum» · 26-nov-2026 y «Thailandia» · 26-nov-2026",
    "fecha": "26-nov-2026"
  },
  {
    "id": "jengibre-azulado",
    "pregunta": "¿Es normal que el jengibre tenga un tono azulado por dentro?",
    "respuesta": [
      "Sí, es bastante normal. Ese tono azulado o grisáceo, sobre todo en un anillo justo debajo de la piel, aparece en algunas variedades y también cuando el jengibre ha pasado tiempo en frío. Viene de unos pigmentos naturales y se puede comer sin problema. Suele ser algo más suave de sabor.",
      "Lo que importa es que esté firme, que huela a jengibre y que no tenga moho ni zonas blandas o pegajosas."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Thailandia» · 26-nov-2026",
    "fecha": "26-nov-2026"
  },
  {
    "id": "ingredientes-tailandeses-poco-conocidos",
    "pregunta": "¿Qué son el kapi, el pla ra, el nam prik pao, el tao jiao y otros ingredientes tailandeses poco conocidos?",
    "respuesta": [
      "Nam prik num: pasta de chile verde, chalota y ajo asados, del norte. Se come con verdura cruda y chicharrón.",
      "Nam prik pao: chile tostado en aceite con tamarindo y azúcar de palma. Dulce y ahumada, se usa en el tom yum.",
      "Kapi: pasta de camarón fermentado en bloque, marrón oscuro y de olor fortísimo. Se tuesta antes de usar; va dentro de muchas pastas de curry.",
      "Pla ra: pescado fermentado del Isan, muy intenso; lo que separa el som tum local del turístico. Usa pla ra de bote cocido o pasteurizado (en la etiqueta, ปลาร้าต้มสุก o «cooked») o hiérvelo antes de usarlo; nunca pla ra casero de pescado de río sin cocer, que puede transmitir la duela hepática.",
      "Tao jiao: soja fermentada tailandesa, suave y salada. Para salteados y salsas, como la del khao man gai.",
      "See ew dam: soja oscura, espesa y poco salada; da color y brillo al pad see ew (que lleva además soja dulce).",
      "Mun poo: grasa de cangrejo en tarro. Profundidad marina en curries y arroces.",
      "Bai makrut: hoja de lima kaffir seca; pesa nada y dura un año. Kha: galanga; no es jengibre: resinosa y pinosa, para el tom kha. Krachai: jengibre-dedo, raíces finas, terroso y medicinal, para curries de pescado. Makhwaen: la pimienta del norte, prima de la de Sichuan, cítrica y con cosquilleo anestésico; es una de las especias típicas del sai ua. Bai yanang: hoja que se machaca y da un jugo verde oscuro, base de guisos del noreste.",
      "Azúcar de palma en pasta: en Tailandia se llama nam tan pip (azúcar de palma en lata) o nam tan mapraow (de coco); sabe a caramelo con un fondo salino y da un dulzor redondo que el azúcar blanco no da. Ma khaam piak: tamarindo en pasta blanda, mucho más manejable que el bloque. Bai toey: hoja de pandan, aroma a vainilla y arroz; se ata en nudo y se cuece con el arroz o con leche de coco.",
      "Pla krob: pescado seco frito crujiente, se espolvorea. Dok ngiew: flores secas de ceiba que se ponen en el khanom jeen nam ngiao; aportan textura gelatinosa, no sabor. Khao khua: arroz glutinoso tostado y molido, para el larb; se hace en casa."
    ],
    "tema": "ingredientes",
    "recetas": [
      "kapi-tostado",
      "larb-nam-tok-pla-ra",
      "tom-yum-kung",
      "khao-khua",
      "nam-ngiao"
    ],
    "fuente": "«Carrito para mochila de viaje» · 30-ago-2026",
    "fecha": "30-ago-2026"
  },
  {
    "id": "koji-seco-como-madre",
    "pregunta": "¿Se puede usar koji seco comprado para inocular arroz y hacer más koji?",
    "respuesta": [
      "Técnicamente se puede, pero no es recomendable.",
      "Ese paquete es koji ya seco y terminado. Lleva esporas del hongo, así que si lo espolvoreas sobre arroz cocido y lo incubas a unos treinta grados, algo crece. El problema es que la carga de esporas viables es bajísima y muy irregular comparada con el tane-koji, que es el cultivo iniciador de verdad. Con poca carga inicial, el arroz tarda en colonizarse, y ese retraso es justo la ventana que aprovechan bacterias y mohos indeseados.",
      "Además, el koji comercial suele secarse con calor, y eso reduce aún más la viabilidad. Y aunque salga bien la primera vez, propagar cultivo tras cultivo degenera la cepa: pierde fuerza enzimática.",
      "Lo que sí funciona es comprar tane-koji, que en España se consigue online y cuesta poco. Con un gramo inoculas un kilo de arroz."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "koji-seco-vs-fresco",
    "pregunta": "¿Las recetas con koji se refieren a koji seco o fresco? ¿Cómo se convierte?",
    "respuesta": [
      "El koji seco pesa menos que el fresco para la misma cantidad de grano, porque le han quitado el agua. En Japón las recetas suelen escribirse con koji fresco, así que por cada cien gramos de koji fresco se ponen unos setenta u ochenta gramos del seco, y se compensa el resto con agua.",
      "Como está seco, absorbe líquido. Por eso en una amino sauce se añade agua hasta que quede papilla espesa y no un ladrillo: si al mezclar sigue muy seco, échale un poco más de agua hasta que la cuchara se mueva con cierta resistencia pero sin esfuerzo."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "amino-sauce-ingredientes-base",
    "pregunta": "¿Con qué ingredientes se puede hacer una amino sauce con koji?",
    "respuesta": [
      "Legumbres, siempre bien cocidas (las judías, con hervor fuerte al menos 10 minutos; el altramuz, ya desamargado): garbanzo, lenteja (pardina, castellana, roja), alubia blanca, alubia pinta, alubia negra, soja amarilla, soja negra, guisante seco, haba seca, altramuz, judía azuki, judía mungo, fríjol carilla.",
      "Frutos secos y semillas (crudos y remojados): cacahuete crudo, almendra cruda, anacardo crudo, nuez, avellana, pistacho crudo, semilla de girasol, semilla de calabaza, sésamo, piñón. Dan salsas grasas y muy aromáticas.",
      "Cereales y almidones: pan duro, trigo en grano cocido, trigo tostado y partido, cebada, centeno, avena, arroz integral o blanco cocido, maíz cocido, quinoa, trigo sarraceno, mijo, copos de cereal, harina tostada, pasta cocida sobrante. Dan salsas más suaves y dulces, con menos umami, porque el cereal tiene menos proteína.",
      "Setas: shiitake seco, boletus seco, champiñón, portobello, setas mixtas. Otros: levadura de cerveza, okara, pulpa de leche de almendra, tofu firme, tempeh.",
      "Dos criterios: cuanta más proteína, más umami (legumbre por encima de cereal); y mezclar familias funciona, por ejemplo garbanzo con seta seca, o soja con trigo tostado, que es la base del shoyu.",
      "La manzana no es una amino sauce de verdad: no tiene proteína, así que no saca aminoácidos. Sale algo dulce, afrutado y ácido, más cerca de un vinagre. Se hace con koji al 50 % del peso de la fruta, sal al 4–5 % y de dos a cuatro semanas en la nevera, porque si se alarga se va a alcohol y luego a vinagre.",
      "Todas estas bases son vegetales: fermentan a temperatura ambiente con un mínimo del 10 % de sal sobre el peso total del bote (koji, base y agua incluidos). Las versiones con carne, pescado, marisco, lácteos o huevo son otra técnica, con otras reglas de seguridad, y no se tratan aquí."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026 y 25-sep-2026",
    "fecha": "25-sep-2026"
  },
  {
    "id": "amino-sauce-kombu-katsuobushi",
    "pregunta": "¿Se puede añadir kombu o katsuobushi a una amino sauce?",
    "respuesta": [
      "El kombu es el mejor añadido que se puede meter. Aporta glutamato, umami directo, y no necesita que las enzimas lo rompan. Un 5 % del peso total, cortado con tijera en tiras de medio centímetro o cuadraditos, y seco directamente al bote al mezclar, junto con el koji, la base y la sal, antes del agua. En hoja grande se hidrata, se vuelve gelatinoso y se apelmaza en una capa que no deja circular nada.",
      "El polvo blanco no se lava: es manitol y sales de glutamato. Si está sucio, un paño seco. El kombu seco absorbe bastante líquido: añade unos 20 o 30 ml de agua extra por cada 10 g de kombu. El kombu va aparte del cálculo de la base, pero sí cuenta para la sal, que se calcula sobre el peso total del bote. Para 200 g de koji y 200 g de base, unos 20 g de kombu.",
      "El bonito seco (katsuobushi) aporta inosinato, que con el glutamato hace la sinergia del dashi. Pero es caro y su trabajo enzimático ya está hecho: meterlo en un fermento de meses es gastar un producto de lujo. Mejor infusionarlo al final sobre la salsa colada y retirarlo. Si se quiere esa sinergia dentro del fermento, el shiitake seco aporta guanilato por una fracción del precio.",
      "Ojo con la cantidad: el kombu tiene muchísimo yodo, y una salsa con mucho kombu puede aportar más yodo del recomendable en pocas cucharadas. Úsalo con moderación y no en salsas para niños, embarazadas o personas con problemas de tiroides (AESAN advierte del yodo de las algas)."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "amino-sauce-pipas-calabaza",
    "pregunta": "¿Sirven las pipas de calabaza para una amino sauce? ¿Mejor que las de girasol?",
    "respuesta": [
      "Para una amino son mejor materia prima que el garbanzo en lo que más importa: proteína. Las pipas de calabaza rondan el 30 % de proteína; el garbanzo seco anda por el 20 % y casi todo lo demás es almidón. Más proteína significa más sabor profundo; el almidón del garbanzo se convierte en azúcares y da una salsa más dulce y redonda.",
      "El problema de las pipas es la grasa: en torno a un 45–50 %. En una fermentación de meses se puede oxidar y dar un sabor rancio. Usa pipas frescas, de bolsa recién abierta, y no la alargues: mejor 2–3 meses que 8, en sitio fresco. Sal al 10 % del peso total como mínimo (koji, pipas y agua). Una película blanca y lisa (kahm) se retira; pelusa algodonosa o manchas verdes, negras o rosas, u olor a podrido, obligan a tirarlo todo.",
      "Crudas y sin sal está bien (sin sal controlas tú el porcentaje). Tostarlas ligeramente en sartén seca, 3–4 minutos, hasta que empiecen a oler y a hincharse sin oscurecerse, da notas tostadas. No hace falta cocerlas.",
      "Mitad garbanzo y mitad pipa equilibra: el garbanzo aporta dulzor y cuerpo, la pipa umami y fondo tostado, y la grasa queda diluida a la mitad.",
      "Calabaza mejor que girasol: la de girasol se queda en un 20–21 % de proteína, tiene algo más de grasa (alrededor del 50 %) y muy rica en ácido linoleico, de las que antes se oxidan. Además lleva mucho ácido clorogénico, que da un fondo amargo y astringente. A su favor solo tiene el precio."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Mizozuke en bolsa de zip» · 3-oct-2026",
    "fecha": "3-oct-2026"
  },
  {
    "id": "amino-sauce-soja-vs-shoyu",
    "pregunta": "¿En qué se diferencia una amino sauce de soja hecha con koji de arroz de una salsa de soja (shoyu)?",
    "respuesta": [
      "El koji es distinto, y es la diferencia grande. El shoyu usa Aspergillus sojae o una cepa seleccionada para soja, con muchísima más actividad proteasa. El koji de arroz está optimizado para amilasa, para romper almidón en azúcar. Con soja, que es casi todo proteína, rinde bastante menos: menos aminoácidos libres, menos umami.",
      "Falta el trigo. En el shoyu la soja y el trigo van a partes iguales, y el trigo tostado aporta almidón que se convierte en azúcar y alimenta a las levaduras y bacterias lácticas que dan el aroma (notas a alcohol, caramelo y tostado). Sin trigo se parece más al tamari.",
      "El sustrato está al revés: en el shoyu el koji se cultiva sobre la propia soja; en la amino sauce se mezcla koji ya hecho con soja cocida aparte, y las enzimas tienen que migrar.",
      "Falta la fermentación secundaria: en el shoyu, tras la fase enzimática entran levaduras halófilas y lactobacilos que trabajan meses o años. Una amino sauce de seis meses se queda en la fase enzimática.",
      "En la práctica, la amino sauce sale más oscura, más salada y más simple, con umami potente pero poco aroma. Para acercarla: añadir trigo tostado y partido, un treinta por ciento del peso de la soja, y dejarla como mínimo un año."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 25-sep-2026",
    "fecha": "25-sep-2026"
  },
  {
    "id": "misozuke-sin-sake",
    "pregunta": "No tengo sake para la mezcla de miso: ¿con qué lo sustituyo?",
    "respuesta": [
      "Sáltatelo y ya está. Son unos pocos mililitros: el sake aquí aporta un pelín de aroma y ayuda a aflojar la pasta, nada más. Sube algo el mirin y tienes la textura resuelta.",
      "Vino blanco seco, si tienes alguno abierto. Un verdejo, un albariño, cualquier blanco sin madera. Es lo más parecido en función: alcohol suave y acidez.",
      "Un dedo de vermut blanco seco también vale, aunque ahí ya metes botánicos y notarás un fondo herbáceo.",
      "Lo que no se recomienda es poner vino de cocina ni nada de los que venden ya salados, que desequilibran la sal de la receta.",
      "Si la pasta queda muy espesa y cuesta extenderla, aflójala con una cucharadita de agua. El misozuke de pepino es de los que menos dependen del alcohol."
    ],
    "tema": "ingredientes",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "misozuke-que-miso-y-verduras",
    "pregunta": "¿Qué miso y qué verduras sirven para hacer misozuke?",
    "respuesta": [
      "Verduras que van bien: daikon, nabo, zanahoria, pepino, calabacín, apio, colinabo, espárrago blanco, berenjena, col china, rábano rojo, ajos tiernos, remolacha cocida, coliflor escaldada y champiñones. Las duras piden más días; las acuosas, como pepino o calabacín, en un día o dos ya están.",
      "De miso: el blanco, el shiro, es el más dulce y suave, ideal para empezar y para verduras delicadas. El rojo, el aka, es mucho más salado e intenso, mejor para carne, pescado o verduras duras. Y el awase, que es mezcla, es el todoterreno si solo vas a comprar uno.",
      "Compra al menos medio kilo, porque necesitas una capa gruesa que cubra bien la verdura, y si puedes que sea sin pasteurizar, así conserva las enzimas vivas.",
      "Un truco: mezcla el miso con un poco de mirin o sake, una cucharada por cada taza, y queda más manejable para untar."
    ],
    "tema": "ingredientes",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "amazake-es-azucar",
    "pregunta": "¿El dulzor del amazake es lo mismo que el azúcar?",
    "respuesta": [
      "Sí y no. Químicamente es glucosa y maltosa, así que el cuerpo lo procesa como azúcar.",
      "Endulza menos por gramo, así que acabas usando más. Y no es más «suave» que el azúcar de mesa: es sobre todo glucosa, el azúcar que más rápido pasa a la sangre, y el de arroz blanco apenas lleva fibra. No es un alimento libre, es azúcar con contexto.",
      "Todo el dulzor viene del almidón del arroz convertido en glucosa por el koji. Es sabor, no salud."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "umeboshi-ciruela-espanola",
    "pregunta": "¿Se puede hacer umeboshi con ciruelas españolas?",
    "respuesta": [
      "No, no salen igual. El ume japonés no es una ciruela de verdad, está más cerca del albaricoque, y se recoge verde y durísimo, muy ácido. Esa acidez y esa firmeza son las que aguantan los meses en sal sin deshacerse.",
      "Una ciruela española madura, con su azúcar y su carne blanda, se convierte en papilla.",
      "Lo más parecido: albaricoques muy verdes, cogidos antes de tiempo, o ciruelas claudias todavía duras y agrias. Sale algo decente, pero no es umeboshi."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Receta de habas en remojo» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "pasta-seca-o-fresca-vongole",
    "pregunta": "¿Para unos spaghetti alle vongole es mejor la pasta fresca o la seca?",
    "respuesta": [
      "Para spaghetti alle vongole, seca. Sin dudarlo.",
      "**La textura.** Las vongole es un plato de pasta larga que quiere mordida, ese punto al dente firme y elástico que aguanta el calor mientras la saltas en la sartén con el jugo de las almejas. La pasta seca de sémola de trigo duro tiene esa estructura proteica. La fresca al huevo es blanda y se queda lacia.",
      "**El almidón y la emulsión.** La «salsa» se forma ligando el agua de cocción de la pasta (cargada de almidón) con el jugo que sueltan las almejas y el aceite. La seca aguanta el salteado final en la sartén sin romperse ni ablandarse, y el almidón que suelta es justo lo que necesitas para que el líquido se vuelva sedoso y se agarre a los spaghetti.",
      "**La superficie.** La pasta seca extrudida (sobre todo si es de trefilado en bronce, *trafilata al bronzo*) tiene una superficie rugosa y mate que retiene la salsa. La fresca es más lisa y resbaladiza.",
      "**La tradición.** En Nápoles y toda la costa tirrena nadie hace vongole con pasta fresca. La pasta fresca al huevo es del norte (Emilia-Romaña) y va con ragú, mantequilla, salsas ricas.",
      "Busca una marca con trefilado en bronce y secado lento a baja temperatura: Gerardo di Nola, Faella, Garofalo (la Gran Pala), Rummo o Pastificio dei Campi. Cuécela un minuto menos de lo que diga el paquete porque vas a terminar la cocción en la sartén con el jugo de las vongole."
    ],
    "tema": "ingredientes",
    "recetas": [
      "spaghetti-alle-vongole"
    ],
    "fuente": "«Pasta fresca o seca para spaghetti con vongole» · 22-jun-2026",
    "fecha": "22-jun-2026"
  },
  {
    "id": "mejillon-bouchot",
    "pregunta": "¿Qué son los mejillones bouchot, tan pequeños y tan llenos, y dónde se encuentran?",
    "respuesta": [
      "**Bouchot no es una especie ni un sitio, es un método de cultivo** francés: el mejillón se cultiva en postes de madera («bouchots») en zonas intermareales de la costa atlántica y del Canal (ETG «Moules de bouchot»). La zona más famosa es la bahía del Mont-Saint-Michel, con DOP propia. Como pasa parte del día fuera del agua, crece despacio y sale sin arenilla, más pequeño que el mejillón común pero con un interior carnoso amarillo anaranjado.",
      "El cultivo usa **cuerda y red a la vez**: la semilla se recoge en cuerdas en el mar, en junio se enrolla en espiral alrededor de las estacas y se protege con redes. Son fases del mismo bouchot, no dos mejillones distintos.",
      "**Temporada:** aproximadamente de junio a febrero; de marzo a junio no hay. Mejor momento: de julio en adelante.",
      "Distinto es el **mejillón de cuerda/batea gallego**, más grande y de sabor distinto.",
      "**Comprarlos:** en una pescadería buena por encargo; pide la etiqueta DOP «Moules de Bouchot de la Baie du Mont-Saint-Michel». También en tiendas online de marisco.",
      "**Reconocerlos:** más pequeños que el gallego, concha fina y oscura, y al abrirlos la carne es naranja intenso y rellena hasta el borde."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Identificar mejillones pequeños y carnudos de Madrid» · 20-jun-2026",
    "fecha": "20-jun-2026"
  },
  {
    "id": "galeras-vacias",
    "pregunta": "¿Por qué al cocer las galeras salen vacías, sin carne y llenas de agua?",
    "respuesta": [
      "Dos causas probables, y seguramente las dos a la vez:",
      "1. **Temporada.** Las galeras están buenas en los meses fríos, de otoño a primavera. En septiembre es fácil pillarlas recién mudadas: el caparazón nuevo es más grande y la carne todavía no lo ha llenado. El hueco lo ocupa agua.",
      "2. **Frescura.** La galera tiene enzimas muy potentes que empiezan a deshacer el músculo poco después de morir. Si no estaban vivas o recién sacadas del agua, la carne se reblandece y casi se licúa al cocerlas.",
      "Elige las que pesen para su tamaño y presiona el vientre, que debe estar firme, no blando ni hueco. En invierno busca las hembras con coral, que son las más llenas."
    ],
    "tema": "ingredientes",
    "recetas": [
      "galeras-cocidas"
    ],
    "fuente": "«Zaru soba con calamares casera» · 15-sep-2026",
    "fecha": "15-sep-2026"
  },
  {
    "id": "chanquete-chino-que-es",
    "pregunta": "¿Qué pez es el «chanquete chino» o «pez plata» y cómo se distingue?",
    "respuesta": [
      "Es un pez de agua dulce de Asia oriental, de 4 a 6 cm; nombre científico *Neosalanx tangkahkeii*, de los salángidos (emparentados con los eperlanos). El chanquete auténtico es un góbido marino. «Pez plata» viene del nombre chino 银鱼. En Italia lo llaman «pesce ghiaccio»; en España «pez hielo» es otro pez, antártico.",
      "Se comercializa como «chanquete chino»; llamarlo «chanquete» a secas induce a error.",
      "**Cómo comprobarlo:** si es congelado, casi seguro es el chino. En el pescado fresco o congelado sin preparar, la etiqueta debe llevar el nombre científico. En crudo: el chino es blanquecino y translúcido; el alevín de boquerón tiene ojos grandes y franja plateada; el chanquete auténtico es casi transparente y rosado. Frito, distinguirlos es casi imposible.",
      "**Dónde comprarlo:** se importa congelado; supermercados asiáticos o distribuidores de hostelería. Formatos: caja de 250 g al natural o bolsa de 500 g ya enharinada."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Riesgo de los alimentos fritos versus cigarrillos» · 11-sep-2026",
    "fecha": "11-sep-2026"
  },
  {
    "id": "brisket-o-falda-salt-beef",
    "pregunta": "¿El salt beef se hace con brisket o con falda?",
    "respuesta": [
      "**Brisket es pecho, no falda.** Es el pectoral, entre las patas delanteras: muy rico en colágeno con una capa de grasa gorda encima; por eso aguanta 4 horas de cocción y sale gelatinoso.",
      "**La falda es la pared abdominal**: más fina y fibrosa, con vetas de grasa entreveradas. Curada y cocida 4 horas queda hecha hilachas.",
      "En el despiece español es el «pecho», aunque muchas carnicerías venden esa zona baja del cuarto delantero junto con la «falda» o la «aleta». La pastrami de Katz's sí se hace con navel (punta de la falda). En Reino Unido el salt beef se hace con brisket o con silverside (contra).",
      "**Cómo pedirlo:** «el pecho entero, el pectoral de entre las patas delanteras, con su capa de grasa sin quitar, deshuesado»: una pieza plana y ancha con una capa blanca de grasa de un dedo por una cara.",
      "**No lo hagas con ternera** joven: en un curado de siete días queda sosa. Pide añojo o vaca, cuanto más grasa mejor."
    ],
    "tema": "ingredientes",
    "recetas": [
      "salt-beef-brick-lane"
    ],
    "fuente": "«Cocina» · 28-ago-2026",
    "fecha": "28-ago-2026"
  },
  {
    "id": "agua-de-lurdes",
    "pregunta": "¿Qué es el «agua de Lourdes» que se usa en la brasa del pescado y qué proporciones lleva?",
    "respuesta": [
      "Es un aderezo acuoso que se echa sobre el pescado mientras se asa: **hidrata** para que no se reseque y **aporta acidez**, y al final el agua se emulsiona con los jugos gelatinosos formando una salsa. Es típico de las parrillas vascas y funciona en rodaballo y besugo, que tienen mucho colágeno.",
      "La receta exacta no se ha publicado: lo que circula son reconstrucciones. Hay dos escuelas:",
      "**1. Emulsión con aceite:** 125 ml de aceite de girasol, 50 ml de zumo de limón, 50 ml de vinagre de sidra y 50 ml de vino blanco seco, un par de dientes de ajo (sin germen) y sal; triturado. Girasol y no oliva, para no enmascarar el pescado.",
      "**2. Purista acuosa, sin aceite:** vinagre, ajo picado, limón y agua de mar envasada apta para consumo (o una salmuera de 35 g de sal por litro); un líquido ácido para ligar en la bandeja los jugos del pescado, como un pil-pil. El refrito de aceite y ajos es un paso aparte.",
      "Con el ácido, poco a poco: en una lubina fina te la puedes cargar; rodaballo y besugo aguantan más."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Lista de compra para fin de semana en el campo» · 2-jul-2026",
    "fecha": "2-jul-2026"
  },
  {
    "id": "sustituto-queso-de-cabra-relleno",
    "pregunta": "¿Con qué se sustituye el rulo de cabra en un relleno de espinacas y tomate seco?",
    "respuesta": [
      "- **Queso de oveja curado o semicurado** (manchego), rallado o en daditos: potente, aunque funde menos.",
      "- **Mozzarella o burrata:** más suave y fundente; escúrrela bien.",
      "- **Feta:** salada y desmenuzable; reduce o quita la sal del relleno.",
      "- **Ricotta o requesón** con un poco de parmesano rallado.",
      "Feta para seguir en clave mediterránea con punto salino; mozzarella si lo prefieres más suave."
    ],
    "tema": "ingredientes",
    "recetas": [
      "picantones-rellenos"
    ],
    "fuente": "«Lechuza cósmica» · 3-jun-2026",
    "fecha": "3-jun-2026"
  },
  {
    "id": "buri-mujol",
    "pregunta": "¿Qué pescado es el «buri» de Marruecos y cómo se llama en español?",
    "respuesta": [
      "بوري (bouri) es el **mújol**, *Mugil cephalus*; en francés, *mulet*. En español: mújol, llisa o lisa (Levante y Cataluña), albur (Andalucía), corcón, cabezudo o pardete.",
      "Falso amigo: en japonés **buri** (鰤) es la seriola, *Seriola quinqueradiata*, otro pez.",
      "El mújol que entra en desembocaduras y aguas salobres puede saber a fango; **el de mar abierto es excelente**: carne blanca, firme, con bastante grasa, aguanta la brasa entero; en Marruecos se hace al horno con chermoula, tomate y aceitunas.",
      "**Sus huevas son la botarga**: se salan, se prensan y se secan, y se rallan sobre pasta o se cortan en láminas finísimas."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Cajón desastre» · 20-ago-2026",
    "fecha": "20-ago-2026"
  },
  {
    "id": "oyakodon-lleva-cebolla",
    "pregunta": "¿El oyakodon lleva cebolla?",
    "respuesta": [
      "«No lleva cebolla» así de tajante no se sostiene. Oyakodon (親子丼) significa «tazón de padre e hijo»: el *oya* es el pollo y el *ko* el huevo. La cebolla no forma parte del alma conceptual del plato, y de ahí viene la idea purista.",
      "«Cebolla» en japonés no es una sola cosa: **tamanegi** (玉ねぎ), la cebolla bulbo común, y **naganegi** (長ねぎ), la cebolleta/puerro japonés, más fina y aromática.",
      "La versión purista, la de restaurantes especializados en pollo en Tokio (el caso clásico es Tamahide, en Ningyōchō, al que se atribuye haber inventado el plato hacia 1891), tiende a prescindir del tamanegi: la cebolla común suelta mucho dulzor y agua y enmascara el pollo bueno y el dashi. Suelen rematar con mitsuba y a veces algo de naganegi.",
      "El oyakodon que come la gente normal en Japón, en casa y en la mayoría de las cadenas, **sí lleva tamanegi**: aporta dulzor natural (ahorra azúcar), da volumen y cuerpo y suaviza el conjunto.",
      "Ambas son oyakodon legítimo. Para el estilo más fiel al original, quita el tamanegi y usa solo pollo, huevo, un buen dashi y mitsuba al final."
    ],
    "tema": "ingredientes",
    "recetas": [
      "oyakodon"
    ],
    "fuente": "«Oyakodon y la cebolla: mito o realidad» · 19-jun-2026",
    "fecha": "19-jun-2026"
  },
  {
    "id": "arroz-redondo-espanol-para-arroz-japones",
    "pregunta": "¿Sirve un arroz redondo español (tipo La Fallera) para hacer arroz japonés?",
    "respuesta": [
      "Sí, va bien para el día a día. El arroz redondo de La Fallera es arroz **japónica de grano corto-medio**, la misma familia botánica que el arroz japonés (Koshihikari y compañía). No es como echar mano de un basmati o un grano largo.",
      "El «pero» está en para qué lo han diseñado: está pensado para paella, donde el objetivo es que quede **suelto**. El arroz japonés busca lo contrario, algo pegajoso y con brillo. Te saldrá un gohan un pelín menos pegajoso, menos glaseado y menos dulzón. Cumple de sobra con huevo, un donburi casero o de guarnición. Para sushi no.",
      "**Lávalo bien**, hasta que el agua salga casi transparente. **Ratio de agua** sobre 1:1,2 en volumen (un vaso de arroz, 1,2 de agua), tras lavarlo y escurrirlo. **Reposo tapado** 10 min tras cocer, sin destapar. Nada de sal ni aceite en el agua.",
      "Para dar el salto, busca Koshihikari o un arroz japónica de tienda asiática; la diferencia en pegajosidad y brillo se nota."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Arroz de La Fallera para cocina japonesa» · 7-jun-2026",
    "fecha": "7-jun-2026"
  },
  {
    "id": "tofu-a-la-plancha",
    "pregunta": "¿Se puede hacer el agedashi tofu a la plancha? ¿Qué tofu sirve?",
    "respuesta": [
      "A la plancha ya no es agedashi (el *age* es literalmente «frito») sino un **tofu steak** (豆腐ステーキ), un plato de izakaya que se sirve con el mismo tsuyu, daikon y jengibre.",
      "**El tofu sedoso queda descartado.** En plancha se deshace en cuanto intentas girarlo y suelta tanta agua que hierve en vez de dorarse. Necesitas momen (firme) y prensado de verdad, con peso.",
      "**El tsuyu tiene que espesarse.** Sin costra de fritura, un caldo suelto solo empapa la losa. Ligado con fécula (*ankake*) se agarra a la superficie.",
      "**No hay crujiente, hay costra.** La fritura envuelve los seis lados a la vez; la plancha solo trabaja dos caras. Si quieres acercarte más sin freidora: freidora de aire a 200 °C, 12 minutos con volteo a mitad, con tofu firme (momen) bien prensado y la fécula bien fina (se queda a un 70 % del original).",
      "**Tofu chino tradicional** (coagulado con cloruro y sulfato cálcico, E-509 y E-516): más denso y poroso que el firme japonés; aguanta la plancha y absorbe la salsa, con sabor a soja más marcado. Prensado de 25-30 minutos con unos 500 g basta (ya viene escurrido). **Escáldalo antes**: 2 minutos en agua hirviendo con una cucharada de sal, escurrir y prensar; quita el regusto a líquido de conservación y se raja menos al cortarlo. Es perfecto para plancha; para un agedashi clásico, mejor tofu japonés."
    ],
    "tema": "ingredientes",
    "recetas": [
      "tofu-steak-tsuyu-ankake",
      "agedashi-tofu"
    ],
    "fuente": "«Receta agedashi tofu casero» · 26-ago-2026",
    "fecha": "26-ago-2026"
  },
  {
    "id": "dashi-en-polvo-proporcion",
    "pregunta": "¿Cuánto dashi en polvo se pone por agua?",
    "respuesta": [
      "Las proporciones varían por marca, pero como regla, 1 g de dashi en polvo por cada 100 ml de agua caliente (un cuarto de cucharadita escaso).",
      "Revisa el bote: marcas como Hondashi suelen indicar 1 cucharadita (~3 g) por cada 300 ml de agua. El dashi en polvo ya lleva sal: si el tsuyu queda salado, reduce el dashi o la soja."
    ],
    "tema": "ingredientes",
    "recetas": [
      "tsuyu-zaru-soba"
    ],
    "fuente": "«Salsa tsuyu para zaru soba» · 13-may-2026",
    "fecha": "13-may-2026"
  },
  {
    "id": "sustituir-higos-burrata",
    "pregunta": "¿Con qué fruta se pueden sustituir los higos en una burrata con almendras y miel?",
    "respuesta": [
      "El higo aporta dulzor meloso, textura blanda y jugosa, el crujido leve de las semillas y un fondo algo terroso.",
      "**Las que más se acercan:** **caqui** (en otoño, la mejor apuesta; el tradicional muy maduro tiene textura casi de mermelada; el Persimon, firme, mejor en láminas finas o asado; baja la miel); **higos secos** rehidratados 20–30 minutos en agua caliente, té negro u oporto/PX, en cuartos; **dátiles Medjool**, pocos y troceados, compensados con acidez.",
      "**Con más contraste:** uva asada (200 °C unos 15 minutos con aceite, sal y romero o tomillo); pera conferencia o ercolina a la plancha o asada con pimienta negra; granada (mejor como complemento, caqui con granada queda redondo); membrillo en dados pequeños (prescinde casi de la miel); manzana ácida asada o en láminas finas; chirimoya (riesgo de que quede todo blando).",
      "**Para que no empalague:** si la fruta es más azucarada, reduce la miel y mete un contrapunto: unas gotas de vinagre de Jerez o de limón, sal en escamas, pimienta recién molida u hojas amargas (rúcula, radicchio). Tostar las almendras con una pizca de sal también equilibra."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Burrata con almendras y miel» · 25-oct-2026",
    "fecha": "25-oct-2026"
  },
  {
    "id": "brotes-de-bambu-snack",
    "pregunta": "¿Cómo se usan los brotes de bambú pelados a mano que se venden como snack chino?",
    "respuesta": [
      "Son 手剥笋 (shǒu bō sǔn), brotes de bambú «pelados a mano», un snack de Zhejiang. **Ya están cocidos y sazonados, se comen directamente del paquete.** Textura crujiente-fibrosa, salado con un puntito picante.",
      "**Como ingrediente van al final.** Ya están hechos y llevan sal de sobra, así que si los cueces se ablandan, y si sazonas normal el plato queda salado. 30 segundos de sartén como mucho, o en frío.",
      "Ideas: como menma en ramen (no son menma auténtico, que es bambú fermentado, pero cumplen); en dados al final de un arroz frito; en ensalada fría china con aceite de sésamo, vinagre negro de Chinkiang, ajo rallado, aceite de chile y cilantro; en un salteado rápido con pollo y guindilla seca; picados sobre un congee o huevos revueltos.",
      "Los trozos gruesos de la base son fibrosos: córtalos a lo largo siguiendo la fibra. Una vez abierta la bolsa, a la nevera en un táper y consúmelos en cuatro o cinco días."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Cajón desastre» · 20-ago-2026",
    "fecha": "20-ago-2026"
  },
  {
    "id": "agua-para-el-te",
    "pregunta": "¿Merece la pena usar agua embotellada para el té?",
    "respuesta": [
      "El té necesita **agua blanda y poco mineralizada**. El calcio y el magnesio en exceso apagan el aroma, enturbian la infusión y dejan una película en la superficie de la taza. Donde el agua del grifo es blanda (por ejemplo Madrid, que viene de embalses de granito de la sierra) no suele merecer la pena; donde es muy dura (Barcelona y buena parte del litoral mediterráneo) el agua embotellada sí cambia el resultado.",
      "**El cloro** se nota en tés delicados. Soluciones: jarra con filtro de carbón (quita el cloro y casi no toca los minerales); dejar el agua reposar unas horas en una jarra abierta; o hervirla unos minutos con la tapa abierta. Si tu red usa cloraminas, ni el reposo ni el hervido las quitan: usa filtro de carbón.",
      "Si compras embotellada, mira el **residuo seco** y elige una de **mineralización muy débil**, por debajo de unos 50 mg/L: muchas embotelladas tienen más minerales que un buen grifo.",
      "**No uses** agua destilada ni de ósmosis pura: un mínimo de minerales hace falta para que el té tenga cuerpo y sabor.",
      "Agua recién hervida, siempre fresca: no recalientes la misma agua varias veces. Y si la fontanería del edificio es antigua, el agua puede coger sabor a tubería; ahí el filtro ayuda.",
      "Prueba: haz el mismo té con agua del grifo filtrada y con una embotellada de mineralización muy débil, a la vez. Si no notas diferencia, no gastes en botellas."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Tés de calidad online» · 24-nov-2026",
    "fecha": "24-nov-2026"
  },
  {
    "id": "cafeina-oolong-embotellado",
    "pregunta": "¿Los tés oolong embotellados llevan cafeína?",
    "respuesta": [
      "Sí. Son té de verdad (oolong), no infusiones de hierbas, así que llevan cafeína: según la marca, del orden de una taza de té o de un café flojo por botella. Mira la etiqueta, porque varía según la marca y el país. Las versiones con jazmín también llevan cafeína: el jazmín solo aromatiza la hoja.",
      "La cafeína tiene una vida media de unas 5-6 horas (en algunas personas hasta 8-9)."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Contenido de cafeína en tés oolong» · 26-ago-2026",
    "fecha": "26-ago-2026"
  },
  {
    "id": "vermut-blanco-y-rojo",
    "pregunta": "¿La única diferencia entre el vermut blanco y el rojo es el caramelo?",
    "respuesta": [
      "**Lo cierto:** el vermut rojo no lleva vino tinto. Casi todos los vermuts, blancos y rojos, parten de vino blanco neutro. El color rojo/caoba viene de caramelo (azúcar quemado o mosto cocido, según el productor).",
      "Si comparas un **rojo (rosso/dulce)** con un **blanco dulce** (bianco), ambos tienen niveles de azúcar parecidos (130-150 g/l) y la diferencia principal es el caramelo, pero no solo el color: el caramelo aporta notas tostadas, amargas, de regaliz y fruta cocida. Además los rojos tiran más a especias cálidas (canela, clavo, vainilla, quina) y los biancos a flores y cítricos.",
      "Si comparas un **rojo** con un **blanco seco** (dry, tipo Noilly Prat), la diferencia es mucho mayor: el seco tiene poquísimo azúcar (menos de 50 g/l, a veces 30) y un perfil botánico distinto, más herbáceo y punzante.",
      "En España, el «vermut blanco» de bar casi siempre es el estilo bianco dulce: rojo ≈ blanco dulce + caramelo + retoque de especias."
    ],
    "tema": "ingredientes",
    "recetas": [],
    "fuente": "«Diferencia entre vermut blanco y rojo» · 9-jul-2026",
    "fecha": "9-jul-2026"
  },
  {
    "id": "chile-grueso-y-fino",
    "pregunta": "¿Por qué algunos nam tok y larb llevan dos chiles secos, uno grueso y otro muy fino?",
    "respuesta": [
      "Es habitual y cada uno cumple una función. El grueso, en copos con semillas, da el sabor tostado y golpes de picante: unos bocados pican más que otros, y se ven los trocitos en el plato. El fino, casi en polvo, se disuelve en el aliño, lo tiñe de rojo, reparte el picante por igual y se pega a la carne.",
      "Cómo tener los dos sin comprar nada especial: tuesta tu chile, deja la mitad gruesa, del mortero, y muele la otra mitad muy fina en un molinillo de café o de especias, hasta que quede como harina. Del mismo chile salen los dos.",
      "Si quieres comprar el fino hecho: en tienda tailandesa, พริกป่นละเอียด (prik pon la-iat), «chile molido fino»; o cayena molida pura, comprobando que en los ingredientes ponga solo «cayena» o «chile», no «chili powder» mezclado con comino y ajo.",
      "Proporción orientativa para un nam tok de 2: ½ cucharadita del grueso y ½ del fino. Sube el fino si lo quieres más picante y más rojo, y el grueso si lo quieres más tostado.",
      "Si el segundo polvo es beige o marrón claro, no es chile: es khao khua (arroz tostado molido) molido fino. Si es blanco y cristalino, suele ser glutamato o un sazonador en polvo."
    ],
    "tema": "sabor",
    "recetas": [
      "prik-pon",
      "khao-khua",
      "nam-tok-jugoso-neng"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "pla-ra-gamba-seca-salsa-pescado",
    "pregunta": "¿Qué diferencia hay en un plato tailandés entre usar salsa de pescado, pla ra o gamba seca?",
    "respuesta": [
      "Hacen trabajos distintos en el plato.",
      "Salsa de pescado: es la sal del plato. Es líquida, se disuelve en el aliño y no se nota como sabor propio: sazona todo por igual y aporta un umami limpio. Es la base.",
      "Pla ra: también va en el aliño, pero es sal más profundidad. Al ser pescado fermentado entero con arroz tostado, tiene un sabor oscuro, terroso, casi de queso curado. Tiñe el plato entero y lo hace más pesado, más rústico y más largo en boca. Por eso en el tum Lao se reduce la salsa de pescado y casi se quita el azúcar: el pla ra ya ocupa ese espacio.",
      "Gamba seca: no es un condimento, es un ingrediente sólido. Se machaca poco, así que queda en trocitos: da textura (algo correoso y que cruje un poco) y bocados puntuales de sabor marino tostado y dulzón. Va con cacahuete y azúcar de palma en el som tum Thai, el de Bangkok, más dulce, más luminoso y más «ensalada».",
      "En resumen: con pla ra, el plato es más profundo, salado y funky, todo uniforme (estilo Isan y Laos); con gamba seca, más limpio, dulce y ácido, con texturas y golpes de sabor (estilo Bangkok). Término medio: gamba seca en el mortero, la salsa de pescado normal y solo 5 ml de pla ra en el aliño.",
      "En un nam tok (carne aliñada, sin mortero) la gamba seca no pega: la elección real es salsa de pescado sola (más limpio) o salsa de pescado con pla ra (más Isan).",
      "Usa pla ra de bote cocido o pasteurizado, o hiérvelo con un poco de agua antes de añadirlo al aliño: el pla ra casero o sin cocer de pescado de río puede transmitir la duela hepática."
    ],
    "tema": "sabor",
    "recetas": [
      "som-tum",
      "nam-tok-magret",
      "larb-nam-tok-pla-ra"
    ],
    "fuente": "«Thailandia» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "curry-verde-que-no-lleva",
    "pregunta": "¿Lleva tamarindo, pasta de gambas (kapi) o lima encurtida el curry verde tailandés?",
    "respuesta": [
      "Son justo las tres que no van: tamarindo, kapi y lima encurtida pertenecen a otras familias de la cocina tailandesa.",
      "Tamarindo: fuera. El verde no es un curry ácido. Su eje es dulce-salado-picante con el aroma de la albahaca y la hoja de lima. El tamarindo es de los curries agrios (gaeng som), del massaman y del pad thai. Además te oscurece la salsa: pierdes el verde pálido.",
      "Pasta de gambas: ya va dentro. El kapi es ingrediente de la propia pasta de curry verde (Maesri, Mae Ploy, Aroy-D). Añadir más deja un fondo fermentado pesado que tapa la frescura. Excepción: si tu pasta es de las versiones occidentales sin kapi (Thai Kitchen y similares), media cucharadita disuelta en la leche de coco sí tiene sentido; mira la etiqueta.",
      "Lima encurtida: tampoco. Es manao dong, y su sitio son las sopas tipo tom saap, el pescado al vapor y alguna bebida. Aporta salado-amargo, no acidez limpia, y choca con el dulzor del coco. El cítrico del verde viene de la hoja de lima kaffir, en aroma, no en acidez.",
      "Tampoco pongas: cebolla, ajo o jengibre extra (ya van en la pasta), zanahoria, curry en polvo, nata, ni calabacín de relleno. Albahaca: tailandesa (horapha); si solo tienes genovesa, el resultado se aleja bastante: mejor poca o ninguna.",
      "Si los tienes en casa: el tamarindo sirve para un massaman o un pad thai, el kapi para un nam prik kapi o un khao kluk kapi, y la lima encurtida para una tom saap."
    ],
    "tema": "sabor",
    "recetas": [
      "curry-verde-tailandes"
    ],
    "fuente": "«Cocina» · 20-oct-2026",
    "fecha": "20-oct-2026"
  },
  {
    "id": "amino-sauce-hierbas-aromaticas",
    "pregunta": "¿Se puede hacer una amino sauce con hierbas aromáticas como albahaca, salvia o romero?",
    "respuesta": [
      "Las aromáticas no sirven como base, porque no tienen proteína ni almidón que las enzimas puedan romper. La salsa la hace el garbanzo o el cacahuete; la albahaca, la salvia o el romero serían solo aroma.",
      "Como aromatizante sí funcionan, pero con dos cautelas. La primera, que son meses de fermentación y una hoja fresca metida en el bote se degrada, pierde todo el aroma y puede aportar humedad y bichos no deseados. Lo que aguanta son las leñosas y resinosas: romero, tomillo, salvia, y mejor secas que frescas. La albahaca es la peor candidata, es delicadísima y se convierte en nada.",
      "La segunda: el aroma del romero o la salvia es muy dominante y tiende a tapar el umami.",
      "Hay una forma mucho mejor: infusionar la salsa ya terminada. Cuelas, calientas suavemente con la hierba dentro, la dejas reposar y la retiras. Controlas la intensidad y, si no gusta, no has perdido seis meses de fermentación."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 21-sep-2026",
    "fecha": "21-sep-2026"
  },
  {
    "id": "amino-sauce-mezclar-bases",
    "pregunta": "¿Se pueden mezclar varias bases en una amino sauce? ¿En qué proporción?",
    "respuesta": [
      "Sí. La «base» es el total de materia prima sobre la que trabajan las enzimas, y da igual que sea un ingrediente o tres. Con 200 g de koji y 200 g de base, esos 200 g pueden ser 200 de garbanzo, o 140 de garbanzo más 60 de trigo tostado.",
      "Proteína más cereal (el principio del shoyu: el cereal aporta azúcar que alimenta la fermentación secundaria y da aroma): soja + trigo tostado, garbanzo + trigo tostado, lenteja + cebada, alubia + arroz integral, guisante + avena, garbanzo + pan duro.",
      "Proteína más seta seca (la seta aporta guanilato, que multiplica el umami del glutamato): garbanzo + shiitake seco, lenteja + boletus seco, soja + shiitake.",
      "Legumbre más fruto seco: garbanzo + almendra, alubia blanca + cacahuete, lenteja + semilla de girasol, soja + sésamo tostado.",
      "Proporciones: la dominante al 70 u 80 % y la secundaria al 20 o 30 %. La seta seca es la excepción: con un 10 % basta, y se hidrata antes. El koji siempre a partes iguales con el total de bases.",
      "El peso se mide cocido y escurrido para todo lo que se cuece; la seta seca hidratada también va por su peso hidratado. Si mezclas sin unificar el estado, se descuadra la sal.",
      "Lo que no conviene: más de tres ingredientes, porque se convierte en barro indistinguible; fruta con legumbre, que tienen plazos incompatibles; y nada de origen animal (carne, pescado, marisco, queso, huevo) en una amino sauce vegetal que fermenta a temperatura ambiente."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "amino-sauce-aditivos-umami",
    "pregunta": "¿Qué otros ingredientes aportan umami o aroma a una amino sauce y en qué cantidad?",
    "respuesta": [
      "Glutamato: kombu (con moderación, por el yodo), wakame, nori, dulse, alga codium, tomate seco, levadura nutricional, cebolla seca, ajo seco.",
      "Guanilato (sinergia con el glutamato): shiitake seco, boletus seco, champiñón deshidratado, trompeta negra seca, colmenilla seca, seta de cardo seca. El shiitake es el más potente.",
      "Los potenciadores de origen animal (katsuobushi, niboshi, gamba seca, calamar seco, anchoa, jamón, cecina, corteza de queso) no van dentro de una amino sauce vegetal que fermenta meses a temperatura ambiente. Si quieres su sabor, infusiona el katsuobushi al final sobre la salsa ya colada y retíralo.",
      "Aroma tostado y azúcares: trigo tostado, cebada tostada, pan tostado, cáscara de cebolla, cebolla caramelizada, azúcar moreno o panela (muy poco), malta.",
      "Especias: pimienta negra en grano, enebro, clavo, anís estrellado, canela en rama, cardamomo, guindilla seca, pimentón, chile seco tipo ancho o chipotle, laurel, piel de cítrico seca, regaliz en palo.",
      "Fermentados como arranque: un poco de miso, de salsa de soja sin pasteurizar o de amino sauce de una tanda anterior.",
      "Proporciones: algas y setas secas entre el 5 y el 10 %. Tomate seco hasta el 10 %. Especias muy poco, un 1 o 2 % como mucho. Azúcares, menos del 2 %.",
      "No tiene sentido meter glutamato monosódico en polvo: es exactamente lo que se fabrica con la fermentación."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "amino-sauce-muy-salada",
    "pregunta": "¿No queda demasiado salada una amino sauce con un 10 % de sal?",
    "respuesta": [
      "No. Esa salsa no se come a cucharadas: es un condimento concentrado, en la misma liga que la salsa de soja o el miso, que también rondan ese porcentaje de sal o más. Se usa a gotas o a cucharaditas para rematar un plato, aliñar o dar fondo a un guiso.",
      "Además, durante la fermentación el koji va transformando la proteína en glutamato, y ese umami disimula la percepción de sal: sabe más sabrosa que salada.",
      "El 10 % no es por sabor, es de seguridad. No se toca a la baja; si acaso, se usa menos cantidad al final en el plato."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Testing connection» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "amino-sauce-solido-sobrante",
    "pregunta": "¿Qué se hace con la pasta que queda al colar una amino sauce?",
    "respuesta": [
      "El sólido que queda no se tira. Después de prensar, esa pasta es básicamente un miso rústico. Riquísima en guisos, adobos y sofritos.",
      "Si la base es grasa (cacahuete, pipas), al colar la grasa sube arriba y se retira con una cuchara o se incorpora removiendo."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "yemas-curadas-dashi-en-polvo",
    "pregunta": "¿Se puede suavizar la marinada de las yemas curadas con dashi en polvo?",
    "respuesta": [
      "Sí. Un gramo de dashi en polvo por cada ochenta o cien mililitros de líquido es la proporción normal. Si se añade directamente a la marinada sin disolver, no se introduce agua y no se acorta su vida.",
      "Para rebajar el punto salado: disolver un gramo de dashi en polvo en unos sesenta mililitros de agua y añadirlo. El agua tiene que estar fría: todo el curado se hace a temperatura de nevera. Rebajada así, la marinada ya no conserva igual: úsala en dos o tres días, siempre en nevera, y para una sola tanda.",
      "Mira la etiqueta: la mayoría de dashi en polvo ya lleva sal. Prueba antes, porque entre la soja y el dashi te puedes pasar de salado y la yema quedaría demasiado apretada.",
      "Si rebajas la marinada un treinta por ciento con agua o dashi, quizá se quede corto de sabor a cuatro horas: se puede estirar a cinco o seis, que al tener menos sal la yema aguanta cremosa más tiempo.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "sabor",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 22-sep-2026",
    "fecha": "22-sep-2026"
  },
  {
    "id": "yemas-curadas-acompanamientos",
    "pregunta": "¿Con qué se pueden acompañar las yemas curadas en soja?",
    "respuesta": [
      "Lo clásico japonés: arroz blanco caliente, ramen, donburi, udon templado y tamago kake gohan.",
      "Con pasta: espaguetis con mantequilla y pimienta, una carbonara donde la yema curada sustituye a la fresca, o rallada por encima como bottarga si quedó firme. En tostada, con un poco de mantequilla o shoyu koji debajo y sal en escamas.",
      "Con verdura y proteína: espárragos a la plancha, patata asada, setas salteadas, tartar de carne o de atún, carpaccio, aguacate, tofu frío, pimientos rojos asados (templados, nunca fríos de nevera), fabes.",
      "Criterio: la yema pide algo con dulzor o con amargor, porque ella aporta grasa y sal. Calabaza, cebolla, boniato y zanahoria por el lado dulce; endibia, escarola, brócoli tostado y alcachofa por el amargo. Las verduras neutras y acuosas, como el calabacín cocido, se quedan cortas. No mezclarla con cosas ya muy potentes, como un cabrales fuerte o una fabada completa: ahí la yema se pierde.",
      "Si la acompañas con tartar o carpaccio de pescado, el pescado tiene que haber estado congelado antes a −20 °C al menos 5 días (AESAN, anisakis). Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "sabor",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 23-sep-2026",
    "fecha": "23-sep-2026"
  },
  {
    "id": "misozuke-sabe-salado",
    "pregunta": "¿Es normal que el misozuke de pepino sepa salado?",
    "respuesta": [
      "Un poco saladito es justo como tiene que saber. El tsukemono no es un plato en sí, es un acompañamiento: va en pequeñas cantidades al lado del arroz blanco, y por eso tiene que ir sobrado de sal. Con el arroz de por medio, se equilibra.",
      "Si lo pruebas solo, a bocado limpio, siempre te va a parecer salado. Pruébalo como se come: un poco de arroz, un trocito de pepino. Ahí verás si está en su punto o no.",
      "El crujiente es la parte difícil: la sal te puede sobrar y lo arreglas con la proporción la próxima vez, pero si se pasa de tiempo y quedan blandos, ya no hay vuelta atrás."
    ],
    "tema": "sabor",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 2-oct-2026",
    "fecha": "2-oct-2026"
  },
  {
    "id": "mejillones-escabeche-casero-vs-lata",
    "pregunta": "¿Por qué unos mejillones en escabeche caseros no igualan a una buena lata, y cómo acercarse?",
    "respuesta": [
      "Por dos cosas que en casa no tienes. Una, la materia prima: las conserveras se quedan con la mejor talla del mejor momento de la ría, y eso no llega al mercado. Y dos, la esterilización industrial, que cuece el mejillón dentro del bote ya cerrado y hace que el escabeche penetre de una manera que en abierto no ocurre.",
      "La conserva no es una versión peor de lo fresco, es otra cosa. El escabeche de mejillón es un producto que mejora con el tiempo y con el calor del esterilizado.",
      "Lo que ayuda mucho: no pasarse cociendo el mejillón, apenas hasta que abra, y luego dejarlo en el escabeche, siempre en la nevera, uno o dos días para que coja sabor, y comerlo dentro de los 3 o 4 días (USDA, comida cocinada). El reposo largo solo es posible en la conserva esterilizada industrial; en casa no lo imites esterilizando botes al baño maría. Busca mejillón de otoño o invierno, que es cuando está más gordo y sabroso.",
      "Un productor pequeño sí puede dar la buena talla, porque no la manda entera a la conservera; compra siempre mejillón con su etiqueta sanitaria de centro de depuración o expedición. A cambio, el casero gana en receta: el escabeche a tu gusto, más o menos ácido, más pimentón, más laurel."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Asando calabazas de cacahuete» · 30-sep-2026",
    "fecha": "30-sep-2026"
  },
  {
    "id": "berberechos-sin-vino",
    "pregunta": "¿Merece la pena comprar un vino barato solo para los berberechos al vapor? ¿Y el limón enmascara?",
    "respuesta": [
      "No compres una botella para esto. Un vino de cartón aporta poco: suele ser plano y de poca acidez, y puede dejar notas raras que con el marisco no pegan.",
      "**Sin vino el plato funciona perfectamente.** El berberecho ya suelta su propio jugo de mar, que es lo que de verdad hace la salsa. Pones el ajo, el laurel, los berberechos, tapas, y se abren igual en su agua.",
      "**No eches el limón durante la cocción.** El ácido cuece un poco la carne y enmascara ese sabor yodado tan fino del berberecho. Lo que sí funciona es un golpe de limón al final, fuera del fuego, o una cuña al lado.",
      "Para sustituir el vino, de mejor a peor: nada, un chorrito de limón al final, o una pizca de fino o manzanilla (abierta aguanta pocos días en la nevera; un amontillado aguanta bastante más)."
    ],
    "tema": "sabor",
    "recetas": [
      "berberechos-al-vapor"
    ],
    "fuente": "«Berberechos al vapor clásicos» · 20-jun-2026",
    "fecha": "20-jun-2026"
  },
  {
    "id": "ralladura-o-zumo-de-citrico-en-marisco",
    "pregunta": "¿Es mejor ralladura de lima o un chorrito de limón para el marisco al vapor?",
    "respuesta": [
      "Hacen cosas distintas. La ralladura no es ácido, es **aroma**: en la piel están los aceites esenciales. El zumo aporta el punto ácido que despierta el plato; la ralladura, el aroma cítrico que flota por encima.",
      "La ralladura **no enmascara, realza**: como no llevas ácido a la cazuela, no corres riesgo de tapar el yodado ni de «cocer» el marisco.",
      "**La lima es más punzante, casi perfumada**, lleva el plato a un registro más fresco. **El limón es más clásico y redondo** y casa con el ajo y el laurel.",
      "Ralla **solo la parte verde** (o amarilla en el limón), nada del blanco, que amarga. Y rállala en el momento de servir: esos aceites son volátiles y en cinco minutos pierden la mitad de la gracia."
    ],
    "tema": "sabor",
    "recetas": [
      "berberechos-al-vapor"
    ],
    "fuente": "«Berberechos al vapor clásicos» · 20-jun-2026",
    "fecha": "20-jun-2026"
  },
  {
    "id": "calamar-en-la-tsuyu-del-zaru-soba",
    "pregunta": "¿Es muy poco tradicional mojar el zaru soba en una tsuyu con calamar escaldado?",
    "respuesta": [
      "No es ninguna locura. La combinación de calamar con tsuyu es clásica: en Hakodate existe el **ika sōmen**, calamar crudo cortado en tiras finísimas que se moja en una salsa tipo tsuyu con jengibre. Y en los soba-ya hay **kamo seiro** (con pato en la salsa), **nikujiru soba** (con carne) y **ten-zaru** (tempura, a menudo de gamba o calamar, mojada en la misma tsuyu).",
      "Donde se sale de la tradición: el zaru soba puro es minimalista; al echar el calamar en la tsuyu la conviertes en una salsa con tropezones. Un purista lo pondría aparte o encima del fideo. Es una objeción de estilo, no un sacrilegio.",
      "Mejoras: cortar el cuerpo abierto en tiras finas tipo ika sōmen (se enredan con el fideo); ponerlo sobre el soba en vez de en la tsuyu, donde se va salando; jengibre rallado, shiso o piel de yuzu.",
      "Ojo con el calamar crudo o apenas escaldado (20 segundos no bastan para que el centro se haga): tiene que haber estado congelado a −20 °C al menos 5 días (AESAN, anisakis). Si es fresco sin congelar, o lo congelas tú antes o lo cocinas hasta que el centro llegue a 60 °C al menos 1 minuto."
    ],
    "tema": "sabor",
    "recetas": [
      "tsuyu-zaru-soba"
    ],
    "fuente": "«Zaru soba con calamares casera» · 15-sep-2026",
    "fecha": "15-sep-2026"
  },
  {
    "id": "ajillo-sin-gambas",
    "pregunta": "¿El ajillo solo queda bien con gambas? ¿Qué otra cosa se puede hacer al ajillo?",
    "respuesta": [
      "La técnica del ajillo (aceite, ajo y guindilla) le va igual de bien a un montón de cosas.",
      "**Marinos:** chipirones al ajillo (textura distinta, sueltan un aceite con sustancia para mojar), sepia en taquitos, pulpo ya cocido salteado al final, zamburiñas (caras y se pasan en nada).",
      "**Fuera del mar:** champiñones o setas al ajillo, que chupan el aceite de ajo de maravilla.",
      "**Truco para los chipirones al ajillo:** sécalos a conciencia con papel, porque si van con agua se cuecen en vez de dorarse y sueltan caldo. Aceite bien caliente con el ajo laminado y la guindilla, salteado fuerte y corto, sal y perejil fuera del fuego."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Spaghetti a las almejas y entrantes italianos» · 27-jun-2026",
    "fecha": "27-jun-2026"
  },
  {
    "id": "catar-en-casa",
    "pregunta": "¿Cómo se hace una cata en casa sin montar una cata a ciegas?",
    "respuesta": [
      "La más fácil: **cata comparativa.** Tres aceites de oliva distintos (por ejemplo un virgen extra de cosecha temprana que pique, un aceite suave de diario y un tercer virgen extra de otra variedad), tres vasitos, a sorbo pequeño. El paladar juzga por contraste: un aceite solo no te dice nada; tres al lado te gritan las diferencias.",
      "Para hacerlo a ciegas solo: numera los vasos, cierra los ojos y muévelos por la mesa hasta perder la cuenta. **Apunta** qué notas en cada uno antes de saber cuál es cuál.",
      "**El paso a paso:** 1) **Huele** antes de probar, dos o tres olfateadas cortas, e intenta nombrar lo que notas. 2) **No tragues de golpe:** un sorbo pequeño paseado por toda la boca. 3) **Mete aire** aspirando un poco por los labios, para empujar los aromas a la nariz por detrás (olfato retronasal). 4) **Fíjate en el tiempo:** el ataque, el paso de boca y el final (cuánto dura, qué deja). 5) **Limpia entre muestras** con agua o un trocito de pan.",
      "Con un sólido, mastica despacio y fíjate además en la textura y en cómo va soltando el sabor.",
      "Vale con cualquier cosa en versión triple: chocolates, cafés, manzanas, aguas."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Estudiar gastronomía» · 5-oct-2026",
    "fecha": "5-oct-2026"
  },
  {
    "id": "catar-sales",
    "pregunta": "¿Cómo se catan distintas sales y en qué orden?",
    "respuesta": [
      "No pruebes muchas: coge **tres** lo más distintas posible (una fina de mesa, una en escamas o flor de sal, y una tercera diferente: gorda marina, gris, de color).",
      "No la pruebes a palo seco a montones. Dos formas: un poquito sobre un lienzo neutro (pan con un hilo de aceite, una rodaja de tomate o de patata cocida), o unos pocos granos en la lengua dejándolos deshacerse sin masticar.",
      "Busca tres cosas: **cuándo llega** el salado, **cómo de punzante** es y **qué deja al final**.",
      "**Orden: de la más suave a la más intensa en boca.** Primero la flor de sal, que se deshace despacio; después la fina de mesa, que pega de golpe; y las de sabor marcado (gris, ahumada, de color), las últimas. Si empiezas por la potente, te satura y la floja ya no te dice nada. Agua entre una y otra.",
      "La sal fina de mesa suele entrar agresiva y localizada porque el grano es pequeñísimo y se disuelve de golpe. La flor de sal, en escamas, se deshace más despacio y se reparte por toda la boca.",
      "Después, se pueden comparar sales de la misma familia entre sí (varias flores de sal), que ya es hilar más fino."
    ],
    "tema": "sabor",
    "recetas": [],
    "fuente": "«Estudiar gastronomía» · 5-oct-2026",
    "fecha": "5-oct-2026"
  },
  {
    "id": "arroz-glutinoso-sin-huad",
    "pregunta": "¿Cómo se cuece el arroz glutinoso al vapor si no tienes el cono de bambú (huad)? ¿Sirve la hoja de plátano?",
    "respuesta": [
      "Para servir y envolver, la hoja de plátano sí. Para cocerlo, la hoja sola no sustituye al cono, pero tampoco necesitas el cono.",
      "Lo que importa es que el vapor atraviese el arroz. El huad funciona porque es un cono de bambú abierto: el vapor sube por toda la masa de arroz remojado y lo cuece de manera uniforme. Una hoja de plátano no deja pasar el vapor, así que si la pones tapando todo el fondo de la vaporera, el arroz de abajo se empapa y el de arriba queda crudo.",
      "Lo práctico: una vaporera de bambú china (de las de dim sum), forrada con un paño de muselina húmedo o con hoja de plátano a la que le hagas agujeros o con huecos en los bordes, para que el vapor pase. Extiende el arroz en una capa de 2-3 cm, no amontonado, y a los 10-15 minutos dale la vuelta como una tortilla.",
      "Con eso sale igual que con el huad. La hoja, además, le da un ligero aroma vegetal, y se encuentra congelada en tiendas asiáticas.",
      "Los kratip (cestitos de bambú) son para servirlo y mantenerlo caliente después, y ahí sí son insustituibles."
    ],
    "tema": "equipo",
    "recetas": [
      "arroz-glutinoso"
    ],
    "fuente": "«Thailandia» · 18-nov-2026",
    "fecha": "18-nov-2026"
  },
  {
    "id": "morteros-para-cocina-tailandesa",
    "pregunta": "¿Qué mortero sirve para cada cosa en la cocina tailandesa (granito, mármol, bronce, molcajete, madera)?",
    "respuesta": [
      "El ácido (lima, tamarindo, vinagre) no le sienta bien a todos.",
      "Granito: para pastas (las de curry, el nam prik, la base de ajo, chile y cilantro). Aguanta todo, ácido incluido, y es el más versátil. Casi todos los morteros tailandeses de piedra son de granito.",
      "Molcajete: ideal para salsas húmedas y ácidas, como el jaew o las salsas para mojar. La piedra volcánica no reacciona con la lima y su rugosidad tritura muy bien. Al ser porosa, se queda con los sabores, sobre todo del ajo y el chile; no lo uses para nada dulce.",
      "Almirez de bronce: solo especias secas (khao khua, makhwaen, pimienta blanca, thua nao tostado, chile en polvo). No le eches lima ni tamarindo: el ácido ataca el metal y la salsa coge sabor metálico.",
      "Mármol: es piedra caliza y el ácido la corroe: la lima deja marcas y la superficie se va estropeando. Úsalo para majar ajo o hierbas sin nada ácido.",
      "Krok de madera o barro: para el som tum y sus variantes. El mortero de piedra es un cuenco ancho y bajo, pensado para pastas; el som tum necesita un recipiente alto y estrecho, donde golpear con la maza y a la vez dar vueltas con la cuchara sin que la papaya salga volando. La maza de piedra pesa demasiado y destroza la papaya en vez de magullarla. Golpear con maza de madera en un mortero de piedra no lo rompe; como mucho, la maza se desgasta.",
      "Sin krok: maja el ajo, el chile y el azúcar de palma en el mortero de piedra, pasa la pasta a un bol grande y hondo, añade el resto y golpea suave con una maza de madera mientras das vueltas con una cuchara. Funciona, aunque queda algo menos integrado.",
      "El krok de madera se lava rápido con agua y se deja secar al aire; nunca en remojo, porque la madera se agrieta."
    ],
    "tema": "equipo",
    "recetas": [
      "som-tum",
      "jaew",
      "khao-khua"
    ],
    "fuente": "«Som tum» · 1-nov-2026 y 15-nov-2026",
    "fecha": "15-nov-2026"
  },
  {
    "id": "amino-sauce-recipiente",
    "pregunta": "¿Qué recipiente se usa para una amino sauce vegetal y cómo se cierra?",
    "respuesta": [
      "Vidrio, cerámica o acero inoxidable; nada de metal reactivo (hierro, aluminio, cobre). Llénalo hasta tres cuartos, porque burbujea y sube. Tapa apoyada o con paño, nunca hermética, que los gases tienen que salir. Un peso encima de la mezcla ayuda a mantenerla sumergida.",
      "La amino vegetal va a temperatura ambiente, en bote, tapado flojo y removiendo; no en bolsa al vacío: a temperatura ambiente y sin oxígeno es el medio donde puede crecer *Clostridium botulinum*, y además la fermentación suelta gas e hincharía la bolsa. No es que el koji necesite aire: en esta fase el moho ya no crece y trabajan sus enzimas."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Usos del koji de arroz seco» · 27-sep-2026; «Testing connection» · 4-oct-2026",
    "fecha": "27-sep-2026"
  },
  {
    "id": "amino-sauce-limpiar-tarro",
    "pregunta": "¿Hay que esterilizar el tarro de cristal para una amino sauce?",
    "respuesta": [
      "Con lavarlo bien con agua muy caliente y jabón, y que quede bien aclarado, vale de sobra; esta salsa perdona mucho por la cantidad de sal.",
      "Para más tranquilidad se puede escaldar: agua hirviendo por dentro, o unos minutos en el horno a cien grados, y dejarlo secar al aire boca abajo sin tocar el interior con un trapo.",
      "Lo que sí importa de verdad: que el tarro esté bien seco antes de meter la mezcla, y que la cuchara con la que remuevas esté siempre limpia. Ahí es por donde se cuela la contaminación, más que por el propio bote."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Testing connection» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "cultivar-koji-incubadora",
    "pregunta": "¿Qué hace falta para incubar koji en casa sin comprar una incubadora?",
    "respuesta": [
      "Hay que mantener el arroz remojado y cocido al vapor (no hervido), inoculado con esporas comerciales de *Aspergillus oryzae* (tane-koji), entre 28 y 35 grados, sin pasar de 40, con humedad alta, durante unas cuarenta y ocho horas.",
      "La casera: una nevera de corcho blanco o una caja grande con una fuente de calor suave dentro (manta eléctrica, bombilla de bajo voltaje, esterilla de reptiles o de fermentar yogur) y un termómetro. Es lo más barato, pero la temperatura baila.",
      "Con un sous vide: el baño de agua a treinta y pico grados dentro de una caja cerrada más o menos bien crea el ambiente cálido y húmedo. El arroz no debe tocar el agua ni flotar: va en una bandeja por encima, sobre una rejilla o apoyos. Si condensa mucho y gotea desde la tapa, un paño entre la tapa y el arroz absorbe el exceso. Un termómetro dentro, mejor si mide también humedad.",
      "Otras opciones: yogurteras grandes, un horno con función de fermentación si baja a treinta grados, deshidratadoras con termostato bajo, o un horno con solo la luz encendida.",
      "Para la humedad, envolver el arroz en un paño húmedo y tapar para que no se seque.",
      "A partir del primer día el propio koji se calienta: vigila el termómetro y abre o remueve si sube. Una bombilla dentro de una caja de corcho puede ser riesgo de incendio. Tira el lote si aparecen colores que no sean blanco o, al final, amarillo verdoso claro, si huele a amoniaco o a podrido, o si está viscoso."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Testing connection» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "anchoas-aparato-16-grados",
    "pregunta": "¿Qué aparato sirve para madurar salazones a 16 °C en casa?",
    "respuesta": [
      "Una vinoteca de compresor, no termoeléctrica. Las termoeléctricas solo enfrían unos 10-15 °C por debajo de la temperatura de la habitación, así que en una casa a 30 °C o más en verano no bajan lo suficiente. Las de compresor empiezan sobre las doce botellas y son estrechas, unos 30 centímetros de ancho.",
      "Un frigorífico pequeño (de hotel, de segunda mano) con un controlador de temperatura externo con sonda: la nevera se enchufa al controlador, la sonda va dentro, y lo programas a 16 °C. Barato, fiable y a menudo con más espacio.",
      "Una nevera portátil de compresor con termostato propio que llegue a 16–20 °C. Son alargadas y bajas, así que van mejor con un táper rectangular y bajo que con un tarro.",
      "Antes de comprar, comprueba que el modelo sostenga 16 °C de forma estable: algunos no mantienen bien las temperaturas altas del rango porque están pensados para congelar. Pon una bandeja debajo: la salmuera rebosa y es corrosiva."
    ],
    "tema": "equipo",
    "recetas": [
      "anchoas-salazon"
    ],
    "fuente": "«Proceso tradicional para hacer anchoas caseras» · 17-sep-2026",
    "fecha": "17-sep-2026"
  },
  {
    "id": "anchoas-salazon-en-taper",
    "pregunta": "¿Se pueden hacer anchoas en salazón en un táper en vez de en un tarro o lata?",
    "respuesta": [
      "Sí. Lo que importa es el material y la forma, no que sea tarro.",
      "El táper vale si es de plástico alimentario decente, tipo polipropileno, y sobre todo que no sea metálico ni tenga partes metálicas. La sal saturada se come el metal y arruina el sabor. El vidrio y el barro son los clásicos porque son inertes, pero el plástico bueno aguanta perfectamente.",
      "Con un táper rectangular y bajo, los bocartes van en una o dos capas y se prensan con una tabla o una bandeja encima y algo de peso plano, que en horizontal reparte mejor la presión.",
      "Recuerda que la anchoa casera se come cruda: congela antes el pescado a −20 °C al menos 5 días (AESAN, anisakis) y mantén el bocarte en hielo desde la compra hasta la salazón (histamina)."
    ],
    "tema": "equipo",
    "recetas": [
      "anchoas-salazon"
    ],
    "fuente": "«Proceso tradicional para hacer anchoas caseras» · 17-sep-2026",
    "fecha": "17-sep-2026"
  },
  {
    "id": "sepionet-en-freidora-de-aire",
    "pregunta": "¿Qué temperatura y tiempo para sepionet en freidora de aire?",
    "respuesta": [
      "**200 °C** (no hacen falta 240; a tope se resecan rápido), **6-8 minutos** en total.",
      "Sécalas muy bien con papel, alíñalas con un poco de aceite, sal y ajo, en una sola capa, sin amontonar. A los 4 minutos, agítalas o dales la vuelta. En cuanto estén doradas y opacas, fuera: pasarse las vuelve gomosas.",
      "Si sueltan mucha agua, escúrrelas a mitad de cocción. Muy diminutas, hacia los 6 minutos; algo más grandes, hacia los 8."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Limpieza de sepia» · 2-jun-2026",
    "fecha": "2-jun-2026"
  },
  {
    "id": "atomizadores-para-la-brasa",
    "pregunta": "¿Sirve un solo atomizador con agua, vinagre y aceite para la brasa?",
    "respuesta": [
      "No funciona bien. **No se mezclan:** agua y aceite se separan en dos capas y el atomizador aspira desde el fondo, así que pulverizas tandas de casi todo agua y luego casi todo aceite. Y **los atomizadores finos se atascan con aceite**.",
      "Mejor dos:",
      "- **Aceite solo:** engrasa para que no se pegue y dore y, al gotear, levanta llama. Para verduras y la sartén de malla.",
      "- **Agua + vinagre** (y algo de limón): no arde, hidrata y aporta acidez. Para el pescado. Rebaja el vinagre: unas dos partes de agua por una de vinagre, y ajusta.",
      "En verdura verde el ácido en pleno asado no aporta gran cosa: mejor al final, en el plato. Alternativa sin segundo atomizador: un bol de agua con vinagre y un manojo de romero como brocha."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Lista de compra para fin de semana en el campo» · 2-jul-2026",
    "fecha": "2-jul-2026"
  },
  {
    "id": "picantones-horno-o-freidora-de-aire",
    "pregunta": "¿Picantones rellenos mejor al horno o en freidora de aire?",
    "respuesta": [
      "**Freidora de aire:** piel más crujiente y más rápida. Unos 180 °C durante 22-28 min, dándoles la vuelta a media cocción, sin amontonarlos.",
      "**Horno:** más uniforme y cómodo si haces salsa en la fuente o patatas debajo. 35-40 min a 190 °C.",
      "En los dos casos, dóralos antes (o píntalos con aceite) y comprueba con termómetro que llegan a 74 °C en lo más grueso del muslo y en el centro del relleno (USDA): rellenos tardan más en hacerse por dentro."
    ],
    "tema": "equipo",
    "recetas": [
      "picantones-rellenos"
    ],
    "fuente": "«Lechuza cósmica» · 3-jun-2026",
    "fecha": "3-jun-2026"
  },
  {
    "id": "plancha-de-hierro-colado-como-prensa",
    "pregunta": "¿Se puede usar una plancha de hierro colado como prensa para la carne en la barbacoa?",
    "respuesta": [
      "Sí: el hierro colado es el mismo material de sartenes y planchas de cocina. Si la precalientas en la parrilla, además sella la cara de arriba.",
      "El problema es lo que trae encima:",
      "- **Pintura, antióxido o imprimación:** quemar o lijar hasta metal desnudo, al aire libre (ese humo es tóxico).",
      "- **Galvanizado** (capa gris plateada, mate, como escarcha): **no la calientes**. El zinc a temperatura de barbacoa suelta humos que producen la «fiebre de los metales».",
      "- **Origen desconocido** (chatarrería, tapa de alcantarilla, pieza industrial): puede llevar plomo u otros metales; mejor no.",
      "Si pasa los filtros: al fuego fuerte 30-45 minutos, cepillo de púas hasta gris limpio, agua caliente, secado inmediato al fuego y dos o tres pasadas de curado (capa finísima de aceite de girasol u orujo, al fuego hasta que deje de humear).",
      "El hierro colado es frágil: no lo enfríes de golpe con agua ni lo dejes caer. Peso ideal para prensar: 2-5 kg."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Usar planchas de hierro como prensa para carne» · 7-sep-2026",
    "fecha": "7-sep-2026"
  },
  {
    "id": "afilar-tijeras-de-cocina",
    "pregunta": "¿Por qué unas tijeras de cocina no se afilan como un cuchillo?",
    "respuesta": [
      "Un cuchillo corta empujando; una tijera corta por cizalla. Cada hoja tiene una cara **externa** biselada (con un ángulo mucho más obtuso que un cuchillo, del orden de 75-80°) y una cara **interna plana o ligeramente cóncava**. El corte nace de dos filos que se rozan en un punto que va avanzando, y depende del ángulo de las hojas, la **tensión del eje** y la ligera curvatura de cada hoja. Afilar una tijera es mantener esa geometría completa.",
      "Muchas tijeras de cocina tienen el **eje remachado**, no atornillado: no se desmontan ni se puede reajustar la tensión. Las que sí se afilan y limpian bien son las *take-apart*, que se abren en dos.",
      "Si una hoja lleva **microdentado**, no se afila con piedra plana: le borrarías los dientes.",
      "Con piedras se puede **retocar la cara externa de la hoja lisa**, respetando su ángulo obtuso original (nunca llevarlo a 15° como un cuchillo), y quitar la rebaba pasando la cara interna plana sobre la piedra con muy poca presión.",
      "Inoxidable no es a prueba de óxido: sécalas bien siempre, sobre todo tras usarlas con marisco y sal."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Traducción de tijeras multiuso japonesas» · 27-jun-2026",
    "fecha": "27-jun-2026"
  },
  {
    "id": "arrocera-japonesa-voltaje",
    "pregunta": "¿Merece la pena comprar una arrocera Zojirushi en Japón para usarla en España?",
    "respuesta": [
      "Japón funciona a **100V**; España a **230V**. Las arroceras baratas en Japón son **modelos domésticos japoneses (国内モデル) a 100V** y aquí **no funcionan** sin un transformador reductor potente (y caro, porque una IH tira mucho vatiaje), y aun así el timing y la potencia de calentamiento se descuadran.",
      "Zojirushi fabrica una línea aparte, los **modelos overseas / 220-230V**, con enchufe europeo y manual en varios idiomas. Esos sí sirven, y no se venden dentro de Japón para consumo local.",
      "Gamas: **Micom** (sin inducción), la entrada; **IH** (inducción), salto grande en calidad de cocción; **IH a presión**, tope de gama.",
      "Dónde: tiendas japonesas de exportación (modelo overseas, con envío a Europa; al importar pagas IVA del 21 % sobre cualquier importe, más arancel si pasa de 150 €, más la gestión del courier); o tiendas de la UE (sin aduana y con garantía europea).",
      "Haz la cuenta completa con IVA y courier antes de comprar: muchas veces el «chollo japonés» se queda igualado o por encima del precio europeo."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Comprar arrocera Zojirushi: voltaje y mejores precios» · 21-jun-2026",
    "fecha": "21-jun-2026"
  },
  {
    "id": "cazos-de-cobre-estanado",
    "pregunta": "¿Cómo se restauran unos cazos de cobre estañados, y es peligroso usarlos si se ve el cobre?",
    "respuesta": [
      "Las manchas verdes son **cardenillo** (verdigrís): cobre oxidado en contacto directo con la comida donde el estaño ha desaparecido.",
      "**El exterior:** limón partido + sal gorda, frotando; o vinagre blanco + sal + un poco de harina hasta hacer pasta. Alternativa: un limpiador para cobre y latón no abrasivo. Aclarar muy bien, secar al momento y, si quieres que dure, una capa finísima de cera o aceite mineral. Nada de estropajo de acero.",
      "**El interior (reestañado):** profesional, en caldereros, unos 30–80 € por pieza según diámetro. En casa no lo recomendamos: el fundente (cloruro de zinc o sal amoníaco) y sus humos son corrosivos y tóxicos, y un estañado mal hecho deja el cobre a la vista. Si aun así lo haces: estaño puro 99,9 % **sin plomo** (nada de estaño de soldadura eléctrica ni de fontanería antigua), cloruro de zinc o sal amoníaco como fundente, soplete, guantes, gafas, protección respiratoria y al aire libre, y aclarar a fondo antes de cocinar. Se decapa, se calienta a unos 230–250 °C, se aplica fundente, se funde el estaño y se extiende con estopa de algodón. El fallo típico es sobrecalentar y que el estaño no moje.",
      "**Mide el grosor del borde:** de 1,5–2,5 mm, son cazos de verdad y compensa; de menos de 1 mm, son decorativos.",
      "**Importante:** no cocines nada ácido (tomate, vino, limón, vinagre) en los que tienen cobre a la vista. El cobre se disuelve en ácido y eso es tóxico. La excepción clásica es montar claras o trabajar azúcar en cobre desnudo."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Restaurar cazos de cobre estañado en casa» · 20-sep-2026",
    "fecha": "20-sep-2026"
  },
  {
    "id": "gaiwan",
    "pregunta": "¿Qué es un gaiwan y para qué sirve?",
    "respuesta": [
      "Es **gaiwan** (盖碗), «cuenco con tapa»: un **cuenco** pequeño (100-150 ml), una **tapa** y un **platillo**. Sirve **para infusionar**: hace el papel de una tetera pequeña sin pitorro.",
      "Pones la hoja y echas el agua; tapas y esperas unos segundos; lo coges con los dedos (pulgar y corazón en el borde, índice sobre la tapa), lo inclinas dejando una rendija y viertes el té en la taza. La tapa retiene las hojas, que quedan listas para la siguiente infusión.",
      "En una taza normal la hoja se queda en el agua todo el rato, el té se va volviendo amargo y solo sacas una infusión.",
      "Frente a una tetera: es porcelana y no se queda con ningún sabor, ves la hoja y hueles la tapa, y se limpia en un segundo. La pega es que al principio quema un poco los dedos; existe el «easy gaiwan», con pitorro y asa más protegida.",
      "Con una tetera pequeña normal se puede hacer casi lo mismo usándola a medias: 5 g de hoja y solo 100 ml de agua, infusiones cortas."
    ],
    "tema": "equipo",
    "recetas": [],
    "fuente": "«Tés de calidad online» · 24-nov-2026",
    "fecha": "24-nov-2026"
  },
  {
    "id": "iberico-bellota-para-nam-tok",
    "pregunta": "¿Merece la pena usar ibérico de bellota para un nam tok?",
    "respuesta": [
      "El aliño del nam tok (lima, salsa de pescado, chile, chalota, menta y arroz tostado molido) es potentísimo y tapa buena parte de los matices a bellota, que es justo lo que pagas en el top. Lo que sí se mantiene es la textura jugosa de la grasa infiltrada, pero eso ya lo da de sobra el cebo de campo.",
      "Así que: cebo de campo para el nam tok, y la bellota resérvala para comerla a la brasa con solo sal en escamas, que es donde luce.",
      "En cuanto a piezas, la presa es la que más se parece a la aguja de cerdo que se usa en Tailandia. El secreto y el abanico son más grasos; también quedan de lujo, pero empalagan un poco más con el aliño."
    ],
    "tema": "compras",
    "recetas": [
      "nam-tok-jugoso-neng",
      "kor-moo-yang"
    ],
    "fuente": "«(sin título)» · 25-nov-2026",
    "fecha": "25-nov-2026"
  },
  {
    "id": "gamba-seca-como-elegir",
    "pregunta": "¿Cómo se elige una buena gamba seca y dónde se compra?",
    "respuesta": [
      "Se llama kung haeng (กุ้งแห้ง). En España se vende casi siempre como «camarón seco», no como gamba seca: búscalo así, porque con «gamba» salen gambas frescas o congeladas.",
      "Cómo elegir buena: color naranja rosado natural (desconfía de un rojo muy intenso y uniforme, porque a veces llevan colorante); textura algo flexible al apretarla, no dura como una piedra; olor a mar y dulzón (si huele a amoniaco, está pasada); tamaño mediano o pequeño para som tum.",
      "Señales de calidad media: bastantes trozos rotos, algo de cáscara y polvo blanquecino. Las buenas suelen ser más enteras, de un naranja más vivo y más flexibles. Para el som tum la diferencia se nota menos, porque se machacan en el mortero con el resto del aliño.",
      "Se encuentra en tiendas asiáticas, físicas y online, como «camarón seco». Una vez abierta, mejor en la nevera o el congelador."
    ],
    "tema": "compras",
    "recetas": [
      "som-tum"
    ],
    "fuente": "«Som tum» · 1-nov-2026 y 26-nov-2026",
    "fecha": "1-nov-2026"
  },
  {
    "id": "soja-oscura-dulce-sustituto",
    "pregunta": "¿Qué salsa de soja usar si una receta tailandesa pide soja oscura dulce (si ew dam wan)?",
    "respuesta": [
      "Lo más parecido es un kecap manis indonesio (soja espesa y dulce), que es casi lo mismo que la soja oscura dulce tailandesa (ซีอิ๊วดำหวาน).",
      "La soja oscura china (dark soy sauce) es espesa y muy negra, pero menos dulce: si usas esta, añade azúcar al gusto (más o menos una cucharadita por cada cucharada de soja).",
      "En la salsa del khao man gai es opcional: sin ella sale bien igual, solo que más clara y algo menos redonda; si no la tienes, sube un poco el azúcar."
    ],
    "tema": "compras",
    "recetas": [
      "nam-jim-khao-man-gai"
    ],
    "fuente": "«Thailandia» · 26-nov-2026",
    "fecha": "26-nov-2026"
  },
  {
    "id": "arroz-glutinoso-mango-sticky-rice",
    "pregunta": "¿Qué arroz glutinoso comprar para el mango sticky rice, y qué importa más que la marca?",
    "respuesta": [
      "Un glutinoso tailandés de cosecha reciente (por ejemplo, Better «Thai Glutinous Rice»): cuanto más nuevo es el arroz, más tierno y aromático queda al vapor. El vietnamita (gạo nếp) de grano largo también funciona; la diferencia es pequeña.",
      "Los considerados mejores en Tailandia: ข้าวเหนียวเขี้ยวงู (khao niao khiao ngu), «colmillo de serpiente», del norte, con denominación de origen; muy tierno, brillante y aromático, pero difícil de encontrar fuera. Y ข้าวเหนียว กข6 (RD6), el glutinoso aromático de Isan, que a veces aparece como «Thai sweet rice aromatic».",
      "Lo que de verdad cambia el resultado, más que la marca: 1. El mango: el más parecido al nam dok mai tailandés es el mango Ataulfo (amarillo, pequeño y alargado), o uno de Málaga o Perú bien maduro, que ceda al apretarlo y huela por el tallo; evita el Tommy duro. 2. La leche de coco: mejor Aroy-D o Chaokoh, tailandesas y espesas. 3. Remojo en agua fría al menos 4 horas, mejor toda la noche, y vapor, nunca hervido (hervido sale una pasta). 4. Mezclar el arroz con el coco en caliente, recién salido del vapor, y dejarlo reposar 20-30 minutos tapado."
    ],
    "tema": "compras",
    "recetas": [
      "arroz-glutinoso",
      "judias-mungo"
    ],
    "fuente": "«Thailandia» · 26-nov-2026",
    "fecha": "26-nov-2026"
  },
  {
    "id": "grasa-de-cangrejo-buena-o-diluida",
    "pregunta": "¿Cómo distinguir una grasa de cangrejo en tarro concentrada de una diluida en aceite?",
    "respuesta": [
      "«Crab paste with bean oil» es la versión industrial de exportación: grasa de cangrejo mezclada con aceite de soja, que actúa de conservante y de vehículo graso. Estabiliza el producto y lo abarata. Funciona, y es lo que se encuentra en tiendas asiáticas fuera de Tailandia.",
      "มันปู (mun poo) a secas o อ่องปู (ong pu) es grasa de cangrejo con mucha menos dilución, más concentrada, a veces solo con sal. Sabor mucho más limpio y marino.",
      "En el estante, mira la lista de ingredientes: si el aceite de soja aparece el primero o el segundo, es la versión diluida; si el cangrejo va primero y el aceite en tercer o cuarto lugar, es la buena.",
      "Aspecto: la concentrada tiene menos aceite en superficie, textura más densa y pastosa, tarros más pequeños (80–100 g) y etiquetado sencillo; el ong pu del norte tiende a un naranja más apagado y terroso; la de aceite de soja brilla más y es de un anaranjado más vivo.",
      "No confundir con น้ำปู (nam pu), cangrejo de arrozal fermentado y reducido hasta casi alquitrán, negro: es otro producto, del mismo estante."
    ],
    "tema": "compras",
    "recetas": [
      "nam-prik-nam-poo"
    ],
    "fuente": "«Carrito para mochila de viaje» · 30-ago-2026",
    "fecha": "30-ago-2026"
  },
  {
    "id": "yemas-curadas-que-huevo-comprar",
    "pregunta": "¿Qué huevo conviene para hacer yemas curadas?",
    "respuesta": [
      "Talla L es el estándar: yema de unos dieciocho o veinte gramos. La M da una yema de unos quince o dieciséis gramos, proporcionalmente más grande respecto a la clara y suele ser más firme; solo cambia que se necesita menos marinada. Con M se puede bajar el curado a tres horas y media.",
      "La XL da yemas más grandes, pero más desiguales entre sí y con la membrana algo más fina. Para que todas cuajen igual en el sous vide, mejor L o M, más uniformes.",
      "Más importante que el tamaño es lo fresco que sea: la yema fresca tiene la membrana tensa y aguanta entera al separarla; una de tres semanas se rompe en cuanto la tocas. Coge el paquete con la fecha de consumo preferente más lejana (son veintiocho días desde la puesta).",
      "Huevo campero o ecológico, el 1 o el 0 del código impreso: la yema es más firme y de color más intenso, y aquí la yema es todo el plato.",
      "Con huevo crudo o poco hecho: huevos muy frescos y de cadena de frío; no para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas."
    ],
    "tema": "compras",
    "recetas": [
      "yemas-curadas-soja"
    ],
    "fuente": "«Usos del koji de arroz seco» · 22-sep-2026",
    "fecha": "22-sep-2026"
  },
  {
    "id": "hon-mirin-vs-mirin-fu",
    "pregunta": "¿Cómo distinguir el mirin auténtico (hon mirin) del condimento tipo mirin, y qué marcas comprar?",
    "respuesta": [
      "La clave es que ponga 本みりん (hon mirin) y que el alcohol esté entre el 12 y el 14 %. Si pone menos del 1 %, o pone «mirin-fū» o «aji-mirin», es el de tipo: un condimento sabor mirin, con muy poco alcohol y bastante más dulce y plano.",
      "Takara Hon Mirin, 13,6 % de alcohol. Es el estándar, fiable y fácil de encontrar. En botella de 500 ml.",
      "Hakutsuru Hon Mirin, 14 %. Igual de bueno, muy habitual en España.",
      "Mikawa Mirin, de la destilería Sumiya Bunjiro. El artesanal: solo arroz glutinoso, koji y destilado de arroz, con un mínimo de doce meses de maduración, y un kilo de arroz por litro frente a los 150 o 300 gramos de los industriales.",
      "Se encuentra en tiendas japonesas y asiáticas, físicas y online. Ojo: el mirin-fū barato suele estar al lado y con un envase muy parecido.",
      "Mira los ingredientes antes de pagar: si lees «jarabe de glucosa» arriba del todo y poco alcohol, suéltalo.",
      "Si usas un mirin tipo (mirin-fū) en una receta, ten en cuenta que aporta sobre todo azúcar: baja o quita el azúcar de la receta."
    ],
    "tema": "compras",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Mizozuke en bolsa de zip» · 1-oct-2026",
    "fecha": "1-oct-2026"
  },
  {
    "id": "nukadoko-que-salvado-comprar",
    "pregunta": "¿Qué salvado de arroz sirve para hacer nukadoko y dónde se compra en España?",
    "respuesta": [
      "Sirve salvado de arroz de grado alimentario con su grasa (no desgrasado), crudo (nama nuka) o tostado (iri nuka). Evita el de herbolarios y tiendas de suplementos, que suele ser desgrasado o estabilizado: le han quitado el aceite y fermenta mal.",
      "El salvado rancio huele a pintura vieja y arruina el lecho desde el minuto uno. Huélelo antes: debe oler dulzón, a cereal. Se enrancia en semanas: congela lo que no uses.",
      "Dónde: en tiendas japonesas online, que lo venden indicado para nukazuke, crudo o tostado.",
      "Proveedores agrícolas a granel (para piensos): exige que te confirmen grado alimentario humano por escrito antes de pagar.",
      "Si es crudo, tuéstalo en sartén a fuego suave hasta que coja color antes de usarlo. Si lo compras ya tostado, te lo saltas."
    ],
    "tema": "compras",
    "recetas": [
      "nukadoko"
    ],
    "fuente": "«Hacer nukadoko casero en España» · 18-sep-2026",
    "fecha": "18-sep-2026"
  },
  {
    "id": "fermentos-queso-donde-comprar",
    "pregunta": "¿Dónde se compran fermentos para queso (camembert, azul) y qué hay que pedir?",
    "respuesta": [
      "Los mohos y cultivos se compran online, en tiendas de quesería casera. Busca por el nombre del microorganismo, no por «fermento para queso».",
      "El cuajo es lo fácil: se vende en supermercados grandes y en algunas farmacias. En el frasco viene indicada la proporción según la concentración.",
      "Para camembert: un cultivo mesófilo, Penicillium camemberti (la corteza blanca) y, muy recomendable, Geotrichum candidum, que hace que la corteza quede fina y arrugadita.",
      "Para cualquier azul: cultivo mesófilo más Penicillium roqueforti. Con un mismo sobre de roqueforti haces estilo roquefort, cabrales o gorgonzola. Lo que cambia es la leche, la sal, el pinchado y la maduración, no el moho.",
      "Cloruro cálcico, si usas leche pasteurizada de supermercado. Y olvídate de la UHT.",
      "El cabrales de verdad no lleva fermento: el moho le llega de las cuevas. En casa harás un «azul estilo cabrales».",
      "Los sobres rinden para decenas de litros pero caducan: si solo haces un queso de vez en cuando, vas a tirar la mayor parte."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Dónde comprar fermentos para queso en Madrid» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "queso-casero-rendimiento-coste",
    "pregunta": "¿Cuánto queso sale de 5 litros de leche y sale más barato que comprarlo?",
    "respuesta": [
      "Regla rápida: aproximadamente 100 gramos de queso por litro de leche. De cinco litros sacas unos 500 gramos. Para un azul que merezca la pena, mejor cinco litros: con tres litros sacas una pieza mínima y el azul necesita volumen para madurar bien y no secarse.",
      "Los sobres de fermento son un desembolso inicial, no un coste por queso: rinden para decenas de litros, así que en una tanda gastas una fracción mínima. Pero caducan.",
      "Con leche de calidad, medio kilo de azul casero suele salir más caro que comprarlo. El queso casero no es un ahorro: se hace por hacer algo que no se puede comprar y por el proceso.",
      "Si usas leche cruda, pasteurízala antes (63 °C durante 30 minutos y enfriado rápido). Los quesos blandos o de poca maduración de leche cruda no son para embarazadas, niños pequeños, mayores ni personas inmunodeprimidas (AESAN)."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Dónde comprar fermentos para queso en Madrid» · 4-oct-2026",
    "fecha": "4-oct-2026"
  },
  {
    "id": "sardina-temporada",
    "pregunta": "¿Cuándo está mejor la sardina?",
    "respuesta": [
      "De junio a septiembre es cuando tiene más grasa; en octubre ya empieza a bajar.",
      "A la brasa: sardina grande, sal gorda, brasa fuerte y corta. Si quieres algo más de proceso, espeto o salarlas con sal gorda entre media hora y unas horas antes, en la nevera, y sacudir la sal antes de la parrilla."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Cocina» · 28-ago-2026",
    "fecha": "28-ago-2026"
  },
  {
    "id": "mejillon-para-escabeche",
    "pregunta": "¿Qué mejillón es mejor para hacer escabeche y dónde se compra directo al productor?",
    "respuesta": [
      "Para escabeche, el gallego de la ría: tiene la carne más gruesa y jugosa, aguanta mejor la cocción y su sabor es más profundo, que es justo lo que pide un escabeche potente.",
      "El bouchot francés (de poste) es excelente: pequeño, prieto y muy sabroso, pero más fino y delicado; al ser tan pequeño se pasa enseguida con la cocción y se queda pequeño frente al vinagre y el pimentón.",
      "En Galicia hay productores que venden directo al consumidor, con envío en 24 o 48 horas; la web del Consejo Regulador Mejillón de Galicia tiene un listado de productores asociados. Compres donde compres, el mejillón vivo tiene que llevar su etiqueta sanitaria (número del centro de depuración o expedición y fecha de envasado): ese control es el que garantiza que está libre de biotoxinas, que no se destruyen al cocinar. No compres bivalvo sin etiqueta."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Asando calabazas de cacahuete» · 30-sep-2026",
    "fecha": "30-sep-2026"
  },
  {
    "id": "marcas-pasta-seca-italiana",
    "pregunta": "Entre Divella, Felicetti, Rummo, La Molisana, De Cecco, Garofalo, Armando o una pasta de Gragnano, ¿cuál es mejor?",
    "respuesta": [
      "No hay un «mejor» absoluto, porque juegan en ligas distintas. Los tres factores que separan una buena pasta de una mediocre:",
      "- **Trefilado al bronce** frente al teflón. El bronce deja la superficie rugosa y porosa, y eso agarra la salsa muchísimo mejor. El teflón sale lisa y brillante, y la salsa resbala.",
      "- **Secado lento a baja temperatura.** Preserva el sabor a trigo y la estructura de la proteína; así aguanta mejor el dente y no se pasa.",
      "- **Calidad de la sémola** (alto contenido proteico). Más proteína = mejor estructura, mejor al dente, más margen antes de pasarse.",
      "**Lo más alto:** Felicetti (del Trentino; su línea Monograno es de las mejores pastas secas que existen) y la pasta de Gragnano IGP en general: el sello obliga a trefilado al bronce, secado lento y agua de la zona.",
      "**Excelentes y con la mejor relación calidad-precio:** Rummo (método «Lenta Lavorazione» certificado; aguanta la cocción como ninguna), Garofalo (también Gragnano IGP, a gran escala) y Armando (Pastificio De Matteis, Campania; 100 % trigo italiano con trazabilidad, bronce y secado lento).",
      "**Industrial fiable de gama media-alta:** De Cecco.",
      "**Correctas, un escalón por debajo:** La Molisana (ha mejorado, tiene formatos con bronce) y Divella (la más básica; en gama básica suele ir con teflón y se nota).",
      "Para unas vongole: Rummo, y si no, Garofalo o De Cecco. Felicetti Monograno o una Gragnano artesanal, para un plato más desnudo donde la pasta sea la estrella.",
      "La **chitarra** es de sección cuadrada, con aristas; agarra la salsa más que un spaghetti liso. Para vongole funciona, pero lo tradicional es el spaghetti redondo; la chitarra es típica de Abruzzo con sugos más contundentes."
    ],
    "tema": "compras",
    "recetas": [
      "spaghetti-alle-vongole"
    ],
    "fuente": "«Spaghetti a las almejas y entrantes italianos» · 27-jun-2026",
    "fecha": "27-jun-2026"
  },
  {
    "id": "chanquetes-alternativas-legales",
    "pregunta": "Los chanquetes están prohibidos: ¿qué se puede usar en su lugar?",
    "respuesta": [
      "La pesca y venta del chanquete (*Aphia minuta*) están prohibidas en España, salvo la pesquería regulada de Baleares.",
      "**1. Chanquete chino.** Lo que venden en casi todos los sitios: son otras especies (peces de la familia de los salángidos), llega congelado en bloque desde China y es legal. Sabor bastante insípido comparado con el original. Descongélalo lento en nevera sobre rejilla y sécalo a conciencia, porque suelta muchísima agua.",
      "**2. Jonquillo balear.** En Mallorca se permite su pesca bajo control estricto; temporada en los primeros meses del año. Caro y difícil fuera de Baleares.",
      "**3. Morralla: ni se te ocurra.** Crías de boquerón, salmonete, jurel o calamarcitos vendidas como chanquete: un kilo serían 200-300 kg de pescado adulto.",
      "**4. Cambiar de plato:** boquerón victoriano pequeño (de talla legal), pijotas, puntillitas, chopitos, salmonetitos de roca o tortillitas de camarones."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Alternativas legales para hacer chanquetes» · 14-sep-2026",
    "fecha": "14-sep-2026"
  },
  {
    "id": "boqueron-pequeno-para-freir",
    "pregunta": "¿Se puede comprar boquerón muy pequeño para freír?",
    "respuesta": [
      "Depende de lo pequeño. El boquerón tiene talla mínima legal: 9 cm en el Mediterráneo y algo más en el Atlántico. Por encima de esa talla cualquier pescadería lo vende: pide «boqueroncito para freír» (lo que en Málaga llaman victoriano).",
      "Los alevines de 2-3 cm que se hacen pasar por chanquete no se pueden comprar legalmente en ningún sitio: es pesca ilegal.",
      "El chanquete de verdad es legal en Baleares (pesquería regulada, temporada del 16 de diciembre al 30 de abril): fresco, escaso y caro."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Riesgo de los alimentos fritos versus cigarrillos» · 11-sep-2026",
    "fecha": "11-sep-2026"
  },
  {
    "id": "carne-para-smashburger",
    "pregunta": "¿Qué corte conviene para smashburger y dónde encontrar vacuno mayor para picar?",
    "respuesta": [
      "El lomo bajo no compensa: pagas por terneza que en una smash no sirve, porque la picas. Lo que quieres es sabor y grasa intramuscular: aguja de vaca vieja o rabillo de cadera.",
      "Una aguja entera de vacuno mayor pesa unos 6-8 kg y una espaldilla 5-6: lo práctico es pedir que te corten 1-2 kg de la pieza y te los piquen en el momento.",
      "Pide en una carnicería de confianza aguja de vacuno mayor picada en el momento, con un 20 % de grasa más o menos. La smash se hace bien hecha, así que no hay problema de seguridad con la carne picada."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Cálculo de grasa para Smashburger» · 29-sep-2026",
    "fecha": "29-sep-2026"
  },
  {
    "id": "carne-para-guiso-aguja-o-cadera",
    "pregunta": "Para un guiso de carne con col, ¿es mejor cadera o aguja de ternera?",
    "respuesta": [
      "**Aguja, sin duda.** Viene del cuello y la parte alta de la espalda: mucho tejido conectivo y grasa infiltrada. Con cocción larga ese colágeno se convierte en gelatina, la carne se deshace y el caldo queda con cuerpo.",
      "La cadera es magra, de fibra larga y muy poco tejido conectivo: para plancha o asado rosado. En un guiso largo se seca y queda estropajosa.",
      "Alternativa igual de válida: **morcillo (jarrete)**, probablemente la mejor de todas para guiso. Pide la aguja en tacos de 3-4 cm, que encogen bastante."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Cajón desastre» · 3-sep-2026",
    "fecha": "3-sep-2026"
  },
  {
    "id": "higos-fin-de-temporada",
    "pregunta": "¿Cómo saber si los higos están buenos, y qué hacer si llegan flojos a final de temporada?",
    "respuesta": [
      "Los higos de finales de octubre suelen ser de fin de cosecha o importados, y muchas veces llegan algo justos de dulzor o de textura.",
      "Al apretarlos con suavidad deben ceder, como un aguacate maduro. Si están duros, no van a madurar mucho más en casa. Las pequeñas grietas en la piel y una gotita de almíbar en el ojo (la base) son buena señal. Prueba uno antes de cortarlos todos.",
      "**Si están flojos, ásalos:** ábrelos en cuartos sin llegar a separarlos, o por la mitad, con un hilo de miel y una pizca de sal, 8–10 minutos en el horno a 200 °C, o boca abajo en una sartén bien caliente 2–3 minutos. El calor concentra el azúcar y tapa la falta de madurez."
    ],
    "tema": "compras",
    "recetas": [],
    "fuente": "«Burrata con almendras y miel» · 25-oct-2026",
    "fecha": "25-oct-2026"
  },
  {
    "id": "elegir-pepino",
    "pregunta": "¿Cómo se elige un buen pepino?",
    "respuesta": [
      "Firme de punta a punta, ese es el truco principal: si cede al apretar los extremos, está viejo.",
      "Mejor los delgados que los gruesos, porque tienen menos semillas y, a menudo, menos amargor. Piel sin partes amarillentas; si conserva la cera natural o algo de espinita, es fresco. Y que pese más de lo que aparenta.",
      "Los holandeses (los largos envueltos en plástico) suelen ser más suaves y de piel fina: fíjate en que no esté blando el extremo ni arrugado el plástico. Los pequeños tipo persa o libanés son los mejores para encurtir: más firmes, menos agua y sin semillas grandes.",
      "Verde oscuro y uniforme es buena señal en general, pero los persas y libaneses son naturalmente más claros. Mala señal en cualquiera: manchas amarillas o tono pálido irregular. Dentro del mismo tipo, la diferencia de color suele ser de la planta o del momento de recolección, no de calidad. **La firmeza manda por encima del color.**"
    ],
    "tema": "compras",
    "recetas": [
      "misozuke-pepino"
    ],
    "fuente": "«Receta de habas en remojo» · 21-sep-2026",
    "fecha": "21-sep-2026"
  }
];
