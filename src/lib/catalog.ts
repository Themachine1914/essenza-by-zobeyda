import { products } from "../data/products.seed";
import type { Product, ProductCategory } from "../types/product";

export function shopProducts(): Product[] {
  return products.filter(
    (product) => product.active && product.line === "essenza" && Boolean(product.image),
  );
}

export function getProductBySlug(slug: string): Product | undefined {
  return shopProducts().find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return shopProducts().find((product) => product.id === id);
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  return shopProducts()
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, limit);
}

export function filterCatalog(options: {
  category?: ProductCategory | "all";
  query?: string;
}): Product[] {
  const query = options.query?.trim().toLowerCase() ?? "";
  return shopProducts().filter((product) => {
    if (options.category && options.category !== "all" && product.category !== options.category) {
      return false;
    }
    if (!query) return true;
    return [product.name, product.nameEs, product.scentNotes, product.description, product.descriptionEs]
      .filter(Boolean)
      .some((field) => field!.toLowerCase().includes(query));
  });
}

export function catalogPreview(category: ProductCategory, limit = 4): Product[] {
  return shopProducts().filter((product) => product.category === category).slice(0, limit);
}

export function pricesReady(items: Product[]): boolean {
  return items.length > 0 && items.every((product) => product.price !== null);
}
