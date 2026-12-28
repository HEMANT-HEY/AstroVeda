import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HoroscopeDetailClient from "@/components/HoroscopeDetailClient";
import { getHoroscopeBySlug, HOROSCOPE_ENTRIES } from "@/data/horoscopeData";

export function generateStaticParams() {
  return HOROSCOPE_ENTRIES.map((e) => ({ sign: e.sign.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sign: string }>;
}): Promise<Metadata> {
  const { sign } = await params;
  const entry = getHoroscopeBySlug(sign);
  if (!entry) return { title: "Zodiac Sign Not Found | AstroVeda" };
  return {
    title: `${entry.sign.name} (${entry.sign.hindi}) Horoscope – Daily, Weekly, Monthly, Yearly | AstroVeda`,
    description: `Read ${entry.sign.name} (${entry.sign.hindi}) characteristics, ruling planet ${entry.sign.ruler}, element, and Daily/Weekly/Monthly/Yearly editorial horoscopes.`,
  };
}

export default async function HoroscopeSignPage({
  params,
}: {
  params: Promise<{ sign: string }>;
}) {
  const { sign } = await params;
  const index = HOROSCOPE_ENTRIES.findIndex((e) => e.sign.id === sign);
  if (index === -1) notFound();

  const entry = HOROSCOPE_ENTRIES[index];
  const prev =
    HOROSCOPE_ENTRIES[(index - 1 + HOROSCOPE_ENTRIES.length) % HOROSCOPE_ENTRIES.length];
  const next = HOROSCOPE_ENTRIES[(index + 1) % HOROSCOPE_ENTRIES.length];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <Link
          href="/horoscope"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/70 px-4 py-1.5 text-xs font-medium text-[#B9B4D5] transition hover:border-[#F5C76A]/60 hover:text-[#F5C76A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All 12 Zodiac Signs
        </Link>

        {/* Sign Hero Header */}
        <section className="glass-cosmic mb-8 rounded-[2rem] p-7 sm:p-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-white/20 text-5xl"
              style={{
                background: `radial-gradient(circle at 30% 30%, ${entry.sign.accent}45, rgba(9,11,36,0.9))`,
                color: entry.sign.accent,
                boxShadow: `0 0 36px ${entry.sign.accent}35`,
              }}
              aria-hidden="true"
            >
              {entry.sign.symbol}
            </div>

            <div className="flex-1">
              <p className="font-devanagari text-sm font-medium text-[#F5C76A]">
                {entry.sign.hindi} • {entry.sign.dates}
              </p>
              <h1 className="font-display mt-1 text-4xl font-semibold text-[#F7F3FF] sm:text-5xl">
                {entry.sign.name}
              </h1>
              <p className="mt-3 text-sm text-[#B9B4D5]">{entry.sign.description}</p>

              <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
                <Link
                  href={`/navgraha/${entry.rulerSlug}`}
                  className="rounded-full border border-[#F5C76A]/35 bg-[#F5C76A]/10 px-3.5 py-1 text-[#F5C76A] hover:underline"
                >
                  Ruling Planet: {entry.sign.ruler}
                </Link>
                <span className="rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-3.5 py-1 text-[#48D9E8]">
                  Element: {entry.sign.element}
                </span>
                <span className="rounded-full border border-[#B9B4D5]/25 bg-[#090B24]/60 px-3.5 py-1 text-[#F7F3FF]">
                  {entry.modality}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#B9B4D5]/15 pt-6 sm:grid-cols-3 text-xs">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#F5C76A]">
                Core Strengths
              </span>
              <ul className="mt-2 space-y-1 text-[#F7F3FF]/90">
                {entry.strengths.map((s) => (
                  <li key={s} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#3DD9A5]" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#48D9E8]">
                Growth Themes
              </span>
              <ul className="mt-2 space-y-1 text-[#B9B4D5]">
                {entry.growthAreas.map((g) => (
                  <li key={g} className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-[#48D9E8]" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                  Traditional Color
                </span>
                <p className="font-semibold text-[#F7F3FF]">{entry.luckyColor}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                  Associated Day
                </span>
                <p className="font-semibold text-[#F5C76A]">{entry.luckyDay}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Daily / Weekly / Monthly / Yearly Interactive Tabs */}
        <HoroscopeDetailClient entry={entry} />

        {/* Prev / Next Zodiac Links */}
        <nav className="mt-10 flex flex-col justify-between gap-4 sm:flex-row">
          <Link
            href={`/horoscope/${prev.sign.id}`}
            className="glass-cosmic-soft flex items-center gap-3 rounded-2xl px-5 py-3.5 transition hover:border-[#F5C76A]/50"
          >
            <ArrowLeft className="h-4 w-4 text-[#F5C76A]" />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                Previous Sign
              </span>
              <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                {prev.sign.symbol} {prev.sign.name}
              </span>
            </div>
          </Link>
          <Link
            href={`/horoscope/${next.sign.id}`}
            className="glass-cosmic-soft flex items-center justify-end gap-3 rounded-2xl px-5 py-3.5 text-right transition hover:border-[#F5C76A]/50"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                Next Sign
              </span>
              <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                {next.sign.symbol} {next.sign.name}
              </span>
            </div>
            <ArrowRight className="h-4 w-4 text-[#F5C76A]" />
          </Link>
        </nav>
      </main>

      <Footer />
    </div>
  );
}
