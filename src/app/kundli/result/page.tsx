"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Download,
  Loader2,
  MapPin,
  Printer,
  Sparkles,
} from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KundliChartSVG from "@/components/KundliChartSVG";
import KundliAnalysisPanel from "@/components/KundliAnalysisPanel";
import { useLanguage } from "@/components/LanguageContext";
import {
  BIRTH_DETAILS_STORAGE_KEY,
  type BirthDetails,
} from "@/types/birthDetails";
import type { CalculatedBirthChart, VedicPlanetId } from "@/lib/astrology/types";
import {
  buildDivisionalChart,
  buildMoonChart,
  SHODASHVARGA_LIST,
  type VargaCode,
} from "@/lib/astrology/DivisionalChartService";

const HOUSE_INTERPRETATIONS: Record<number, { name: string; hiName: string; meaning: string; hiMeaning: string }> = {
  1: { name: "1st House (Tanu Bhava)", hiName: "प्रथम भाव (तनु भाव)", meaning: "Self, vitality, physical constitution, temperament, and life direction.", hiMeaning: "आत्म-स्वरुप, शरीर, स्वभाव, ऊर्जा और जीवन की दिशा।" },
  2: { name: "2nd House (Dhana Bhava)", hiName: "द्वितीय भाव (धन भाव)", meaning: "Wealth, family values, speech, sustenance, and accumulated resources.", hiMeaning: "धन, कुटुंब, वाणी, संस्कार और संचित संसाधन।" },
  3: { name: "3rd House (Sahaja Bhava)", hiName: "तृतीय भाव (सहज भाव)", meaning: "Courage, siblings, communication, short journeys, and self-effort.", hiMeaning: "पराक्रम, भाई-बहन, संवाद, छोटी यात्राएं और प्रयास।" },
  4: { name: "4th House (Sukha Bhava)", hiName: "चतुर्थ भाव (सुख भाव)", meaning: "Home, mother, inner peace, emotional foundation, and property.", hiMeaning: "घर, माता, मानसिक शांति, भावनात्मक आधार और संपत्ति।" },
  5: { name: "5th House (Putra Bhava)", hiName: "पंचम भाव (पुत्र भाव)", meaning: "Creativity, intelligence, children, mantra, and poorva punya.", hiMeaning: "सृजनशीलता, बुद्धि, संतान, मंत्र और पूर्व पुण्य।" },
  6: { name: "6th House (Ripu Bhava)", hiName: "षष्ठ भाव (रिपु भाव)", meaning: "Daily service, health discipline, resilience, and overcoming obstacles.", hiMeaning: "सेवा, अनुशासन, रोग-प्रतिरोधक क्षमता और बाधाओं पर विजय।" },
  7: { name: "7th House (Kalatra Bhava)", hiName: "सप्तम भाव (कलत्र भाव)", meaning: "Marriage, partnerships, mutual agreements, and public mirror.", hiMeaning: "विवाह, साझेदारी, आपसी संबंध और सामाजिक छवि।" },
  8: { name: "8th House (Ayur Bhava)", hiName: "अष्टम भाव (आयु भाव)", meaning: "Transformation, longevity, research, mysticism, and shared resources.", hiMeaning: "परिवर्तन, आयु, शोध, रहस्यवाद और साझा संसाधन।" },
  9: { name: "9th House (Dharma Bhava)", hiName: "नवम भाव (धर्म भाव)", meaning: "Higher wisdom, fortune, teachers, spirituality, and long journeys.", hiMeaning: "उच्च ज्ञान, भाग्य, गुरु, धर्म और लंबी यात्राएं।" },
  10: { name: "10th House (Karma Bhava)", hiName: "दशम भाव (कर्म भाव)", meaning: "Career, calling, reputation, responsibility, and worldly action.", hiMeaning: "करियर, कर्म, प्रतिष्ठा, दायित्व और सामाजिक भूमिका।" },
  11: { name: "11th House (Labha Bhava)", hiName: "एकादश भाव (लाभ भाव)", meaning: "Gains, aspirations, community networks, and fulfillment of goals.", hiMeaning: "लाभ, आकांक्षाएं, मित्र समूह और लक्ष्यों की पूर्ति।" },
  12: { name: "12th House (Vyaya Bhava)", hiName: "द्वादश भाव (व्यय भाव)", meaning: "Liberation (moksha), solitude, meditation, expenses, and foreign lands.", hiMeaning: "मोक्ष, एकांत, ध्यान, व्यय और विदेश यात्राएं।" },
};

export default function KundliResultPage() {
  const { lang } = useLanguage();
  const [chart, setChart] = useState<CalculatedBirthChart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [chartStyle, setChartStyle] = useState<"north" | "south">("north");
  const [activeVarga, setActiveVarga] = useState<VargaCode | "MOON">("D1");
  const [selectedHouse, setSelectedHouse] = useState<number | null>(1);
  const [selectedPlanet, setSelectedPlanet] = useState<VedicPlanetId | null>("surya");
  const [expandedDasha, setExpandedDasha] = useState<number | null>(0);

  useEffect(() => {
    let cancelled = false;
    async function loadAndCalculate() {
      try {
        const raw = window.localStorage.getItem(BIRTH_DETAILS_STORAGE_KEY);
        if (!raw) {
          setError("No birth details found. Please complete the Free Kundli form first.");
          setLoading(false);
          return;
        }
        const details = JSON.parse(raw) as BirthDetails;

        const res = await fetch("/api/kundli/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ birthDetails: details }),
        });

        const payload = await res.json();
        if (!res.ok) {
          throw new Error(payload?.error || "Failed to calculate Kundli.");
        }
        if (!cancelled) {
          setChart(payload as CalculatedBirthChart);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Calculation failed.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadAndCalculate();
    return () => {
      cancelled = true;
    };
  }, []);

  const displayedChart = useMemo(() => {
    if (!chart) return null;
    if (activeVarga === "MOON") return buildMoonChart(chart.planets);
    return buildDivisionalChart(activeVarga, chart.ascendant, chart.planets);
  }, [chart, activeVarga]);

  const activePlanetObj = useMemo(() => {
    if (!chart || !selectedPlanet) return null;
    return chart.planets.find((p) => p.id === selectedPlanet) ?? null;
  }, [chart, selectedPlanet]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="print:hidden">
        <CosmicBackground />
        <Navbar />
      </div>

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 print:pt-6">
        {/* Top Action Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/kundli"
            className="inline-flex items-center gap-2 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/75 px-4 py-1.5 text-xs font-medium text-[#B9B4D5] transition hover:border-[#F5C76A]/60 hover:text-[#F5C76A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            New / Edit Birth Details
          </Link>

          {chart && (
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/kundli/report"
                className="btn-divine-gold inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-wider"
              >
                <Download className="h-3.5 w-3.5" />
                Open PDF Report
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-celestial inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Printer className="h-3.5 w-3.5 text-[#48D9E8]" />
                Print Report
              </button>
            </div>
          )}
        </div>

        {loading ? (
          <div className="glass-cosmic flex flex-col items-center justify-center rounded-3xl p-16 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#F5C76A]" />
            <p className="font-display mt-4 text-lg text-[#F7F3FF]">
              Computing Real Planetary Positions...
            </p>
            <p className="mt-1 text-xs text-[#B9B4D5]">
              Running server-side sidereal Lahiri calculations via astronomy-engine
            </p>
          </div>
        ) : error || !chart || !displayedChart ? (
          <div className="glass-cosmic rounded-3xl p-12 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#F7F3FF]">
              Unable to Load Kundli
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
          <div className="space-y-8">
            {/* Birth Information Header */}
            <section className="glass-cosmic rounded-3xl p-6 sm:p-8 print:border-black print:bg-white print:text-black">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#3DD9A5]/35 bg-[#3DD9A5]/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3DD9A5] print:hidden">
                    <Sparkles className="h-3 w-3" />
                    Live Server-Calculated Chart
                  </div>
                  <h1 className={`text-3xl font-semibold text-[#F7F3FF] sm:text-4xl print:text-black ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
                    {chart.birthDetails.fullName
                      ? lang === "hi"
                        ? `${chart.birthDetails.fullName} की जन्म कुंडली`
                        : `${chart.birthDetails.fullName}'s Janam Kundli`
                      : lang === "hi"
                        ? "जन्म कुंडली रिपोर्ट"
                        : "Janam Kundli Report"}
                  </h1>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#B9B4D5]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#F5C76A]" />
                      {chart.birthDetails.birthDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#48D9E8]" />
                      {pad(chart.birthDetails.birthHour)}:
                      {pad(chart.birthDetails.birthMinute)}
                      {chart.birthDetails.birthSecond !== undefined
                        ? `:${pad(chart.birthDetails.birthSecond)}`
                        : ""}{" "}
                      ({chart.birthDetails.timezone})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#F5C76A]" />
                      {chart.birthDetails.city}, {chart.birthDetails.state},{" "}
                      {chart.birthDetails.country} ({chart.birthDetails.latitude}°,{" "}
                      {chart.birthDetails.longitude}°)
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 px-4 py-3 text-[11px] text-[#B9B4D5] print:border-gray-300 print:bg-white">
                  <p>
                    System:{" "}
                    <strong className="capitalize text-[#F5C76A]">
                      {chart.config.zodiacMode} / {chart.config.ayanamsaSystem}
                    </strong>
                  </p>
                  <p>
                    Ayanamsa:{" "}
                    <strong className="text-[#48D9E8]">
                      {chart.ayanamsaFormatted}
                    </strong>
                  </p>
                  <p>
                    Houses:{" "}
                    <strong className="capitalize text-[#F7F3FF]">
                      {chart.config.houseSystem}
                    </strong>
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#B9B4D5]/15 pt-6 sm:grid-cols-4">
                <div className="rounded-2xl border border-[#F5C76A]/25 bg-[#090B24]/55 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    {lang === "hi" ? "लग्न" : "Lagna (Ascendant)"}
                  </span>
                  <p className="font-display mt-1 text-lg font-semibold text-[#F5C76A]">
                    {lang === "hi" ? chart.ascendant.sign.hindiName : chart.ascendant.sign.sanskritName}
                  </p>
                  <p className="text-[11px] text-[#B9B4D5]">
                    {chart.ascendant.sign.signName} •{" "}
                    {chart.ascendant.sign.formattedDegree}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#48D9E8]/25 bg-[#090B24]/55 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    {lang === "hi" ? "चन्द्र राशि" : "Moon Sign (Rashi)"}
                  </span>
                  <p className="font-display mt-1 text-lg font-semibold text-[#48D9E8]">
                    {lang === "hi" ? chart.moonRashi.hindiName : chart.moonRashi.sanskritName}
                  </p>
                  <p className="text-[11px] text-[#B9B4D5]">
                    {chart.moonRashi.signName} ({chart.moonRashi.hindiName})
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/20 bg-[#090B24]/55 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    {lang === "hi" ? "जन्म नक्षत्र" : "Janma Nakshatra"}
                  </span>
                  <p className="font-display mt-1 text-lg font-semibold text-[#F7F3FF]">
                    {chart.janmaNakshatra.name}
                  </p>
                  <p className="text-[11px] text-[#F5C76A]">
                    {lang === "hi" ? "चरण" : "Pada"} {chart.janmaNakshatra.pada} • {lang === "hi" ? "स्वामी:" : "Lord:"}{" "}
                    {chart.janmaNakshatra.lordLabel}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/20 bg-[#090B24]/55 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    {lang === "hi" ? "यूटीसी संदर्भ" : "UTC Reference"}
                  </span>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#F7F3FF]">
                    {chart.utcTimestamp.replace("T", " ").slice(0, 19)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#B9B4D5]">
                    JD {chart.julianDayUT.toFixed(4)}
                  </p>
                </div>
              </div>
            </section>

            {/* Interactive Chart Viewer + House / Planet Inspector */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="glass-cosmic rounded-3xl p-6 lg:col-span-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#F7F3FF]">
                      {displayedChart.title}
                    </h2>
                    <p className="text-xs text-[#B9B4D5]">
                      {displayedChart.subtitle}
                    </p>
                  </div>

                  {/* North / South style switcher */}
                  <div className="inline-flex rounded-xl border border-[#B9B4D5]/20 bg-[#090B24]/70 p-0.5 text-xs print:hidden">
                    <button
                      type="button"
                      onClick={() => setChartStyle("north")}
                      className={`rounded-lg px-3 py-1.5 font-medium transition ${
                        chartStyle === "north"
                          ? "bg-[#25205B] text-[#F5C76A]"
                          : "text-[#B9B4D5] hover:text-[#F7F3FF]"
                      }`}
                    >
                      North Indian
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartStyle("south")}
                      className={`rounded-lg px-3 py-1.5 font-medium transition ${
                        chartStyle === "south"
                          ? "bg-[#25205B] text-[#F5C76A]"
                          : "text-[#B9B4D5] hover:text-[#F7F3FF]"
                      }`}
                    >
                      South Indian
                    </button>
                  </div>
                </div>

                {/* Quick primary chart tabs */}
                <div className="mb-5 flex flex-wrap gap-2 print:hidden">
                  {(
                    [
                      { id: "D1", label: "Lagna (D1)" },
                      { id: "MOON", label: "Moon Chart" },
                      { id: "D9", label: "Navamsa (D9)" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveVarga(tab.id)}
                      className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                        activeVarga === tab.id
                          ? "border-[#F5C76A] bg-[#F5C76A]/18 text-[#F5C76A]"
                          : "border-[#B9B4D5]/20 text-[#B9B4D5] hover:border-[#F5C76A]/50 hover:text-[#F7F3FF]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <KundliChartSVG
                  chart={displayedChart}
                  style={chartStyle}
                  selectedHouse={selectedHouse}
                  selectedPlanet={selectedPlanet}
                  onSelectHouse={setSelectedHouse}
                  onSelectPlanet={setSelectedPlanet}
                />

                <p className="mt-3 text-center text-[11px] text-[#B9B4D5]/75 print:hidden">
                  Click any house or planet abbreviation (* indicates retrograde)
                  to inspect details.
                </p>

                {/* All 16 Shodashvarga Divisional Chart Selector */}
                <div className="mt-6 border-t border-[#B9B4D5]/15 pt-5 print:hidden">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#48D9E8]">
                    Shodashvarga Divisional Charts (D1 – D60)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {SHODASHVARGA_LIST.map((v) => (
                      <button
                        key={v.code}
                        type="button"
                        onClick={() => setActiveVarga(v.code)}
                        title={`${v.name} — ${v.focus}`}
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                          activeVarga === v.code
                            ? "border-[#48D9E8] bg-[#48D9E8]/18 text-[#48D9E8]"
                            : "border-[#B9B4D5]/20 bg-[#090B24]/60 text-[#B9B4D5] hover:border-[#48D9E8]/55 hover:text-[#F7F3FF]"
                        }`}
                      >
                        {v.code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Selected House & Planet Detail Panels */}
              <div className="flex flex-col gap-5 lg:col-span-5">
                {selectedHouse && (
                  <div className="glass-cosmic-soft rounded-3xl p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5C76A]">
                      Selected House Interpretation
                    </p>
                    <h3 className={`mt-1 text-xl font-semibold text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
                      {lang === "hi" ? HOUSE_INTERPRETATIONS[selectedHouse].hiName : HOUSE_INTERPRETATIONS[selectedHouse].name}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed text-[#B9B4D5] ${lang === "hi" ? "font-devanagari" : ""}`}>
                      {lang === "hi" ? HOUSE_INTERPRETATIONS[selectedHouse].hiMeaning : HOUSE_INTERPRETATIONS[selectedHouse].meaning}
                    </p>
                  </div>
                )}

                {activePlanetObj && (
                  <div className="glass-cosmic-soft rounded-3xl p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#48D9E8]">
                      Selected Planet Placement
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[#F7F3FF]">
                        {activePlanetObj.name}{" "}
                        <span className="font-devanagari text-base text-[#F5C76A]">
                          ({activePlanetObj.sanskrit})
                        </span>
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          activePlanetObj.isRetrograde
                            ? "bg-[#E85D4A]/20 text-[#FF9C90]"
                            : "bg-[#3DD9A5]/15 text-[#3DD9A5]"
                        }`}
                      >
                        {activePlanetObj.isRetrograde ? "Retrograde" : "Direct"}
                      </span>
                    </div>

                    <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-xl bg-[#090B24]/60 p-3">
                        <dt className="text-[#B9B4D5]/75">Sign</dt>
                        <dd className="mt-0.5 font-semibold text-[#F5C76A]">
                          {activePlanetObj.sign.sanskritName} (
                          {activePlanetObj.sign.signName})
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#090B24]/60 p-3">
                        <dt className="text-[#B9B4D5]/75">Degree</dt>
                        <dd className="mt-0.5 font-semibold text-[#F7F3FF]">
                          {activePlanetObj.sign.formattedDegree}
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#090B24]/60 p-3">
                        <dt className="text-[#B9B4D5]/75">Nakshatra / Pada</dt>
                        <dd className="mt-0.5 font-semibold text-[#48D9E8]">
                          {activePlanetObj.nakshatra.name} (P
                          {activePlanetObj.nakshatra.pada})
                        </dd>
                      </div>
                      <div className="rounded-xl bg-[#090B24]/60 p-3">
                        <dt className="text-[#B9B4D5]/75">House (D1)</dt>
                        <dd className="mt-0.5 font-semibold text-[#F7F3FF]">
                          House {activePlanetObj.house}
                        </dd>
                      </div>
                    </dl>
                    <Link
                      href={`/navgraha/${activePlanetObj.id}`}
                      className="mt-4 inline-block text-xs font-semibold text-[#F5C76A] hover:underline print:hidden"
                    >
                      Read full {activePlanetObj.name} profile →
                    </Link>
                  </div>
                )}
              </div>
            </section>

            {/* Planetary Positions Table */}
            <section className="glass-cosmic rounded-3xl p-6 sm:p-8">
              <h2 className={`mb-5 text-2xl font-semibold text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
                {lang === "hi" ? (
                  <>ग्रह स्थिति <span className="text-gold-gradient">तालिका (लाहिरी)</span></>
                ) : (
                  <>Planetary Positions <span className="text-gold-gradient">(Sidereal Lahiri)</span></>
                )}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#F5C76A]/25 text-[11px] uppercase tracking-wider text-[#F5C76A]">
                      <th className="py-3 pr-4">{lang === "hi" ? "ग्रह" : "Planet"}</th>
                      <th className="py-3 pr-4">{lang === "hi" ? "राशि" : "Zodiac Sign"}</th>
                      <th className="py-3 pr-4">{lang === "hi" ? "अंश" : "Degree"}</th>
                      <th className="py-3 pr-4">{lang === "hi" ? "भाव" : "House"}</th>
                      <th className="py-3 pr-4">{lang === "hi" ? "नक्षत्र" : "Nakshatra"}</th>
                      <th className="py-3 pr-4">{lang === "hi" ? "चरण" : "Pada"}</th>
                      <th className="py-3">{lang === "hi" ? "गति" : "Motion"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#B9B4D5]/12 text-[#B9B4D5]">
                    {chart.planets.map((p) => (
                      <tr
                        key={p.id}
                        onClick={() => setSelectedPlanet(p.id)}
                        className="cursor-pointer transition hover:bg-[#101535]/60"
                      >
                        <td className="py-3 pr-4 font-semibold text-[#F7F3FF]">
                          {p.name}{" "}
                          <span className="font-devanagari font-normal text-[#F5C76A]/85">
                            ({p.sanskrit})
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          {p.sign.sanskritName} ({p.sign.signName})
                        </td>
                        <td className="py-3 pr-4 font-mono text-[#48D9E8]">
                          {p.sign.formattedDegree}
                        </td>
                        <td className="py-3 pr-4">{p.house}</td>
                        <td className="py-3 pr-4">{p.nakshatra.name}</td>
                        <td className="py-3 pr-4">{p.nakshatra.pada}</td>
                        <td className="py-3">
                          {p.isRetrograde ? (
                            <span className="rounded-full bg-[#E85D4A]/18 px-2 py-0.5 text-[10px] font-semibold text-[#FF9C90]">
                              {lang === "hi" ? "वक्री" : "Retrograde"}
                            </span>
                          ) : (
                            <span className="rounded-full bg-[#3DD9A5]/15 px-2 py-0.5 text-[10px] font-semibold text-[#3DD9A5]">
                              {lang === "hi" ? "मार्गी" : "Direct"}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Vimshottari Mahadasha Timeline */}
            <section className="glass-cosmic rounded-3xl p-6 sm:p-8">
              <h2 className={`mb-5 text-2xl font-semibold text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
                {lang === "hi" ? (
                  <>विंशोत्तरी <span className="text-gold-gradient">महादशा</span></>
                ) : (
                  <>Vimshottari <span className="text-gold-gradient">Mahadasha</span></>
                )}
              </h2>
              <div className="space-y-2.5">
                {chart.dashas.map((d, idx) => {
                  const open = expandedDasha === idx;
                  return (
                    <div
                      key={`${d.lord}-${idx}`}
                      className="overflow-hidden rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedDasha(open ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-xs transition hover:bg-[#101535]/60"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-display text-sm font-semibold text-[#F5C76A]">
                            {d.lordLabel}
                          </span>
                          {d.isBirthBalance && (
                            <span className="rounded-full bg-[#48D9E8]/15 px-2 py-0.5 text-[10px] text-[#48D9E8]">
                              {lang === "hi" ? "जन्म शेष" : "Birth Balance"}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[#B9B4D5]">
                          {d.startDate} → {d.endDate} ({d.durationYears}y)
                        </span>
                      </button>

                      {open && (
                        <div className="grid grid-cols-1 gap-2 border-t border-[#B9B4D5]/12 p-4 sm:grid-cols-3">
                          {d.antardashas.map((sub, si) => (
                            <div
                              key={`${sub.lord}-${si}`}
                              className="rounded-xl bg-[#101535]/60 px-3 py-2 text-[11px]"
                            >
                              <p className="font-semibold text-[#F7F3FF]">
                                {d.lordLabel} / {sub.lordLabel}
                              </p>
                              <p className="mt-0.5 font-mono text-[#B9B4D5]/85">
                                {sub.startDate} → {sub.endDate}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Phase 07 Personalized Bilingual Kundli Analysis */}
            <KundliAnalysisPanel chart={chart} />
          </div>
        )}
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
