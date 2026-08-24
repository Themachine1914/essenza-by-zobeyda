import type { ProductCategory, ProductLine } from "../types/product";

/**
 * Brand identity taken from the catalog PDF (cover, biography, index, and
 * Passion / Essenza Íntima section headers). English strings are translations
 * of printed copy — not new marketing invented for the store.
 */
export const brand = {
  name: "Essenza by Zobeyda",
  shortName: "Essenza",
  founder: {
    name: "Zobeyda Díaz",
    role: "Founder, artisan, entrepreneur, and mom",
  },
  /** Cover + colophon. */
  taglineEs: "Convierte una simple esencia en una experiencia inolvidable.",
  tagline: "Turn a simple essence into an unforgettable experience.",
  subtitleEs: "El arte de crear velas y jabones artesanales",
  subtitle: "The art of creating artisan candles and soaps",
  coverBadge: [
    "Complete step-by-step guide",
    "Exclusive recipes",
    "Techniques · tips",
    "Entrepreneurship",
  ],
  metaDescription:
    "Essenza by Zobeyda — artisan candles and handmade soaps by Zobeyda Díaz.",
  /** Biography page (PDF page 4), translated. */
  story: [
    "I am Zobeyda Díaz, creator of Essenza by Zobeyda, entrepreneur, artisan, and mom. I am passionate about the artisan world, creativity, and the power of details. In every project I find a way to turn simple ideas into experiences full of beauty, care, and meaning.",
    "Essenza by Zobeyda was born from the desire to make candles and soaps by hand with patience, dedication, and a love of excellence. Each creation is a chance to learn, experiment, and offer a product that makes an ordinary moment feel special.",
    "This book gathers knowledge, practice, and care. I prepared it to share what I have learned and to inspire others to develop their creativity, work with order, and trust that a beautiful project can begin with a simple essence.",
  ],
  storySignOff: "With love, Zobeyda Díaz",
  edition: "Working edition 2026",
  /**
   * Palette sampled from the catalog (cover, gold titles, dusty-rose headers,
   * cream page ground, Passion black). Not taken from tampasc.com.
   */
  palette: {
    cream: "#FDF8F0",
    ivory: "#F7F2E8",
    gold: "#AD8636",
    goldLight: "#D3AC5F",
    dustyRose: "#A65E63",
    mauve: "#B97D8A",
    wine: "#6E2036",
    ink: "#2B2420",
    noir: "#17140F",
    olive: "#3B4E32",
  },
  logo: {
    monogram: "/src/assets/logo/monogram-z.svg",
    wordmark: "/src/assets/logo/essenza-wordmark.svg",
    catalogCover: "/images/brand/catalog-cover.jpg",
    description:
      "Gold circular emblem with a stylized Z and leaf/vine motif; serif wordmark “Essenza” with “by Zobeyda”.",
  },
  categoryNames: {
    candle: "Candles",
    soap: "Soaps",
  } satisfies Record<ProductCategory, string>,
  categoryDescriptions: {
    candle: "Artisan candles from the Essenza studio.",
    soap: "Handmade soaps from the Essenza studio.",
  } satisfies Record<ProductCategory, string>,
  lineNames: {
    essenza: "Essenza",
    "passion-for-men": "PASSION for Men",
    "essenza-intima": "Essenza Íntima",
  } satisfies Record<ProductLine, string>,
  /** Not printed in the PDF — fill in before launch. */
  contact: {
    email: null as string | null,
    instagram: null as string | null,
  },
  howToOrder: [
    {
      step: 1,
      title: "Browse the Collection",
      description: "Explore handmade candles and soaps from the Essenza studio.",
    },
    {
      step: 2,
      title: "Add to Cart",
      description: "Choose your pieces and quantities, then go to checkout.",
    },
    {
      step: 3,
      title: "Choose Your Payment",
      description: "Pay with PayPal, or send payment via Zelle and upload your receipt.",
    },
    {
      step: 4,
      title: "We Pack Your Order",
      description: "Each order is packed by hand from the studio.",
    },
  ],
};
