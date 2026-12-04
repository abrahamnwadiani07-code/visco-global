"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, ExternalLink, ArrowLeft, Loader2 } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/store-config";
import { storeMappings } from "@/lib/store-config";

export default function CheckoutPage() {
  const { items, subtotal, itemCount } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) return;

    // Encode cart items for BFM SimpleCheckout
    const cartPayload = items.map((i) => ({
      id: i.id,
      name: i.name,
      price: i.price,
      qty: i.quantity,
      image: i.image || "",
    }));

    const encoded = btoa(encodeURIComponent(JSON.stringify(cartPayload)));

    // Get vendor info from first item's business
    const firstItem = items[0];
    const mapping = storeMappings[firstItem.businessSlug];
    const vendorId = mapping?.vendorId || "";
    const vendorName = encodeURIComponent(
      mapping?.businessName || firstItem.businessName || "Visco Group"
    );

    // Redirect to BFM SimpleCheckout
    const bfmUrl = `https://www.bestfoodmarket.com/ng/mealcheckout?vendor_cart=${encoded}&vendor_id=${vendorId}&vendor_name=${vendorName}`;
    window.location.href = bfmUrl;
  };

  // Auto-redirect if items exist
  useEffect(() => {
    if (items.length > 0) {
      // Small delay so user sees the redirect message
      const t = setTimeout(handleCheckout, 1500);
      return () => clearTimeout(t);
    }
  }, []);

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24">
        <div className="max-w-md mx-auto text-center px-4">
          <ShoppingBag className="w-16 h-16 text-text-muted/30 mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold text-primary mb-2">
            Your cart is empty
          </h1>
          <p className="text-text-muted mb-6">
            Add items from one of our stores to get started.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" /> Browse Stores
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-lg mx-auto text-center px-4">
        <Loader2 className="w-10 h-10 text-accent mx-auto mb-4 animate-spin" />
        <h1 className="text-2xl font-heading font-bold text-primary mb-2">
          Redirecting to Checkout
        </h1>
        <p className="text-text-muted mb-4">
          Taking you to BestFoodMarket&apos;s secure checkout with your{" "}
          {itemCount} item{itemCount !== 1 ? "s" : ""} ({formatPrice(subtotal)})
        </p>
        <div className="bg-surface rounded-xl p-4 mb-6">
          {items.slice(0, 5).map((item) => (
            <div
              key={`${item.id}-${item.businessSlug}`}
              className="flex items-center justify-between py-2 text-sm"
            >
              <span className="text-primary truncate flex-1">
                {item.name} x{item.quantity}
              </span>
              <span className="text-accent font-semibold ml-4">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
          {items.length > 5 && (
            <p className="text-xs text-text-muted mt-2">
              +{items.length - 5} more items
            </p>
          )}
        </div>
        <button
          onClick={handleCheckout}
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-lg font-semibold transition"
        >
          Go to Checkout Now <ExternalLink className="w-4 h-4" />
        </button>
        <p className="text-xs text-text-muted mt-3">
          Secure checkout powered by BestFoodMarket
        </p>
      </div>
    </div>
  );
}
