import { Link } from "react-router-dom";
import logoUrl from "../../assets/logo/essenza-wordmark.svg";
import { brand } from "../../data/brand";
import { WaxDivider } from "../ui/WaxDivider";

const SHOP_LINKS = [
  { to: "/shop?category=candle", label: "Candles" },
  { to: "/shop?category=soap", label: "Soaps" },
  { to: "/shop", label: "Shop All" },
];

const CARE_LINKS = [
  { to: "/shipping-policy", label: "Shipping Policy" },
  { to: "/returns-policy", label: "Returns & Exchanges" },
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/about", label: "Our Story" },
];

export function Footer() {
  return (
    <footer className="bg-ivory-dim">
      <WaxDivider tone="mauve" />
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-4 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-1">
            <img src={logoUrl} alt="Essenza by Zobeyda" className="h-9 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {brand.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ink">
              Shop
            </h3>
            <ul className="mt-4 space-y-2">
              {SHOP_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-soft transition-colors hover:text-wine"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ink">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2">
              {CARE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-soft transition-colors hover:text-wine"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm uppercase tracking-wider text-ink">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>United States shipping</li>
              <li>PayPal or Zelle at checkout</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-ink-soft sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Essenza by Zobeyda. All rights reserved.</p>
          <p>Hecho con amor.</p>
        </div>
      </div>
    </footer>
  );
}
