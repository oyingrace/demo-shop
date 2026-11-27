import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/data/products";
import { CheckoutForm } from "@/components/CheckoutForm";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm font-medium flex items-center gap-1 hover:opacity-70 transition-opacity"
          >
            ← Back to Shop
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div
            className="rounded-2xl flex items-center justify-center text-9xl aspect-square"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
          >
            {product.image}
          </div>

          {/* Product Info + Checkout */}
          <div>
            <span
              className="text-xs font-medium px-2 py-1 rounded-full capitalize mb-3 inline-block"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                color: "var(--fg-muted)",
              }}
            >
              {product.category}
            </span>
            <h1 className="text-3xl font-bold tracking-tight mb-2">
              {product.name}
            </h1>
            <p className="text-lg mb-1" style={{ color: "var(--fg-muted)" }}>
              {product.description}
            </p>
            <p className="text-sm mb-4" style={{ color: "var(--fg-muted)" }}>
              Color: <strong className="capitalize">{product.color}</strong> ·
              Sizes: {product.sizes.join(", ")}
            </p>
            <p
              className="text-4xl font-bold mb-8"
              style={{ color: "var(--accent)" }}
            >
              ${product.price.toFixed(2)}
            </p>

            {/* Checkout Form */}
            <CheckoutForm product={product} />
          </div>
        </div>
      </div>
    </main>
  );
}

