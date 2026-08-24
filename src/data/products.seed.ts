import type { Product } from "../types/product";

const img = (id: string) => `/images/products/${id}.png?v=6`;

function candle(
  partial: Omit<
    Product,
    "category" | "line" | "source" | "price" | "prototypeOnly" | "active" | "images" | "materialsNote" | "netWeightGrams" | "netWeightOz"
  >,
): Product {
  return {
    category: "candle",
    line: "essenza",
    source: "pdf",
    price: null,
    prototypeOnly: false,
    active: true,
    images: [partial.image],
    materialsNote: null,
    netWeightGrams: null,
    netWeightOz: null,
    ...partial,
  };
}

function soap(
  partial: Omit<
    Product,
    "category" | "line" | "source" | "price" | "prototypeOnly" | "active" | "images" | "materialsNote" | "netWeightGrams" | "netWeightOz"
  >,
): Product {
  return {
    category: "soap",
    line: "essenza",
    source: "pdf",
    price: null,
    prototypeOnly: false,
    active: true,
    images: [partial.image],
    materialsNote: null,
    netWeightGrams: null,
    netWeightOz: null,
    ...partial,
  };
}

/**
 * Live catalog: only the 15 studio pieces.
 * Names from the Essenza book. Descriptions are store copy — never recipes.
 */
export const products: Product[] = [
  candle({
    id: "candle-01",
    slug: "vanilla-rose",
    sku: "EBZ-CND-01",
    catalogLabel: "Candle",
    catalogPage: 8,
    nameEs: "Rosa de Vainilla",
    name: "Vanilla Rose",
    scentNotes: "Vanilla",
    scentNotesSource: "printed",
    description:
      "A hand-poured container candle in creamy white wax, finished with a sculpted blush rose. Soft vanilla for the table, the dressing room, or a considered gift.",
    descriptionEs:
      "Vela de copa elaborada a mano en cera blanca cremosa, coronada con una rosa esculpida. Una vainilla suave para la mesa, el tocador o un regalo con intención.",
    image: img("candle-01"),
  }),
  candle({
    id: "candle-02",
    slug: "pink-bubble",
    sku: "EBZ-CND-02",
    catalogLabel: "Candle",
    catalogPage: 9,
    nameEs: "Burbuja Rosa",
    name: "Pink Bubble",
    scentNotes: null,
    scentNotesSource: null,
    description:
      "A sculptural cube of joined spheres in a quiet millennial pink. Modern in silhouette, decorative on a shelf, and made to be lit as well as displayed.",
    descriptionEs:
      "Un cubo escultórico de esferas unidas en rosa suave. Silueta contemporánea, decorativa en un estante, pensada para encenderse y también para contemplarse.",
    image: img("candle-02"),
  }),
  candle({
    id: "candle-03",
    slug: "strawberries-and-cream",
    sku: "EBZ-CND-03",
    catalogLabel: "Candle",
    catalogPage: 10,
    nameEs: "Fresas con Crema",
    name: "Strawberries and Cream",
    scentNotes: "Strawberry",
    scentNotesSource: "printed",
    description:
      "A dessert-inspired candle in glass: a smooth pour finished with whipped wax and strawberries. Playful in form, with a strawberry note that feels generous rather than sugary.",
    descriptionEs:
      "Vela de postre en vaso de vidrio: un vertido liso coronado con cera batida y fresas. Forma juguetona y una nota de fresa amplia, no empalagosa.",
    image: img("candle-03"),
  }),
  candle({
    id: "candle-04",
    slug: "elegant-peony",
    sku: "EBZ-CND-04",
    catalogLabel: "Candle",
    catalogPage: 11,
    nameEs: "Peonía Elegante",
    name: "Elegant Peony",
    scentNotes: "Peony",
    scentNotesSource: "from-name",
    description:
      "A molded peony in blush wax, with layered petals around a single wick. A floral piece for the dressing table, a guest room, or a gift box.",
    descriptionEs:
      "Peonía moldeada en cera rubor, con pétalos en capas alrededor de una sola mecha. Una pieza floral para el tocador, la habitación de huéspedes o una caja de regalo.",
    image: img("candle-04"),
  }),
  candle({
    id: "candle-05",
    slug: "serene-lavender",
    sku: "EBZ-CND-05",
    catalogLabel: "Candle",
    catalogPage: 12,
    nameEs: "Lavanda Serena",
    name: "Serene Lavender",
    scentNotes: "Lavender",
    scentNotesSource: "from-name",
    description:
      "A lavender candle in a clear vessel, finished with a sprig of lavender on the wax. Calm, herbal, and simple — made for an evening at home.",
    descriptionEs:
      "Vela de lavanda en recipiente transparente, terminada con una ramita de lavanda sobre la cera. Sereno, herbal y sencillo: para una noche en casa.",
    image: img("candle-05"),
  }),
  candle({
    id: "candle-06",
    slug: "vanilla-spiral",
    sku: "EBZ-CND-06",
    catalogLabel: "Candle",
    catalogPage: 13,
    nameEs: "Espiral de Vainilla",
    name: "Vanilla Spiral",
    scentNotes: "Vanilla",
    scentNotesSource: "from-name",
    description:
      "A tall twisted pillar in ivory vanilla wax. The spiral reads as sculpture as much as candle — a vertical piece for a console or a dining table.",
    descriptionEs:
      "Pilar alto y trenzado en cera de vainilla marfil. La espiral se lee como escultura tanto como vela: una pieza vertical para consola o mesa.",
    image: img("candle-06"),
  }),
  candle({
    id: "candle-08",
    slug: "floral-heart",
    sku: "EBZ-CND-08",
    catalogLabel: "Candle",
    catalogPage: 15,
    nameEs: "Corazón Floral",
    name: "Floral Heart",
    scentNotes: "Floral",
    scentNotesSource: "from-name",
    description:
      "A heart-shaped candle in blush pink, with a raised floral relief across the surface. Romantic in form, made for gifting and for the quiet corners of a room.",
    descriptionEs:
      "Vela en forma de corazón en rosa rubor, con un relieve floral en toda la superficie. Romántica de silueta, pensada para regalar y para los rincones serenos de una habitación.",
    image: img("candle-08"),
  }),
  candle({
    id: "candle-09",
    slug: "creamy-cafe-latte",
    sku: "EBZ-CND-09",
    catalogLabel: "Candle",
    catalogPage: 16,
    nameEs: "Café Latte Cremoso",
    name: "Creamy Café Latte",
    scentNotes: "Coffee latte",
    scentNotesSource: "from-name",
    description:
      "A café-latte candle in glass: coffee-toned wax, a whipped crown, and whole coffee beans. For the kitchen table, a morning ritual, or anyone who loves the scent of coffee.",
    descriptionEs:
      "Vela café latte en vaso de vidrio: cera tono café, corona batida y granos enteros. Para la mesa de la cocina, un ritual de mañana o quien ama el aroma del café.",
    image: img("candle-09"),
  }),
  soap({
    id: "soap-02",
    slug: "crystal-rose-heart",
    sku: "EBZ-SP-02",
    catalogLabel: "Soap",
    catalogPage: 33,
    nameEs: "Corazón Rosa Cristalino",
    name: "Crystal Rose Heart",
    scentNotes: "Rose",
    scentNotesSource: "from-name",
    description:
      "A clear artisan bar with a rose-pink heart held at the center. Luminous on a dish, and a small, considered piece for the bath or a gift wrap.",
    descriptionEs:
      "Barra artesanal transparente con un corazón rosa en el centro. Luminosa en el jabonero, y una pieza pequeña y cuidada para el baño o un envoltorio de regalo.",
    image: img("soap-02"),
  }),
  soap({
    id: "soap-03",
    slug: "ocean-waves",
    sku: "EBZ-SP-03",
    catalogLabel: "Soap",
    catalogPage: 34,
    nameEs: "Olas del Mar",
    name: "Ocean Waves",
    scentNotes: null,
    scentNotesSource: null,
    description:
      "A sculpted bar in layered blues and white foam, like a wave at the crest. Marine in spirit, with a form that sits as décor until it is used.",
    descriptionEs:
      "Barra esculpida en azules superpuestos y espuma blanca, como una ola en la cresta. Espíritu marino, con una forma que decora hasta el momento de usarse.",
    image: img("soap-03"),
  }),
  soap({
    id: "soap-04",
    slug: "triple-layer-creamy-coffee",
    sku: "EBZ-SP-04",
    catalogLabel: "Soap",
    catalogPage: 35,
    nameEs: "Café Cremoso en 3 Capas",
    name: "Triple-Layer Creamy Coffee",
    scentNotes: "Coffee",
    scentNotesSource: "from-name",
    description:
      "Three stacked layers — honey, cream, and coffee brown — in a clean rectangular bar. A coffee-and-cream piece with a graphic, studio cut.",
    descriptionEs:
      "Tres capas — miel, crema y café — en una barra rectangular de corte limpio. Una pieza de café con crema, gráfica y de taller.",
    image: img("soap-04"),
  }),
  soap({
    id: "soap-05",
    slug: "glass-garden",
    sku: "EBZ-SP-05",
    catalogLabel: "Soap",
    catalogPage: 36,
    nameEs: "Jardín Transparente",
    name: "Glass Garden",
    scentNotes: null,
    scentNotesSource: null,
    description:
      "A transparent artisan bar with flowers and greenery held inside. A botanical window for the bath — clear, composed, and made by hand.",
    descriptionEs:
      "Barra artesanal transparente con flores y verdor en el interior. Una ventana botánica para el baño: clara, serena y hecha a mano.",
    image: img("soap-05"),
  }),
  soap({
    id: "soap-06",
    slug: "marbled-amber-sunset",
    sku: "EBZ-SP-06",
    catalogLabel: "Soap",
    catalogPage: 37,
    nameEs: "Atardecer Ámbar Marmolado",
    name: "Marbled Amber Sunset",
    scentNotes: "Amber",
    scentNotesSource: "from-name",
    description:
      "Hand-swirled amber, gold, and cream, like polished stone. A warm, earthy bar with a glossy finish for the bath or a guest tray.",
    descriptionEs:
      "Ámbar, oro y crema marmolados a mano, como piedra pulida. Una barra cálida y terrosa, de acabado brillante, para el baño o una bandeja de invitados.",
    image: img("soap-06"),
  }),
  soap({
    id: "soap-07",
    slug: "rose-gold-marble-massage-bar",
    sku: "EBZ-SP-07",
    catalogLabel: "Soap",
    catalogPage: 38,
    nameEs: "Masajeador Mármol Rosa y Dorado",
    name: "Rose and Gold Marble Massage Bar",
    scentNotes: null,
    scentNotesSource: null,
    description:
      "A rose-and-gold marble bar with a raised massage grid on top. Made to sit in the hand as well as on the dish — textured, luminous, and generous in form.",
    descriptionEs:
      "Barra marmolada en rosa y oro, con una retícula de masaje en relieve. Pensada para la mano tanto como para el jabonero: texturizada, luminosa y de forma generosa.",
    image: img("soap-07"),
  }),
  soap({
    id: "soap-08",
    slug: "blue-window-teddy-bear",
    sku: "EBZ-SP-08",
    catalogLabel: "Soap",
    catalogPage: 39,
    nameEs: "Ventana Azul con Osito",
    name: "Blue Window Teddy Bear",
    scentNotes: null,
    scentNotesSource: null,
    description:
      "A translucent blue bar with a small teddy bear held inside. Gentle and playful — a gift piece with a clear, studio finish.",
    descriptionEs:
      "Barra azul translúcida con un osito en el interior. Suave y juguetona: una pieza para regalar, con un acabado de taller.",
    image: img("soap-08"),
  }),
];

export const specialLineProducts: Product[] = [];

export const catalogStats = {
  candles: products.filter((p) => p.category === "candle").length,
  soaps: products.filter((p) => p.category === "soap").length,
  total: products.length,
  pricesPrintedInPdf: 0,
  specialLineCount: specialLineProducts.length,
} as const;
