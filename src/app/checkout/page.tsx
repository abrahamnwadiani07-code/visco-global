"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, Shield, Loader2, ExternalLink } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice, BFM_API_URL, PLAZA_KEY } from "@/lib/store-config";

export default function CheckoutPage() {
  const { items, subtotal, itemCount, removeItem, updateQuantity, clearCart } = useCart();
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setRedirecting(true);
    setError("");
    try {
      const res = await fetch(`${BFM_API_URL}/api/plaza/public/prepare-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Plaza-Key": PLAZA_KEY, "X-Country-Code": "NG" },
        body: JSON.stringify({
          items: items.map((i) => ({
            id: i.id, name: i.name, price: i.price, qty: i.quantity,
            image: i.image || "", vendor_id: i.vendorId || "",
          })),
          vendor_id: null,
          return_url: window.location.origin,
          source_url: window.location.origin,
          source_name: "Visco Group",
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.checkout_url) {
        window.location.href = data.data.checkout_url;
      } else {
        setError(data.error || "Could not start checkout.");
        setRedirecting(false);
      }
    } catch {
      setError("Connection error. Please try again.");
      setRedirecting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <ShoppingBag className="w-12 h-12 text-text-muted" />
        <p className="text-lg font-heading font-bold text-primary">Your cart is empty</p>
        <Link href="/" className="bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-semibold text-sm transition">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-16 max-w-4xl mx-auto px-4">
      <Link href="/" className="text-sm font-medium flex items-center gap-1 mb-4 text-accent hover:text-accent-dark transition">
        <ArrowLeft className="w-4 h-4" /> Continue Shopping
      </Link>

      <h1 className="text-2xl font-heading font-bold text-primary mb-6">Your Cart</h1>

      <div className="lg:flex lg:gap-8">
        <div className="flex-1 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-4 items-center">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
              ) : (
                <div className="w-20 h-20 rounded-xl bg-surface flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-6 h-6 text-text-muted" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-primary truncate">{item.name}</p>
                {item.businessName && <p className="text-xs text-text-muted mt-0.5">{item.businessName}</p>}
                <p className="text-sm font-bold mt-1 text-accent">{formatPrice(item.price)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-sm text-primary">{formatPrice(item.price * item.quantity)}</p>
                <button onClick={() => removeItem(item.id)} className="mt-2 p-1.5 rounded-lg text-red-400 hover:bg-red-50 transition">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:w-80 mt-6 lg:mt-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 lg:sticky lg:top-24">
            <h2 className="font-heading font-bold text-primary mb-4">Order Summary</h2>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-text-muted">Subtotal ({itemCount} items)</span>
              <span className="font-bold text-primary">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-text-muted mb-4">Delivery fee calculated at checkout</p>
            <hr className="border-gray-100 mb-4" />
            <div className="flex justify-between text-base mb-5">
              <span className="font-heading font-bold text-primary">Total</span>
              <span className="font-heading font-bold text-accent">{formatPrice(subtotal)}</span>
            </div>

            {error && <p className="text-red-500 text-xs mb-3">{error}</p>}

            <button onClick={handleCheckout} disabled={redirecting}
              className="w-full py-3.5 rounded-lg bg-accent hover:bg-accent-dark text-white text-sm font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60">
              {redirecting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Redirecting...</>
              ) : (
                <>Proceed to Checkout <ExternalLink className="w-3.5 h-3.5" /></>
              )}
            </button>

            <p className="text-xs text-text-muted text-center mt-3 flex items-center justify-center gap-1">
              <Shield className="w-3 h-3" /> Secure checkout powered by BestFoodMarket
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
