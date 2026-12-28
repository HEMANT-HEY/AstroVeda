"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";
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
  const { lang, toggleLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const labelFor = (label: string) =>
    lang === "hi" ? (HI_LABELS[label] ?? label) : label;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#F5C76A]/20 bg-[#090B24]/82 py-3 shadow-[0_12px_40px_rgba(4,5,20,0.6)] backdrop-blur-xl"
          : "bg-gradient-to-b from-[#090B24]/80 via-[#090B24]/35 to-transparent py-4"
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
              className={`nav-link-underline text-[13px] font-medium tracking-wide text-[#F7F3FF]/88 transition-colors hover:text-[#F5C76A] ${
                lang === "hi" ? "font-devanagari" : ""
              }`}
            >
              {labelFor(link.label)}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language between English and Hindi"
            className="flex items-center gap-1.5 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/60 px-3 py-1.5 text-xs font-medium text-[#F7F3FF] transition hover:border-[#F5C76A]/60 hover:text-[#F5C76A]"
          >
            <Globe className="h-3.5 w-3.5 text-[#48D9E8]" />
            <span className={lang === "hi" ? "font-devanagari" : ""}>
              {lang === "en" ? "हिन्दी" : "EN"}
            </span>
          </button>

          <Link
            href="/kundli"
            className={`btn-divine-gold rounded-full px-4 py-2 text-xs uppercase ${
              lang === "hi" ? "font-devanagari normal-case" : ""
            }`}
          >
            {lang === "hi" ? "मुफ्त कुंडली" : "Free Kundli"}
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="flex items-center gap-1 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/60 px-2.5 py-1.5 text-[11px] font-medium text-[#F7F3FF] md:hidden"
          >
            <Globe className="h-3 w-3 text-[#48D9E8]" />
            {lang === "en" ? "हि" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5C76A]/25 bg-[#101535]/70 text-[#F7F3FF] transition hover:border-[#F5C76A]/60"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F5C76A]/20 bg-[#090B24]/95 px-5 py-5 backdrop-blur-xl xl:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium text-[#F7F3FF]/90 transition hover:bg-[#25205B]/50 hover:text-[#F5C76A] ${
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
  );
}
