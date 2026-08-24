interface PriceTagProps {
  price: number | null;
  compareAtPrice?: number | null;
  className?: string;
}

export function formatPrice(price: number | null) {
  if (price === null) return "Price on request";
  return price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

export function PriceTag({
  price,
  compareAtPrice,
  className = "",
}: PriceTagProps) {
  return (
    <span className={["inline-flex items-baseline gap-2 font-body tracking-wide", className].join(" ")}>
      <span className="text-ink">{formatPrice(price)}</span>
      {price !== null && compareAtPrice && compareAtPrice > price && (
        <span className="text-sm text-ink-soft line-through">
          {formatPrice(compareAtPrice)}
        </span>
      )}
    </span>
  );
}
