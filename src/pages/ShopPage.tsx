import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { CatalogFilters } from "../components/catalog/CatalogFilters";
import { ProductGrid } from "../components/catalog/ProductGrid";
import { filterCatalog } from "../lib/catalog";
import type { ProductCategory } from "../types/product";

export function ShopPage() {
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
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="mb-14 text-center">
        <h1 className="font-body text-sm font-medium uppercase tracking-[0.22em] text-ink">Shop</h1>
        <p className="mt-3 text-sm text-ink-soft">
          {products.length} handmade pieces. Prices on request.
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
