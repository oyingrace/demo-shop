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
          message: "Payment successful! Your order is confirmed.",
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
      <div
        className="rounded-2xl border p-6 text-center"
        style={{
          borderColor: "var(--success)",
          background: "var(--bg-card)",
        }}
      >
        <p className="text-5xl mb-4">✅</p>
        <h3 className="text-xl font-bold mb-2" style={{ color: "var(--success)" }}>
          Order Confirmed!
        </h3>
        <p className="text-sm mb-1" style={{ color: "var(--fg-muted)" }}>
          {product.name} — Size {size}
        </p>
        <p className="text-xs font-mono" style={{ color: "var(--fg-muted)" }}>
          Order #{state.orderId}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Size selector */}
      <div className="mb-6">
        <label className="block text-xs font-medium mb-2" style={{ color: "var(--fg-muted)" }}>
          Size
        </label>
        <div className="flex gap-2 flex-wrap">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className="px-4 py-2 rounded-lg text-sm font-medium border transition-all"
              style={{
                borderColor: size === s ? "var(--accent)" : "var(--border)",
                background: size === s ? "var(--accent)" : "var(--bg-card)",
                color: size === s ? "white" : "var(--fg)",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Card Form */}
      <div
        className="rounded-2xl border p-5 mb-4"
        style={{ borderColor: "var(--border)", background: "var(--bg-card)" }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">💳</span>
          <h3 className="font-semibold text-sm">Pay with Visa</h3>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--fg-muted)" }}>
              Cardholder Name
            </label>
            <input
              type="text"
              required
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              placeholder="CORA AGENT"
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg)",
                color: "var(--fg)",
              }}
            />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--fg-muted)" }}>
              Card Number
            </label>
            <input
              type="text"
              required
              value={cardNumber}
              onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
              placeholder="4111 1111 1111 1111"
              maxLength={19}
              className="w-full rounded-lg border px-3 py-2 text-sm font-mono outline-none focus:ring-2"
              style={{
                borderColor: "var(--border)",
                background: "var(--bg)",
                color: "var(--fg)",
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs mb-1" style={{ color: "var(--fg-muted)" }}>
                Expiry (MM/YY)
              </label>
              <input
                type="text"
                required
                value={cardExpiry}
                onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                placeholder="12/26"
                maxLength={5}
                className="w-full rounded-lg border px-3 py-2 text-sm font-mono outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--bg)",
                  color: "var(--fg)",
                }}
              />
            </div>
            <div>
              <label className="block text-xs mb-1" style={{ color: "var(--fg-muted)" }}>
                CVV
              </label>
              <input
                type="text"
                required
                value={cardCvv}
                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                placeholder="123"
                maxLength={4}
                className="w-full rounded-lg border px-3 py-2 text-sm font-mono outline-none focus:ring-2"
                style={{
                  borderColor: "var(--border)",
                  background: "var(--bg)",
                  color: "var(--fg)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Error */}
      {state.status === "error" && (
        <div
          className="rounded-lg px-4 py-3 text-sm mb-4"
          style={{ background: "#fef2f2", color: "#dc2626" }}
        >
          {state.message}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={state.status === "processing"}
        className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all"
        style={{
          background:
            state.status === "processing"
              ? "var(--fg-muted)"
              : "var(--accent)",
        }}
      >
        {state.status === "processing"
          ? "Processing…"
          : `Pay $${product.price.toFixed(2)}`}
      </button>
    </form>
  );
}

