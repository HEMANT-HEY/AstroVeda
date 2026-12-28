"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { NAVGRAHAS, type NavgrahaInfo } from "@/data/astroData";

export default function NavgrahaCardsSection() {
  const [activeGraha, setActiveGraha] = useState<NavgrahaInfo | null>(null);

  return (
    <section className="relative pb-24 pt-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9E8]">
              Planetary Archetypes
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl">
              Explore Each <span className="text-gold-gradient">Navgraha</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B9B4D5]">
            Nine cosmic forces shaping consciousness, karma, and time according
            to classical Jyotish Shastra.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {NAVGRAHAS.map((planet, index) => (
            <motion.article
              key={planet.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.28) }}
              className="glass-cosmic group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Soft corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
                style={{ backgroundColor: planet.color }}
              />

              <div className="flex items-center gap-4">
                {/* Custom SVG Planetary Illustration */}
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                  <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
                    <defs>
                      <radialGradient id={`card-g-${planet.id}`} cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                        <stop offset="32%" stopColor={planet.color} />
                        <stop offset="100%" stopColor={planet.secondaryColor} />
                      </radialGradient>
                    </defs>
                    <circle
                      cx="32"
                      cy="32"
                      r="27"
                      fill={planet.color}
                      opacity="0.14"
                    />
                    {planet.hasRings && (
                      <ellipse
                        cx="32"
                        cy="32"
                        rx="26"
                        ry="8"
                        fill="none"
                        stroke="#9BB3EE"
                        strokeWidth="2.4"
                        opacity="0.8"
                        transform="rotate(-20 32 32)"
                      />
                    )}
                    <circle
                      cx="32"
                      cy="32"
                      r="16"
                      fill={`url(#card-g-${planet.id})`}
                      style={{ filter: `drop-shadow(0 0 10px ${planet.glow})` }}
                    />
                    {planet.isShadow && (
                      <circle cx="32" cy="32" r="10" fill="#090B24" opacity="0.72" />
                    )}
                    {planet.isCrescent && (
                      <circle cx="27" cy="30" r="11.5" fill="#101535" opacity="0.42" />
                    )}
                  </svg>
                </div>

                <div>
                  <p className="font-devanagari text-xs font-medium text-[#F5C76A]">
                    {planet.sanskrit}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#F7F3FF]">
                    {planet.name}
                  </h3>
                  <p className="text-[11px] text-[#48D9E8]/90">{planet.day}</p>
                </div>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-[#B9B4D5]">
                {planet.significance}
              </p>

              <button
                type="button"
                onClick={() => setActiveGraha(planet)}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5C76A] transition hover:text-[#FFF0C1]"
              >
                Learn More
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Navgraha Detail Modal */}
      <AnimatePresence>
        {activeGraha && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGraha(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B24]/82 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-cosmic relative w-full max-w-lg rounded-3xl p-7 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveGraha(null)}
                aria-label="Close detail dialog"
                className="absolute right-4 top-4 rounded-full border border-[#B9B4D5]/20 p-1.5 text-[#B9B4D5] hover:border-[#F5C76A] hover:text-[#F5C76A]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-devanagari text-sm text-[#F5C76A]">
                {activeGraha.sanskrit} • {activeGraha.transliteration}
              </p>
              <h3 className="font-display mt-1 text-3xl font-semibold text-[#F7F3FF]">
                {activeGraha.name}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F7F3FF]/90">
                {activeGraha.detailedMeaning}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-3">
                  <span className="text-[#B9B4D5]/75">Day</span>
                  <p className="mt-1 font-semibold text-[#F5C76A]">{activeGraha.day}</p>
                </div>
                <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-3">
                  <span className="text-[#B9B4D5]/75">Domain</span>
                  <p className="mt-1 font-semibold text-[#48D9E8]">{activeGraha.ruler}</p>
                </div>
                <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-3">
                  <span className="text-[#B9B4D5]/75">Element</span>
                  <p className="mt-1 font-semibold text-[#F7F3FF]">{activeGraha.element}</p>
                </div>
                <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-3">
                  <span className="text-[#B9B4D5]/75">Gemstone</span>
                  <p className="mt-1 font-semibold text-[#F7F3FF]">{activeGraha.gemstone}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/navgraha/${activeGraha.id}`}
                  className="btn-divine-gold inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-xs uppercase tracking-wider"
                >
                  Open Full {activeGraha.name} Page
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
