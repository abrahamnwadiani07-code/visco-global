"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { prideValues, stats, businesses } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <span className="inline-block bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              Building Trust Through{" "}
              <span className="text-accent">Excellence</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              A unified group operating across healthcare, retail, hospitality,
              and real estate in Benin City, Nigeria.
            </p>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection delay={0.2}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center"
                >
                  <p className="text-xl sm:text-2xl font-heading font-bold text-accent mb-1">
                    {stat.value}
                  </p>
                  <p className="text-sm text-white/60">{stat.description}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mt-3 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-text-muted leading-relaxed">
                <p>
                  Visco Group of Companies is a unified business group based in
                  Benin City, Nigeria, spanning essential lifestyle sectors. We
                  bring together healthcare, retail, hospitality, and real estate
                  services under one roof.
                </p>
                <p>
                  Our approach combines strategic clarity with operational
                  excellence, guided by our PRIDE values. We started with a
                  vision to create reliable, integrated solutions for modern
                  living.
                </p>
                <p>
                  Today, we operate five distinct businesses — from diagnostics
                  and pharmacy to supermarket, restaurant, and serviced
                  apartments — all working in harmony to serve our community.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-surface rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  {businesses.map((biz) => (
                    <div key={biz.slug} className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${biz.color}15` }}
                      >
                        <biz.icon
                          className="w-5 h-5"
                          style={{ color: biz.color }}
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-primary">
                          {biz.shortName}
                        </p>
                        <p className="text-xs text-text-muted">{biz.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* PRIDE Values */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-accent font-semibold text-sm uppercase tracking-wider">
                Our Values
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mt-3 mb-6">
                The PRIDE Framework
              </h2>
              <p className="text-text-muted leading-relaxed">
                Five core values that guide every decision, every interaction,
                and every outcome across our organization.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {prideValues.map((val, i) => (
              <AnimatedSection key={val.letter} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow text-center group">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent group-hover:text-white transition-colors">
                    <span className="text-2xl font-heading font-bold text-accent group-hover:text-white transition-colors">
                      {val.letter}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-primary mb-2">
                    {val.title}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-6">
              Ready to Experience Visco Excellence?
            </h2>
            <p className="text-white/70 leading-relaxed mb-10 max-w-2xl mx-auto">
              Explore our businesses or get in touch — we are here for all your
              healthcare, retail, hospitality, and real estate needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-lg font-semibold transition-all hover:scale-105 flex items-center gap-2"
              >
                Contact Us <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
