"use client";

import { useState } from "react";
import type { Product } from "@/data/products";

interface CheckoutState {
  status: "idle" | "processing" | "success" | "error";
  message: string;
  orderId?: string;
}

export function CheckoutForm({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [state, setState] = useState<CheckoutState>({
    status: "idle",
    message: "",
  });

  function formatCardNumber(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  }

  function formatExpiry(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: "processing", message: "Processing payment…" });

    const rawCardNumber = cardNumber.replace(/\s/g, "");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          size,
          card: {
            number: rawCardNumber,
            expiry: cardExpiry,
            cvv: cardCvv,
            name: cardName,
          },
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setState({
          status: "success",
          message: "Payment successful!",
          orderId: data.orderId,
        });
      } else {
        setState({
          status: "error",
          message: data.error || "Payment failed. Please try again.",
        });
      }
    } catch {
      setState({
        status: "error",
        message: "Network error. Please try again.",
      });
    }
  }

  if (state.status === "success") {
    return (
      <div className="success-card text-center">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-xl font-bold text-green-700 mb-2">
          Order Confirmed!
        </h3>
        <p className="text-sm text-gray-600 mb-1">
          {product.name} — Size {size}
        </p>
        <p className="text-xs text-gray-400 font-mono mt-2">
          Order #{state.orderId}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Size Selector */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">
          Select Size
        </label>
        <div className="flex gap-2 flex-wrap">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`size-btn ${size === s ? "size-btn-active" : ""}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Visa Card Form */}
      <div className="card-form mb-5">
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-10 h-7 bg-gradient-to-r from-blue-700 to-blue-500 rounded flex items-center justify-center">
            <span className="text-white text-[10px] font-bold tracking-wider">
              VISA
            </span>
          </div>
          <h3 className="font-semibold text-sm text-gray-900">
            Pay with Visa
          </h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Cardholder name
            </label>
            <input
              type="text"
              required
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              placeholder="CORA AGENT"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Card number
            </label>
            <input
              type="text"
              required
              value={cardNumber}
              onChange={(e) =>
                setCardNumber(formatCardNumber(e.target.value))
              }
              placeholder="4111 1111 1111 1111"
              maxLength={19}
              className="input-field font-mono"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Expiry
              </label>
              <input
                type="text"
                required
                value={cardExpiry}
                onChange={(e) =>
                  setCardExpiry(formatExpiry(e.target.value))
                }
                placeholder="MM/YY"
                maxLength={5}
                className="input-field font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                CVV
              </label>
              <input
                type="text"
                required
                value={cardCvv}
                onChange={(e) =>
                  setCardCvv(
                    e.target.value.replace(/\D/g, "").slice(0, 4)
                  )
                }
                placeholder="•••"
                maxLength={4}
                className="input-field font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Error */}
      {state.status === "error" && (
        <div className="error-banner mb-4">{state.message}</div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={state.status === "processing"}
        className="btn-primary w-full py-3.5 text-[15px]"
      >
        {state.status === "processing"
          ? "Processing payment…"
          : `Pay $${product.price.toFixed(2)}`}
      </button>

      
    </form>
  );
}
