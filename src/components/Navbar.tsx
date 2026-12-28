"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, Sparkles, X } from "lucide-react";
import AstroVedaLogo from "./AstroVedaLogo";
import { useLanguage } from "./LanguageContext";
import { NAV_LINKS } from "@/data/astroData";

const HI_LABELS: Record<string, string> = {
  Home: "होम",
  "Free Kundli": "मुफ्त कुंडली",
  "Kundli Matching": "कुंडली मिलान",
  "Daily Horoscope": "राशिफल",
  Panchang: "पंचांग",
  Navgraha: "नवग्रह",
  "Zodiac Signs": "राशियाँ",
  "Astrology Blog": "ब्लॉग",
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const labelFor = (label: string) =>
    lang === "hi" ? (HI_LABELS[label] ?? label) : label;

  return (
    <div className="fixed inset-x-0 top-0 z-50">
      {/* Main Warm Ivory Navigation Bar */}
      <header
        className={`transition-all duration-300 ${
          scrolled
            ? "border-b border-[#E6D8C3] bg-[#FAF5EE]/96 py-2.5 shadow-[0_6px_24px_rgba(36,22,69,0.06)] backdrop-blur-md"
            : "border-b border-[#EFE3D2] bg-[#FAF5EE]/92 py-3 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="AstroVeda Home" className="shrink-0">
            <AstroVedaLogo />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`nav-link-underline text-[13px] font-medium tracking-wide text-[#241645] transition-colors hover:text-[#9E7326] ${
                  lang === "hi" ? "font-devanagari" : ""
                }`}
              >
                {labelFor(link.label)}
              </Link>
            ))}
          </nav>

          {/* Actions: EN | हिन्दी pill toggle + CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center rounded-full border border-[#D9C7AB] bg-white p-0.5 text-xs shadow-sm"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-3 py-1 font-semibold transition ${
                  lang === "en"
                    ? "bg-[#241645] text-white"
                    : "text-[#5A5068] hover:text-[#241645]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`font-devanagari rounded-full px-3 py-1 font-semibold transition ${
                  lang === "hi"
                    ? "bg-[#241645] text-white"
                    : "text-[#5A5068] hover:text-[#241645]"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <Link
              href="/kundli"
              className={`btn-divine-gold rounded-full px-4 py-2 text-xs ${
                lang === "hi" ? "font-devanagari" : "uppercase tracking-wider"
              }`}
            >
              {lang === "hi" ? "मुफ्त कुंडली" : "Free Kundli"}
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              aria-label="Toggle language"
              className="rounded-full border border-[#D9C7AB] bg-white px-3 py-1 text-[11px] font-semibold text-[#241645] md:hidden"
            >
              {lang === "en" ? "हिन्दी" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6D8C3] bg-white text-[#241645]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E6D8C3] bg-[#FAF5EE] px-5 py-4 xl:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium text-[#241645] hover:bg-[#F1E6D6] ${
                    lang === "hi" ? "font-devanagari" : ""
                  }`}
                >
                  {labelFor(link.label)}
                </Link>
              ))}
              <Link
                href="/kundli"
                onClick={() => setMobileOpen(false)}
                className="btn-divine-gold mt-3 rounded-full py-2.5 text-center text-xs uppercase"
              >
                {lang === "hi" ? "मुफ्त कुंडली बनाएं" : "Generate Free Kundli"}
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Elegant Royal Plum Announcement Ribbon */}
      <div className="bg-[#241645] px-4 py-2 text-center text-xs text-white/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3">
          <span className={`inline-flex items-center gap-1.5 ${lang === "hi" ? "font-devanagari" : ""}`}>
            <Sparkles className="h-3.5 w-3.5 text-[#E5C16E]" />
            {lang === "hi"
              ? "वास्तविक लाहिरी वैदिक गणना • मुफ्त जन्म कुंडली, पंचांग एवं 36-गुण मिलान"
              : "Real Sidereal Lahiri Calculations • Free Kundli, Live Panchang & 36-Guna Matching"}
          </span>
          <Link
            href="/kundli"
            className="inline-flex items-center gap-1 rounded-full bg-[#E5C16E] px-3 py-0.5 text-[11px] font-semibold text-[#1E1338] transition hover:brightness-105"
          >
            {lang === "hi" ? "कुंडली देखें" : "Try Free"}
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
