"use client";

import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/store-config";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    itemCount,
    subtotal,
    clearCart,
  } = useCart();

  if (!isOpen) return null;

  // Group items by business
  const grouped: Record<string, { name: string; items: typeof items }> = {};
  items.forEach((item) => {
    if (!grouped[item.businessSlug]) {
      grouped[item.businessSlug] = { name: item.businessName, items: [] };
    }
    grouped[item.businessSlug].items.push(item);
  });

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-50"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-accent" />
            <h2 className="font-heading font-bold text-primary text-lg">
              Cart ({itemCount})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-12 h-12 text-text-muted/30 mb-4" />
              <p className="text-text-muted text-sm">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(grouped).map(([bizSlug, group]) => (
                <div key={bizSlug}>
                  <p className="text-xs font-bold text-accent uppercase tracking-wider mb-3">
                    {group.name}
                  </p>
                  <div className="space-y-3">
                    {group.items.map((item) => (
                      <div
                        key={`${item.businessSlug}-${item.id}`}
                        className="flex gap-3 bg-surface rounded-xl p-3"
                      >
                        {/* Image */}
                        <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover rounded-lg"
                            />
                          ) : (
                            <ShoppingBag className="w-5 h-5 text-text-muted/30" />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-primary truncate">
                            {item.name}
                          </h3>
                          <p className="text-accent font-semibold text-sm mt-0.5">
                            {formatPrice(item.price)}
                          </p>

                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.businessSlug,
                                    item.quantity - 1
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-white flex items-center justify-center hover:bg-accent/10 transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-sm font-medium min-w-[20px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.id,
                                    item.businessSlug,
                                    item.quantity + 1
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-white flex items-center justify-center hover:bg-accent/10 transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <button
                              onClick={() =>
                                removeItem(item.id, item.businessSlug)
                              }
                              className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4 text-red-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t px-6 py-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-text-muted text-sm">Subtotal</span>
              <span className="font-heading font-bold text-primary text-lg">
                {formatPrice(subtotal)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-accent hover:bg-accent-dark text-white py-3.5 rounded-lg font-semibold transition-all hover:scale-[1.02] text-center"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={clearCart}
              className="w-full text-text-muted text-sm hover:text-red-500 transition-colors py-2"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
