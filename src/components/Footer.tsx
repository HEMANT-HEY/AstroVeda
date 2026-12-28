"use client";

import Link from "next/link";
import AstroVedaLogo from "./AstroVedaLogo";
import { useLanguage } from "./LanguageContext";

const LEGAL_LINKS = [
  { label: "Privacy Policy", hi: "गोपनीयता नीति", href: "/privacy-policy" },
  { label: "Terms and Conditions", hi: "नियम और शर्तें", href: "/terms" },
  { label: "Disclaimer", hi: "अस्वीकरण", href: "/disclaimer" },
  { label: "About Us", hi: "हमारे बारे में", href: "/about" },
  { label: "Contact Us", hi: "संपर्क करें", href: "/contact" },
  { label: "Cookie Policy", hi: "कुकी नीति", href: "/cookie-policy" },
];

const QUICK_LINKS = [
  { label: "Free Kundli", hi: "मुफ्त कुंडली", href: "/kundli" },
  { label: "Kundli Matching", hi: "कुंडली मिलान", href: "/matching" },
  { label: "Today's Panchang", hi: "आज का पंचांग", href: "/panchang" },
  { label: "Navgraha Mandala", hi: "नवग्रह मंडल", href: "/navgraha" },
  { label: "Zodiac & Horoscope", hi: "राशिफल", href: "/horoscope" },
  { label: "Advanced Tools", hi: "ज्योतिष टूल्स", href: "/tools" },
  { label: "Astrology Blog", hi: "ब्लॉग", href: "/blog" },
];

export default function Footer() {
  const { lang } = useLanguage();

  return (
    <footer className="relative border-t border-[#F5C76A]/20 bg-[#06081B]/92 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <AstroVedaLogo />
            <p className={`mt-4 max-w-sm text-sm leading-relaxed text-[#B9B4D5] ${lang === "hi" ? "font-devanagari" : ""}`}>
              {lang === "hi"
                ? "एस्ट्रोवेद प्राचीन भारतीय महर्षियों के ज्ञान और आधुनिक खगोलीय गणनाओं का संगम है।"
                : "AstroVeda bridges the timeless wisdom of ancient Indian Maharishis and classical Jyotish Shastra with real astronomical calculations and a serene modern cosmic experience."}
            </p>
          </div>

          {/* Explore column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C76A]">
              {lang === "hi" ? "एक्सप्लोर करें" : "Explore"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B9B4D5]">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`transition-colors hover:text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : ""}`}
                  >
                    {lang === "hi" ? link.hi : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F5C76A]">
              {lang === "hi" ? "नीतियाँ और जानकारी" : "Information & Policies"}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[#B9B4D5]">
              {LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`transition-colors hover:text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : ""}`}
                  >
                    {lang === "hi" ? item.hi : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#B9B4D5]/12 pt-6 text-xs text-[#B9B4D5]/75 sm:flex-row">
          <p>© {new Date().getFullYear()} AstroVeda. All rights reserved.</p>

          <a
            href="https://www.instagram.com/neuralix_apps_solutions/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/30 bg-[#101535]/70 px-4 py-1.5 text-xs font-medium text-[#F7F3FF] transition hover:border-[#F5C76A] hover:text-[#F5C76A]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-[#F5B8E1]"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>
              Developed by{" "}
              <strong className="text-[#F5C76A]">Neuralix Apps Solutions</strong>
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
