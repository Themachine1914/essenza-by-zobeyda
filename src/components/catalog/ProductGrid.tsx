import type { Product } from "../../types/product";
import { ProductCard } from "./ProductCard";
import { useI18n } from "../../i18n/I18nProvider";

export function ProductGrid({ products }: { products: Product[] }) {
  const { t } = useI18n();

  if (products.length === 0) {
    return <p className="py-16 text-center text-ink-soft">{t.shop.empty}</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
