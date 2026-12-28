"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, Orbit, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const HERO_GRAHA_DOTS = [
  { angle: 12, dist: 210, size: 6, color: "#F5C76A" },
  { angle: 78, dist: 255, size: 5, color: "#48D9E8" },
  { angle: 152, dist: 230, size: 4.5, color: "#F5B8E1" },
  { angle: 235, dist: 270, size: 5.5, color: "#DCE8FF" },
  { angle: 318, dist: 245, size: 5, color: "#E85D4A" },
];

export default function HeroSection() {
  const { lang } = useLanguage();
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-20 pb-14"
    >
      {/* Full-bleed Maharishi Cosmic Artwork */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/maharishi-hero.jpg"
          alt="Ancient Indian Maharishi meditating peacefully inside a divine cosmic golden aura and violet nebula"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[74%_28%] sm:object-[72%_25%] lg:object-center"
        />

        {/* Elegant left-side dark translucent scrim for ultra-crisp text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(9, 11, 36, 0.94) 0%, rgba(9, 11, 36, 0.80) 38%, rgba(9, 11, 36, 0.28) 68%, rgba(9, 11, 36, 0.35) 100%)",
          }}
        />
        {/* Bottom cosmic blend into next section */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(9, 11, 36, 0.72) 55%, #090B24 100%)",
          }}
        />
        {/* Top subtle vignette for transparent nav legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              "linear-gradient(180deg, rgba(9, 11, 36, 0.78) 0%, transparent 100%)",
          }}
        />
        {/* Mobile readability overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090B24]/95 via-[#090B24]/55 to-[#090B24]/30 lg:hidden"
        />
      </div>

      {/* Subtle orbiting sacred ring behind right sage aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[6%] hidden h-[520px] w-[520px] items-center justify-center lg:flex"
      >
        <div className="animate-orbit-slow absolute inset-0 rounded-full border border-[#F5C76A]/18 border-dashed" />
        <div
          className="animate-orbit-slow absolute inset-12 rounded-full border border-[#48D9E8]/12"
          style={{ animationDirection: "reverse", animationDuration: "120s" }}
        />
        {HERO_GRAHA_DOTS.map((dot, idx) => (
          <div
            key={idx}
            data-orbit-arm="true"
            className="animate-orbit-slow absolute left-1/2 top-1/2 h-0 w-0"
            style={{
              animationDuration: `${48 + idx * 14}s`,
              transform: `rotate(${dot.angle}deg)`,
            }}
          >
            <span
              className="block rounded-full"
              style={{
                width: dot.size,
                height: dot.size,
                backgroundColor: dot.color,
                boxShadow: `0 0 14px 3px ${dot.color}`,
                transform: `translate(${dot.dist}px, -${dot.size / 2}px)`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 xl:col-span-6"
        >
          {/* Sacred eyebrow badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/35 bg-[#101535]/70 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#F5C76A]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C76A]">
              Ancient Vedic Wisdom
            </span>
            <span className="text-[#B9B4D5]/50">•</span>
            <span className="font-devanagari text-xs text-[#F7F3FF]/90">ज्योतिष शास्त्र</span>
          </div>

          <h1
            className={`text-4xl font-semibold leading-[1.12] tracking-wide text-[#F7F3FF] sm:text-5xl lg:text-[3.55rem] ${
              lang === "hi" ? "font-devanagari" : "font-display"
            }`}
          >
            {lang === "hi" ? (
              <>
                वैदिक ज्योतिष के{" "}
                <span className="text-gold-gradient">दिव्य ज्ञान</span> की खोज
                करें
              </>
            ) : (
              <>
                Discover the{" "}
                <span className="text-gold-gradient">Divine Wisdom</span> of
                Vedic Astrology
              </>
            )}
          </h1>

          <p
            className={`mt-6 max-w-xl text-base leading-relaxed text-[#B9B4D5] sm:text-lg ${
              lang === "hi" ? "font-devanagari" : ""
            }`}
          >
            {lang === "hi"
              ? "अपनी वास्तविक जन्म कुंडली देखें, ग्रहों की स्थिति समझें और ब्रह्मांड के प्राचीन ज्ञान का अनुभव करें।"
              : "Explore your Janam Kundli, understand planetary positions and discover the ancient wisdom of the cosmos."}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/kundli"
              className="btn-divine-gold inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm uppercase tracking-wider"
            >
              <Sparkles className="h-4 w-4" />
              {lang === "hi" ? "मुफ्त कुंडली बनाएं" : "Generate Free Kundli"}
            </Link>
            <Link
              href="/navgraha"
              className="btn-celestial inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
            >
              <Orbit className="h-4 w-4 text-[#48D9E8]" />
              {lang === "hi" ? "नवग्रह देखें" : "Explore Navgraha"}
            </Link>
          </div>

          {/* Subtle trust/feature pills */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#B9B4D5]/15 pt-6 text-xs text-[#B9B4D5]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5C76A] shadow-[0_0_8px_#F5C76A]" />
              9 Navgraha Energies
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#48D9E8] shadow-[0_0_8px_#48D9E8]" />
              27 Sacred Nakshatras
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B9B4D5] shadow-[0_0_8px_#B9B4D5]" />
              North & South Indian Charts
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated scroll indicator */}
      <motion.a
        href="#services"
        aria-label="Scroll to astrology services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.7 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.26em] text-[#B9B4D5]/80 transition hover:text-[#F5C76A]"
      >
        <span>Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#F5C76A]/45 p-1">
          <span className="animate-float-slow h-1.5 w-1 rounded-full bg-[#F5C76A]" />
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-[#F5C76A]/80" />
      </motion.a>
    </section>
  );
}
