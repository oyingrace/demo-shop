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
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search input */}
      <div className="flex-1 min-w-[220px]">
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="e.g. red hoodie"
          className="input-field h-[44px]"
        />
      </div>

      {/* Category */}
      <div className="min-w-[150px]">
        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="select-field h-[44px]"
        >
          <option value="">All categories</option>
          <option value="hoodies">Hoodies</option>
          <option value="tees">Tees</option>
          <option value="caps">Caps</option>
          <option value="bags">Bags</option>
        </select>
      </div>

      {/* Max price */}
      <div className="min-w-[130px]">
        <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">
          Max Price
        </label>
        <input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="$ any"
          min="0"
          step="0.01"
          className="input-field h-[44px]"
        />
      </div>

      {/* Button */}
      <button
        onClick={handleSearch}
        disabled={isPending}
        className="btn-primary h-[44px] px-6 inline-flex items-center justify-center"
      >
        {isPending ? "Searching…" : "Search"}
      </button>
    </div>
  );
}
