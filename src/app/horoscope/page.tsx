import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HOROSCOPE_ENTRIES } from "@/data/horoscopeData";

export const metadata: Metadata = {
  title: "Daily, Weekly, Monthly & Yearly Horoscope | AstroVeda",
  description:
    "Explore editorial Daily, Weekly, Monthly, and Yearly Vedic horoscopes across all 12 zodiac signs (Mesha to Meena) in English and Hindi.",
};

export default function HoroscopeHubPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/35 bg-[#101535]/75 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C76A]">
            <Sparkles className="h-3.5 w-3.5" />
            Twelve Sacred Rashis
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-5xl">
            Zodiac Signs & <span className="text-gold-gradient">Horoscope</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B9B4D5] sm:text-base">
            Select your Vedic Moon sign (Rashi) or Sun sign to explore Daily,
            Weekly, Monthly, and Yearly editorial reflections.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {HOROSCOPE_ENTRIES.map((entry) => (
            <Link
              key={entry.sign.id}
              href={`/horoscope/${entry.sign.id}`}
              className="glass-cosmic group flex flex-col rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${entry.sign.accent}35, rgba(9,11,36,0.85))`,
                    color: entry.sign.accent,
                  }}
                >
                  {entry.sign.symbol}
                </span>
                <span className="rounded-full border border-[#B9B4D5]/20 px-2.5 py-0.5 text-[10px] text-[#B9B4D5]">
                  {entry.sign.element}
                </span>
              </div>

              <h2 className="font-display mt-4 text-xl font-semibold text-[#F7F3FF]">
                {entry.sign.name}
              </h2>
              <p className="font-devanagari text-xs text-[#F5C76A]">
                {entry.sign.hindi}
              </p>
              <p className="mt-1 text-[11px] text-[#48D9E8]/85">
                {entry.sign.dates} • {entry.sign.ruler}
              </p>
              <p className="mt-3 flex-1 text-xs leading-relaxed text-[#B9B4D5]">
                {entry.sign.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                Read Horoscope
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
