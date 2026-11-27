"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function SearchBar({
  initialQuery,
  initialCategory,
  initialMaxPrice,
}: {
  initialQuery: string;
  initialCategory: string;
  initialMaxPrice: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);

  function handleSearch() {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    if (maxPrice) params.set("maxPrice", maxPrice);
    const qs = params.toString();
    startTransition(() => {
      router.push(qs ? `/?${qs}` : "/");
    });
  }

  return (
    <div className="flex flex-wrap gap-3 items-end">
      <div className="flex-1 min-w-[200px]">
        <label
          className="block text-xs font-medium mb-1"
          style={{ color: "var(--fg-muted)" }}
        >
          Search
        </label>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. red hoodie"
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
            color: "var(--fg)",
          }}
        />
      </div>

      <div className="min-w-[140px]">
        <label
          className="block text-xs font-medium mb-1"
          style={{ color: "var(--fg-muted)" }}
        >
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
            color: "var(--fg)",
          }}
        >
          <option value="">All</option>
          <option value="hoodies">Hoodies</option>
          <option value="tees">Tees</option>
          <option value="caps">Caps</option>
          <option value="bags">Bags</option>
        </select>
      </div>

      <div className="min-w-[120px]">
        <label
          className="block text-xs font-medium mb-1"
          style={{ color: "var(--fg-muted)" }}
        >
          Max price
        </label>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="e.g. 10"
          min="0"
          step="0.01"
          className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
            color: "var(--fg)",
          }}
        />
      </div>

      <button
        onClick={handleSearch}
        disabled={isPending}
        className="px-5 py-2 rounded-lg text-sm font-medium text-white transition-colors"
        style={{
          background: isPending ? "var(--fg-muted)" : "var(--accent)",
        }}
      >
        {isPending ? "Searching…" : "Search"}
      </button>
    </div>
  );
}

