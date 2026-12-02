import Link from "next/link";
import { Facebook, Linkedin, Twitter, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { businesses, companyInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <div>
                <span className="font-heading font-bold text-lg block">
                  {companyInfo.shortName}
                </span>
                <span className="text-xs text-white/60">of Companies</span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              A unified group building trusted and future-ready businesses across
              healthcare, retail, hospitality, and real estate in Nigeria.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-accent mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "Who We Are" },
                { href: "/approach", label: "Our Approach" },
                { href: "/blog", label: "Blog" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Businesses */}
          <div>
            <h4 className="font-heading font-semibold text-accent mb-4">
              Our Businesses
            </h4>
            <ul className="space-y-3">
              {businesses.map((biz) => (
                <li key={biz.slug}>
                  <Link
                    href={`/businesses/${biz.slug}`}
                    className="text-white/70 hover:text-accent text-sm transition-colors"
                  >
                    {biz.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-accent mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">{companyInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="text-white/70 hover:text-accent text-sm transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="text-white/70 hover:text-accent text-sm transition-colors"
                >
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={companyInfo.socials.facebook} target="_blank" rel="noopener" className="text-white/50 hover:text-accent transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href={companyInfo.socials.linkedin} target="_blank" rel="noopener" className="text-white/50 hover:text-accent transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={companyInfo.socials.twitter} target="_blank" rel="noopener" className="text-white/50 hover:text-accent transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href={companyInfo.socials.instagram} target="_blank" rel="noopener" className="text-white/50 hover:text-accent transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
