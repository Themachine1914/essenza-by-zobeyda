import { Link, useParams } from "react-router-dom";
import { getProductBySlug, relatedProducts } from "../lib/catalog";
import { useCartStore } from "../store/cartStore";
import { Button } from "../components/ui/Button";
import { formatPrice } from "../components/ui/PriceTag";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { ProductPhoto } from "../components/catalog/ProductPhoto";
import { brand } from "../data/brand";

export function ProductPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const addItem = useCartStore((state) => state.addItem);
  const open = useCartStore((state) => state.open);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold">This piece is not in the catalog</h1>
        <Button to="/shop" className="mt-6">
          Back to shop
        </Button>
      </div>
    );
  }

  const related = relatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <p className="text-sm text-neutral-500">
        <Link to="/shop" className="hover:text-neutral-900">
          Shop
        </Link>
        <span className="px-2">/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-neutral-900">
          {brand.categoryNames[product.category]}
        </Link>
      </p>

      <div className="mt-10 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <ProductPhoto src={product.image} alt={product.name} frame="stage" className="lg:sticky lg:top-28" />

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            {product.category === "candle" ? "Candle" : "Soap"}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-lg text-neutral-500">{product.nameEs}</p>
          <p className="mt-6 text-lg text-neutral-900">{formatPrice(product.price)}</p>
          {product.scentNotes && (
            <p className="mt-3 text-sm text-neutral-500">Scent: {product.scentNotes}</p>
          )}
          {product.description && (
            <p className="mt-8 max-w-md text-base leading-7 text-neutral-700">{product.description}</p>
          )}
          {product.descriptionEs && (
            <p className="mt-4 max-w-md text-base leading-7 text-neutral-500">{product.descriptionEs}</p>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              onClick={() => {
                addItem(product);
                open();
              }}
            >
              Add to basket
            </Button>
            <Button to="/shop" variant="secondary">
              Continue shopping
            </Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-12 text-center text-xs font-semibold uppercase tracking-[0.2em] text-neutral-900">
            You may also like
          </h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
