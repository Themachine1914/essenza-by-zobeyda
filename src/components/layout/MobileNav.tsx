import { Link } from "react-router-dom";
import { navLinks } from "./navLinks";
import { useI18n } from "../../i18n/I18nProvider";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const { t } = useI18n();
  const links = navLinks(t);

  return (
    <div
      className={[
        "fixed inset-0 z-50 md:hidden",
        isOpen ? "pointer-events-auto" : "pointer-events-none hidden",
      ].join(" ")}
      aria-hidden={!isOpen}
    >
      <div
        onClick={onClose}
        className={[
          "absolute inset-0 bg-noir/40 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />
      <nav
        className={[
          "absolute right-0 top-0 flex h-full w-72 flex-col gap-1 bg-ivory px-6 py-8 shadow-plate transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.nav.closeMenu}
          className="mb-6 self-end text-2xl text-ink-soft"
        >
          &times;
        </button>
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            className="border-b border-ink/10 py-3 font-display text-lg text-ink"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
