"use client";

import Image from "next/image";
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

        {/* Right: Warm Framed Brahman / Maharishi Astrology Hero Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex items-center justify-center lg:col-span-6"
        >
          <div className="relative aspect-[16/10] w-full max-w-[580px] overflow-hidden rounded-[2rem] border-2 border-[#E3CCA3] bg-[#241645] shadow-[0_24px_60px_rgba(36,22,69,0.16)]">
            <Image
              src="/images/maharishi-hero.jpg"
              alt="Ancient Indian Brahman Maharishi meditating beneath a glowing golden Sri Yantra aura"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 580px"
              className="object-cover object-[78%_28%]"
            />
            {/* Delicate warm golden top/bottom shimmer overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241645]/65 via-transparent to-[#FAF5EE]/10"
            />
            {/* Rotating subtle zodiac ring accent */}
            <svg
              viewBox="0 0 400 400"
              className="animate-orbit-slow pointer-events-none absolute -left-24 -top-24 h-72 w-72 opacity-25"
              aria-hidden="true"
            >
              <circle cx="200" cy="200" r="184" fill="none" stroke="#F5C76A" strokeWidth="1.4" strokeDasharray="4 6" />
              {ZODIAC_RING.map((glyph, i) => {
                const labelAngle = (i * 30 + 15 - 90) * (Math.PI / 180);
                return (
                  <text
                    key={glyph}
                    x={200 + 164 * Math.cos(labelAngle)}
                    y={200 + 164 * Math.sin(labelAngle)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="16"
                    fill="#F5C76A"
                  >
                    {glyph}
                  </text>
                );
              })}
            </svg>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="font-devanagari rounded-full bg-[#241645]/85 px-3.5 py-1 text-xs font-medium text-[#F2D58C] backdrop-blur-sm">
                ज्योतिष शास्त्र • नवग्रह ज्ञान
              </span>
              <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#241645]">
                Lahiri Sidereal
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
