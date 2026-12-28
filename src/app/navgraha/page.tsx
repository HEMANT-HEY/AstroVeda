import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Sparkles, Telescope } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import NavgrahaOrbit from "@/components/NavgrahaOrbit";
import Footer from "@/components/Footer";
import { NAVGRAHAS } from "@/data/astroData";

export const metadata: Metadata = {
  title: "Navgraha Cosmic Universe | AstroVeda",
  description:
    "Explore the nine Navgrahas — Surya, Chandra, Mangala, Budha, Guru, Shukra, Shani, Rahu, and Ketu — with symbolic orbital animation, astronomical facts, and traditional Vedic astrology.",
};

export default function NavgrahaHubPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="pt-24">
        {/* Hub Intro */}
        <section className="mx-auto max-w-7xl px-4 pb-6 pt-8 text-center sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/35 bg-[#101535]/75 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C76A]">
            <Sparkles className="h-3.5 w-3.5" />
            Complete Navgraha Module
          </div>
          <h1 className="font-display text-4xl font-semibold text-[#F7F3FF] sm:text-5xl lg:text-6xl">
            The <span className="text-gold-gradient">Navgraha</span> Cosmic
            Universe
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B9B4D5] sm:text-base">
            Journey through all nine celestial luminaries and lunar nodes of
            Vedic Jyotish. Every planet profile clearly separates modern
            astronomical facts from classical astrological symbolism.
          </p>

          {/* Symbolic Disclaimer Banner */}
          <div className="mx-auto mt-6 flex max-w-3xl items-start gap-2.5 rounded-2xl border border-[#48D9E8]/30 bg-[#101535]/70 px-4 py-3 text-left text-xs text-[#B9B4D5]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#48D9E8]" />
            <span>
              <strong className="text-[#F7F3FF]">Educational Notice:</strong>{" "}
              The orbital animation below is a decorative, symbolic mandala —
              not a scale model or scientifically accurate real-time ephemeris
              of planetary positions.
            </span>
          </div>
        </section>

        {/* Reuse existing interactive Navgraha Orbit Mandala */}
        <NavgrahaOrbit />

        {/* 9 Planet Cards Linking to Dedicated Detail Pages */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9E8]">
                Individual Profiles
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl">
                Explore Each <span className="text-gold-gradient">Graha</span> in
                Depth
              </h2>
            </div>
            <p className="max-w-md text-xs text-[#B9B4D5] sm:text-sm">
              Open any planet page for Sanskrit name, weekday, zodiac rulership,
              astronomical facts, and educational explanation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {NAVGRAHAS.map((planet) => (
              <Link
                key={planet.id}
                href={`/navgraha/${planet.id}`}
                className="glass-cosmic group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
                  style={{ backgroundColor: planet.color }}
                />

                <div className="flex items-center gap-4">
                  <div
                    className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20"
                    style={{
                      background: `radial-gradient(circle at 35% 30%, #FFFFFF, ${planet.color} 45%, ${planet.secondaryColor})`,
                      boxShadow: `0 0 22px ${planet.glow}`,
                    }}
                  >
                    {planet.isShadow && (
                      <div className="h-6 w-6 rounded-full bg-[#090B24]/75" />
                    )}
                  </div>
                  <div>
                    <p className="font-devanagari text-xs text-[#F5C76A]">
                      {planet.sanskrit} • {planet.transliteration}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#F7F3FF]">
                      {planet.name}
                    </h3>
                    <p className="text-[11px] text-[#48D9E8]/90">{planet.day}</p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-xs leading-relaxed text-[#B9B4D5]">
                  {planet.significance}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-[#B9B4D5]/12 pt-3 text-[11px]">
                  <span className="text-[#B9B4D5]/80">
                    Own: <strong className="text-[#F7F3FF]">{planet.zodiacRulership.ownSigns}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-[#F5C76A]">
                    Details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Astronomy vs Vedic Symbolism Reference Table */}
        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="glass-cosmic overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-2.5">
              <Telescope className="h-5 w-5 text-[#48D9E8]" />
              <h2 className="font-display text-xl font-semibold text-[#F7F3FF] sm:text-2xl">
                Astronomical Facts vs Traditional Vedic Domain
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F5C76A]/25 text-[11px] uppercase tracking-wider text-[#F5C76A]">
                    <th className="py-3 pr-4">Navgraha</th>
                    <th className="py-3 pr-4">Astronomical Classification</th>
                    <th className="py-3 pr-4">Cycle / Period</th>
                    <th className="py-3 pr-4">Weekday</th>
                    <th className="py-3">Traditional Domain</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B9B4D5]/12 text-[#B9B4D5]">
                  {NAVGRAHAS.map((p) => (
                    <tr key={p.id} className="hover:bg-[#101535]/50">
                      <td className="py-3 pr-4 font-semibold text-[#F7F3FF]">
                        <Link
                          href={`/navgraha/${p.id}`}
                          className="inline-flex items-center gap-2 hover:text-[#F5C76A]"
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: p.color }}
                          />
                          {p.name}{" "}
                          <span className="font-devanagari font-normal text-[#F5C76A]/85">
                            ({p.sanskrit})
                          </span>
                        </Link>
                      </td>
                      <td className="py-3 pr-4">{p.astronomicalFacts.classification}</td>
                      <td className="py-3 pr-4 text-[#48D9E8]">
                        {p.astronomicalFacts.orbitalPeriod}
                      </td>
                      <td className="py-3 pr-4">{p.day}</td>
                      <td className="py-3">{p.ruler}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
