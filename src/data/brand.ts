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
    portrait: "/images/brand/zobeyda.jpg",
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
};
