import type { Product } from "../types/product";
import type { Locale } from "./messages";

export function productName(product: Product, locale: Locale): string {
  return locale === "es" ? product.nameEs : product.name;
}

export function productOtherName(product: Product, locale: Locale): string {
  return locale === "es" ? product.name : product.nameEs;
}

export function productDescription(product: Product, locale: Locale): string | null {
  return locale === "es" ? product.descriptionEs : product.description;
}
