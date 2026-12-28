"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { ZODIAC_SIGNS } from "@/data/astroData";

export default function ZodiacSection() {
  return (
    <section id="zodiac" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/30 bg-[#101535]/70 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C76A]">
            <Sparkles className="h-3.5 w-3.5" />
            Twelve Sacred Rashis
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-4xl lg:text-5xl">
            Zodiac <span className="text-gold-gradient">Signs</span>
          </h2>
          <p className="mt-3 text-sm text-[#B9B4D5] sm:text-base">
            Explore the twelve celestial constellations of Vedic Jyotish in
            English and Hindi.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ZODIAC_SIGNS.map((sign, idx) => (
            <motion.article
              key={sign.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.24) }}
              className="glass-cosmic group flex flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${sign.accent}35, rgba(9,11,36,0.85))`,
                    color: sign.accent,
                    boxShadow: `0 0 22px ${sign.accent}28`,
                  }}
                  aria-hidden="true"
                >
                  {sign.symbol}
                </div>
                <span className="rounded-full border border-[#B9B4D5]/20 bg-[#090B24]/60 px-2.5 py-0.5 text-[10px] font-medium text-[#B9B4D5]">
                  {sign.element}
                </span>
              </div>

              <h3 className="font-display mt-4 text-lg font-semibold text-[#F7F3FF]">
                {sign.name}
              </h3>
              <p className="font-devanagari text-xs font-medium text-[#F5C76A]">
                {sign.hindi}
              </p>
              <p className="mt-1 text-[11px] text-[#48D9E8]/85">
                {sign.dates} • {sign.ruler}
              </p>

              <p className="mt-3 flex-1 text-xs leading-relaxed text-[#B9B4D5]">
                {sign.description}
              </p>

              <a
                href="#services"
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A] transition hover:text-[#FFF0C1]"
              >
                View Horoscope
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
