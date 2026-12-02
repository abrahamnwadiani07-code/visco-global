"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  ChevronRight,
  X,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import { businesses } from "@/lib/data";
import { getStoreMapping, formatPrice } from "@/lib/store-config";
import {
  fetchStoreProducts,
  type Product,
  type StoreCategory,
} from "@/lib/store-api";
import { useCart } from "@/lib/cart-context";
import ItemModal from "@/components/ItemModal";

export default function StoreContent({ slug }: { slug: string }) {
  const biz = businesses.find((b) => b.slug === slug);
  const mapping = getStoreMapping(slug);
  const { addItem, itemCount, openCart } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<StoreCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<Product | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!mapping) return;
    setLoading(true);
    fetchStoreProducts(mapping).then((res) => {
      setProducts(res.products);
      setCategories(res.categories);
      setLoading(false);
    });
  }, [mapping]);

  const filtered = useMemo(() => {
    let items = products;
    if (activeCategory !== "all") {
      items = items.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }
    return items;
  }, [products, activeCategory, search]);

  // Group by category
  const grouped = useMemo(() => {
    const map: Record<string, Product[]> = {};
    filtered.forEach((p) => {
      if (!map[p.category]) map[p.category] = [];
      map[p.category].push(p);
    });
    return map;
  }, [filtered]);

  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!mapping) return;
    addItem({
      ...product,
      quantity: 1,
      businessSlug: slug,
      businessName: mapping.businessName,
    });
  };

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    if (catId === "all") return;
    const el = sectionRefs.current[catId];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!biz || !mapping) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-2xl font-heading font-bold text-primary mb-4">
          Store Not Available
        </h1>
        <Link href="/" className="text-accent hover:underline">
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ═══ HERO BANNER ═══ */}
      <div className="relative h-56 sm:h-72">
        <img
          src={biz.image}
          alt={biz.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {/* Back button */}
        <div className="absolute top-24 left-4 right-4 flex items-center justify-between">
          <Link
            href={`/businesses/${slug}`}
            className="w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition"
          >
            <ArrowLeft className="w-4 h-4 text-gray-700" />
          </Link>
          <button
            onClick={openCart}
            className="relative w-9 h-9 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-md transition"
          >
            <ShoppingBag className="w-4 h-4 text-gray-700" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>

        {/* Business info overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-1">
                {biz.name}
              </h1>
              <p className="text-white/80 text-sm">{biz.category}</p>
              <div className="flex items-center gap-3 text-sm text-white/90 mt-2">
                <span className="flex items-center gap-1">
                  <ShoppingBag className="w-4 h-4" />
                  {products.length} items
                </span>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-lg text-xs font-bold bg-green-500 text-white">
              Open Now
            </div>
          </div>
        </div>
      </div>

      {/* ═══ SEARCH BAR ═══ */}
      <div className="sticky top-20 z-20 bg-white border-b shadow-sm px-4 sm:px-6 lg:px-10 py-3">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              placeholder={`Search ${biz.shortName.toLowerCase().split(" ")[0]} products...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-10 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-text-muted" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ═══ STICKY CATEGORY NAV ═══ */}
      <div className="sticky top-[132px] z-20 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="px-4 sm:px-6 lg:px-10">
          <div className="max-w-5xl mx-auto flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            <button
              onClick={() => scrollToCategory("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                activeCategory === "all"
                  ? "text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              style={
                activeCategory === "all"
                  ? { backgroundColor: biz.color }
                  : {}
              }
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${
                  activeCategory === cat.id
                    ? "text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                style={
                  activeCategory === cat.id
                    ? { backgroundColor: biz.color }
                    : {}
                }
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ MENU ═══ */}
      <div className="px-4 sm:px-6 lg:px-10 py-6">
        <div className="max-w-5xl mx-auto">
          {loading && (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="w-8 h-8 animate-spin" style={{ color: biz.color }} />
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="text-center py-24">
              <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <p className="text-text-muted">No items found</p>
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="text-accent text-sm mt-2 hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}

          {!loading &&
            Object.entries(grouped).map(([catId, catProducts]) => {
              const catInfo = categories.find((c) => c.id === catId);
              return (
                <section
                  key={catId}
                  ref={(el) => {
                    sectionRefs.current[catId] = el;
                  }}
                  className="mb-10 scroll-mt-48"
                >
                  <h2 className="text-lg font-heading font-semibold text-primary mb-4 flex items-center gap-2">
                    {catInfo?.name || catId}
                    <span className="text-sm font-normal text-text-muted">
                      ({catProducts.length})
                    </span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {catProducts.map((product) => (
                      <div
                        key={product.id}
                        className="group flex gap-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-md p-3 cursor-pointer transition-all duration-300"
                        onClick={() => setSelectedItem(product)}
                      >
                        {/* Image */}
                        <div className="w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-gray-50">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div
                              className="w-full h-full flex items-center justify-center"
                              style={{ backgroundColor: `${biz.color}08` }}
                            >
                              <biz.icon
                                className="w-8 h-8"
                                style={{ color: `${biz.color}30` }}
                              />
                            </div>
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <h3 className="font-semibold text-primary text-sm mb-0.5 truncate group-hover:text-accent transition-colors">
                              {product.name}
                            </h3>
                            {product.description && (
                              <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                                {product.description}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span
                              className="text-sm font-bold"
                              style={{ color: biz.color }}
                            >
                              {formatPrice(product.price)}
                            </span>
                            <button
                              onClick={(e) => handleQuickAdd(product, e)}
                              className="px-4 py-1.5 text-white text-xs font-bold rounded-lg transition hover:opacity-90"
                              style={{ backgroundColor: biz.color }}
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
        </div>
      </div>

      {/* ═══ FLOATING CART BAR (mobile) ═══ */}
      {itemCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t shadow-lg p-4 sm:hidden">
          <button
            onClick={openCart}
            className="w-full text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2"
            style={{ backgroundColor: biz.color }}
          >
            <ShoppingBag className="w-5 h-5" />
            View Cart ({itemCount} items)
          </button>
        </div>
      )}

      {/* ═══ ITEM MODAL ═══ */}
      {selectedItem && (
        <ItemModal
          item={selectedItem}
          businessSlug={slug}
          businessName={mapping.businessName}
          businessIcon={biz.icon}
          businessColor={biz.color}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}
