import { Link } from "react-router-dom";
import { useCartStore } from "../../store/cartStore";
import { PriceTag } from "../ui/PriceTag";
import { Button } from "../ui/Button";
import { ProductPhoto } from "../catalog/ProductPhoto";
import { useI18n } from "../../i18n/I18nProvider";
import { productName } from "../../i18n/productCopy";

export function CartDrawer() {
  const { locale, t } = useI18n();
  const { lines, isOpen, close, setQty, removeItem } = useCartStore();
  const subtotal = useCartStore((state) => state.subtotal());
  const pricesPending = lines.some((line) => line.product.price === null);

  return (
    <div
      className={[
        "fixed inset-0 z-50",
        isOpen ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label={t.cart.close}
        onClick={close}
        className={[
          "absolute inset-0 bg-noir/40 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />
      <aside
        className={[
          "absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-plate transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 className="font-display text-2xl">{t.cart.yourBasket}</h2>
          <button type="button" onClick={close} className="text-2xl text-ink-soft" aria-label={t.cart.closeSimple}>
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <p className="pt-10 text-center text-ink-soft">{t.cart.empty}</p>
          ) : (
            <ul className="space-y-5">
              {lines.map((line) => {
                const name = productName(line.product, locale);
                return (
                  <li key={line.product.id} className="flex gap-4">
                    <ProductPhoto src={line.product.image} alt="" frame="thumb" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-ink">{name}</p>
                      <PriceTag price={line.product.price} className="mt-1" />
                      <div className="mt-2 flex items-center gap-2">
                        <label className="sr-only" htmlFor={`qty-${line.product.id}`}>
                          {t.cart.quantity}
                        </label>
                        <input
                          id={`qty-${line.product.id}`}
                          type="number"
                          min={1}
                          value={line.qty}
                          onChange={(event) => setQty(line.product.id, Number(event.target.value))}
                          className="w-16 rounded-sm border border-ink/15 bg-white px-2 py-1 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeItem(line.product.id)}
                          className="text-xs uppercase tracking-wider text-ink-soft hover:text-rose"
                        >
                          {t.cart.remove}
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-ink/10 px-6 py-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm uppercase tracking-wider text-ink-soft">{t.cart.subtotal}</span>
            {pricesPending ? (
              <span className="font-body tracking-wide text-ink">{t.price.onRequest}</span>
            ) : (
              <PriceTag price={subtotal} />
            )}
          </div>
          <Button to="/checkout" className="w-full" onClick={close}>
            {t.cart.checkout}
          </Button>
          <Link
            to="/cart"
            onClick={close}
            className="mt-3 block text-center text-sm text-ink-soft hover:text-rose"
          >
            {t.cart.viewFull}
          </Link>
        </div>
      </aside>
    </div>
  );
}
