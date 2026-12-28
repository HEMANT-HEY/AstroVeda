"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Orbit, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const ZODIAC_RING = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];

export default function HeroSection() {
  const { lang } = useLanguage();

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF5EE] pb-16 pt-36 sm:pb-20 sm:pt-40"
    >
      {/* Warm morning golden radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 75% at 78% 48%, rgba(229, 193, 110, 0.24) 0%, rgba(244, 232, 210, 0.14) 55%, transparent 80%)," +
            "linear-gradient(180deg, #FAF5EE 0%, #F7EFE3 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Airy Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6"
        >
          <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7326]">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "hi"
              ? "प्राचीन वैदिक ज्ञान • एस्ट्रोवेद"
              : "Ancient Vedic Sanctuary • AstroVeda"}
          </p>

          <h1
            className={`text-4xl font-semibold leading-[1.12] text-[#241645] sm:text-5xl lg:text-[3.6rem] ${
              lang === "hi" ? "font-devanagari" : "font-display"
            }`}
          >
            {lang === "hi" ? (
              <>
                स्पष्टता, प्रेम और{" "}
                <span className="italic text-[#684C96]">सुखद जीवन</span> की दिशा
                खोजें
              </>
            ) : (
              <>
                Find Your Path to{" "}
                <span className="italic text-[#684C96]">Clarity</span> &amp;{" "}
                <span className="text-[#9E7326]">Harmony.</span>
              </>
            )}
          </h1>

          <p
            className={`mt-5 max-w-lg text-sm font-semibold text-[#241645] sm:text-base ${
              lang === "hi" ? "font-devanagari" : ""
            }`}
          >
            {lang === "hi"
              ? "अपनी वास्तविक जन्म कुंडली जानें। ग्रहों को समझें। शांति पाएं।"
              : "Understand Your Chart. Align Your Timing. Find Inner Peace."}
          </p>

          <p
            className={`mt-3 max-w-lg text-sm leading-relaxed text-[#5A5068] sm:text-[15px] ${
              lang === "hi" ? "font-devanagari" : ""
            }`}
          >
            {lang === "hi"
              ? "वास्तविक खगोलीय गणनाओं पर आधारित जन्म कुंडली, 36-गुण कुंडली मिलान, आज का लाइव पंचांग, नवग्रह ज्ञान और राशिफल — सरल हिंदी एवं अंग्रेजी में।"
              : "A calm, private Vedic astrology platform powered by real sidereal Lahiri calculations — offering accurate Janam Kundli, 36-Guna Matching, live Panchang, and gentle clarity."}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/kundli"
              className="btn-divine-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm"
            >
              {lang === "hi" ? "मुफ्त कुंडली बनाएं" : "Generate Free Kundli"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/navgraha"
              className="btn-celestial inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <Orbit className="h-4 w-4 text-[#9E7326]" />
              {lang === "hi" ? "नवग्रह देखें" : "Explore Navgraha"}
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6E657A]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#186A49]" />
              {lang === "hi" ? "निजी एवं सुरक्षित" : "Private & Local-First"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#9E7326]" />
              {lang === "hi" ? "वास्तविक लाहिरी गणना" : "Real Lahiri Ephemeris"}
            </span>
          </div>
        </motion.div>

        {/* Right: Warm Sunlit Editorial Celestial Zodiac Mandala & Crescent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <div className="relative aspect-square w-full max-w-[460px] rounded-[2.5rem] border border-[#E6D6BC] bg-gradient-to-br from-[#FFFDF8] via-[#F7ECDA] to-[#EFE0C5] p-6 shadow-[0_24px_60px_rgba(36,22,69,0.08)]">
            {/* Rotating Golden Zodiac Wheel */}
            <svg
              viewBox="0 0 400 400"
              className="animate-orbit-slow h-full w-full"
              role="img"
              aria-label="Warm golden Vedic zodiac wheel mandala"
            >
              <circle cx="200" cy="200" r="184" fill="none" stroke="#C9A154" strokeWidth="1.2" opacity="0.55" />
              <circle cx="200" cy="200" r="144" fill="none" stroke="#C9A154" strokeWidth="1" opacity="0.45" />
              <circle cx="200" cy="200" r="96" fill="none" stroke="#684C96" strokeWidth="0.9" strokeDasharray="3 5" opacity="0.45" />

              {ZODIAC_RING.map((glyph, i) => {
                const angle = (i * 30 - 90) * (Math.PI / 180);
                const x1 = 200 + 96 * Math.cos(angle);
                const y1 = 200 + 96 * Math.sin(angle);
                const x2 = 200 + 184 * Math.cos(angle);
                const y2 = 200 + 184 * Math.sin(angle);
                const labelAngle = (i * 30 + 15 - 90) * (Math.PI / 180);
                const lx = 200 + 164 * Math.cos(labelAngle);
                const ly = 200 + 164 * Math.sin(labelAngle);
                return (
                  <g key={glyph}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C9A154" strokeWidth="0.8" opacity="0.4" />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="16"
                      fill="#9E7326"
                    >
                      {glyph}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Centerpiece Golden Crescent & Sacred Emblem */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#DFC79C] bg-white/95 shadow-[0_14px_36px_rgba(36,22,69,0.1)]">
                <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
                  <path
                    d="M41 12 A21 21 0 1 0 49 47 A16 16 0 1 1 41 12 Z"
                    fill="#B68A39"
                  />
                  <path
                    d="M46 16 L47.6 21.4 L53 23 L47.6 24.6 L46 30 L44.4 24.6 L39 23 L44.4 21.4 Z"
                    fill="#241645"
                  />
                </svg>
                <span className="font-devanagari mt-1 text-xs font-semibold text-[#241645]">
                  ज्योतिष शास्त्र
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
