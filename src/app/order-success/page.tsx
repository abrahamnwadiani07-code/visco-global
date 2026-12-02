"use client";

import Link from "next/link";
import { CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4 pt-20">
      <AnimatedSection>
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-primary mb-2">
            Order Placed Successfully!
          </h1>
          <p className="text-text-muted text-sm leading-relaxed mb-8">
            Thank you for your order. You&apos;ll receive a confirmation email
            shortly. We&apos;re preparing your items and will have them ready as
            soon as possible.
          </p>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6 text-left">
            <h3 className="text-sm font-semibold text-primary mb-3">
              What happens next?
            </h3>
            <ul className="space-y-3 text-sm text-text-muted">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-accent">
                  1
                </span>
                You&apos;ll receive an order confirmation via email and SMS
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-accent">
                  2
                </span>
                Our team will prepare your order at the relevant business
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-accent">
                  3
                </span>
                You&apos;ll be notified when it&apos;s ready for delivery or pickup
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/"
              className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white py-3 rounded-xl font-semibold transition"
            >
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-primary py-3 rounded-xl font-medium hover:bg-surface transition text-sm"
            >
              Need Help?
            </Link>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6">
            <span className="text-[10px] text-text-muted">Powered by</span>
            <a
              href="https://www.bestfoodmarket.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] font-bold text-accent"
            >
              BestFoodMarket
            </a>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
