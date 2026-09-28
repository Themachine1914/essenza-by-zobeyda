import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductBySlug, relatedProducts } from "../lib/catalog";
import { useCartStore } from "../store/cartStore";
import { Button } from "../components/ui/Button";
import { formatPrice } from "../components/ui/PriceTag";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { ProductPhoto } from "../components/catalog/ProductPhoto";
import { useI18n } from "../i18n/I18nProvider";
import { productDescription, productName, productOtherName } from "../i18n/productCopy";

export function ProductPage() {
  const { slug } = useParams();
  const { locale, t } = useI18n();
  const product = slug ? getProductBySlug(slug) : undefined;
  const addItem = useCartStore((state) => state.addItem);
  const open = useCartStore((state) => state.open);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-3xl font-semibold">{t.product.missing}</h1>
        <Button to="/shop" className="mt-6">
          {t.product.back}
        </Button>
      </div>
    );
  }

  const related = relatedProducts(product);
  const name = productName(product, locale);
  const otherName = productOtherName(product, locale);
  const description = productDescription(product, locale);
  const categoryLabel = product.category === "candle" ? t.product.candle : t.product.soap;
  const categoryNav = product.category === "candle" ? t.nav.candles : t.nav.soaps;

  const shownImage = activeImage && product.images.includes(activeImage) ? activeImage : product.image;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
      <p className="text-sm text-ink-soft">
        <Link to="/shop" className="hover:text-rose">
          {t.product.shop}
        </Link>
        <span className="px-2">/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-rose">
          {categoryNav}
        </Link>
      </p>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <ProductPhoto src={shownImage} alt={name} frame="stage" className="shadow-[var(--shadow-plate)]" />
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((image) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(image)}
                  aria-label={name}
                  aria-pressed={image === shownImage}
                  className={[
                    "overflow-hidden rounded-2xl ring-2 transition",
                    image === shownImage ? "ring-rose" : "ring-transparent opacity-70 hover:opacity-100",
                  ].join(" ")}
                >
                  <img src={image} alt="" className="h-20 w-16 object-cover sm:h-24 sm:w-20" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-6">
          <span className="inline-block rounded-full bg-blush px-3 py-1 text-xs font-medium text-rose-dark">
            {categoryLabel}
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">{name}</h1>
          <p className="mt-2 font-script text-xl italic text-ink-soft">{otherName}</p>
          <p className="mt-6 text-xl font-medium text-rose-dark">{formatPrice(product.price, locale)}</p>
          {product.scentNotes && (
            <p className="mt-3 text-sm text-ink-soft">
              {t.product.scent}: {product.scentNotes}
            </p>
          )}
          {description && <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">{description}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={() => {
                addItem(product);
                open();
              }}
            >
              {t.product.add}
            </Button>
            <Button to="/shop" variant="secondary" size="lg">
              {t.product.continue}
            </Button>
          </div>
          <ul className="mt-10 space-y-3 rounded-3xl bg-white p-5 text-sm text-ink-soft shadow-[var(--shadow-soft)] ring-1 ring-rose/10">
            {[t.product.handmade, t.product.gift, t.footer.ships].map((line) => (
              <li key={line} className="flex items-center gap-3">
                <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-blush text-rose">
                  ✓
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-10 text-center font-display text-3xl font-semibold text-ink">{t.product.related}</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
