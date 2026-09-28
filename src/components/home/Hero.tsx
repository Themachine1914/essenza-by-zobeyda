import { Button } from "../ui/Button";
import { brand } from "../../data/brand";
import { useI18n } from "../../i18n/I18nProvider";

export function Hero() {
  const { locale, t } = useI18n();
  const subtitle = locale === "es" ? brand.subtitleEs : brand.subtitle;
  const tagline = locale === "es" ? brand.taglineEs : brand.tagline;

  return (
    <section className="blush-glow relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-rose-dark shadow-[var(--shadow-soft)] ring-1 ring-rose/10">
            <span aria-hidden="true">✿</span>
            {subtitle}
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.6rem]">
            {tagline}
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ink-soft lg:mx-0">{t.hero.lead}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button to="/shop" size="lg">
              {t.hero.shop}
            </Button>
            <Button to="/about" variant="secondary" size="lg">
              {t.hero.meet}
            </Button>
          </div>
          <p className="mt-6 text-sm text-ink-soft">{t.hero.note}</p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="grid grid-cols-[1.35fr_1fr] gap-3 sm:gap-4">
            <img
              src="/images/photos/ositos-de-rosas.jpg"
              alt={t.hero.photoMain}
              className="row-span-2 h-full w-full rounded-[2rem] object-cover shadow-[var(--shadow-plate)]"
            />
            <img
              src="/images/photos/esferas-de-flores.jpg"
              alt={t.hero.photoCandles}
              className="aspect-square w-full rounded-3xl object-cover shadow-[var(--shadow-soft)]"
            />
            <img
              src="/images/photos/jabon-gatito-rosa.jpg"
              alt={t.hero.photoSoap}
              className="aspect-square w-full rounded-3xl object-cover shadow-[var(--shadow-soft)]"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[var(--shadow-plate)] ring-1 ring-rose/10 sm:left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush text-lg text-rose" aria-hidden="true">
              ♥
            </span>
            <div className="text-left">
              <p className="text-sm font-semibold text-ink">{t.badges.love}</p>
              <p className="text-xs text-ink-soft">{t.hero.byZobeyda}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
