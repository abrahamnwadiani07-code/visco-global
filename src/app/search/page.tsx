"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, ShoppingBag, Loader2, X, ArrowLeft } from "lucide-react";
import { searchProducts, type SearchResult } from "@/lib/store-api";
import { formatPrice } from "@/lib/store-config";
import { useCart } from "@/lib/cart-context";
import { businesses } from "@/lib/data";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const { addItem, itemCount, openCart } = useCart();

  const doSearch = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    const items = await searchProducts(q);
    setResults(items);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (initialQuery) doSearch(initialQuery);
  }, [initialQuery, doSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    doSearch(query);
  };

  const handleAddItem = (item: SearchResult) => {
    // Find which Visco business this belongs to
    const bizSlug = item.vendor_slug || item.vendor_id;
    const biz = businesses.find((b) => b.slug === bizSlug);
    addItem({
      ...item,
      quantity: 1,
      businessSlug: bizSlug,
      businessName: item.business_name || biz?.name || "Visco Store",
    });
  };

  // Group results by business
  const grouped: Record<string, { name: string; items: SearchResult[] }> = {};
  results.forEach((item) => {
    const key = item.business_name || item.vendor_slug;
    if (!grouped[key]) grouped[key] = { name: key, items: [] };
    grouped[key].items.push(item);
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Search header */}
      <div className="bg-white border-b sticky top-20 z-30">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-3">
            <Link
              href="/"
              className="p-2 hover:bg-surface rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5 text-text-muted" />
            </Link>
            <h1 className="text-lg font-heading font-bold text-primary flex-1">
              Search Products
            </h1>
            <button
              onClick={openCart}
              className="relative p-2 hover:bg-surface rounded-lg transition"
            >
              <ShoppingBag className="w-5 h-5 text-text-muted" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
          <form onSubmit={handleSubmit} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search across all Visco stores..."
              autoFocus
              className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setResults([]);
                  setSearched(false);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-text-muted" />
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
          </div>
        )}

        {!loading && searched && results.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-text-muted font-medium">
              No products found for &ldquo;{query}&rdquo;
            </p>
            <p className="text-text-muted text-sm mt-1">
              Try a different search term
            </p>
          </div>
        )}

        {!loading && !searched && (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-text-muted">
              Search for products across Supermarket, Restaurant & Pharmacy
            </p>
          </div>
        )}

        {!loading && results.length > 0 && (
          <div className="space-y-8">
            <p className="text-sm text-text-muted">
              {results.length} result{results.length !== 1 ? "s" : ""} for
              &ldquo;{query}&rdquo;
            </p>

            {Object.entries(grouped).map(([bizName, group]) => {
              const biz = businesses.find(
                (b) =>
                  b.name === bizName ||
                  b.slug === group.items[0]?.vendor_slug
              );
              return (
                <section key={bizName}>
                  <div className="flex items-center gap-2 mb-4">
                    {biz && (
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${biz.color}15` }}
                      >
                        <biz.icon
                          className="w-4 h-4"
                          style={{ color: biz.color }}
                        />
                      </div>
                    )}
                    <h2 className="font-heading font-semibold text-primary">
                      {bizName}
                    </h2>
                    <span className="text-xs text-text-muted">
                      ({group.items.length})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className="group flex gap-4 bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-md p-3 transition-all duration-300"
                      >
                        {/* Image */}
                        <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-50">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : biz ? (
                            <div
                              className="w-full h-full flex items-center justify-center"
                              style={{
                                backgroundColor: `${biz.color}08`,
                              }}
                            >
                              <biz.icon
                                className="w-6 h-6"
                                style={{ color: `${biz.color}30` }}
                              />
                            </div>
                          ) : (
                            <div className="w-full h-full bg-surface" />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <h3 className="font-semibold text-primary text-sm truncate">
                              {item.name}
                            </h3>
                            {item.description && (
                              <p className="text-xs text-text-muted line-clamp-1">
                                {item.description}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span
                              className="text-sm font-bold"
                              style={{ color: biz?.color || "#c59b3f" }}
                            >
                              {formatPrice(item.price)}
                            </span>
                            <button
                              onClick={() => handleAddItem(item)}
                              className="px-4 py-1.5 text-white text-xs font-bold rounded-lg transition hover:opacity-90"
                              style={{
                                backgroundColor:
                                  biz?.color || "#c59b3f",
                              }}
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
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  );
}
