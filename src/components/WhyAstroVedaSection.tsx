"use client";

import { motion } from "framer-motion";
import { Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { COSMIC_METRICS, WHY_ASTROVEDA_PILLARS } from "@/data/astroData";

const PILLAR_ICONS = {
  sparkles: Sparkles,
  layers: Layers,
  compass: Compass,
  shield: ShieldCheck,
};

export default function WhyAstroVedaSection() {
  return (
    <section
      id="about"
      aria-labelledby="why-astroveda-heading"
      className="relative py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sacred Sanskrit Wisdom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="glass-cosmic relative mb-14 overflow-hidden rounded-3xl px-6 py-9 text-center sm:px-10 sm:py-11"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C76A]/65 to-transparent"
          />
          <p className="font-devanagari text-lg font-medium tracking-wide text-[#F5C76A] sm:text-xl">
            ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।
          </p>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm italic text-[#B9B4D5] sm:text-base">
            &ldquo;Lead us from the unreal to the real. Lead us from darkness
            into celestial light.&rdquo;
          </p>

          {/* Cosmic Pillars Metrics */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#B9B4D5]/15 pt-8 sm:grid-cols-4">
            {COSMIC_METRICS.map((metric) => (
              <div key={metric.label} className="flex flex-col items-center">
                <span className="font-display text-3xl font-semibold text-gold-gradient sm:text-4xl">
                  {metric.value}
                </span>
                <span className="mt-1 text-sm font-semibold text-[#F7F3FF]">
                  {metric.label}
                </span>
                <span className="text-[11px] text-[#B9B4D5]/80">
                  {metric.sublabel}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9E8]">
            Our Philosophy
          </p>
          <h2
            id="why-astroveda-heading"
            className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl"
          >
            Why Seekers Trust{" "}
            <span className="text-gold-gradient">AstroVeda</span>
          </h2>
          <p className="mt-3 text-sm text-[#B9B4D5] sm:text-base">
            Crafted to honor ancient Maharishi traditions while delivering a
            modern, transparent, and peaceful digital experience.
          </p>
        </div>

        {/* 4 Pillar Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_ASTROVEDA_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-cosmic-soft flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C76A]/45"
              >
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#F5C76A]/30 bg-[#F5C76A]/10 text-[#F5C76A]">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#48D9E8]">
                  {pillar.subtitle}
                </p>
                <h3 className="font-display mt-1 text-base font-semibold text-[#F7F3FF]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#B9B4D5]">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
