"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Sun } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function VedicBannerSection() {
  const { lang } = useLanguage();

  return (
    <section
      aria-label="Vedic Astrology Featured Banner"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-[#3E296D] bg-[#241645] shadow-[0_24px_60px_rgba(36,22,69,0.22)]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:col-span-6">
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#E5C16E]/40 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2D58C]">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === "hi"
                ? "वैदिक ऋषि परंपरा एवं मार्गदर्शन"
                : "Sacred Vedic Wisdom & Guidance"}
            </span>

            <h2
              className={`text-3xl font-semibold leading-tight text-white sm:text-4xl ${
                lang === "hi" ? "font-devanagari" : "font-display"
              }`}
            >
              {lang === "hi" ? (
                <>
                  जब मन को शांति और स्पष्टता चाहिए, तब{" "}
                  <span className="text-[#F2D58C]">ज्योतिष ज्ञान</span> राह
                  दिखाता है।
                </>
              ) : (
                <>
                  When Life Seeks Clarity, Your{" "}
                  <span className="italic text-[#F2D58C]">Birth Chart</span>{" "}
                  Lights the Path.
                </>
              )}
            </h2>

            <p
              className={`mt-4 max-w-lg text-sm leading-relaxed text-white/80 sm:text-[15px] ${
                lang === "hi" ? "font-devanagari" : ""
              }`}
            >
              {lang === "hi"
                ? "करियर, विवाह, परिवार, मंगल दोष, साढ़े साती और शुभ मुहूर्त की वास्तविक खगोलीय गणना आधारित संपूर्ण जानकारी।"
                : "Real sidereal Lahiri planetary calculations for marriage, career, Dasha timing, Panchang, and inner balance — calm, transparent, and private."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/kundli"
                className="inline-flex items-center gap-2 rounded-full bg-[#E5C16E] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1E1338] transition hover:brightness-105"
              >
                {lang === "hi" ? "अपनी कुंडली देखें" : "Explore Free Kundli"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/panchang"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <Sun className="h-4 w-4 text-[#F2D58C]" />
                {lang === "hi" ? "आज का पंचांग" : "Today's Panchang"}
              </Link>
            </div>
          </div>

          {/* Right Wide Brahman / Maharishi Cosmic Banner Artwork */}
          <div className="relative min-h-[280px] sm:min-h-[340px] lg:col-span-6 lg:min-h-full">
            <Image
              src="/images/maharishi-hero.jpg"
              alt="Ancient Indian Brahman Maharishi meditating with golden Sri Yantra aura"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[76%_25%]"
            />
            {/* Smooth left edge gradient blend into Royal Plum */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#241645] via-[#241645]/35 to-transparent max-lg:bg-gradient-to-t"
            />
            <span className="absolute bottom-4 right-4 rounded-full bg-[#1E1338]/85 px-3 py-1 text-[11px] font-medium text-[#F2D58C] backdrop-blur-sm">
              ॐ ज्योतिर्मयः • Real Lahiri Engine
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
