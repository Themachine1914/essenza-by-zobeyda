import { brand } from "../data/brand";
import { Flourish } from "../components/ui/Flourish";
import { ZobeydaPortrait } from "../components/about/ZobeydaPortrait";
import { useI18n } from "../i18n/I18nProvider";

export function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{t.about.kicker}</p>
      <Flourish className="mt-3" />
      <h1 className="mt-3 font-display text-4xl">{brand.name}</h1>
      <p className="mt-2 font-script text-xl italic text-ink-soft">{t.founder.role}</p>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <ZobeydaPortrait className="mx-auto w-full max-w-md lg:mx-0 lg:sticky lg:top-28" />
        <div>
          <h2 className="font-display text-3xl">{brand.founder.name}</h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink">
            {t.founder.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-8 font-script text-xl italic">{t.founder.signOff}</p>
        </div>
      </div>
    </div>
  );
}
