import { useI18n } from "../../i18n/I18nProvider";
import type { Locale } from "../../i18n/messages";
import { messages } from "../../i18n/messages";

interface PriceTagProps {
  price: number | null;
  compareAtPrice?: number | null;
  className?: string;
}

export function formatPrice(price: number | null, locale: Locale = "en") {
  if (price === null) return messages[locale].price.onRequest;
  return price.toLocaleString(locale === "es" ? "es-US" : "en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function PriceTag({
  price,
  compareAtPrice,
  className = "",
}: PriceTagProps) {
  const { locale } = useI18n();
  return (
    <span className={["inline-flex items-baseline gap-2 font-body tracking-wide", className].join(" ")}>
      <span className="text-ink">{formatPrice(price, locale)}</span>
      {price !== null && compareAtPrice && compareAtPrice > price && (
        <span className="text-sm text-ink-soft line-through">
          {formatPrice(compareAtPrice, locale)}
        </span>
      )}
    </span>
  );
}
