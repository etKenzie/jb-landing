"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import ProductCard from "@/components/catalog/ProductCard";
import { categories, products, type Category } from "@/lib/catalog";
import { presentProduct } from "@/lib/localize";

export default function CatalogBrowser() {
  const { locale, m } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const item = presentProduct(product, locale);
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        needle.length === 0 ||
        item.name.toLowerCase().includes(needle) ||
        item.summary.toLowerCase().includes(needle) ||
        product.en.name.toLowerCase().includes(needle) ||
        product.id.name.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [query, category, locale]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <label className="sr-only" htmlFor="catalog-search">
          {m.catalog.searchLabel}
        </label>
        <input
          id="catalog-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={m.catalog.searchPlaceholder}
          className="w-full rounded-full border border-line bg-frost px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-glacier"
        />
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={category === "All"}
            label={`${m.catalog.all} ${products.length}`}
            onClick={() => setCategory("All")}
          />
          {categories.map((item) => {
            const count = products.filter((product) => product.category === item).length;
            return (
              <FilterChip
                key={item}
                active={category === item}
                label={`${m.categories[item]} ${count}`}
                onClick={() => setCategory(item)}
              />
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 rounded-3xl border border-dashed border-line bg-frost px-6 py-12 text-center text-sm text-muted">
          {m.catalog.empty}
        </p>
      ) : (
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition-colors ${
        active
          ? "bg-navy text-white"
          : "border border-line bg-frost text-navy hover:border-navy/30"
      }`}
    >
      {label}
    </button>
  );
}
