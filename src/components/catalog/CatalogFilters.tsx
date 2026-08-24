import type { ProductCategory } from "../../types/product";

interface CatalogFiltersProps {
  category: ProductCategory | "all";
  query: string;
  onCategory: (value: ProductCategory | "all") => void;
  onQuery: (value: string) => void;
}

const CATEGORIES: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "candle", label: "Candles" },
  { id: "soap", label: "Soaps" },
];

export function CatalogFilters({
  category,
  query,
  onCategory,
  onQuery,
}: CatalogFiltersProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-soft">Filter</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onCategory(item.id)}
              className={[
                "rounded-full border px-4 py-2 text-sm tracking-wide transition-colors",
                category === item.id
                  ? "border-wine bg-wine text-ivory"
                  : "border-ink/15 text-ink-soft hover:border-gold hover:text-gold",
              ].join(" ")}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <label className="block w-full lg:max-w-xs">
        <span className="sr-only">Search the catalog</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search by name or scent"
          className="w-full rounded-full border border-ink/15 bg-white/70 px-4 py-2.5 text-sm text-ink outline-none placeholder:text-ink-soft/60 focus:border-gold"
        />
      </label>
    </div>
  );
}
