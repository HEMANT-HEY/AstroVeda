"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronUp, HeartHandshake, Orbit, Sparkles, Sun, X } from "lucide-react";

export default function QuickGuidanceWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      {open && (
        <div className="mb-3 w-64 overflow-hidden rounded-2xl border border-[#DFCEB2] bg-white shadow-[0_18px_45px_rgba(36,22,69,0.18)]">
          <div className="flex items-center justify-between bg-[#241645] px-4 py-3 text-xs font-semibold text-white">
            <span>Quick Vedic Guidance</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick guidance"
              className="rounded-full p-0.5 hover:bg-white/15"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="divide-y divide-[#F0E5D4] text-xs">
            <Link
              href="/kundli"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-3 font-medium text-[#1E1338] hover:bg-[#FAF5EE]"
            >
              <Sparkles className="h-4 w-4 text-[#9E7326]" />
              Generate Free Kundli
            </Link>
            <Link
              href="/matching"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-3 font-medium text-[#1E1338] hover:bg-[#FAF5EE]"
            >
              <HeartHandshake className="h-4 w-4 text-[#5D3F8F]" />
              Kundli Matching (36 Gunas)
            </Link>
            <Link
              href="/panchang"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-3 font-medium text-[#1E1338] hover:bg-[#FAF5EE]"
            >
              <Sun className="h-4 w-4 text-[#9E7326]" />
              Today&apos;s Live Panchang
            </Link>
            <Link
              href="/tools/planetary-transit"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-3 font-medium text-[#1E1338] hover:bg-[#FAF5EE]"
            >
              <Orbit className="h-4 w-4 text-[#186A49]" />
              Live Planetary Transits
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full bg-[#241645] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_rgba(36,22,69,0.28)] transition hover:bg-[#352163]"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#E5C16E]" />
        <span>Quick Guidance</span>
        <ChevronUp className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}
