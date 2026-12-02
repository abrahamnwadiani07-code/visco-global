"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Star,
  Calendar,
  User,
  Store,
  CircleDot,
  LayoutGrid,
  ShieldCheck,
  Heart,
  TrendingUp,
  Handshake,
  Phone,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import {
  businesses,
  stats,
  testimonials,
  approachSteps,
  blogPosts,
  companyInfo,
  images,
} from "@/lib/data";

const heroSlides = [
  {
    image: images.heroSlides[0],
    badge: "Excellence in Every Business",
    title: (
      <>
        Our Core Values &ndash; <span className="text-accent">PRIDE</span>
      </>
    ),
    subtitle: "Professionalism. Respect. Integrity. Dedication. Excellence.",
  },
  {
    image: images.heroSlides[1],
    badge: "Visco Group of Companies",
    title: (
      <>
        Building Trust Through <span className="text-accent">Excellence</span>
      </>
    ),
    subtitle:
      "A unified group operating across healthcare, retail, hospitality, and real estate.",
  },
  {
    image: images.heroSlides[2],
    badge: "Our Approach",
    title: (
      <>
        Insight. Execution. <span className="text-accent">Growth</span>
      </>
    ),
    subtitle:
      "We build, grow, and support our businesses with clarity and purpose.",
  },
];

const statIcons = [CircleDot, LayoutGrid, ShieldCheck, Heart];

const aboutFeatures = [
  {
    icon: TrendingUp,
    title: "Modern and reliable organization",
    desc: "Visco Group operates with a clear focus on professionalism, consistency, and dependable delivery across all its businesses.",
  },
  {
    icon: TrendingUp,
    title: "Innovation driven by growth",
    desc: "We continuously explore new ideas, technologies, and approaches to strengthen our companies and create lasting value for clients and partners.",
  },
  {
    icon: Handshake,
    title: "Sustainable partnerships",
    desc: "We prioritize building enduring relationships with clients, partners, and communities, ensuring that our businesses create positive impact and remain resilient in a changing world.",
  },
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* ═══ HERO CAROUSEL ═══ */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              slide === i ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={s.image}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <span className="inline-block border border-white/40 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
            {heroSlides[slide].badge}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-4 max-w-4xl">
            {heroSlides[slide].title}
          </h1>
          <p className="text-lg text-white/80 mb-10 max-w-2xl">
            {heroSlides[slide].subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/about"
              className="border border-white/40 hover:bg-white/10 text-white px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2"
            >
              Discover our organization <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="border border-white/40 hover:bg-white/10 text-white px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2"
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Carousel dots */}
          <div className="absolute bottom-8 flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  slide === i ? "bg-white scale-110" : "bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Nav arrows */}
          <button
            onClick={() => setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition hidden sm:flex"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setSlide((s) => (s + 1) % heroSlides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition hidden sm:flex"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* ═══ STAT CARDS ═══ */}
      <section className="bg-primary py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = statIcons[i];
            return (
              <AnimatedSection key={stat.value} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-primary text-lg mb-2">
                    {stat.value}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </section>

      {/* ═══ ABOUT SECTION ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto mb-4">
              <span className="inline-block border border-primary/20 text-primary px-5 py-1.5 rounded-full text-sm font-medium mb-4">
                About Visco Group
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary leading-tight">
                A unified group building trusted and future-ready businesses
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 items-center mt-12">
            <AnimatedSection>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={images.about}
                  alt="Visco Complex"
                  className="w-full h-auto"
                />
              </div>
            </AnimatedSection>

            <div className="space-y-6">
              {aboutFeatures.map((f, i) => (
                <AnimatedSection key={f.title} delay={i * 0.1}>
                  <div className="bg-surface rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                        <f.icon className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-primary mb-1">
                          {f.title}
                        </h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BUSINESSES ═══ */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-4">
              <span className="inline-block border border-primary/20 text-primary px-5 py-1.5 rounded-full text-sm font-medium mb-4">
                Our Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary">
                Explore Our Businesses
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {businesses.map((biz, i) => (
              <AnimatedSection key={biz.slug} delay={i * 0.08}>
                <Link
                  href={`/businesses/${biz.slug}`}
                  className="group block bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={biz.image}
                      alt={biz.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                      {biz.category}
                    </span>
                  </div>
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-primary text-lg mb-2">
                      {biz.name}
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed mb-4">
                      {biz.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-accent text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                        Explore Business <ArrowRight className="w-4 h-4" />
                      </span>
                      {biz.hasStore && (
                        <span className="flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-accent/10 text-accent">
                          <Store className="w-3 h-3" /> Shop
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ APPROACH ═══ */}
      <section className="py-24 bg-gradient-to-br from-primary via-[#162540] to-[#0f1d35]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-4">
              <span className="inline-block border border-white/20 text-white px-5 py-1.5 rounded-full text-sm font-medium mb-4">
                Our Approach
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
                How we build, grow, and support our businesses
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {approachSteps.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 0.1}>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 text-center group hover:bg-white/10 transition-colors">
                  {/* Number badge */}
                  <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mx-auto mb-6 text-white font-bold text-lg shadow-lg">
                    {String(step.step).padStart(2, "0")}
                  </div>
                  <h3 className="font-heading font-bold text-white text-lg mb-3">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                  {/* Connector arrow */}
                  {i < approachSteps.length - 1 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                      <ChevronRight className="w-6 h-6 text-white/30" />
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-4">
              <span className="inline-block border border-primary/20 text-primary px-5 py-1.5 rounded-full text-sm font-medium mb-4">
                Testimonials
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary">
                What partners and stakeholders say about working with Visco Group
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 0.1}>
                <div className="bg-white rounded-2xl border border-gray-100 p-8 hover:shadow-lg transition-shadow">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="w-5 h-5 text-accent fill-accent"
                      />
                    ))}
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-primary text-sm">
                        {t.name}
                      </p>
                      <p className="text-text-muted text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BLOG ═══ */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-4">
              <span className="inline-block border border-primary/20 text-primary px-5 py-1.5 rounded-full text-sm font-medium mb-4">
                Latest Updates
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary">
                Explore the news
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 0.1}>
                <div className="bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" /> By {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {post.date}
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.2}>
            <div className="text-center mt-10">
              <Link
                href="/blog"
                className="inline-block border border-primary/20 text-primary px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors"
              >
                Explore Our Articles
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-4">
              <span className="inline-block border border-primary/20 text-primary px-5 py-1.5 rounded-full text-sm font-medium mb-4">
                Contact Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-2">
                Get in Touch
              </h2>
              <p className="text-text-muted max-w-xl mx-auto">
                We&apos;d love to hear from you. Send us a message and we&apos;ll
                respond as soon as possible.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-12 mt-12">
            {/* Contact info */}
            <AnimatedSection>
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-primary text-lg mb-6">
                  Contact Information
                </h3>
                {[
                  {
                    icon: MapPin,
                    title: "Address",
                    text: companyInfo.address,
                  },
                  { icon: Phone, title: "Phone", text: companyInfo.phone },
                  { icon: Mail, title: "Email", text: companyInfo.email },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-surface rounded-xl p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary text-sm">
                        {item.title}
                      </h4>
                      <p className="text-text-muted text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Contact form */}
            <AnimatedSection delay={0.2}>
              <div className="bg-surface rounded-2xl p-8">
                <h3 className="font-heading font-bold text-primary text-lg mb-6">
                  Send us a Message
                </h3>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition"
                  />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Your Message"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm resize-none focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition"
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-light text-white py-3.5 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
