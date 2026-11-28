import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; maxPrice?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.toLowerCase() || "";
  const category = params.category || "";
  const maxPrice = params.maxPrice ? parseFloat(params.maxPrice) : 0;

  let filtered = products.filter((p) => p.inStock);

  if (category) {
    filtered = filtered.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }
  if (maxPrice > 0) {
    filtered = filtered.filter((p) => p.price <= maxPrice);
  }
  if (q) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="store-header sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="7" fill="#111827" />
              <text
                x="14"
                y="19"
                textAnchor="middle"
                fill="white"
                fontSize="14"
                fontWeight="bold"
                fontFamily="Inter, sans-serif"
              >
                C
              </text>
            </svg>
            <span className="font-bold text-lg tracking-tight text-gray-900">
              Shop
            </span>
          </Link>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="border-b border-gray-100 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
         
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-3">
            Shop the Collection
          </h1>
          
          <SearchBar
            initialQuery={q}
            initialCategory={category}
            initialMaxPrice={maxPrice > 0 ? maxPrice.toString() : ""}
          />
        </div>
      </section>

      {/* ── Product Grid ───────────────────────────────────────── */}
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-6 py-12">
          {/* Results header */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-gray-500">
              {filtered.length === 0
                ? "No results"
                : `${filtered.length} product${filtered.length > 1 ? "s" : ""}`}
              {q && (
                <span>
                  {" "}
                  for &ldquo;<span className="text-gray-900 font-medium">{q}</span>&rdquo;
                </span>
              )}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-5xl mb-5">🔍</p>
              <p className="text-xl font-semibold text-gray-900 mb-2">
                No products found
              </p>
              <p className="text-gray-500 mb-6">
                Try a different search term or remove your filters.
              </p>
              <Link
                href="/"
                className="btn-primary inline-block px-6 py-2.5"
              >
                View all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      
    </div>
  );
}
