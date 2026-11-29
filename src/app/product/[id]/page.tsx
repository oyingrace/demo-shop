import Image from "next/image";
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
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="store-header sticky top-0 z-50">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center">
          <Link
            href="/"
            className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-1.5"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            Back to Shop
          </Link>
        </div>
      </header>

      {/* Product Detail */}
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
            {/* Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
                priority
              />
            </div>

            {/* Info + Checkout */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="badge badge-category">{product.category}</span>
                <span className="badge badge-category">{product.color}</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-3">
                {product.name}
              </h1>

              <p className="text-base text-gray-500 leading-relaxed mb-3">
                {product.description}
              </p>

              <p className="text-sm text-gray-400 mb-6">
                Available sizes: {product.sizes.join(", ")}
              </p>

              <p className="text-4xl font-extrabold text-gray-900 mb-8">
                ${product.price.toFixed(2)}
              </p>

              <div className="border-t border-gray-100 pt-8">
                <CheckoutForm product={product} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
