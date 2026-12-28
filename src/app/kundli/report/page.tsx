"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Download,
  Loader2,
  Printer,
  Share2,
} from "lucide-react";
import AstroVedaLogo from "@/components/AstroVedaLogo";
import CosmicBackground from "@/components/CosmicBackground";
import KundliChartSVG from "@/components/KundliChartSVG";
import { useLanguage } from "@/components/LanguageContext";
import {
  BIRTH_DETAILS_STORAGE_KEY,
  type BirthDetails,
} from "@/types/birthDetails";
import type { CalculatedBirthChart } from "@/lib/astrology/types";
import {
  buildDivisionalChart,
  buildMoonChart,
} from "@/lib/astrology/DivisionalChartService";
import { generateKundliAnalysis } from "@/lib/astrology/KundliAnalysisService";

export default function KundliPdfReportPage() {
  const [chart, setChart] = useState<CalculatedBirthChart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { lang, setLang } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const raw = window.localStorage.getItem(BIRTH_DETAILS_STORAGE_KEY);
        if (!raw) {
          setError("No saved birth details found. Please submit the Free Kundli form first.");
          setLoading(false);
          return;
        }
        const details = JSON.parse(raw) as BirthDetails;
        const res = await fetch("/api/kundli/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ birthDetails: details }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Failed to calculate report.");
        if (!cancelled) setChart(data as CalculatedBirthChart);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Error loading report.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const analysis = useMemo(() => (chart ? generateKundliAnalysis(chart) : null), [chart]);
  const d1 = useMemo(
    () => (chart ? buildDivisionalChart("D1", chart.ascendant, chart.planets) : null),
    [chart]
  );
  const moonChart = useMemo(
    () => (chart ? buildMoonChart(chart.planets) : null),
    [chart]
  );
  const d9 = useMemo(
    () => (chart ? buildDivisionalChart("D9", chart.ascendant, chart.planets) : null),
    [chart]
  );

  const handleShare = async () => {
    const url = window.location.href;
    const title = chart?.birthDetails.fullName
      ? `${chart.birthDetails.fullName} — AstroVeda Kundli Report`
      : "AstroVeda Kundli Report";
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share unsupported — fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="print:hidden">
        <CosmicBackground />
      </div>

      {/* Screen Action Bar */}
      <div className="sticky top-0 z-40 border-b border-[#F5C76A]/20 bg-[#090B24]/90 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/kundli/result"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#B9B4D5] hover:text-[#F5C76A]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Interactive Result
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-[#B9B4D5]/20 bg-[#101535] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-lg px-3 py-1 font-semibold ${
                  lang === "en" ? "bg-[#25205B] text-[#F5C76A]" : "text-[#B9B4D5]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`font-devanagari rounded-lg px-3 py-1 font-semibold ${
                  lang === "hi" ? "bg-[#25205B] text-[#F5C76A]" : "text-[#B9B4D5]"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="btn-celestial inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#3DD9A5]" /> : <Share2 className="h-3.5 w-3.5 text-[#48D9E8]" />}
              {copied ? "Link Copied" : "Share"}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-celestial inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <Printer className="h-3.5 w-3.5 text-[#48D9E8]" />
              Print
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="btn-divine-gold inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs uppercase tracking-wider"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 print:max-w-none print:p-0">
        {loading ? (
          <div className="glass-cosmic flex flex-col items-center justify-center rounded-3xl p-16 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#F5C76A]" />
            <p className="mt-4 text-sm text-[#B9B4D5]">
              Preparing verified PDF report from live astronomical engine...
            </p>
          </div>
        ) : error || !chart || !analysis || !d1 || !moonChart || !d9 ? (
          <div className="glass-cosmic rounded-3xl p-12 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#F7F3FF]">
              Report Unavailable
            </h1>
            <p className="mt-3 text-sm text-[#B9B4D5]">{error}</p>
            <Link
              href="/kundli"
              className="btn-divine-gold mt-6 inline-flex rounded-full px-6 py-3 text-xs uppercase tracking-wider"
            >
              Open Birth Details Form
            </Link>
          </div>
        ) : (
          <article className="space-y-8 print:space-y-6">
            {/* Cover / Header Block */}
            <header className="glass-cosmic print-avoid-break rounded-3xl p-8 text-center">
              <div className="mb-4 flex justify-center">
                <AstroVedaLogo />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#48D9E8]">
                {lang === "en" ? "Vedic Janam Kundli Report" : "वैदिक जन्म कुंडली रिपोर्ट"}
              </p>
              <h1 className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl print:text-black">
                {chart.birthDetails.fullName || "Personalized Birth Chart"}
              </h1>
              <p className="mt-2 text-xs text-[#B9B4D5]">
                {chart.birthDetails.birthDate} • {pad(chart.birthDetails.birthHour)}:{pad(chart.birthDetails.birthMinute)}
                {chart.birthDetails.birthSecond !== undefined ? `:${pad(chart.birthDetails.birthSecond)}` : ""} ({chart.birthDetails.timezone}) •{" "}
                {chart.birthDetails.city}, {chart.birthDetails.state}, {chart.birthDetails.country}
              </p>
              <p className="mt-1 text-[11px] text-[#F5C76A]">
                Engine: {chart.engine.name} • Ayanamsa: {chart.config.ayanamsaSystem.toUpperCase()} ({chart.ayanamsaFormatted})
              </p>

              {/* Table of Contents */}
              <nav className="mx-auto mt-8 max-w-md rounded-2xl border border-[#B9B4D5]/18 bg-[#090B24]/60 p-4 text-left text-xs print:border-gray-300 print:bg-white">
                <p className="mb-2 font-display text-[11px] font-semibold uppercase tracking-widest text-[#F5C76A]">
                  {lang === "en" ? "Table of Contents" : "विषय-सूची"}
                </p>
                <ol className="list-decimal space-y-1 pl-5 text-[#B9B4D5] print:text-gray-800">
                  <li>{lang === "en" ? "Birth & Astrological Highlights" : "जन्म विवरण एवं प्रमुख तत्व"}</li>
                  <li>{lang === "en" ? "Lagna (D1), Moon & Navamsa (D9) Charts" : "लग्न, चन्द्र एवं नवांश चक्र"}</li>
                  <li>{lang === "en" ? "Planetary Positions Table" : "ग्रह स्थिति तालिका"}</li>
                  <li>{lang === "en" ? "Vimshottari Mahadasha Timeline" : "विंशोत्तरी महादशा"}</li>
                  <li>{lang === "en" ? "Personalized Interpretation & Doshas" : "कुंडली विश्लेषण एवं दोष विचार"}</li>
                </ol>
              </nav>
            </header>

            {/* Section 1: Highlights */}
            <section className="glass-cosmic-soft print-avoid-break rounded-3xl p-6">
              <h2 className="font-display mb-4 text-lg font-semibold text-[#F5C76A]">
                1. {lang === "en" ? "Birth & Astrological Highlights" : "जन्म विवरण एवं प्रमुख तत्व"}
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
                <div className="rounded-xl bg-[#090B24]/60 p-3 print:border print:border-gray-200">
                  <span className="text-[#B9B4D5]">Lagna</span>
                  <p className="mt-1 font-semibold text-[#F7F3FF]">
                    {chart.ascendant.sign.sanskritName} ({chart.ascendant.sign.formattedDegree})
                  </p>
                </div>
                <div className="rounded-xl bg-[#090B24]/60 p-3 print:border print:border-gray-200">
                  <span className="text-[#B9B4D5]">Moon Rashi</span>
                  <p className="mt-1 font-semibold text-[#48D9E8]">
                    {chart.moonRashi.sanskritName} ({chart.moonRashi.hindiName})
                  </p>
                </div>
                <div className="rounded-xl bg-[#090B24]/60 p-3 print:border print:border-gray-200">
                  <span className="text-[#B9B4D5]">Nakshatra</span>
                  <p className="mt-1 font-semibold text-[#F5C76A]">
                    {chart.janmaNakshatra.name} P{chart.janmaNakshatra.pada}
                  </p>
                </div>
                <div className="rounded-xl bg-[#090B24]/60 p-3 print:border print:border-gray-200">
                  <span className="text-[#B9B4D5]">Julian Day (UT)</span>
                  <p className="mt-1 font-mono font-semibold text-[#F7F3FF]">
                    {chart.julianDayUT.toFixed(4)}
                  </p>
                </div>
              </div>
            </section>

            {/* Section 2: Primary Charts (never break across pages) */}
            <section className="glass-cosmic print-avoid-break rounded-3xl p-6">
              <h2 className="font-display mb-5 text-lg font-semibold text-[#F5C76A]">
                2. {lang === "en" ? "Lagna (D1), Moon & Navamsa (D9) Charts" : "लग्न, चन्द्र एवं नवांश चक्र"}
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[d1, moonChart, d9].map((c) => (
                  <div key={c.code} className="print-avoid-break text-center">
                    <p className="font-display mb-2 text-xs font-semibold text-[#F7F3FF] print:text-black">
                      {c.title}
                    </p>
                    <KundliChartSVG
                      chart={c}
                      style="north"
                      selectedHouse={null}
                      selectedPlanet={null}
                      onSelectHouse={() => {}}
                      onSelectPlanet={() => {}}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Planetary Table */}
            <section className="glass-cosmic print-avoid-break rounded-3xl p-6">
              <h2 className="font-display mb-4 text-lg font-semibold text-[#F5C76A]">
                3. {lang === "en" ? "Planetary Positions Table" : "ग्रह स्थिति तालिका"}
              </h2>
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F5C76A]/30 text-[10px] uppercase tracking-wider text-[#F5C76A]">
                    <th className="py-2 pr-3">Planet</th>
                    <th className="py-2 pr-3">Sign</th>
                    <th className="py-2 pr-3">Degree</th>
                    <th className="py-2 pr-3">House</th>
                    <th className="py-2 pr-3">Nakshatra</th>
                    <th className="py-2 pr-3">Pada</th>
                    <th className="py-2">Motion</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B9B4D5]/12 text-[#B9B4D5]">
                  {chart.planets.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2 pr-3 font-semibold text-[#F7F3FF]">{p.name}</td>
                      <td className="py-2 pr-3">{p.sign.sanskritName} ({p.sign.signName})</td>
                      <td className="py-2 pr-3 font-mono">{p.sign.formattedDegree}</td>
                      <td className="py-2 pr-3">{p.house}</td>
                      <td className="py-2 pr-3">{p.nakshatra.name}</td>
                      <td className="py-2 pr-3">{p.nakshatra.pada}</td>
                      <td className="py-2">{p.isRetrograde ? "Retrograde" : "Direct"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            {/* Section 4: Vimshottari Mahadasha */}
            <section className="glass-cosmic print-avoid-break rounded-3xl p-6">
              <h2 className="font-display mb-4 text-lg font-semibold text-[#F5C76A]">
                4. {lang === "en" ? "Vimshottari Mahadasha Timeline" : "विंशोत्तरी महादशा"}
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 text-xs">
                {chart.dashas.map((d, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3 print:border-gray-300"
                  >
                    <p className="font-semibold text-[#F7F3FF]">{d.lordLabel}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#B9B4D5]">
                      {d.startDate} → {d.endDate} ({d.durationYears}y)
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Interpretation & Doshas */}
            <section className="glass-cosmic rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#F5C76A]">
                5. {lang === "en" ? "Interpretation & Dosha Analysis" : "कुंडली विश्लेषण एवं दोष विचार"}
              </h2>
              <p className="rounded-xl border border-[#F5C76A]/30 bg-[#F5C76A]/8 p-3 text-[11px] text-[#B9B4D5]">
                {analysis.disclaimer[lang]}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {analysis.sections.map((s) => (
                  <div
                    key={s.id}
                    className="print-avoid-break rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3.5 text-xs print:border-gray-300"
                  >
                    <h3 className={`font-semibold text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : ""}`}>
                      {s.number}. {s.title[lang]}
                    </h3>
                    <p className={`mt-1 leading-relaxed text-[#B9B4D5] ${lang === "hi" ? "font-devanagari" : ""}`}>
                      {s.summary[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="print-avoid-break border-t border-[#B9B4D5]/15 pt-4 text-xs">
                <h3 className="font-semibold text-[#48D9E8] mb-2">
                  {lang === "en" ? "Dosha Checks" : "दोष विश्लेषण"}
                </h3>
                {analysis.doshas.map((d) => (
                  <p key={d.name} className="mb-1 text-[#B9B4D5]">
                    <strong className="text-[#F7F3FF]">{d.name}:</strong>{" "}
                    {d.present ? "Present — " : "Not present — "}
                    {d.note[lang]}
                  </p>
                ))}
              </div>
            </section>
          </article>
        )}
      </main>
    </div>
  );
}
