import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="block h-full">
      <div className="product-card h-full flex flex-col">
        {/* Product Image */}
        <div className="product-image-bg relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain"
          />
        </div>

        {/* Info */}
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <span className="badge badge-category">{product.category}</span>
            <span className="badge badge-category">{product.color}</span>
          </div>
          <h3 className="font-semibold text-sm text-gray-900 leading-snug mb-1">
            {product.name}
          </h3>
          {/* <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-1">
            {product.description}
          </p> */}
          <div className="flex items-center justify-between">
            <span className="text-lg font-extrabold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-gray-400 font-medium">
              {product.sizes.length === 1
                ? product.sizes[0]
                : `${product.sizes.length} sizes`}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
