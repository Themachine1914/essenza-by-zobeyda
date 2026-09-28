import type { Product, ProductCategory } from "../types/product";

const photo = (id: string) => `/images/photos/${id}.jpg`;

type PieceInput = Pick<
  Product,
  "id" | "slug" | "sku" | "nameEs" | "name" | "description" | "descriptionEs"
> & {
  /** First photo is the card image; the rest show on the product page. */
  photos: string[];
};

function piece(category: ProductCategory, input: PieceInput): Product {
  const { photos, ...rest } = input;
  const images = photos.map(photo);
  return {
    category,
    line: "essenza",
    source: "photos",
    catalogLabel: category === "candle" ? "Candle" : "Soap",
    catalogPage: null,
    price: null,
    prototypeOnly: false,
    active: true,
    scentNotes: null,
    scentNotesSource: null,
    materialsNote: null,
    netWeightGrams: null,
    netWeightOz: null,
    image: images[0],
    images,
    ...rest,
  };
}

const candle = (input: PieceInput) => piece("candle", input);
const soap = (input: PieceInput) => piece("soap", input);

/**
 * Live catalog: pieces from Zobeyda's studio photos (`/Fotos`).
 * Names on the flyers (Rosa y Vitaminas, Avena y Miel, Elefantitos, jabones
 * para cada tipo de piel) are used as printed; the rest are descriptive names
 * for Zobeyda to confirm. Descriptions are store copy — never recipes.
 */
export const products: Product[] = [
  candle({
    id: "candle-ositos-rosas",
    slug: "ositos-de-rosas",
    sku: "EBZ-CND-10",
    nameEs: "Ositos de Rosas",
    name: "Rose Teddy Bears",
    description:
      "Two teddy bears covered in tiny sculpted roses — one deep red with a satin-look bow, one blush pink holding a heart. A sweet gift for anniversaries and Valentine’s.",
    descriptionEs:
      "Dos ositos cubiertos de pequeñas rosas esculpidas: uno rojo intenso con lazo y otro rosado con un corazón. Un detalle dulce para aniversarios y San Valentín.",
    photos: ["ositos-de-rosas", "ositos-de-rosas-2"],
  }),
  candle({
    id: "candle-elefantitos",
    slug: "velitas-de-elefantitos",
    sku: "EBZ-CND-11",
    nameEs: "Velitas de Elefantitos",
    name: "Little Elephant Candles",
    description:
      "Three pairs, three colors — pink, cream, and baby blue. Lovely for baby showers, christenings, and table favors.",
    descriptionEs:
      "3 pares · 3 colores: rosado, crema y azul bebé. Hermosas y listas para baby showers, bautizos y recuerdos de mesa.",
    photos: ["elefantitos", "elefantitos-flyer"],
  }),
  candle({
    id: "candle-osito-azul",
    slug: "osito-azul",
    sku: "EBZ-CND-12",
    nameEs: "Osito Azul",
    name: "Baby Blue Bear",
    description:
      "A soft-blue teddy bear with a little bow tie. A tender keepsake for a new baby or a birthday table.",
    descriptionEs:
      "Osito azul con corbatín, suave y tierno. Un recuerdo para la llegada de un bebé o una mesa de cumpleaños.",
    photos: ["osito-azul"],
  }),
  candle({
    id: "candle-osito-ramo",
    slug: "osito-con-ramo",
    sku: "EBZ-CND-13",
    nameEs: "Osito con Ramo",
    name: "Bear with Bouquet",
    description:
      "A blush-pink bear hugging a bouquet of red roses — a small gesture that says a lot.",
    descriptionEs:
      "Osito rosado abrazando un ramo de rosas rojas: un detalle pequeño que dice mucho.",
    photos: ["osito-con-ramo"],
  }),
  candle({
    id: "candle-esferas-flores",
    slug: "esferas-de-flores",
    sku: "EBZ-CND-14",
    nameEs: "Esferas de Flores",
    name: "Flower Spheres",
    description:
      "Rose, peony, and dahlia spheres in soft rose tones. Handmade to scent, decorate, and give — beautiful grouped on a tray.",
    descriptionEs:
      "Esferas de rosas, peonías y dalias en tonos rosa. Hechas a mano para aromatizar, decorar y regalar; lucen preciosas en grupo.",
    photos: ["esferas-de-flores", "esferas-flyer"],
  }),
  candle({
    id: "candle-corazon-rosas",
    slug: "corazon-de-rosas",
    sku: "EBZ-CND-15",
    nameEs: "Corazón de Rosas Lila",
    name: "Lilac Rose Heart",
    description: "A full heart of sculpted roses in soft lilac. Romantic, generous, and made to be displayed.",
    descriptionEs: "Un corazón lleno de rosas esculpidas en lila suave. Romántico y hecho para lucir.",
    photos: ["corazon-de-rosas"],
  }),
  candle({
    id: "candle-mano-corazon",
    slug: "mano-corazon",
    sku: "EBZ-CND-16",
    nameEs: "Mano Corazón",
    name: "Finger Heart",
    description:
      "The little finger-heart gesture, in blush pink. A decorative artisan candle — ideal for gifting, handmade with love.",
    descriptionEs:
      "El gesto del corazoncito con los dedos, en rosado. Vela artesanal decorativa, ideal para regalar y hecha a mano con amor.",
    photos: ["mano-corazon", "mano-corazon-flyer"],
  }),
  candle({
    id: "candle-cartera-rosas",
    slug: "cartera-de-rosas",
    sku: "EBZ-CND-17",
    nameEs: "Cartera de Rosas",
    name: "Rose Handbag",
    description: "A tiny handbag covered in roses, in dusty pink. A charming piece for a vanity or a birthday gift.",
    descriptionEs: "Una cartera cubierta de rosas en rosa empolvado. Encantadora para el tocador o un regalo de cumpleaños.",
    photos: ["cartera-de-rosas"],
  }),
  candle({
    id: "candle-perrito-poodle",
    slug: "perrito-poodle",
    sku: "EBZ-CND-18",
    nameEs: "Perrito Poodle",
    name: "Poodle Pup",
    description: "A curly little poodle in powder blue — for dog lovers and playful shelves.",
    descriptionEs: "Un poodle rizadito en azul pastel, para los amantes de los perritos.",
    photos: ["perrito-poodle"],
  }),
  candle({
    id: "candle-gatito-huevo",
    slug: "gatito-en-huevo",
    sku: "EBZ-CND-19",
    nameEs: "Gatito en Huevo",
    name: "Kitten Egg",
    description: "A kitten peeking out of a floral egg, in soft pink. Sweet for spring and Easter tables.",
    descriptionEs: "Un gatito asomado en un huevo floral, en rosa suave. Dulce para mesas de primavera y Pascua.",
    photos: ["gatito-en-huevo", "gatito-en-huevo-2"],
  }),
  candle({
    id: "candle-abeja",
    slug: "vela-abeja",
    sku: "EBZ-CND-20",
    nameEs: "Vela Abeja",
    name: "Honeybee Candle",
    description: "A honeycomb block with a bee and wildflowers in relief. Shown in honey gold and sage green.",
    descriptionEs: "Bloque de panal con una abeja y flores en relieve. En dorado miel y verde salvia.",
    photos: ["abeja-dorada", "abeja-verde"],
  }),
  candle({
    id: "candle-girasol",
    slug: "girasol",
    sku: "EBZ-CND-21",
    nameEs: "Girasol",
    name: "Sunflower",
    description: "A single sunflower on its stem, in warm yellow. A bright little gift for a friend or teacher.",
    descriptionEs: "Un girasol con su tallo, en amarillo cálido. Un regalito alegre para una amiga o una maestra.",
    photos: ["girasol"],
  }),
  candle({
    id: "candle-ramo-lazo",
    slug: "ramo-con-lazo",
    sku: "EBZ-CND-22",
    nameEs: "Ramo con Lazo",
    name: "Bouquet with Bow",
    description: "A cream bouquet tied with a bow. Elegant for bridal showers, weddings, and Mother’s Day.",
    descriptionEs: "Un ramo color crema atado con lazo. Elegante para despedidas de soltera, bodas y Día de las Madres.",
    photos: ["ramo-con-lazo"],
  }),
  candle({
    id: "candle-pastelitos",
    slug: "pastelitos",
    sku: "EBZ-CND-23",
    nameEs: "Pastelitos",
    name: "Little Cakes",
    description: "Tiered cake candles in pink, cream, and pistachio. Made for birthdays and sweet tables.",
    descriptionEs: "Pastelitos de pisos en rosado, crema y pistacho. Hechos para cumpleaños y mesas dulces.",
    photos: ["pastelitos", "coleccion-novia"],
  }),
  candle({
    id: "candle-flor-loto",
    slug: "flor-de-loto",
    sku: "EBZ-CND-24",
    nameEs: "Flor de Loto",
    name: "Lotus Flower",
    description: "A lotus in coral and butter yellow, resting on a honeycomb base. Calm and cheerful at once.",
    descriptionEs: "Una flor de loto en coral y amarillo mantequilla sobre base de panal. Serena y alegre a la vez.",
    photos: ["flor-de-loto"],
  }),
  candle({
    id: "candle-vasija-lazo",
    slug: "vasija-de-lazo",
    sku: "EBZ-CND-25",
    nameEs: "Vasija de Lazo",
    name: "Bow Vessel",
    description: "A small ribbed vessel with a big bow, in peach. Decorative on its own or with dried flowers.",
    descriptionEs: "Una vasija acanalada con un gran lazo, en melocotón. Decorativa sola o con flores secas.",
    photos: ["vasija-de-lazo", "vasija-de-hojas"],
  }),
  soap({
    id: "soap-rosa-vitaminas",
    slug: "jabon-de-rosa-y-vitaminas",
    sku: "EBZ-SOP-10",
    nameEs: "Jabón de Rosa y Vitaminas",
    name: "Rose & Vitamins Soap",
    description:
      "With rose essence and vitamins A, C, and E. Softens, hydrates, and pampers your skin — shaped as a sleeping kitten among roses.",
    descriptionEs:
      "Con esencia de rosa natural y vitaminas A, C y E. Suaviza, hidrata y consiente tu piel, en forma de gatito dormido entre rosas.",
    photos: ["jabon-gatito-rosa", "jabon-gatito-rosa-2", "jabon-rosa-flyer"],
  }),
  soap({
    id: "soap-avena-miel-bebe",
    slug: "jabon-de-avena-y-miel-bebe",
    sku: "EBZ-SOP-11",
    nameEs: "Jabón de Avena y Miel para tu Bebé",
    name: "Oat & Honey Baby Soap",
    description:
      "Gentle for delicate skin: cleans, cares, hydrates, and protects. Shaped as a bottle, rattle, and little feet — a sweet baby-shower gift.",
    descriptionEs:
      "Suave para la piel delicada: limpia, cuida, hidrata y protege. En forma de biberón, sonajero y piecitos — ideal para baby shower.",
    photos: ["jabon-bebe", "jabon-bebe-2", "jabon-bebe-flyer"],
  }),
  soap({
    id: "soap-tipo-piel",
    slug: "jabones-para-cada-tipo-de-piel",
    sku: "EBZ-SOP-12",
    nameEs: "Jabones para Cada Tipo de Piel",
    name: "Soaps for Every Skin Type",
    description:
      "Artisan bars in five varieties — oat & honey, calendula, rose, coffee, and lavender. Find the one for your routine.",
    descriptionEs:
      "Barras artesanales en cinco variedades: avena y miel, caléndula, rosa, café y lavanda. Encuentra la ideal para tu rutina.",
    photos: ["jabones-piel", "jabones-barra", "jabones-piel-flyer"],
  }),
  soap({
    id: "soap-corazones",
    slug: "jabones-de-corazon",
    sku: "EBZ-SOP-13",
    nameEs: "Jabones de Corazón",
    name: "Heart Soaps",
    description: "Heart-shaped bars with dried petals and a soft shimmer. Small details that make big days.",
    descriptionEs: "Jabones en forma de corazón con pétalos y un brillo suave. Pequeños detalles que hacen grandes días.",
    photos: ["jabon-corazones"],
  }),
  soap({
    id: "soap-citricos",
    slug: "jabon-de-citricos",
    sku: "EBZ-SOP-14",
    nameEs: "Jabón de Cítricos",
    name: "Citrus Slice Soap",
    description: "Translucent orange-slice soaps, bright and fresh. Lovely in a guest bath.",
    descriptionEs: "Jabones translúcidos en forma de rodaja de naranja, frescos y alegres. Preciosos en el baño de visitas.",
    photos: ["jabon-citricos"],
  }),
  soap({
    id: "soap-calendula",
    slug: "jabon-de-calendula",
    sku: "EBZ-SOP-15",
    nameEs: "Jabón de Caléndula",
    name: "Calendula Soap",
    description: "Flower-shaped bars with calendula petals, in warm golden tones.",
    descriptionEs: "Jabones en forma de flor con pétalos de caléndula, en tonos dorados.",
    photos: ["jabon-calendula"],
  }),
  soap({
    id: "soap-chocolate",
    slug: "jabon-de-chocolate",
    sku: "EBZ-SOP-16",
    nameEs: "Jabón de Chocolate",
    name: "Chocolate Soap",
    description: "Rich brown flower soaps that look good enough to eat — a treat for chocolate lovers.",
    descriptionEs: "Jabones en forma de flor color chocolate, tan lindos que dan ganas de probarlos.",
    photos: ["jabon-chocolate"],
  }),
  soap({
    id: "soap-mariposa",
    slug: "jabon-mariposa",
    sku: "EBZ-SOP-17",
    nameEs: "Jabón Mariposa",
    name: "Butterfly Soap",
    description: "A lilac square bar with a butterfly and flowers in relief.",
    descriptionEs: "Barra cuadrada color lila con una mariposa y flores en relieve.",
    photos: ["jabon-mariposa"],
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
