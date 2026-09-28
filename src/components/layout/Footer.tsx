import { Link } from "react-router-dom";
import logoUrl from "../../assets/logo/essenza-wordmark.svg";
import { brand } from "../../data/brand";
import { useI18n } from "../../i18n/I18nProvider";
import { WaxDivider } from "../ui/WaxDivider";

export function Footer() {
  const { locale, t } = useI18n();
  const tagline = locale === "es" ? brand.taglineEs : brand.tagline;
  const shopLinks = [
    { to: "/shop?category=candle", label: t.nav.candles },
    { to: "/shop?category=soap", label: t.nav.soaps },
    { to: "/shop", label: t.nav.shopAll },
  ];
  const careLinks = [
    { to: "/shipping-policy", label: t.footer.shipping },
    { to: "/returns-policy", label: t.footer.returns },
    { to: "/privacy-policy", label: t.footer.privacy },
    { to: "/about", label: t.footer.story },
  ];

  return (
    <footer className="bg-blush/60">
      <WaxDivider tone="mauve" />
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-4 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-1">
            <img src={logoUrl} alt="Essenza by Zobeyda" className="h-9 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">{tagline}</p>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ink">{t.footer.shop}</h3>
            <ul className="mt-4 space-y-2">
              {shopLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-soft transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ink">{t.footer.care}</h3>
            <ul className="mt-4 space-y-2">
              {careLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-soft transition-colors hover:text-rose"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ink">{t.footer.contact}</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>{t.footer.ships}</li>
              <li>{t.footer.pay}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-ink-soft sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Essenza by Zobeyda. {t.footer.rights}
          </p>
          <p>{t.footer.love}</p>
        </div>
      </div>
    </footer>
  );
}
