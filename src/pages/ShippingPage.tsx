import { Flourish } from "../components/ui/Flourish";

export function ShippingPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Policy</p>
      <Flourish className="mt-3" />
      <h1 className="mt-3 font-display text-4xl">Shipping</h1>
      <div className="mt-8 space-y-4 text-ink-soft">
        <p>Essenza by Zobeyda ships finished candles and soaps within the United States.</p>
        <p>
          Orders are packed by hand after payment is confirmed. PayPal orders are packed after
          capture. Zelle orders are packed after the receipt is verified.
        </p>
        <p>
          Because pieces are made in small batches, transit times are confirmed at fulfillment.
          You will receive tracking once the parcel leaves the studio.
        </p>
        <p>
          Retail prices and shipping rates will appear at checkout once they are confirmed. Until
          then, product pages show Price TBD.
        </p>
        <p>We currently do not offer international shipping.</p>
      </div>
    </article>
  );
}
