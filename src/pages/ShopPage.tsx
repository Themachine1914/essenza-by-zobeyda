import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { CatalogFilters } from "../components/catalog/CatalogFilters";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { filterCatalog } from "../lib/catalog";
import type { ProductCategory } from "../types/product";
import { interpolate } from "../i18n/messages";
import { useI18n } from "../i18n/I18nProvider";

export function ShopPage() {
  const { t } = useI18n();
  const [params, setParams] = useSearchParams();
  const category = (params.get("category") as ProductCategory | null) ?? "all";
  const query = params.get("q") ?? "";

  const products = useMemo(
    () =>
      filterCatalog({
        category: category === "candle" || category === "soap" ? category : "all",
        query,
      }),
    [category, query],
  );

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params);
    Object.entries(next).forEach(([key, value]) => {
      if (!value || value === "all") merged.delete(key);
      else merged.set(key, value);
    });
    setParams(merged, { replace: true });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
      <div className="mb-10 text-center">
        <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">{t.shop.title}</h1>
        <p className="mt-3 text-ink-soft">
          {interpolate(t.shop.count, { n: products.length })}
        </p>
      </div>
      <CatalogFilters
        category={category === "candle" || category === "soap" ? category : "all"}
        query={query}
        onCategory={(value) => update({ category: value })}
        onQuery={(value) => update({ q: value })}
      />
      <div className="mt-10">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
