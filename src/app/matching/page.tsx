"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  HeartHandshake,
  Info,
  Loader2,
  Printer,
  Sparkles,
} from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LOCAL_CITIES } from "@/data/geoData";
import type { MatchingReport } from "@/lib/astrology/KundliMatchingService";

interface PersonInput {
  fullName: string;
  birthDate: string;
  birthHour: string;
  birthMinute: string;
  cityQuery: string;
  city: string;
  state: string;
  country: string;
  latitude: string;
  longitude: string;
  timezone: string;
}

const DEFAULT_PERSON: PersonInput = {
  fullName: "",
  birthDate: "",
  birthHour: "08",
  birthMinute: "30",
  cityQuery: "New Delhi",
  city: "New Delhi",
  state: "Delhi",
  country: "India",
  latitude: "28.6139",
  longitude: "77.209",
  timezone: "Asia/Kolkata",
};

export default function KundliMatchingPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [boy, setBoy] = useState<PersonInput>({ ...DEFAULT_PERSON });
  const [girl, setGirl] = useState<PersonInput>({ ...DEFAULT_PERSON });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<MatchingReport | null>(null);

  const selectCity = (who: "boy" | "girl", cityName: string) => {
    const found = LOCAL_CITIES.find((c) => c.city === cityName);
    if (!found) return;
    const setter = who === "boy" ? setBoy : setGirl;
    setter((prev) => ({
      ...prev,
      cityQuery: found.city,
      city: found.city,
      state: found.state,
      country: found.country,
      latitude: String(found.latitude),
      longitude: String(found.longitude),
      timezone: found.timezone,
    }));
  };

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!boy.birthDate) {
        setError("Please enter Boy's date of birth.");
        return;
      }
      setError(null);
      setStep(2);
      return;
    }

    if (!girl.birthDate) {
      setError("Please enter Girl's date of birth.");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/matching/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          boy: { ...boy, gender: "male", birthSecond: "0" },
          girl: { ...girl, gender: "female", birthSecond: "0" },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Unable to compute matching score.");
      }
      setReport(data as MatchingReport);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Matching failed.");
    } finally {
      setLoading(false);
    }
  };

  const active = step === 1 ? boy : girl;
  const setActive = step === 1 ? setBoy : setGirl;
  const pct = report ? Math.round((report.totalScore / 36) * 100) : 0;

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="print:hidden">
        <CosmicBackground />
        <Navbar />
      </div>

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 print:pt-6">
        <div className="mb-10 text-center print:mb-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5B8E1]/35 bg-[#7139A8]/20 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5B8E1] print:hidden">
            <HeartHandshake className="h-3.5 w-3.5" />
            Ashtakoota Guna Milan
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-5xl print:text-black">
            Free <span className="text-gold-gradient">Kundli Matching</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B9B4D5]">
            Calculates both real Janam Kundlis using our sidereal Lahiri
            sidereal engine and evaluates all eight Ashtakoota pillars out of
            36 Gunas.
          </p>
        </div>

        {/* Form when no report yet */}
        {!report ? (
          <form
            onSubmit={handleCalculate}
            className="glass-cosmic mx-auto max-w-2xl rounded-3xl p-7 sm:p-9"
          >
            {/* Step switcher */}
            <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/65 p-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className={`rounded-xl py-2.5 text-xs font-semibold transition ${
                  step === 1
                    ? "bg-[#25205B] text-[#F5C76A]"
                    : "text-[#B9B4D5] hover:text-[#F7F3FF]"
                }`}
              >
                Step 1: Boy&apos;s Details
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className={`rounded-xl py-2.5 text-xs font-semibold transition ${
                  step === 2
                    ? "bg-[#25205B] text-[#F5C76A]"
                    : "text-[#B9B4D5] hover:text-[#F7F3FF]"
                }`}
              >
                Step 2: Girl&apos;s Details
              </button>
            </div>

            {error && (
              <div className="mb-5 rounded-xl border border-[#E85D4A]/50 bg-[#E85D4A]/12 px-4 py-2.5 text-xs text-[#FFD2CC]">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                  {step === 1 ? "Boy's Full Name" : "Girl's Full Name"}
                </label>
                <input
                  type="text"
                  value={active.fullName}
                  onChange={(e) =>
                    setActive((p) => ({ ...p, fullName: e.target.value }))
                  }
                  placeholder={step === 1 ? "e.g. Rohan Verma" : "e.g. Ananya Iyer"}
                  className="cosmic-input"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-1">
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    required
                    value={active.birthDate}
                    onChange={(e) =>
                      setActive((p) => ({ ...p, birthDate: e.target.value }))
                    }
                    className="cosmic-input [color-scheme:dark]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                    Hour (0–23) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={23}
                    required
                    value={active.birthHour}
                    onChange={(e) =>
                      setActive((p) => ({ ...p, birthHour: e.target.value }))
                    }
                    className="cosmic-input text-center"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                    Minute (0–59) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={59}
                    required
                    value={active.birthMinute}
                    onChange={(e) =>
                      setActive((p) => ({ ...p, birthMinute: e.target.value }))
                    }
                    className="cosmic-input text-center"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                  Birthplace (Local City Dataset) *
                </label>
                <select
                  value={active.city}
                  onChange={(e) =>
                    selectCity(step === 1 ? "boy" : "girl", e.target.value)
                  }
                  className="cosmic-input"
                >
                  {LOCAL_CITIES.map((c) => (
                    <option key={`${c.city}-${c.country}`} value={c.city} className="bg-[#090B24]">
                      {c.city}, {c.state} ({c.country})
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[11px] text-[#48D9E8]">
                  Coords: {active.latitude}°, {active.longitude}° • {active.timezone}
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-celestial inline-flex items-center gap-1.5 rounded-full px-5 py-3 text-xs font-semibold"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="btn-divine-gold flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-xs uppercase tracking-wider disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Calculating Both Charts...
                  </>
                ) : step === 1 ? (
                  <>
                    Continue to Girl&apos;s Details
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Check Compatibility (36 Gunas)
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* LIVE ASHTAKOOTA REPORT */
          <div className="space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
              <button
                type="button"
                onClick={() => setReport(null)}
                className="btn-celestial inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Check Another Match
              </button>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-celestial inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <Printer className="h-3.5 w-3.5 text-[#48D9E8]" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-divine-gold inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-wider"
                >
                  <Download className="h-3.5 w-3.5" />
                  Save PDF
                </button>
              </div>
            </div>

            {/* Score Hero Card */}
            <section className="glass-cosmic grid grid-cols-1 items-center gap-8 rounded-3xl p-7 sm:p-10 md:grid-cols-12">
              <div className="flex justify-center md:col-span-4">
                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#F5C76A]/45 bg-[#090B24]/80 shadow-[0_0_40px_rgba(245,199,106,0.2)]">
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(185,180,213,0.18)" strokeWidth="8" />
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="#F5C76A"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${(pct / 100) * 326.7} 326.7`}
                    />
                  </svg>
                  <div className="text-center">
                    <p className="font-display text-3xl font-semibold text-[#F5C76A]">
                      {report.totalScore}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-[#B9B4D5]">
                      out of 36
                    </p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48D9E8]">
                  {report.boyChart.birthDetails.fullName || "Boy"} &{" "}
                  {report.girlChart.birthDetails.fullName || "Girl"}
                </p>
                <h2 className="font-display mt-1 text-2xl font-semibold text-[#F7F3FF] sm:text-3xl">
                  {report.compatibilityBand}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#B9B4D5]">
                  {report.traditionalSummary}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs">
                  <span className="rounded-full bg-[#090B24]/70 px-3 py-1 text-[#F7F3FF]">
                    <strong>Moon Signs:</strong> {report.moonCompatibility}
                  </span>
                  <span className="rounded-full bg-[#090B24]/70 px-3 py-1 text-[#48D9E8]">
                    <strong>Nakshatras:</strong> {report.nakshatraCompatibility}
                  </span>
                </div>
              </div>
            </section>

            {/* 8 Ashtakoota Table */}
            <section className="glass-cosmic rounded-3xl p-6 sm:p-8">
              <h3 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
                Ashtakoota Guna Milan Breakdown
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#F5C76A]/25 text-[11px] uppercase tracking-wider text-[#F5C76A]">
                      <th className="py-3 pr-4">Koota</th>
                      <th className="py-3 pr-4">Boy</th>
                      <th className="py-3 pr-4">Girl</th>
                      <th className="py-3 pr-4">Score / Max</th>
                      <th className="py-3">Explanation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#B9B4D5]/12 text-[#B9B4D5]">
                    {report.kootas.map((k) => (
                      <tr key={k.name}>
                        <td className="py-3 pr-4 font-semibold text-[#F7F3FF]">
                          {k.name}{" "}
                          <span className="font-devanagari font-normal text-[#F5C76A]">
                            ({k.sanskrit})
                          </span>
                        </td>
                        <td className="py-3 pr-4">{k.boyValue}</td>
                        <td className="py-3 pr-4">{k.girlValue}</td>
                        <td className="py-3 pr-4 font-bold text-[#48D9E8]">
                          {k.score} / {k.maxScore}
                        </td>
                        <td className="py-3">{k.explanation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Mangal Dosha Comparison */}
            <section className="glass-cosmic-soft rounded-3xl p-6 sm:p-8">
              <h3 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
                Mangal Dosha Comparison
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4 text-xs">
                  <p className="text-[#B9B4D5]">
                    {report.boyChart.birthDetails.fullName || "Boy"} (Mars in House{" "}
                    {report.mangalComparison.boyMarsHouse})
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F3FF]">
                    {report.mangalComparison.boyManglik ? (
                      <>
                        <AlertTriangle className="h-4 w-4 text-[#F5C76A]" />
                        Traditional Manglik House
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#3DD9A5]" />
                        Non-Manglik House
                      </>
                    )}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4 text-xs">
                  <p className="text-[#B9B4D5]">
                    {report.girlChart.birthDetails.fullName || "Girl"} (Mars in House{" "}
                    {report.mangalComparison.girlMarsHouse})
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F3FF]">
                    {report.mangalComparison.girlManglik ? (
                      <>
                        <AlertTriangle className="h-4 w-4 text-[#F5C76A]" />
                        Traditional Manglik House
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#3DD9A5]" />
                        Non-Manglik House
                      </>
                    )}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#B9B4D5]">
                {report.mangalComparison.note}
              </p>
            </section>

            {/* Disclaimer */}
            <div className="flex items-start gap-2.5 rounded-2xl border border-[#F5C76A]/30 bg-[#F5C76A]/8 p-4 text-xs text-[#B9B4D5]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
              <span>{report.disclaimer}</span>
            </div>
          </div>
        )}
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
