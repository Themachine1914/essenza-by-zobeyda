import { Flourish } from "../components/ui/Flourish";
import { useI18n } from "../i18n/I18nProvider";

export function ShippingPage() {
  const { t } = useI18n();
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{t.shipping.kicker}</p>
      <Flourish className="mt-3" />
      <h1 className="mt-3 font-display text-4xl">{t.shipping.title}</h1>
      <div className="mt-8 space-y-4 text-ink-soft">
        <p>{t.shipping.p1}</p>
        <p>{t.shipping.p2}</p>
        <p>{t.shipping.p3}</p>
        <p>{t.shipping.p4}</p>
        <p>{t.shipping.p5}</p>
      </div>
    </article>
  );
}
