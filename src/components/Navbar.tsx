"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ShoppingBag, Store, Search } from "lucide-react";
import { businesses, companyInfo, images } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

const storeBusinesses = businesses.filter((b) => b.hasStore);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bizOpen, setBizOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setBizOpen(false);
    setShopOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const navBg =
    scrolled || !isHome ? "bg-white shadow-md" : "bg-transparent";
  const textColor = scrolled || !isHome ? "text-primary" : "text-white";
  const logoColor = scrolled || !isHome ? "text-primary" : "text-white";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img src={images.logo} alt="Visco Group" className="w-10 h-10" />
            <div className={`${logoColor} transition-colors`}>
              <span className="font-heading font-bold text-lg leading-tight block">
                {companyInfo.shortName}
              </span>
              <span className="text-xs opacity-70">of Companies Limited</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={`${textColor} px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors ${
                pathname === "/" ? "bg-accent/10" : ""
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`${textColor} px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors ${
                pathname === "/about" ? "bg-accent/10" : ""
              }`}
            >
              About
            </Link>

            {/* Businesses dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setBizOpen(true)}
              onMouseLeave={() => setBizOpen(false)}
            >
              <button
                className={`${textColor} px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors flex items-center gap-1`}
              >
                Businesses <ChevronDown className="w-4 h-4" />
              </button>
              {bizOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                  {businesses.map((biz) => (
                    <Link
                      key={biz.slug}
                      href={`/businesses/${biz.slug}`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-surface transition-colors"
                    >
                      <biz.icon
                        className="w-5 h-5"
                        style={{ color: biz.color }}
                      />
                      <div>
                        <p className="text-sm font-medium text-primary">
                          {biz.shortName}
                        </p>
                        <p className="text-xs text-text-muted">
                          {biz.category}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Shop dropdown — DIRECT store access */}
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <button
                className={`${textColor} px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors flex items-center gap-1`}
              >
                <Store className="w-4 h-4" /> Shop{" "}
                <ChevronDown className="w-4 h-4" />
              </button>
              {shopOpen && (
                <div className="absolute top-full left-0 mt-1 w-60 bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                  {storeBusinesses.map((biz) => (
                    <Link
                      key={biz.slug}
                      href={`/businesses/${biz.slug}/store`}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-surface transition-colors"
                    >
                      <biz.icon
                        className="w-5 h-5"
                        style={{ color: biz.color }}
                      />
                      <div>
                        <p className="text-sm font-medium text-primary">
                          {biz.shortName}
                        </p>
                        <p className="text-xs text-text-muted">
                          Browse & order
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className={`${textColor} px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors ${
                pathname === "/blog" ? "bg-accent/10" : ""
              }`}
            >
              Blog
            </Link>

            {/* Search icon */}
            <Link
              href="/search"
              className={`${textColor} px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors`}
              title="Search products"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* Cart icon */}
            <button
              onClick={openCart}
              className={`${textColor} relative px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors`}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <Link
              href="/contact"
              className="ml-2 bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile: cart + toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={openCart}
              className={`${textColor} relative p-2`}
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              className={`${textColor} p-2`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-1">
            <Link
              href="/"
              className="block px-4 py-3 rounded-lg text-primary font-medium hover:bg-surface transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="block px-4 py-3 rounded-lg text-primary font-medium hover:bg-surface transition-colors"
            >
              About
            </Link>

            {/* Mobile: Businesses */}
            <div>
              <button
                onClick={() => setBizOpen(!bizOpen)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-primary hover:bg-surface transition-colors"
              >
                <span className="font-medium">Businesses</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    bizOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {bizOpen && (
                <div className="ml-4 space-y-1">
                  {businesses.map((biz) => (
                    <Link
                      key={biz.slug}
                      href={`/businesses/${biz.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-surface transition-colors"
                    >
                      <biz.icon
                        className="w-4 h-4"
                        style={{ color: biz.color }}
                      />
                      <span className="text-sm text-primary">
                        {biz.shortName}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile: Shop — direct store links */}
            <div>
              <button
                onClick={() => setShopOpen(!shopOpen)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-accent font-semibold hover:bg-surface transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Store className="w-4 h-4" /> Shop Online
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    shopOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {shopOpen && (
                <div className="ml-4 space-y-1">
                  {storeBusinesses.map((biz) => (
                    <Link
                      key={biz.slug}
                      href={`/businesses/${biz.slug}/store`}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-surface transition-colors"
                    >
                      <biz.icon
                        className="w-4 h-4"
                        style={{ color: biz.color }}
                      />
                      <span className="text-sm text-primary">
                        {biz.shortName}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className="block px-4 py-3 rounded-lg text-primary font-medium hover:bg-surface transition-colors"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="block mt-4 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg text-center font-semibold transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
