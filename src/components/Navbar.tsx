"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { businesses, companyInfo } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bizOpen, setBizOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setBizOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const navBg = scrolled || !isHome
    ? "bg-white shadow-md"
    : "bg-transparent";
  const textColor = scrolled || !isHome ? "text-primary" : "text-white";
  const logoColor = scrolled || !isHome ? "text-primary" : "text-white";

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "#", label: "Businesses", hasDropdown: true },
    { href: "/approach", label: "Approach" },
    { href: "/blog", label: "Blog" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <div className={`${logoColor} transition-colors`}>
              <span className="font-heading font-bold text-lg leading-tight block">
                {companyInfo.shortName}
              </span>
              <span className="text-xs opacity-70">of Companies</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setBizOpen(true)}
                  onMouseLeave={() => setBizOpen(false)}
                >
                  <button
                    className={`${textColor} px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors flex items-center gap-1`}
                  >
                    {link.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {bizOpen && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2">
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
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${textColor} px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/10 transition-colors ${
                    pathname === link.href ? "bg-accent/10" : ""
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/contact"
              className="ml-4 bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden ${textColor}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div key={link.label}>
                  <button
                    onClick={() => setBizOpen(!bizOpen)}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-primary hover:bg-surface transition-colors"
                  >
                    <span className="font-medium">{link.label}</span>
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
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-lg text-primary font-medium hover:bg-surface transition-colors ${
                    pathname === link.href ? "bg-surface" : ""
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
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
