"use client";

import { useMemo, useState } from "react";
import { categories, products, type Category } from "@/lib/catalog";
import ProductCard from "@/components/catalog/ProductCard";

export default function CatalogBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        needle.length === 0 ||
        product.name.toLowerCase().includes(needle) ||
        product.summary.toLowerCase().includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <label className="sr-only" htmlFor="catalog-search">
          Search the catalog
        </label>
        <input
          id="catalog-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search dory, fries, mozzarella…"
          className="w-full rounded-full border border-line bg-frost px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-glacier"
        />
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={category === "All"}
            label={`All ${products.length}`}
            onClick={() => setCategory("All")}
          />
          {categories.map((item) => {
            const count = products.filter((product) => product.category === item).length;
            return (
              <FilterChip
                key={item}
                active={category === item}
                label={`${item} ${count}`}
                onClick={() => setCategory(item)}
              />
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 rounded-3xl border border-dashed border-line bg-frost px-6 py-12 text-center text-sm text-muted">
          Nothing matches that search. Try another name, or send the item
          through the contact form.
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
