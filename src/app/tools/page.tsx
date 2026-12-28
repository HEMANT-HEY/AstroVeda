import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ASTRO_TOOLS } from "@/data/toolsData";

export const metadata: Metadata = {
  title: "Advanced Vedic Astrology Tools | AstroVeda",
  description:
    "Use 10 live Vedic astrology tools powered by real astronomical calculations: Nakshatra Finder, Rashi Finder, Mangal Dosha, Kaal Sarp, Shani Sade Sati, Live Transits, Muhurat, Festival Calendar, Dasha, and Yoga Finder.",
};

export default function ToolsHubPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#48D9E8]">
            <Sparkles className="h-3.5 w-3.5" />
            10 Live Vedic Calculators
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-5xl">
            Advanced Astrology <span className="text-gold-gradient">Tools</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B9B4D5] sm:text-base">
            Every calculator runs live against our astronomical
            astronomical engines — zero fabricated results.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ASTRO_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="glass-cosmic group flex flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="mb-3 w-fit rounded-full border border-[#F5C76A]/30 bg-[#F5C76A]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                {tool.category}
              </span>
              <h2 className="font-display text-xl font-semibold text-[#F7F3FF]">
                {tool.title}
              </h2>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#B9B4D5]">
                {tool.intro}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#48D9E8]">
                Open Tool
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
