import { Link } from "react-router-dom";
import type { Product } from "../../types/product";
import { formatPrice } from "../ui/PriceTag";
import { ProductPhoto } from "./ProductPhoto";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.slug}`} className="group block">
      <ProductPhoto src={product.image} alt={product.name} />
      <div className="mt-5 space-y-2 text-center">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ink">
          {product.name}
        </h3>
        <p className="text-sm text-ink">{formatPrice(product.price)}</p>
        {product.description && (
          <p className="mx-auto max-w-[16rem] pt-1 text-[13px] leading-relaxed text-ink-soft">
            {product.description}
          </p>
        )}
      </div>
    </Link>
  );
}
