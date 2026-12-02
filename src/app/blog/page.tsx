"use client";

import { useState } from "react";
import { Calendar, User } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const categories = [
  "All",
  "Health & Wellness",
  "Food & Nutrition",
  "Lifestyle & Living",
  "Business & Growth",
  "News & Announcements",
];

const businessFilters = [
  "All Businesses",
  "Supermarket",
  "Restaurant",
  "Pharmacy",
  "Laboratory",
  "Apartments",
];

const posts = [
  {
    id: 1,
    title: "How Quality Diagnostics Are Transforming Healthcare in Benin City",
    excerpt:
      "Discover how our laboratory services are bringing world-class diagnostics closer to communities across Edo State.",
    category: "Health & Wellness",
    business: "Laboratory",
    author: "Dr. Ehigie",
    date: "Nov 28, 2026",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "5 Essential Tips for Healthy Grocery Shopping",
    excerpt:
      "Our supermarket team shares practical tips for making healthier choices while keeping your budget in check.",
    category: "Food & Nutrition",
    business: "Supermarket",
    author: "Visco Team",
    date: "Nov 20, 2026",
    readTime: "4 min",
  },
  {
    id: 3,
    title: "The Rise of Serviced Apartments in Nigerian Cities",
    excerpt:
      "Why more professionals and travelers are choosing fully managed apartments over traditional hotels.",
    category: "Lifestyle & Living",
    business: "Apartments",
    author: "Admin",
    date: "Nov 15, 2026",
    readTime: "6 min",
  },
  {
    id: 4,
    title: "New Menu Launch: Continental Meets Nigerian Fusion",
    excerpt:
      "Our restaurant introduces an exciting new menu that blends continental techniques with rich Nigerian flavours.",
    category: "Food & Nutrition",
    business: "Restaurant",
    author: "Chef Team",
    date: "Nov 10, 2026",
    readTime: "3 min",
  },
  {
    id: 5,
    title: "Understanding Your Medication: A Pharmacist's Guide",
    excerpt:
      "Our pharmacy team explains common medication questions and how to get the most from your prescriptions.",
    category: "Health & Wellness",
    business: "Pharmacy",
    author: "Pharmacy Team",
    date: "Nov 5, 2026",
    readTime: "7 min",
  },
  {
    id: 6,
    title: "Visco Group Expands: What's Next for 2027",
    excerpt:
      "An inside look at our growth plans, new services, and how we're preparing to serve our community better.",
    category: "News & Announcements",
    business: "All Businesses",
    author: "Management",
    date: "Nov 1, 2026",
    readTime: "5 min",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBusiness, setActiveBusiness] = useState("All Businesses");

  const filtered = posts.filter((p) => {
    if (activeCategory !== "All" && p.category !== activeCategory) return false;
    if (activeBusiness !== "All Businesses" && p.business !== activeBusiness)
      return false;
    return true;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-primary">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/10 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <span className="inline-block bg-accent/20 text-accent px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              Blog
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white leading-tight mb-6">
              Insights & <span className="text-accent">Updates</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl leading-relaxed">
              Stories and expertise from across our businesses.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters + Posts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filters */}
          <AnimatedSection>
            <div className="mb-4">
              <p className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wider">
                Topics
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeCategory === cat
                        ? "bg-accent text-white"
                        : "bg-surface text-text-muted hover:bg-surface-dark"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="mb-12">
              <p className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wider">
                Business
              </p>
              <div className="flex flex-wrap gap-2">
                {businessFilters.map((biz) => (
                  <button
                    key={biz}
                    onClick={() => setActiveBusiness(biz)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeBusiness === biz
                        ? "bg-primary text-white"
                        : "bg-surface text-text-muted hover:bg-surface-dark"
                    }`}
                  >
                    {biz}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Posts grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 0.08}>
                <article className="bg-surface rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="h-48 bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center">
                    <span className="text-5xl font-heading font-bold text-accent/20">
                      {post.business[0]}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-accent/10 text-accent">
                        {post.category}
                      </span>
                      <span className="text-xs text-text-muted">
                        {post.readTime} read
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-primary mb-2 group-hover:text-accent transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" /> {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {post.date}
                      </span>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text-muted">
                No posts match the selected filters.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
