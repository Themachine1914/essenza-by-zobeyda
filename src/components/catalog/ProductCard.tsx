import { Link } from "react-router-dom";
import type { Product } from "../../types/product";
import { formatPrice } from "../ui/PriceTag";
import { ProductPhoto } from "./ProductPhoto";
import { useI18n } from "../../i18n/I18nProvider";
import { productName } from "../../i18n/productCopy";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, t } = useI18n();
  const name = productName(product, locale);
  const category = product.category === "candle" ? t.product.candle : t.product.soap;

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group flex flex-col rounded-3xl bg-white p-2.5 shadow-[var(--shadow-soft)] ring-1 ring-rose/10 transition-transform duration-300 motion-safe:hover:-translate-y-1"
    >
      <div className="relative">
        <ProductPhoto src={product.image} alt={name} />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-rose-dark backdrop-blur-sm">
          {category}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <h3 className="font-display text-base leading-snug text-ink sm:text-lg">{name}</h3>
        <div className="mt-auto flex items-center justify-between pt-3">
          <p className="text-sm text-ink-soft">{formatPrice(product.price, locale)}</p>
          <span className="hidden text-sm font-medium text-rose transition-colors group-hover:text-rose-dark sm:inline">
            {t.product.view} →
          </span>
        </div>
      </div>
    </Link>
  );
}
