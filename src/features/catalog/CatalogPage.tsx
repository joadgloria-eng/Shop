import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/product/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import type { ProductFilters } from "@/services/products";

const SORT_OPTIONS: { value: NonNullable<ProductFilters["sort"]>; label: string }[] = [
  { value: "nouveautes", label: "Nouveautés" },
  { value: "prix_asc", label: "Prix croissant" },
  { value: "prix_desc", label: "Prix décroissant" },
  { value: "meilleures_ventes", label: "Meilleures ventes" }
];

export function CatalogPage() {
  const [params, setParams] = useSearchParams();

  const filters: ProductFilters = useMemo(
    () => ({
      search: params.get("q") ?? undefined,
      categorySlug: params.get("categorie") ?? undefined,
      minPrice: params.get("prixMin") ? Number(params.get("prixMin")) : undefined,
      maxPrice: params.get("prixMax") ? Number(params.get("prixMax")) : undefined,
      sort: (params.get("tri") as ProductFilters["sort"]) ?? "nouveautes"
    }),
    [params]
  );

  const { data: products, isLoading } = useProducts(filters);
  const { data: categories } = useCategories();

  function update(key: string, value: string | null) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  }

  return (
    <section className="mx-auto max-w-7xl px-8 py-16">
      <h1 className="mb-1 font-display text-4xl">Notre collection</h1>
      <p className="mb-10 text-muted">
        {isLoading ? "Chargement…" : `${products?.length ?? 0} résultats`}
      </p>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="flex flex-col gap-8">
          <input
            defaultValue={filters.search ?? ""}
            onChange={(e) => update("q", e.target.value || null)}
            placeholder="Rechercher une basket…"
            className="rounded-full border border-line bg-card px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-orange"
          />

          <div>
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-muted">Catégorie</h3>
            <div className="flex flex-col gap-2">
              <FilterOption
                label="Toutes"
                active={!filters.categorySlug}
                onClick={() => update("categorie", null)}
              />
              {categories?.map((cat) => (
                <FilterOption
                  key={cat.id}
                  label={cat.nom}
                  active={filters.categorySlug === cat.slug}
                  onClick={() => update("categorie", cat.slug)}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-muted">Prix</h3>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                defaultValue={filters.minPrice ?? ""}
                onBlur={(e) => update("prixMin", e.target.value || null)}
                className="w-full rounded-lg border border-line bg-card px-3 py-2 text-sm outline-none focus:border-orange"
              />
              <span className="text-muted">–</span>
              <input
                type="number"
                placeholder="Max"
                defaultValue={filters.maxPrice ?? ""}
                onBlur={(e) => update("prixMax", e.target.value || null)}
                className="w-full rounded-lg border border-line bg-card px-3 py-2 text-sm outline-none focus:border-orange"
              />
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex justify-end">
            <select
              value={filters.sort}
              onChange={(e) => update("tri", e.target.value)}
              className="rounded-full border border-line bg-card px-4 py-2.5 text-sm outline-none focus:border-orange"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
            {isLoading && <p className="col-span-full text-muted">Chargement des produits…</p>}
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {!isLoading && products?.length === 0 && (
              <p className="col-span-full text-muted">Aucune basket ne correspond à ces critères.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterOption({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
        active ? "bg-orange text-black" : "text-ink hover:bg-charcoal"
      }`}
    >
      {label}
    </button>
  );
}
