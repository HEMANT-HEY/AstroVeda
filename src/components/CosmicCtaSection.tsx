"use client";

import { motion } from "framer-motion";
import { Orbit, Sparkles } from "lucide-react";

export default function CosmicCtaSection() {
  return (
    <section className="relative pb-24 pt-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-cosmic relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          {/* Ambient radial aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full opacity-35 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(245,199,106,0.45) 0%, rgba(113,57,168,0.35) 55%, transparent 78%)",
            }}
          />

          <p className="relative text-xs font-semibold uppercase tracking-[0.26em] text-[#48D9E8]">
            Celestial Guidance Awaits
          </p>
          <h2 className="font-display relative mx-auto mt-3 max-w-2xl text-3xl font-semibold text-[#F7F3FF] sm:text-4xl lg:text-5xl">
            Step Into the Light of{" "}
            <span className="text-gold-gradient">Vedic Wisdom</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B9B4D5] sm:text-base">
            Explore your birth details, contemplate the Navgraha mandala, and
            prepare for real astronomical Kundli and Panchang insights as
            AstroVeda evolves.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#services"
              className="btn-divine-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm uppercase tracking-wider"
            >
              <Sparkles className="h-4 w-4" />
              Start Free Kundli
            </a>
            <a
              href="#navgraha"
              className="btn-celestial inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
            >
              <Orbit className="h-4 w-4 text-[#48D9E8]" />
              Revisit Navgraha Orbit
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
