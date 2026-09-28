import type { Messages } from "../../i18n/messages";

export function navLinks(t: Messages) {
  return [
    { to: "/shop", label: t.nav.shopAll },
    { to: "/shop?category=candle", label: t.nav.candles },
    { to: "/shop?category=soap", label: t.nav.soaps },
    { to: "/about", label: t.nav.about },
  ];
}
