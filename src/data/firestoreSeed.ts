import { products, specialLineProducts } from "./products.seed";
import { toFirestoreProduct, type FirestoreProductDoc } from "../types/product";

/** Documents for Firestore collection `products`. One doc per catalog SKU. */
export const firestoreCatalogProducts: FirestoreProductDoc[] =
  products.map(toFirestoreProduct);

/** Optional extra docs (Passion for Men, Essenza Íntima). Import only after approval. */
export const firestoreSpecialLineProducts: FirestoreProductDoc[] =
  specialLineProducts.map(toFirestoreProduct);
