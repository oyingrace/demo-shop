import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <div
        className="rounded-2xl border p-5 transition-all duration-200 hover:shadow-lg hover:-translate-y-1 cursor-pointer h-full flex flex-col"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border)",
        }}
      >
        {/* Product Image Placeholder */}
        <div
          className="rounded-xl flex items-center justify-center text-6xl mb-4 aspect-square"
          style={{ background: "var(--bg)" }}
        >
          {product.image}
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-sm leading-tight">
              {product.name}
            </h3>
          </div>
          <p
            className="text-xs mb-3 line-clamp-2"
            style={{ color: "var(--fg-muted)" }}
          >
            {product.description}
          </p>
          <div className="mt-auto flex items-center justify-between">
            <span className="text-lg font-bold" style={{ color: "var(--accent)" }}>
              ${product.price.toFixed(2)}
            </span>
            <span
              className="text-xs px-2 py-1 rounded-full capitalize"
              style={{
                background: "var(--bg)",
                color: "var(--fg-muted)",
              }}
            >
              {product.category}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

