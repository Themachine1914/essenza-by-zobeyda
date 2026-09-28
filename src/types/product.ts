export type ProductCategory = "candle" | "soap";

export type ProductLine = "essenza" | "passion-for-men" | "essenza-intima";

/** "photos" = pieces shot in the Essenza studio photos; "pdf" = the original catalog book. */
export type CatalogSource = "pdf" | "photos";

/**
 * Firestore document shape for `products/{id}`.
 * `price` is null until Zobeyda confirms a retail USD price — the catalog PDF
 * has no product prices (only a cost-methodology page).
 */
export interface Product {
  id: string;
  slug: string;
  sku: string;
  /** Original name as printed in the catalog (Spanish). */
  nameEs: string;
  /** English storefront name — translation of `nameEs`, not a new name. */
  name: string;
  category: ProductCategory;
  line: ProductLine;
  /** Product type shown on the storefront, e.g. "Candle" or "Soap". */
  catalogLabel: string;
  /** 1-indexed page in Essenza_by_Zobeyda_Libro_Para_Compartir.pdf, or null for studio photos. */
  catalogPage: number | null;
  /** Fragrance blend as printed, or inferred only from the product name. */
  scentNotes: string | null;
  scentNotesSource: "printed" | "from-name" | null;
  /** English product copy for the storefront. Never a recipe. */
  description: string | null;
  /** Spanish product copy, matching the catalog language. Never a recipe. */
  descriptionEs: string | null;
  /** Not used on the storefront. Kept null so recipe copy is never shown. */
  materialsNote: string | null;
  /** Finished-unit weight only when the PDF states it. */
  netWeightGrams: number | null;
  netWeightOz: number | null;
  /** Retail USD. Always null in this extraction — not printed in the PDF. */
  price: number | null;
  compareAtPrice?: number | null;
  image: string;
  images: string[];
  active: boolean;
  /** True only for items the book flags as prototypes / not ready to sell. */
  prototypeOnly: boolean;
  source: CatalogSource;
}

export interface FirestoreProductDoc {
  name: string;
  nameEs: string;
  slug: string;
  sku: string;
  category: ProductCategory;
  line: ProductLine;
  catalogLabel: string;
  catalogPage: number | null;
  scentNotes: string | null;
  description: string | null;
  descriptionEs: string | null;
  materialsNote: string | null;
  netWeightGrams: number | null;
  netWeightOz: number | null;
  price: number | null;
  image: string;
  images: string[];
  active: boolean;
  prototypeOnly: boolean;
  source: CatalogSource;
}

export function toFirestoreProduct(product: Product): FirestoreProductDoc {
  return {
    name: product.name,
    nameEs: product.nameEs,
    slug: product.slug,
    sku: product.sku,
    category: product.category,
    line: product.line,
    catalogLabel: product.catalogLabel,
    catalogPage: product.catalogPage,
    scentNotes: product.scentNotes,
    description: product.description,
    descriptionEs: product.descriptionEs,
    materialsNote: product.materialsNote,
    netWeightGrams: product.netWeightGrams,
    netWeightOz: product.netWeightOz,
    price: product.price,
    image: product.image,
    images: product.images,
    active: product.active,
    prototypeOnly: product.prototypeOnly,
    source: product.source,
  };
}
