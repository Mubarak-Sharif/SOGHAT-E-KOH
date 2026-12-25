"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import ProductCard from "./ProductCard";
import { products, shopFilters, type CategoryId } from "@/lib/products";

export default function ProductGrid({ initialCategory = "all" }: { initialCategory?: CategoryId | "all" }) {
  const [cat, setCat] = useState<CategoryId | "all">(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const catOk = cat === "all" || p.category === cat;
        const q = query.trim().toLowerCase();
        const qOk =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q);
        return catOk && qOk;
      }),
    [cat, query]
  );

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
          {shopFilters.map((f) => (
            <button
              key={f.id}
              className={cat === f.id ? "chip active" : "chip"}
              onClick={() => setCat(f.id)}
              aria-pressed={cat === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="search-wrap">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search shilajit, badam, honey..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Product search"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="text-[var(--muted)]">
          Is naam ka koi product nahi mila. Search badal kar dekhein, ya WhatsApp par pooch lein, hum guide kar denge.
        </p>
      ) : (
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
