"use client";

import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { businesses, companyInfo, images } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={images.logo}
                alt="Visco Group"
                className="w-10 h-10"
              />
              <div>
                <span className="font-heading font-bold text-lg block">
                  {companyInfo.shortName}
                </span>
                <span className="text-xs text-accent">Of Companies Limited</span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              A unified group building trusted and future-ready businesses
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "Who we are" },
                { href: "/about", label: "Our businesses" },
                { href: "/approach", label: "Our approach" },
                { href: "/contact", label: "Contact us" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Businesses */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-6">
              Our businesses
            </h4>
            <ul className="space-y-3">
              {businesses.map((biz) => (
                <li key={biz.slug}>
                  <Link
                    href={`/businesses/${biz.slug}`}
                    className="text-white/60 hover:text-accent text-sm transition-colors"
                  >
                    {biz.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="text-white/60 hover:text-accent text-sm transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-white/60 hover:text-accent text-sm transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/40 text-sm">
            &copy; 2025 {companyInfo.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
