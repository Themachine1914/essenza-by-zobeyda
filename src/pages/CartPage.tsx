import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { PriceTag } from "../components/ui/PriceTag";
import { Button } from "../components/ui/Button";
import { ProductPhoto } from "../components/catalog/ProductPhoto";
import { useI18n } from "../i18n/I18nProvider";
import { productName, productOtherName } from "../i18n/productCopy";

export function CartPage() {
  const { locale, t } = useI18n();
  const lines = useCartStore((state) => state.lines);
  const setQty = useCartStore((state) => state.setQty);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = useCartStore((state) => state.subtotal());
  const pricesPending = lines.some((line) => line.product.price === null);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 lg:px-10">
      <h1 className="font-display text-4xl">{t.cart.title}</h1>
      {lines.length === 0 ? (
        <p className="mt-8 text-ink-soft">
          {t.cart.emptyBrowse}{" "}
          <Link to="/shop" className="text-wine underline">
            {t.cart.browse}
          </Link>
          .
        </p>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-ink/10">
            {lines.map((line) => {
              const name = productName(line.product, locale);
              return (
                <li key={line.product.id} className="flex flex-col gap-4 py-6 sm:flex-row">
                  <ProductPhoto src={line.product.image} alt="" frame="thumb" />
                  <div className="flex-1">
                    <Link to={`/product/${line.product.slug}`} className="font-display text-xl hover:text-rose">
                      {name}
                    </Link>
                    <p className="text-sm italic text-ink-soft">{productOtherName(line.product, locale)}</p>
                    <PriceTag price={line.product.price} className="mt-2" />
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={1}
                      value={line.qty}
                      onChange={(event) => setQty(line.product.id, Number(event.target.value))}
                      className="w-16 rounded-sm border border-ink/15 px-2 py-1"
                      aria-label={`${t.cart.quantity} ${name}`}
                    />
                    <button
                      type="button"
                      onClick={() => removeItem(line.product.id)}
                      className="text-xs uppercase tracking-wider text-ink-soft hover:text-rose"
                    >
                      {t.cart.remove}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm uppercase tracking-wider text-ink-soft">{t.cart.subtotal}</p>
              {pricesPending ? (
                <p className="font-body text-lg tracking-wide text-ink">{t.price.onRequest}</p>
              ) : (
                <PriceTag price={subtotal} />
              )}
            </div>
            <Button to="/checkout" size="lg">
              {t.cart.checkout}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
