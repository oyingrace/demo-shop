import { NextRequest, NextResponse } from "next/server";
import { getProduct } from "@/data/products";

/**
 * GET /api/products/:id
 *
 * Returns the full product details for a given product ID.
 */
export function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return params.then(({ id }) => {
    const product = getProduct(id);
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ product });
  });
}

