"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Info, Sparkles } from "lucide-react";
import type { HoroscopeEntry, HoroscopePeriod } from "@/data/horoscopeData";

const PERIODS: Array<{ id: HoroscopePeriod; label: string }> = [
  { id: "daily", label: "Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

export default function HoroscopeDetailClient({
  entry,
}: {
  entry: HoroscopeEntry;
}) {
  const [period, setPeriod] = useState<HoroscopePeriod>("daily");
  const content = entry.editorial[period];

  return (
    <div className="space-y-6">
      {/* Period Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-2xl border border-[#B9B4D5]/20 bg-[#090B24]/75 p-1 text-xs">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriod(p.id)}
              className={`rounded-xl px-4 py-2 font-semibold transition ${
                period === p.id
                  ? "bg-[#25205B] text-[#F5C76A]"
                  : "text-[#B9B4D5] hover:text-[#F7F3FF]"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#48D9E8]/30 bg-[#48D9E8]/10 px-3 py-1 text-[11px] font-medium text-[#48D9E8]">
          General Editorial Content • Not Birth-Chart Specific
        </span>
      </div>

      {/* Editorial Reading Card */}
      <AnimatePresence mode="wait">
        <motion.article
          key={period}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="glass-cosmic rounded-3xl p-7 sm:p-9"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C76A]">
            {period} Horoscope • {entry.sign.name} ({entry.sign.hindi})
          </p>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[#F7F3FF] sm:text-3xl">
            {content.headline}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#F7F3FF]/90 sm:text-base">
            {content.overview}
          </p>
          <div className="mt-5 rounded-2xl border border-[#F5C76A]/25 bg-[#090B24]/60 p-4 text-xs">
            <span className="font-semibold uppercase tracking-wider text-[#F5C76A]">
              Suggested Focus:
            </span>{" "}
            <span className="text-[#B9B4D5]">{content.focus}</span>
          </div>
        </motion.article>
      </AnimatePresence>

      {/* Distinction Notice & Personalized Kundli CTA */}
      <div className="glass-cosmic-soft flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3 text-xs text-[#B9B4D5]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
          <p>
            This is a general sign-based editorial reflection. For insights
            computed from your exact birth date, time, and birthplace coordinates
            (Lagna, Moon, Nakshatra & Dasha), generate your personalized Kundli.
          </p>
        </div>
        <Link
          href="/kundli"
          className="btn-divine-gold inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-wider"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Personalized Kundli
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
