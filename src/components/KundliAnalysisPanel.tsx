"use client";

import { useMemo } from "react";
import { AlertTriangle, CheckCircle2, Info, Sparkles, Wand2 } from "lucide-react";
import { generateKundliAnalysis } from "@/lib/astrology/KundliAnalysisService";
import type { CalculatedBirthChart } from "@/lib/astrology/types";
import { useLanguage } from "./LanguageContext";

const DIGNITY_HI: Record<string, string> = {
  Exalted: "उच्च",
  "Own Sign": "स्वराशि",
  Debilitated: "नीच",
  Neutral: "सम",
};

export default function KundliAnalysisPanel({
  chart,
}: {
  chart: CalculatedBirthChart;
}) {
  const { lang, setLang } = useLanguage();
  const analysis = useMemo(() => generateKundliAnalysis(chart), [chart]);

  return (
    <section
      id="kundli-analysis"
      className="space-y-8 pt-4"
      aria-labelledby="analysis-heading"
    >
      {/* Header & Language Switch (synced with global navbar toggle) */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C76A]">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "hi" ? "व्यक्तिगत वैदिक विश्लेषण" : "Personalized Vedic Analysis"}
          </p>
          <h2
            id="analysis-heading"
            className={`mt-2 text-2xl font-semibold text-[#F7F3FF] sm:text-3xl ${
              lang === "hi" ? "font-devanagari" : "font-display"
            }`}
          >
            {lang === "en"
              ? "In-Depth Chart Interpretations"
              : "विस्तृत कुंडली विश्लेषण"}
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-[#B9B4D5]/20 bg-[#090B24]/75 p-0.5 text-xs print:hidden">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-lg px-3.5 py-1.5 font-semibold transition ${
              lang === "en"
                ? "bg-[#25205B] text-[#F5C76A]"
                : "text-[#B9B4D5] hover:text-[#F7F3FF]"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang("hi")}
            className={`font-devanagari rounded-lg px-3.5 py-1.5 font-semibold transition ${
              lang === "hi"
                ? "bg-[#25205B] text-[#F5C76A]"
                : "text-[#B9B4D5] hover:text-[#F7F3FF]"
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      {/* Prominent Ethical / Belief-Based Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#F5C76A]/35 bg-[#F5C76A]/8 p-4 text-xs leading-relaxed text-[#F7F3FF]/90">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
        <p className={lang === "hi" ? "font-devanagari text-[13px]" : ""}>
          {analysis.disclaimer[lang]}
        </p>
      </div>

      {/* Planetary Dignity Strip */}
      <div className="glass-cosmic-soft rounded-3xl p-5 sm:p-6">
        <h3 className={`mb-3 text-sm font-semibold uppercase tracking-wider text-[#48D9E8] ${lang === "hi" ? "font-devanagari normal-case" : "font-display"}`}>
          {lang === "en" ? "Planetary Dignity Snapshot" : "ग्रह बल स्थिति"}
        </h3>
        <div className="flex flex-wrap gap-2">
          {analysis.dignities.map((d) => (
            <div
              key={d.planetId}
              className="rounded-xl border border-[#B9B4D5]/18 bg-[#090B24]/65 px-3 py-1.5 text-xs"
            >
              <strong className="text-[#F7F3FF]">{d.planetName}</strong>{" "}
              <span className="text-[#B9B4D5]">({d.signName})</span>{" "}
              <span
                className={`ml-1 font-semibold ${
                  d.status === "Exalted"
                    ? "text-[#3DD9A5]"
                    : d.status === "Own Sign"
                      ? "text-[#F5C76A]"
                      : d.status === "Debilitated"
                        ? "text-[#FF9C90]"
                        : "text-[#B9B4D5]/70"
                }`}
              >
                • {lang === "hi" ? DIGNITY_HI[d.status] : d.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 15 Structured Analysis Sections */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {analysis.sections.map((sec) => (
          <article
            key={sec.id}
            className="glass-cosmic-soft flex flex-col rounded-2xl p-5 transition hover:border-[#F5C76A]/40"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#25205B] px-2.5 py-0.5 text-[10px] font-bold text-[#F5C76A]">
                {String(sec.number).padStart(2, "0")}
              </span>
              {sec.tag === "caution" && (
                <span className="rounded-full bg-[#F5C76A]/15 px-2 py-0.5 text-[10px] text-[#F5C76A]">
                  {lang === "hi" ? "गैर-चिकित्सीय" : "Non-Medical"}
                </span>
              )}
            </div>
            <h3
              className={`text-base font-semibold text-[#F7F3FF] ${
                lang === "hi" ? "font-devanagari" : "font-display"
              }`}
            >
              {sec.title[lang]}
            </h3>
            <p
              className={`mt-2 flex-1 text-xs leading-relaxed text-[#B9B4D5] ${
                lang === "hi" ? "font-devanagari text-[13px]" : ""
              }`}
            >
              {sec.summary[lang]}
            </p>
            <div className="mt-4 border-t border-[#B9B4D5]/12 pt-3">
              <span className={`mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-[#48D9E8] ${lang === "hi" ? "font-devanagari normal-case" : ""}`}>
                {lang === "hi" ? "उपयोग किए गए ग्रह तत्व" : "Chart Factors Used"}
              </span>
              <ul className="space-y-1 text-[11px] text-[#F7F3FF]/80">
                {sec.factors.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Yogas & Doshas Detailed Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="glass-cosmic rounded-3xl p-6">
          <h3 className={`mb-4 text-xl font-semibold text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
            {lang === "en" ? "Classical Yogas Checked" : "जांचे गए प्रमुख योग"}
          </h3>
          <div className="space-y-3">
            {analysis.yogas.map((y) => (
              <div
                key={y.name}
                className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-4 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                    {y.name}{" "}
                    <span className="font-devanagari text-[#F5C76A]">
                      ({y.sanskrit})
                    </span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      y.present
                        ? "bg-[#3DD9A5]/15 text-[#3DD9A5]"
                        : "bg-[#B9B4D5]/12 text-[#B9B4D5]"
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {y.present
                      ? lang === "hi" ? "उपस्थित" : "Present"
                      : lang === "hi" ? "अनुपस्थित" : "Absent"}
                  </span>
                </div>
                <p
                  className={`mt-2 leading-relaxed text-[#B9B4D5] ${
                    lang === "hi" ? "font-devanagari text-[13px]" : ""
                  }`}
                >
                  {y.description[lang]}
                </p>
                <p className="mt-2 text-[10px] text-[#48D9E8]">
                  {lang === "hi" ? "आधार:" : "Factors:"} {y.factors.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-cosmic rounded-3xl p-6">
          <h3 className={`mb-4 text-xl font-semibold text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
            {lang === "en" ? "Dosha & Axis Analysis" : "दोष एवं अक्ष विश्लेषण"}
          </h3>
          <div className="space-y-3">
            {analysis.doshas.map((d) => (
              <div
                key={d.name}
                className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-4 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                    {d.name}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      d.present
                        ? "bg-[#F5C76A]/18 text-[#F5C76A]"
                        : "bg-[#3DD9A5]/15 text-[#3DD9A5]"
                    }`}
                  >
                    {d.present ? (
                      <AlertTriangle className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {d.present
                      ? lang === "hi" ? "पारंपरिक तत्व उपस्थित" : "Traditional Factor Present"
                      : lang === "hi" ? "उपस्थित नहीं" : "Not Present"}
                  </span>
                </div>
                <p
                  className={`mt-2 leading-relaxed text-[#B9B4D5] ${
                    lang === "hi" ? "font-devanagari text-[13px]" : ""
                  }`}
                >
                  {d.note[lang]}
                </p>
                <p className="mt-2 text-[10px] text-[#48D9E8]">
                  {lang === "hi" ? "आधार:" : "Factors:"} {d.factors.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle note for future optional AI summaries */}
      <div className="glass-cosmic-soft flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-[#48D9E8]/30 p-5 sm:flex-row sm:items-center print:hidden">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#48D9E8]/12 text-[#48D9E8]">
            <Wand2 className="h-5 w-5" />
          </span>
          <div>
            <h4 className={`text-sm font-semibold text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
              {lang === "hi" ? "वैकल्पिक AI व्याख्या (भविष्य के लिए)" : "Optional AI Explanation Interface"}
            </h4>
            <p className={`mt-1 text-xs text-[#B9B4D5] ${lang === "hi" ? "font-devanagari" : ""}`}>
              {lang === "hi"
                ? "सभी गणनाएं वास्तविक खगोलीय इंजन से की जाती हैं; कोई काल्पनिक डेटा नहीं दिखाया जाता।"
                : "All values above are computed strictly from real astronomical longitudes."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
