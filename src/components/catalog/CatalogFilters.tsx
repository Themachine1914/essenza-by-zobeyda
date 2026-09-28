import type { ProductCategory } from "../../types/product";
import { useI18n } from "../../i18n/I18nProvider";

interface CatalogFiltersProps {
  category: ProductCategory | "all";
  query: string;
  onCategory: (value: ProductCategory | "all") => void;
  onQuery: (value: string) => void;
}

export function CatalogFilters({
  category,
  query,
  onCategory,
  onQuery,
}: CatalogFiltersProps) {
  const { t } = useI18n();
  const categories: { id: ProductCategory | "all"; label: string }[] = [
    { id: "all", label: t.shop.all },
    { id: "candle", label: t.nav.candles },
    { id: "soap", label: t.nav.soaps },
  ];

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">{t.shop.filter}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onCategory(item.id)}
              className={[
                "rounded-full border px-4 py-2 text-sm tracking-wide transition-colors",
                category === item.id
                  ? "border-rose bg-rose text-white"
                  : "border-ink/15 text-ink-soft hover:border-rose hover:text-rose",
              ].join(" ")}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <label className="block w-full lg:max-w-xs">
        <span className="sr-only">{t.shop.search}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder={t.shop.searchPlaceholder}
          className="w-full rounded-full border border-ink/15 bg-white/70 px-4 py-2.5 text-sm text-ink outline-none placeholder:text-ink-soft/60 focus:border-rose"
        />
      </label>
    </div>
  );
}
