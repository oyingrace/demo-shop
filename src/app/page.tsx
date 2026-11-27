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
    <main className="min-h-screen">
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl"
        style={{
          background: "rgba(var(--bg-card), 0.8)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🛍️</span>
            <span className="font-bold text-xl tracking-tight">
              Cora Demo Shop
            </span>
          </Link>
          <span
            className="text-xs font-medium px-3 py-1 rounded-full"
            style={{
              background: "var(--accent)",
              color: "white",
            }}
          >
            Demo Store
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          Shop the Collection
        </h1>
        <p style={{ color: "var(--fg-muted)" }} className="text-lg mb-8">
          Browse our catalog. Pay with any Visa card at checkout.
        </p>
        <SearchBar initialQuery={q} initialCategory={category} initialMaxPrice={maxPrice > 0 ? maxPrice.toString() : ""} />
      </section>

      {/* Product Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🔍</p>
            <p className="text-xl font-semibold mb-2">No products found</p>
            <p style={{ color: "var(--fg-muted)" }}>
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer
        className="border-t py-8 text-center text-sm"
        style={{
          borderColor: "var(--border)",
          color: "var(--fg-muted)",
        }}
      >
        <p>
          Cora Demo Shop — A test storefront for{" "}
          <strong>Cora virtual cards</strong>. No real purchases.
        </p>
      </footer>
    </main>
  );
}

