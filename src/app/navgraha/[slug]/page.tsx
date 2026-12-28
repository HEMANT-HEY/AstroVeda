import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Info,
  Sparkles,
  Telescope,
} from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NAVGRAHAS } from "@/data/astroData";

export function generateStaticParams() {
  return NAVGRAHAS.map((planet) => ({ slug: planet.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const planet = NAVGRAHAS.find((p) => p.id === slug);
  if (!planet) {
    return { title: "Planet Not Found | AstroVeda" };
  }
  return {
    title: `${planet.name} (${planet.sanskrit}) – Navgraha Guide | AstroVeda`,
    description: `Learn about ${planet.name} (${planet.transliteration}): astronomical facts, traditional Vedic astrology meaning, zodiac rulership, and associated weekday.`,
  };
}

export default async function NavgrahaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = NAVGRAHAS.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const planet = NAVGRAHAS[index];
  const prevPlanet = NAVGRAHAS[(index - 1 + NAVGRAHAS.length) % NAVGRAHAS.length];
  const nextPlanet = NAVGRAHAS[(index + 1) % NAVGRAHAS.length];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/navgraha"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/70 px-4 py-1.5 text-xs font-medium text-[#B9B4D5] transition hover:border-[#F5C76A]/60 hover:text-[#F5C76A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Navgraha Universe
        </Link>

        {/* Planet Hero Card */}
        <section className="glass-cosmic relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{ backgroundColor: planet.color }}
          />

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Rotating Planetary Illustration */}
            <div className="flex justify-center md:col-span-4">
              <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
                <div
                  className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed"
                  style={{ borderColor: `${planet.color}55` }}
                />
                <svg
                  viewBox="0 0 180 180"
                  className="h-40 w-40 sm:h-48 sm:w-48"
                  role="img"
                  aria-label={`${planet.name} symbolic illustration`}
                >
                  <defs>
                    <radialGradient
                      id={`detail-sphere-${planet.id}`}
                      cx="34%"
                      cy="30%"
                      r="72%"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                      <stop offset="28%" stopColor={planet.color} />
                      <stop offset="100%" stopColor={planet.secondaryColor} />
                    </radialGradient>
                  </defs>
                  <circle
                    cx="90"
                    cy="90"
                    r="66"
                    fill={planet.color}
                    opacity="0.14"
                  />
                  {planet.hasRings && (
                    <ellipse
                      cx="90"
                      cy="90"
                      rx="76"
                      ry="22"
                      fill="none"
                      stroke="#9BB3EE"
                      strokeWidth="5"
                      opacity="0.85"
                      transform="rotate(-18 90 90)"
                    />
                  )}
                  <circle
                    cx="90"
                    cy="90"
                    r="44"
                    fill={`url(#detail-sphere-${planet.id})`}
                    style={{ filter: `drop-shadow(0 0 24px ${planet.glow})` }}
                  />
                  {planet.isShadow && (
                    <circle
                      cx="90"
                      cy="90"
                      r="27"
                      fill="#090B24"
                      opacity="0.78"
                    />
                  )}
                  {planet.isCrescent && (
                    <circle
                      cx="74"
                      cy="84"
                      r="31"
                      fill="#0F183D"
                      opacity="0.4"
                    />
                  )}
                </svg>
              </div>
            </div>

            {/* Identity */}
            <div className="md:col-span-8">
              <p className="font-devanagari text-base font-medium text-[#F5C76A]">
                {planet.sanskrit} • {planet.transliteration}
              </p>
              <h1 className="font-display mt-1 text-4xl font-semibold text-[#F7F3FF] sm:text-5xl">
                {planet.name}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F7F3FF]/90 sm:text-base">
                {planet.significance}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs">
                <span className="rounded-full border border-[#F5C76A]/35 bg-[#F5C76A]/10 px-3.5 py-1.5 font-medium text-[#F5C76A]">
                  Weekday: {planet.day}
                </span>
                <span className="rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-3.5 py-1.5 font-medium text-[#48D9E8]">
                  Element: {planet.element}
                </span>
                <span className="rounded-full border border-[#B9B4D5]/25 bg-[#090B24]/60 px-3.5 py-1.5 font-medium text-[#F7F3FF]">
                  Gem: {planet.gemstone}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Clear Separation: Astronomical Facts vs Traditional Vedic Astrology */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Astronomical Facts */}
          <article className="glass-cosmic-soft rounded-3xl p-7">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#48D9E8]/35 bg-[#48D9E8]/12 text-[#48D9E8]">
                <Telescope className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#48D9E8]">
                  Scientific Context
                </p>
                <h2 className="font-display text-xl font-semibold text-[#F7F3FF]">
                  Astronomical Facts
                </h2>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#B9B4D5]">
              {planet.astronomicalFacts.summary}
            </p>

            <dl className="mt-5 space-y-3 text-xs">
              <div className="rounded-xl border border-[#B9B4D5]/12 bg-[#090B24]/55 p-3.5">
                <dt className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                  Classification
                </dt>
                <dd className="mt-1 font-semibold text-[#F7F3FF]">
                  {planet.astronomicalFacts.classification}
                </dd>
              </div>
              <div className="rounded-xl border border-[#B9B4D5]/12 bg-[#090B24]/55 p-3.5">
                <dt className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                  Orbital / Apparent Cycle
                </dt>
                <dd className="mt-1 font-semibold text-[#48D9E8]">
                  {planet.astronomicalFacts.orbitalPeriod}
                </dd>
              </div>
              <div className="rounded-xl border border-[#B9B4D5]/12 bg-[#090B24]/55 p-3.5">
                <dt className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                  Distance / Position Note
                </dt>
                <dd className="mt-1 font-semibold text-[#F7F3FF]">
                  {planet.astronomicalFacts.distanceNote}
                </dd>
              </div>
            </dl>
          </article>

          {/* Traditional Astrological Meaning */}
          <article className="glass-cosmic-soft rounded-3xl p-7">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5C76A]/35 bg-[#F5C76A]/12 text-[#F5C76A]">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5C76A]">
                  Jyotish Tradition
                </p>
                <h2 className="font-display text-xl font-semibold text-[#F7F3FF]">
                  Traditional Astrological Meaning
                </h2>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#B9B4D5]">
              {planet.detailedMeaning}
            </p>

            {/* Zodiac Rulership */}
            <div className="mt-5 rounded-2xl border border-[#F5C76A]/22 bg-[#090B24]/55 p-4 text-xs">
              <div className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                <Compass className="h-3.5 w-3.5" />
                Zodiac Rulership & Dignity
              </div>
              <dl className="space-y-2">
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-[#B9B4D5]">Own Sign(s):</dt>
                  <dd className="font-semibold text-[#F7F3FF]">
                    {planet.zodiacRulership.ownSigns}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-[#B9B4D5]">Exaltation:</dt>
                  <dd className="font-semibold text-[#48D9E8]">
                    {planet.zodiacRulership.exaltation}
                  </dd>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <dt className="text-[#B9B4D5]">Debilitation:</dt>
                  <dd className="font-semibold text-[#F5B8E1]">
                    {planet.zodiacRulership.debilitation}
                  </dd>
                </div>
              </dl>
              {planet.zodiacRulership.note && (
                <p className="mt-3 border-t border-[#B9B4D5]/12 pt-2.5 text-[11px] italic text-[#B9B4D5]/80">
                  {planet.zodiacRulership.note}
                </p>
              )}
            </div>

            {/* Traditional Beeja Mantra */}
            <div className="mt-4 rounded-xl border border-[#B9B4D5]/12 bg-[#101535]/60 p-3.5 text-center">
              <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                Traditional Beeja Mantra
              </span>
              <p className="font-devanagari mt-1 text-base font-medium text-[#F5C76A]">
                {planet.beejaMantra}
              </p>
            </div>
          </article>
        </section>

        {/* Educational Explanation */}
        <section className="glass-cosmic mt-6 rounded-3xl p-7">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#48D9E8]">
            <BookOpen className="h-4 w-4" />
            Educational Explanation
          </div>
          <p className="text-sm leading-relaxed text-[#F7F3FF]/90">
            {planet.educationalExplanation}
          </p>
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3 text-xs text-[#B9B4D5]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5C76A]" />
            <span>
              AstroVeda clearly distinguishes empirical astronomy from
              traditional Jyotish interpretations. Symbolic illustrations do not
              represent live astronomical coordinates.
            </span>
          </p>
        </section>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Browse Navgrahas"
          className="mt-10 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center"
        >
          <Link
            href={`/navgraha/${prevPlanet.id}`}
            className="glass-cosmic-soft flex items-center gap-3 rounded-2xl px-5 py-4 transition hover:border-[#F5C76A]/50"
          >
            <ArrowLeft className="h-4 w-4 text-[#F5C76A]" />
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                Previous Graha
              </span>
              <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                {prevPlanet.name}{" "}
                <span className="font-devanagari text-[#F5C76A]">
                  ({prevPlanet.sanskrit})
                </span>
              </span>
            </div>
          </Link>

          <Link
            href={`/navgraha/${nextPlanet.id}`}
            className="glass-cosmic-soft flex items-center justify-end gap-3 rounded-2xl px-5 py-4 text-right transition hover:border-[#F5C76A]/50"
          >
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                Next Graha
              </span>
              <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                {nextPlanet.name}{" "}
                <span className="font-devanagari text-[#F5C76A]">
                  ({nextPlanet.sanskrit})
                </span>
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
