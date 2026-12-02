"use client";

import Link from "next/link";
import { ArrowRight, Target, Rocket, BarChart3 } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const steps = [
  {
    icon: Target,
    title: "Insight & Direction",
    description:
      "We begin with thorough market research and objective alignment. By understanding the competitive landscape, customer needs, and emerging trends, we establish clear strategic direction before making any decisions.",
    details: [
      "Comprehensive market analysis",
      "Stakeholder alignment workshops",
      "Competitive intelligence gathering",
      "Objective-setting with measurable KPIs",
    ],
  },
  {
    icon: Rocket,
    title: "Execution & Development",
    description:
      "Our teams apply deep expertise with operational discipline, translating strategy into measurable outcomes. Each business unit executes with precision while maintaining the flexibility to adapt.",
    details: [
      "Cross-functional team deployment",
      "Agile operational frameworks",
      "Quality assurance at every stage",
      "Resource optimization",
    ],
  },
  {
    icon: BarChart3,
    title: "Evaluation & Improvement",
    description:
      "We continuously review performance and refine strategies, ensuring sustainable growth and adaptation to evolving market demands. Every outcome feeds back into our next cycle of innovation.",
    details: [
      "Performance review cycles",
      "Data-driven decision making",
      "Continuous process refinement",
      "Strategic pivots when needed",
    ],
  },
];

export default function ApproachPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <span className="inline-block bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              Our Approach
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              How We Build{" "}
              <span className="text-accent">Lasting Success</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              A disciplined three-step framework that ensures every initiative
              delivers measurable results and sustainable growth.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {steps.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.1}>
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center">
                        <step.icon className="w-7 h-7 text-accent" />
                      </div>
                      <div>
                        <span className="text-xs font-medium text-accent uppercase tracking-wider">
                          Step {i + 1}
                        </span>
                        <h2 className="text-2xl font-heading font-bold text-primary">
                          {step.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="bg-surface rounded-2xl p-8">
                    <h3 className="font-semibold text-sm text-primary mb-4">
                      Key Activities
                    </h3>
                    <ul className="space-y-3">
                      {step.details.map((d) => (
                        <li key={d} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-accent rounded-full shrink-0" />
                          <span className="text-sm text-text-muted">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className="flex justify-center mt-12">
                    <div className="w-px h-12 bg-accent/20" />
                  </div>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-6">
              Let&apos;s Build Something Together
            </h2>
            <p className="text-text-muted leading-relaxed mb-10 max-w-2xl mx-auto">
              Our approach is proven across five business sectors. Contact us to
              explore how we can work together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-lg font-semibold transition-all hover:scale-105"
            >
              Get in Touch <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
