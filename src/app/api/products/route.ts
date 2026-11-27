import { NextRequest, NextResponse } from "next/server";
import { searchProducts } from "@/data/products";

/**
 * GET /api/products
 *
 * Query params:
 *   q         — search query (matches name, description, color, category)
 *   category  — filter by category (hoodies, tees, caps, bags)
 *   maxPrice  — filter by maximum price
 *
 * Returns: { products: Product[] }
 *
 * This endpoint is designed for Claude to call:
 *   "find me red hoodies under $10"
 *   → GET /api/products?q=red+hoodie&maxPrice=10
 */
export function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") || undefined;
  const category = searchParams.get("category") || undefined;
  const maxPriceStr = searchParams.get("maxPrice");
  const maxPrice = maxPriceStr ? parseFloat(maxPriceStr) : undefined;

  const results = searchProducts(q, maxPrice, category);

  return NextResponse.json({
    products: results,
    count: results.length,
    query: { q, category, maxPrice },
  });
}

