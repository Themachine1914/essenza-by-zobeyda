import { Flourish } from "../components/ui/Flourish";

export function ReturnsPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Policy</p>
      <Flourish className="mt-3" />
      <h1 className="mt-3 font-display text-4xl">Returns & exchanges</h1>
      <div className="mt-8 space-y-4 text-ink-soft">
        <p>
          Handmade candles and soaps are poured to order. If a piece arrives damaged or is not what
          you ordered, contact us within 7 days of delivery with photos of the parcel and product.
        </p>
        <p>
          We cannot accept returns of used soaps or candles that have been burned, for hygiene and
          safety reasons.
        </p>
        <p>
          Approved replacements ship after we confirm the issue. Refunds, when issued, go back to
          the original PayPal payment or, for Zelle, via a transfer to the sending account.
        </p>
      </div>
    </article>
  );
}
