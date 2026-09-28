import { useI18n } from "../../i18n/I18nProvider";

/** Studio photo, not the catalog cover. Swap for a photo of Zobeyda when one is available. */
export const ZOBEYDA_PORTRAIT = "/images/photos/set-spa.jpg";

export function ZobeydaPortrait({ className = "" }: { className?: string }) {
  const { t } = useI18n();

  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-3xl bg-blush shadow-[var(--shadow-soft)] ring-1 ring-rose/10">
        <img
          src={ZOBEYDA_PORTRAIT}
          alt={t.about.portraitAlt}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <figcaption className="mt-4 text-center">
        <p className="font-script text-xl italic text-rose-dark">{t.founder.signOff}</p>
      </figcaption>
    </figure>
  );
}
