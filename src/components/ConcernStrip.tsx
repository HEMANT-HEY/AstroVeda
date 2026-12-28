"use client";

import Link from "next/link";
import {
  CalendarDays,
  Compass,
  Flame,
  HeartHandshake,
  Orbit,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

const CONCERNS = [
  { label: "Free Janam Kundli", hi: "जन्म कुंडली", sub: "D1–D60 Live Charts", href: "/kundli", icon: Sparkles },
  { label: "Kundli Matching", hi: "कुंडली मिलान", sub: "36 Ashtakoota Gunas", href: "/matching", icon: HeartHandshake },
  { label: "Mangal Dosha", hi: "मंगल दोष", sub: "Check Mars House", href: "/tools/mangal-dosha", icon: Flame },
  { label: "Shani Sade Sati", hi: "शनि साढ़े साती", sub: "Live Saturn Transit", href: "/tools/shani-sade-sati", icon: Orbit },
  { label: "Today's Panchang", hi: "आज का पंचांग", sub: "Tithi & Muhurat", href: "/panchang", icon: Sun },
  { label: "Nakshatra Finder", hi: "नक्षत्र जानें", sub: "Janma Star & Pada", href: "/tools/nakshatra-finder", icon: Star },
  { label: "Live Gochar", hi: "गोचर ग्रह स्थिति", sub: "Current Transits", href: "/tools/planetary-transit", icon: Compass },
  { label: "Festival Calendar", hi: "व्रत व त्योहार", sub: "Ekadashi & Purnima", href: "/tools/festival-calendar", icon: CalendarDays },
];

export default function ConcernStrip() {
  const { lang } = useLanguage();

  return (
    <section
      aria-label="Quick Vedic tools"
      className="border-y border-[#E6D8C3] bg-[#F5EDE1]/70 py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7326]">
          <Sparkles className="h-3.5 w-3.5" />
          {lang === "hi"
            ? "अपना विषय चुनें • तुरंत गणना देखें"
            : "Tap Your Concern • Instant Live Calculations"}
        </p>

        <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {CONCERNS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#E6D8C3] bg-white px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-[#B68A39]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4ECE0] text-[#241645]">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className={`text-xs font-semibold text-[#1E1338] ${lang === "hi" ? "font-devanagari" : ""}`}>
                    {lang === "hi" ? item.hi : item.label}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#6E657A]">{item.sub}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
