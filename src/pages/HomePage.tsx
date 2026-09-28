import { Link } from "react-router-dom";
import { Hero } from "../components/home/Hero";
import { TrustBadgeStrip } from "../components/home/TrustBadgeStrip";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { ZobeydaPortrait } from "../components/about/ZobeydaPortrait";
import { Button } from "../components/ui/Button";
import { brand } from "../data/brand";
import { catalogPreview, shopProducts } from "../lib/catalog";
import { interpolate } from "../i18n/messages";
import { useI18n } from "../i18n/I18nProvider";

const categoryTiles = [
  { category: "candle", image: "/images/photos/elefantitos.jpg" },
  { category: "soap", image: "/images/photos/jabones-piel.jpg" },
] as const;

const occasionImages = [
  "/images/photos/jabon-bebe.jpg",
  "/images/photos/mano-corazon.jpg",
  "/images/photos/jabon-corazones.jpg",
  "/images/photos/ramo-con-lazo.jpg",
];

const occasionLinks = [
  "/product/jabon-de-avena-y-miel-bebe",
  "/product/mano-corazon",
  "/shop?category=soap",
  "/product/ramo-con-lazo",
];

function SectionHeading({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-medium text-rose">{kicker}</p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
      {lead && <p className="mt-3 text-ink-soft">{lead}</p>}
    </div>
  );
}

export function HomePage() {
  const { t } = useI18n();
  const candles = catalogPreview("candle", 4);
  const soaps = catalogPreview("soap", 4);
  const total = shopProducts().length;

  return (
    <>
      <Hero />
      <TrustBadgeStrip />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <SectionHeading kicker={t.home.categoriesKicker} title={t.home.categoriesTitle} />
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {categoryTiles.map((tile) => {
            const isCandle = tile.category === "candle";
            return (
              <Link
                key={tile.category}
                to={`/shop?category=${tile.category}`}
                className="group relative block overflow-hidden rounded-[2rem] shadow-[var(--shadow-soft)]"
              >
                <img
                  src={tile.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-4 rounded-2xl bg-white/90 px-5 py-4 backdrop-blur-sm sm:inset-x-5 sm:bottom-5">
                  <div>
                    <h3 className="font-display text-2xl text-ink">{isCandle ? t.nav.candles : t.nav.soaps}</h3>
                    <p className="text-sm text-ink-soft">{isCandle ? t.home.candlesLead : t.home.soapsLead}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose text-white transition-colors group-hover:bg-rose-dark">
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-blush/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading kicker={t.home.occasionsKicker} title={t.home.occasionsTitle} lead={t.home.occasionsLead} />
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {t.home.occasions.map((occasion, index) => (
              <Link
                key={occasion.title}
                to={occasionLinks[index]}
                className="group overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-soft)] ring-1 ring-rose/10"
              >
                <img
                  src={occasionImages[index]}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-lg text-ink sm:text-xl">{occasion.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{occasion.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10">
        <SectionHeading kicker={t.home.candlesKicker} title={t.nav.candles} lead={t.home.candlesLead} />
        <ProductGrid products={candles} />
        <div className="mt-10 text-center">
          <Button to="/shop?category=candle" variant="secondary">
            {t.home.shopAllCandles}
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-10">
        <SectionHeading kicker={t.home.soapsKicker} title={t.nav.soaps} lead={t.home.soapsLead} />
        <ProductGrid products={soaps} />
        <div className="mt-10 text-center">
          <Button to="/shop?category=soap" variant="secondary">
            {t.home.shopAllSoaps}
          </Button>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2.5rem] bg-white p-6 shadow-[var(--shadow-soft)] ring-1 ring-rose/10 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-14">
          <ZobeydaPortrait className="mx-auto w-full max-w-sm lg:mx-0" />
          <div>
            <p className="text-sm font-medium text-rose">{t.home.ourStory}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{brand.founder.name}</h2>
            <p className="mt-1 font-script text-xl italic text-ink-soft">{t.founder.role}</p>
            <p className="mt-5 leading-relaxed text-ink-soft">{t.founder.story[0]}</p>
            <Button to="/about" variant="secondary" className="mt-6">
              {t.home.readBio}
            </Button>

            <h3 className="mt-12 font-display text-xl">{t.home.howTitle}</h3>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {t.howToOrder.map((step, index) => (
                <li key={step.title} className="flex gap-4 rounded-2xl bg-ivory-dim p-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose font-semibold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{step.title}</p>
                    <p className="mt-1 text-sm text-ink-soft">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <p className="px-6 pb-12 text-center text-sm text-ink-soft">{interpolate(t.home.count, { n: total })}</p>
    </>
  );
}
