import { Link } from "react-router-dom";
import { Hero } from "../components/home/Hero";
import { TrustBadgeStrip } from "../components/home/TrustBadgeStrip";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { ProductPhoto } from "../components/catalog/ProductPhoto";
import { Button } from "../components/ui/Button";
import { brand } from "../data/brand";
import { catalogPreview, shopProducts } from "../lib/catalog";

export function HomePage() {
  const candles = catalogPreview("candle", 4);
  const soaps = catalogPreview("soap", 4);
  const total = shopProducts().length;

  return (
    <>
      <Hero />
      <TrustBadgeStrip />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2">
          <Link to="/shop?category=candle" className="group block text-center">
            <ProductPhoto src="/images/products/candle-01.png?v=6" frame="wide" />
            <h2 className="mt-5 font-body text-xs font-medium uppercase tracking-[0.22em] text-ink">
              Candles
            </h2>
          </Link>
          <Link to="/shop?category=soap" className="group block text-center">
            <ProductPhoto src="/images/products/soap-05.png?v=6" frame="wide" />
            <h2 className="mt-5 font-body text-xs font-medium uppercase tracking-[0.22em] text-ink">
              Soaps
            </h2>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-10">
        <div className="mb-12 text-center">
          <h2 className="font-body text-xs font-medium uppercase tracking-[0.22em] text-ink">
            Candles
          </h2>
        </div>
        <ProductGrid products={candles} />
        <div className="mt-8 text-center">
          <Button to="/shop?category=candle" variant="secondary">
            Shop all candles
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mb-12 text-center">
          <h2 className="font-body text-xs font-medium uppercase tracking-[0.22em] text-ink">
            Soaps
          </h2>
        </div>
        <ProductGrid products={soaps} />
        <div className="mt-8 text-center">
          <Button to="/shop?category=soap" variant="secondary">
            Shop all soaps
          </Button>
        </div>
      </section>

      <section className="bg-ivory-dim">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Our story</p>
            <h2 className="mt-3 font-display text-3xl">{brand.founder.name}</h2>
            <p className="mt-4 text-ink-soft">{brand.story[0]}</p>
            <Button to="/about" variant="secondary" className="mt-6">
              Read the biography
            </Button>
          </div>
          <ol className="space-y-5">
            {brand.howToOrder.map((step) => (
              <li key={step.step} className="border-t border-ink/10 pt-4">
                <p className="text-xs text-ink-soft">Step {step.step}</p>
                <h3 className="mt-1 font-display text-xl">{step.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <p className="px-6 py-8 text-center text-sm text-ink-soft">
        {total} pieces · Prices on request until confirmed
      </p>
    </>
  );
}
