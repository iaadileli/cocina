// Recetas generales (las tailandesas están en datos-tailandia.js). Las de cada tanda revisada, en su fichero.
import { TANDA1 } from "./recetas-tanda1.js";
// Todo en gramos: se pesa todo, también los líquidos (1 ml de agua = 1 g).
// origen: "chat" = sale de un chat (con fecha) · "dictada" = dictada por quien cocina · "nueva" = escrita para la web, con dos revisiones.
// ing: también { n, u } = piezas que se cuentan y escalan (huevos, dientes de ajo; u puede ser [mín, máx]);
//      fijo: true = no se multiplica al escalar (aceite de freír, agua del baño o «para cubrir»).
// rinde: { g } o { raciones }; sirve para escalar. Si la cantidad no es el total, `de` dice de qué es (p. ej. { g: 367, de: "pepino neto" }).
// cocina: país del plato, o "" si no se sabe. ing: { n, g } · { n, g: [mín, máx] } · { n, txt } (no escala: pizca, al gusto). nota: opcional.

export const CATEGORIAS = [
  { id: "bebidas", nombre: "Bebidas" },
  { id: "salsas", nombre: "Salsas" },
  { id: "carnes", nombre: "Carnes" },
  { id: "pescados", nombre: "Pescados y mariscos" },
  { id: "huevos", nombre: "Huevos" },
  { id: "arroces", nombre: "Arroces" },
  { id: "pastas", nombre: "Pastas" },
  { id: "legumbres", nombre: "Legumbres y tofu" },
  { id: "verduras", nombre: "Verduras" },
  { id: "caldos", nombre: "Caldos y sopas" },
  { id: "conservas", nombre: "Conservas y curados" },
  { id: "fermentos", nombre: "Fermentos" },
  { id: "dulces", nombre: "Dulces" }
];

export const GENERALES = [
  {
    id: "chupito-matcha", titulo: "Chupito de matcha con limón", cat: "bebidas", cocina: "",
    origen: "chat", fecha: "16 y 27-nov-2026 · en gramos el 30-nov-2026",
    intro: "Versión casera, con matcha, de los chupitos de té verde con limón sin azúcar que venden en Tailandia (Handy Herb Ener+G Wake Up): verde, ácido limpio y nada de azúcar.",
    rinde: { g: 100, txt: "un chupito grande" },
    ing: [
      { n: "Matcha", g: 2.5, nota: "Mejor de Uji. Vale uno de grado culinario bueno; el ceremonial no hace falta." },
      { n: "Agua a 75–80 °C", g: 50, nota: "Pésala sin más: a 80 °C el agua pesa un 3 % menos por mililitro, no se nota." },
      { n: "Agua fría o hielo", g: 25, nota: "El hielo se pesa igual que el agua que sustituye." },
      { n: "Zumo de limón recién exprimido", g: [23, 26] },
      { n: "Eritritol", g: 7, nota: "O 2 gotas de estevia líquida." },
      { n: "Sal", txt: "una pizca (menos de 0,1 g)" },
      { n: "Ácido cítrico (opcional)", g: 0.15, nota: "O el doble de ácido ascórbico (vitamina C): 0,3 g." }
    ],
    pasos: [
      "Tamiza el matcha para que no queden grumos.",
      "Bátelo con el agua caliente hasta que no quede polvo, con batidor de bambú o con un espumador de leche.",
      "Añade el agua fría o el hielo, el limón, el eritritol, la sal y el ácido, y remueve.",
      "Para tomarlo frío: 10–15 minutos en el congelador o 30 en la nevera. Agita antes de beber."
    ],
    claves: [
      "El agua nunca hirviendo: el matcha amarga.",
      "Con solo 25 g de hielo no queda frío: el hielo se derrite entero al enfriar el agua caliente y la mezcla acaba a unos 20 °C.",
      "El ácido da el punto ácido limpio que el limón solo no consigue. El cítrico es más ácido que el ascórbico: pon la mitad y prueba.",
      "El ascórbico, además, es antioxidante y frena que el matcha se oscurezca; importa si haces tanda.",
      "En tanda (×5) aguanta 2–3 días en la nevera en un bote cerrado; no más, porque el matcha se oscurece con el aire.",
      "El original no es de matcha: según su ficha en Big C (sin comprobar en la etiqueta), lleva unos 5 g de extracto de té verde, 1,1 g de vitamina C y solo 0,05 g de matcha. Para acercarse: infusiona 3 g de sencha en 60 g de agua a 80 °C 2 minutos, quédate con 50 g, y añade 0,2–0,3 g de matcha, 1,1 g de vitamina C, 2–3 g de limón y edulcorante.",
      "Cafeína: unos 50–100 mg con 2,5 g de matcha, según el matcha; más o menos lo de un café."
    ]
  },
  ...TANDA1
];
