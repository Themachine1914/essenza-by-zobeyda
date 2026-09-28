import { useState } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/cartStore";
import { useI18n } from "../../i18n/I18nProvider";
import { AnnouncementBar } from "./AnnouncementBar";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileNav } from "./MobileNav";
import { navLinks } from "./navLinks";
import logoUrl from "../../assets/logo/essenza-wordmark.svg";

export function Header() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const { t } = useI18n();
  const links = navLinks(t);
  const itemCount = useCartStore((state) => state.lines.reduce((sum, line) => sum + line.qty, 0));
  const openCart = useCartStore((state) => state.open);

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-sm">
      <AnnouncementBar />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="shrink-0">
          <img src={logoUrl} alt="Essenza by Zobeyda" className="h-10 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium tracking-wide text-ink-soft transition-colors hover:text-rose"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <LanguageSwitch />
          <button
            type="button"
            onClick={openCart}
            aria-label={t.nav.openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:border-rose hover:text-rose"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 8H6"
              />
              <circle cx="9" cy="20" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="17" cy="20" r="1.4" fill="currentColor" stroke="none" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileNavOpen(true)}
            aria-label={t.nav.openMenu}
            className="flex h-10 w-10 items-center justify-center text-ink md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="h-6 w-6"
            >
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      <MobileNav isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
    </header>
  );
}
