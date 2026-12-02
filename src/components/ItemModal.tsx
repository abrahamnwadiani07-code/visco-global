"use client";

import { useState } from "react";
import { X, Minus, Plus } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/store-config";
import { type Product } from "@/lib/store-api";
import { type LucideIcon } from "lucide-react";

interface Props {
  item: Product;
  businessSlug: string;
  businessName: string;
  businessIcon: LucideIcon;
  businessColor: string;
  onClose: () => void;
}

export default function ItemModal({
  item,
  businessSlug,
  businessName,
  businessIcon: BizIcon,
  businessColor,
  onClose,
}: Props) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem({
      ...item,
      quantity,
      businessSlug,
      businessName,
    });
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Image */}
          <div className="relative h-56 bg-surface">
            {item.image ? (
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center"
                style={{ backgroundColor: `${businessColor}10` }}
              >
                <BizIcon
                  className="w-16 h-16"
                  style={{ color: `${businessColor}30` }}
                />
              </div>
            )}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition"
            >
              <X className="w-4 h-4 text-gray-700" />
            </button>
          </div>

          <div className="p-6">
            {/* Category */}
            <span className="text-xs text-text-muted uppercase tracking-wider">
              {item.category.replace(/-/g, " ")}
            </span>

            {/* Title + Price */}
            <div className="flex items-start justify-between gap-3 mt-1 mb-3">
              <h3 className="text-xl font-heading font-bold text-primary">
                {item.name}
              </h3>
              <span
                className="text-xl font-bold shrink-0"
                style={{ color: businessColor }}
              >
                {formatPrice(item.price)}
              </span>
            </div>

            {item.description && (
              <p className="text-sm text-text-muted leading-relaxed mb-6">
                {item.description}
              </p>
            )}

            {/* Quantity + Add button */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-surface rounded-xl px-3 py-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white transition"
                >
                  <Minus className="w-4 h-4 text-text-muted" />
                </button>
                <span className="w-8 text-center font-bold text-primary">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white transition"
                >
                  <Plus className="w-4 h-4 text-text-muted" />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex-1 py-3.5 text-white font-semibold rounded-xl transition hover:scale-[1.02]"
                style={{ backgroundColor: businessColor }}
              >
                Add to Order &mdash; {formatPrice(item.price * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
