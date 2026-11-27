import { NextRequest, NextResponse } from "next/server";
import { getProduct } from "@/data/products";

/**
 * POST /api/checkout
 *
 * Body:
 *   productId — ID of the product to buy
 *   size      — size (e.g. "M", "L")
 *   card      — { number, expiry, cvv, name }
 *
 * This is the endpoint Claude will call after getting a Cora VCC.
 * It validates the card format and simulates a successful purchase.
 *
 * Returns: { success, orderId, product, total }
 */
export async function POST(request: NextRequest) {
  let body: {
    productId?: string;
    size?: string;
    card?: { number?: string; expiry?: string; cvv?: string; name?: string };
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { productId, size, card } = body;

  // Validate product
  if (!productId) {
    return NextResponse.json(
      { error: "productId is required" },
      { status: 400 }
    );
  }

  const product = getProduct(productId);
  if (!product) {
    return NextResponse.json(
      { error: `Product "${productId}" not found` },
      { status: 404 }
    );
  }

  // Validate size
  if (!size || !product.sizes.includes(size)) {
    return NextResponse.json(
      {
        error: `Invalid size "${size}". Available: ${product.sizes.join(", ")}`,
      },
      { status: 400 }
    );
  }

  // Validate card
  if (!card || !card.number || !card.expiry || !card.cvv) {
    return NextResponse.json(
      { error: "Card details required: number, expiry, cvv" },
      { status: 400 }
    );
  }

  const cardNum = card.number.replace(/\s/g, "");

  // Basic Visa validation (starts with 4, 13-19 digits)
  if (!/^4\d{12,18}$/.test(cardNum)) {
    return NextResponse.json(
      { error: "Invalid Visa card number. Must start with 4 and be 13-19 digits." },
      { status: 400 }
    );
  }

  // Validate expiry format MM/YY
  if (!/^\d{2}\/\d{2}$/.test(card.expiry)) {
    return NextResponse.json(
      { error: "Invalid expiry format. Use MM/YY." },
      { status: 400 }
    );
  }

  // Validate CVV (3-4 digits)
  if (!/^\d{3,4}$/.test(card.cvv)) {
    return NextResponse.json(
      { error: "Invalid CVV. Must be 3-4 digits." },
      { status: 400 }
    );
  }

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Generate order ID
  const orderId = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

  // Log the successful order (server-side only)
  console.log(
    `[checkout] Order ${orderId}: ${product.name} (${size}) — $${product.price} — card ending ${cardNum.slice(-4)}`
  );

  return NextResponse.json({
    success: true,
    orderId,
    product: {
      id: product.id,
      name: product.name,
      size,
      price: product.price,
    },
    total: product.price,
    message: `Successfully purchased ${product.name} (${size}) for $${product.price.toFixed(2)}`,
    cardLast4: cardNum.slice(-4),
  });
}

