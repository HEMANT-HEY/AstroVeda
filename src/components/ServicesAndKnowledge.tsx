"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Flame,
  Moon,
  Orbit,
  Sparkles,
  Star,
} from "lucide-react";
import {
  ASTRO_SERVICES_LIST,
  BLOG_CATEGORIES,
  BLOG_POSTS,
} from "@/data/astroData";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  star: Star,
  moon: Moon,
  flame: Flame,
  orbit: Orbit,
  compass: Compass,
  clock: Clock,
  calendar: Calendar,
};

/**
 * Disabled-by-default AdSense slot placeholder for Phase 7.
 * Renders nothing when enabled is false so no fake ads appear.
 */
export function AdSlotPlaceholder({
  slotName,
  enabled = false,
}: {
  slotName: string;
  enabled?: boolean;
}) {
  if (!enabled) return null;
  return (
    <div
      data-ad-slot={slotName}
      className="mx-auto my-8 flex h-24 max-w-4xl items-center justify-center rounded-2xl border border-dashed border-[#B9B4D5]/25 text-xs text-[#B9B4D5]/60"
    >
      Advertisement Slot ({slotName})
    </div>
  );
}

export default function ServicesAndKnowledge() {
  const [category, setCategory] = useState("All");

  const filteredPosts =
    category === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === category);

  return (
    <>
      {/* Additional Cosmic Astrology Services */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9E8]">
              Complete Vedic Suite
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl">
              Specialized Astrology <span className="text-gold-gradient">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ASTRO_SERVICES_LIST.map((service, idx) => {
              const Icon = ICON_MAP[service.icon] ?? Sparkles;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                  className="glass-cosmic-soft group rounded-2xl p-5 transition-all duration-300 hover:border-[#F5C76A]/40 hover:bg-[#161B44]/75"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5C76A]/25 bg-[#F5C76A]/10 text-[#F5C76A]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="rounded-full border border-[#B9B4D5]/20 px-2 py-0.5 text-[10px] text-[#B9B4D5]/80">
                      {service.phase}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-semibold text-[#F7F3FF]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B9B4D5]">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Disabled AdSense placement slot between sections */}
      <AdSlotPlaceholder slotName="between-sections" enabled={false} />

      {/* Astrology Knowledge & Blog Teaser */}
      <section id="knowledge" className="relative py-20 pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C76A]">
                <BookOpen className="h-3.5 w-3.5" />
                AstroVeda Journal
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-4xl">
                Ancient Wisdom & <span className="text-gold-gradient">Insights</span>
              </h2>
            </div>

            {/* Category filter chips */}
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    category === cat
                      ? "border-[#F5C76A] bg-[#F5C76A]/18 text-[#F5C76A]"
                      : "border-[#B9B4D5]/20 bg-[#101535]/60 text-[#B9B4D5] hover:border-[#F5C76A]/45 hover:text-[#F7F3FF]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="glass-cosmic flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex items-center justify-between text-[11px]">
                  <span className="rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-3 py-0.5 font-medium text-[#48D9E8]">
                    {post.category}
                  </span>
                  <span className="text-[#B9B4D5]/75">{post.readTime}</span>
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-[#F7F3FF]">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B9B4D5]">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-[#B9B4D5]/15 pt-4 text-xs">
                  <span className="text-[#B9B4D5]/80">{post.author}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#F5C76A]">
                    {post.date}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
