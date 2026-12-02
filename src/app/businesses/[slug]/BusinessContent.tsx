"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronRight, Store, CheckCircle2 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { businesses } from "@/lib/data";

export default function BusinessContent({ slug }: { slug: string }) {
  const router = useRouter();
  const biz = businesses.find((b) => b.slug === slug);

  if (!biz) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="text-3xl font-heading font-bold text-primary mb-4">
          Business Not Found
        </h1>
        <Link href="/" className="text-accent hover:underline">
          Go back home
        </Link>
      </div>
    );
  }

  const otherBiz = businesses.filter((b) => b.slug !== slug);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${biz.color}dd, ${biz.color}99)`,
          }}
        />
        <div className="absolute inset-0 bg-primary/60 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-center gap-2 text-white/60 text-sm mb-6">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-white">{biz.name}</span>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <biz.icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <span className="text-xs font-medium text-white/60 uppercase tracking-wider">
                  {biz.category}
                </span>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">
                  {biz.name}
                </h1>
              </div>
            </div>
            <p className="text-lg text-white/80 max-w-2xl leading-relaxed mb-8">
              {biz.longDescription}
            </p>
            {biz.hasStore && (
              <button
                onClick={() => router.push(`/businesses/${slug}/store`)}
                className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3.5 rounded-lg font-semibold hover:scale-105 transition-all cursor-pointer"
              >
                <Store className="w-5 h-5" />
                Visit Our Store
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimatedSection>
              <span
                className="text-sm font-medium uppercase tracking-wider"
                style={{ color: biz.color }}
              >
                What We Offer
              </span>
              <h2 className="text-3xl font-heading font-bold text-primary mt-3 mb-6">
                Services & Features
              </h2>
              <p className="text-text-muted leading-relaxed mb-8">
                {biz.description}
              </p>
              <div className="space-y-4">
                {biz.features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 mt-0.5 shrink-0"
                      style={{ color: biz.color }}
                    />
                    <span className="text-text-muted text-sm">{f}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div
                className="rounded-2xl h-80 lg:h-full min-h-[320px] flex items-center justify-center"
                style={{ backgroundColor: `${biz.color}10` }}
              >
                <biz.icon
                  className="w-24 h-24"
                  style={{ color: `${biz.color}30` }}
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Store CTA */}
      {biz.hasStore && (
        <section
          className="py-20"
          style={{
            background: `linear-gradient(135deg, ${biz.color}10, ${biz.color}05)`,
          }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <Store
                className="w-12 h-12 mx-auto mb-4"
                style={{ color: biz.color }}
              />
              <h2 className="text-3xl font-heading font-bold text-primary mb-4">
                Shop {biz.shortName} Online
              </h2>
              <p className="text-text-muted leading-relaxed mb-8 max-w-xl mx-auto">
                Browse our products and place orders directly through our online
                store. Fast delivery available across Benin City.
              </p>
              <button
                onClick={() => router.push(`/businesses/${slug}/store`)}
                className="inline-flex items-center gap-2 text-white px-8 py-3.5 rounded-lg font-semibold hover:scale-105 transition-all cursor-pointer"
                style={{ backgroundColor: biz.color }}
              >
                <Store className="w-5 h-5" />
                Browse Store
                <ArrowRight className="w-4 h-4" />
              </button>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Other businesses */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-2xl font-heading font-bold text-primary">
                Explore Our Other Businesses
              </h2>
            </div>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherBiz.map((ob, i) => (
              <AnimatedSection key={ob.slug} delay={i * 0.08}>
                <Link
                  href={`/businesses/${ob.slug}`}
                  className="group block bg-white rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${ob.color}15` }}
                  >
                    <ob.icon
                      className="w-6 h-6"
                      style={{ color: ob.color }}
                    />
                  </div>
                  <h3 className="font-heading font-semibold text-primary text-sm mb-1">
                    {ob.name}
                  </h3>
                  <p className="text-xs text-text-muted">{ob.category}</p>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
