"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  FileText,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";

const KUNDLI_BENEFITS = [
  {
    title: "Lagna, Moon & Navamsa (D9)",
    description:
      "View your ascendant, emotional lunar chart, and dharmic/marriage divisional chart together.",
    icon: Layers,
  },
  {
    title: "Vimshottari Dasha Timeline",
    description:
      "Understand Mahadasha and Antardasha planetary periods unfolding across your life path.",
    icon: Clock,
  },
  {
    title: "Yogas & Dosha Clarity",
    description:
      "Traditional analysis of auspicious Yogas alongside Mangal, Kaal Sarp, and Sade Sati checks.",
    icon: ShieldCheck,
  },
  {
    title: "Print & PDF Ready",
    description:
      "Clean, readable North and South Indian chart layouts built for easy saving and printing.",
    icon: FileText,
  },
];

const ASHTAKOOTA_PILLARS = [
  { name: "Varna", points: 1, focus: "Spiritual harmony" },
  { name: "Vashya", points: 2, focus: "Mutual attraction" },
  { name: "Tara", points: 3, focus: "Health & destiny" },
  { name: "Yoni", points: 4, focus: "Emotional bond" },
  { name: "Graha Maitri", points: 5, focus: "Mental friendship" },
  { name: "Gana", points: 6, focus: "Temperament" },
  { name: "Bhakoot", points: 7, focus: "Prosperity & family" },
  { name: "Nadi", points: 8, focus: "Vitality & lineage" },
];

const PANCHANG_LIMBS = [
  {
    name: "Tithi",
    sanskrit: "तिथि",
    detail: "Lunar day measuring the angular distance between Surya and Chandra.",
  },
  {
    name: "Vara",
    sanskrit: "वार",
    detail: "Weekday governed by its ruling Navgraha from sunrise to sunrise.",
  },
  {
    name: "Nakshatra",
    sanskrit: "नक्षत्र",
    detail: "The Moon's current position among the 27 sacred lunar constellations.",
  },
  {
    name: "Yoga",
    sanskrit: "योग",
    detail: "Combined solar-lunar longitude shaping the auspicious tone of the day.",
  },
  {
    name: "Karana",
    sanskrit: "करण",
    detail: "Half of a Tithi, guiding practical timing for daily beginnings.",
  },
];

export default function HomepageSpotlights() {
  return (
    <div className="relative space-y-20 py-16">
      {/* 1. Free Kundli Benefits */}
      <section
        id="kundli-benefits"
        aria-labelledby="kundli-benefits-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C76A]">
              <Sparkles className="h-3.5 w-3.5" />
              Free Janam Kundli Benefits
            </p>
            <h2
              id="kundli-benefits-heading"
              className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl"
            >
              Clarity Across Every <span className="text-gold-gradient">House & Planet</span>
            </h2>
          </div>
          <a
            href="#services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#48D9E8] transition hover:text-[#F7F3FF]"
          >
            Generate Your Chart
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KUNDLI_BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-cosmic-soft rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F5C76A]/45"
              >
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5C76A]/30 bg-[#F5C76A]/10 text-[#F5C76A]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-sm font-semibold text-[#F7F3FF]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#B9B4D5]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 2. Kundli Matching Introduction (8 Ashtakoota Pillars) */}
      <section
        id="matching-intro"
        aria-labelledby="matching-intro-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-cosmic rounded-3xl p-7 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5B8E1]">
                <HeartHandshake className="h-3.5 w-3.5" />
                Ashtakoota Guna Milan
              </p>
              <h2
                id="matching-intro-heading"
                className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl"
              >
                The Eight Sacred Pillars of{" "}
                <span className="text-gold-gradient">Kundli Matching</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B9B4D5]">
                Classical Vedic compatibility evaluates eight traditional kootas
                totaling <strong className="text-[#F5C76A]">36 maximum Gunas</strong>,
                complemented by Mangal Dosha comparison.
              </p>
            </div>
            <a
              href="#services"
              className="btn-divine-gold inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-xs uppercase tracking-wider"
            >
              Open Matching Form
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ASHTAKOOTA_PILLARS.map((koota) => (
              <div
                key={koota.name}
                className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4 transition hover:border-[#F5C76A]/45"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                    {koota.name}
                  </span>
                  <span className="rounded-full bg-[#F5C76A]/15 px-2 py-0.5 text-[10px] font-bold text-[#F5C76A]">
                    Max {koota.points}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#B9B4D5]">{koota.focus}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. Today's Panchang Preview (Five Limbs) */}
      <section
        id="panchang-intro"
        aria-labelledby="panchang-intro-heading"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9E8]">
            <Sun className="h-3.5 w-3.5" />
            Panch-Anga • Five Limbs of Time
          </p>
          <h2
            id="panchang-intro-heading"
            className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl"
          >
            Understanding <span className="text-gold-gradient">Vedic Panchang</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B9B4D5]">
            Five celestial elements work together each day to guide mindful
            timing, rituals, and auspicious beginnings.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PANCHANG_LIMBS.map((limb, idx) => (
            <motion.article
              key={limb.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-cosmic-soft flex flex-col rounded-2xl p-5 text-center transition hover:border-[#48D9E8]/45"
            >
              <span className="font-devanagari text-lg font-medium text-[#F5C76A]">
                {limb.sanskrit}
              </span>
              <h3 className="font-display mt-1 text-base font-semibold text-[#F7F3FF]">
                {limb.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#B9B4D5]">
                {limb.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
