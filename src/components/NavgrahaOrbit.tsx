"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Pause, Play, Sparkles } from "lucide-react";
import { NAVGRAHAS, type NavgrahaInfo } from "@/data/astroData";

export default function NavgrahaOrbit() {
  const [selected, setSelected] = useState<NavgrahaInfo>(NAVGRAHAS[0]);
  const [paused, setPaused] = useState(false);

  return (
    <section id="navgraha" className="relative overflow-hidden py-24 sm:py-28">
      {/* Ambient violet glow behind orbital map */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(113,57,168,0.45) 0%, rgba(37,32,91,0.3) 45%, transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#48D9E8]/35 bg-[#101535]/70 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#48D9E8]">
            <Sparkles className="h-3.5 w-3.5" />
            Celestial Navgraha Mandala
          </div>
          <h2 className="font-display text-3xl font-semibold tracking-wide text-[#F7F3FF] sm:text-4xl lg:text-5xl">
            The Nine <span className="text-gold-gradient">Navgrahas</span> in
            Cosmic Orbit
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B9B4D5] sm:text-base">
            A symbolic celestial visualization of the nine Vedic grahas revolving
            around the central divine light. Select any planet to explore its
            sacred significance.
          </p>
        </motion.div>

        {/* Orbital Grid */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Interactive SVG Orbital Universe */}
          <div className="relative mx-auto flex w-full max-w-[640px] flex-col items-center lg:col-span-7">
            <div className="relative aspect-square w-full">
              <svg
                viewBox="0 0 800 800"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Animated symbolic orbital visualization of the nine Navgrahas"
              >
                <defs>
                  {/* Central cosmic core */}
                  <radialGradient id="centralCore" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFF9E6" />
                    <stop offset="32%" stopColor="#F5C76A" />
                    <stop offset="68%" stopColor="#7139A8" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#090B24" stopOpacity="0" />
                  </radialGradient>

                  {/* Planet radial gradients */}
                  {NAVGRAHAS.map((p) => (
                    <radialGradient
                      key={`grad-${p.id}`}
                      id={`planet-${p.id}`}
                      cx="35%"
                      cy="30%"
                      r="70%"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                      <stop offset="30%" stopColor={p.color} />
                      <stop offset="100%" stopColor={p.secondaryColor} />
                    </radialGradient>
                  ))}

                  {/* Trail gradients */}
                  {NAVGRAHAS.map((p) => (
                    <linearGradient
                      key={`trail-${p.id}`}
                      id={`trail-${p.id}`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor={p.color} stopOpacity="0.8" />
                      <stop offset="100%" stopColor={p.color} stopOpacity="0" />
                    </linearGradient>
                  ))}
                </defs>

                {/* Faint sacred geometry spokes */}
                <g opacity="0.14" stroke="#F5C76A" strokeWidth="0.8">
                  <line x1="400" y1="20" x2="400" y2="780" />
                  <line x1="20" y1="400" x2="780" y2="400" />
                  <line x1="130" y1="130" x2="670" y2="670" />
                  <line x1="670" y1="130" x2="130" y2="670" />
                  <circle cx="400" cy="400" r="386" fill="none" strokeDasharray="3 8" />
                </g>

                {/* Glowing central cosmic light source */}
                <circle cx="400" cy="400" r="76" fill="url(#centralCore)" />
                <circle
                  cx="400"
                  cy="400"
                  r="22"
                  fill="#FFF6D6"
                  style={{ filter: "drop-shadow(0 0 22px rgba(245,199,106,0.95))" }}
                />
                <circle
                  cx="400"
                  cy="400"
                  r="34"
                  fill="none"
                  stroke="#F5C76A"
                  strokeWidth="1"
                  strokeOpacity="0.55"
                  strokeDasharray="4 4"
                />

                {/* 9 Orbital Rings & Animated Grahas */}
                {NAVGRAHAS.map((planet) => {
                  const isActive = selected.id === planet.id;
                  const r = planet.orbitRadius;
                  // Short glowing trailing arc
                  const trailStart = (planet.startAngle - 32 * (planet.direction ?? 1)) * (Math.PI / 180);
                  const trailEnd = planet.startAngle * (Math.PI / 180);
                  const tx1 = 400 + r * Math.cos(trailStart);
                  const ty1 = 400 + r * Math.sin(trailStart);
                  const tx2 = 400 + r * Math.cos(trailEnd);
                  const ty2 = 400 + r * Math.sin(trailEnd);
                  const px = 400 + r * Math.cos(trailEnd);
                  const py = 400 + r * Math.sin(trailEnd);
                  const sweep = (planet.direction ?? 1) === 1 ? 1 : 0;

                  return (
                    <g key={planet.id}>
                      {/* Static orbital path */}
                      <circle
                        cx="400"
                        cy="400"
                        r={r}
                        fill="none"
                        stroke={isActive ? planet.color : "rgba(185, 180, 213, 0.22)"}
                        strokeWidth={isActive ? 1.8 : 1}
                        strokeDasharray={planet.isShadow ? "4 6" : undefined}
                        className="transition-colors duration-300"
                      />

                      {/* Rotating planetary arm */}
                      <g
                        data-orbit-arm="true"
                        style={{
                          transformOrigin: "400px 400px",
                          animation: `orbit-spin${planet.direction === -1 ? "-reverse" : ""} ${planet.duration}s linear infinite`,
                          animationPlayState: paused ? "paused" : "running",
                        }}
                      >
                        {/* Glowing orbital trail arc */}
                        <path
                          d={`M ${tx1} ${ty1} A ${r} ${r} 0 0 ${sweep} ${tx2} ${ty2}`}
                          fill="none"
                          stroke={planet.color}
                          strokeWidth={isActive ? 3.2 : 2}
                          strokeLinecap="round"
                          opacity={isActive ? 0.85 : 0.42}
                        />

                        {/* Interactive planet hit area & orb */}
                        <g
                          transform={`translate(${px}, ${py})`}
                          className="cursor-pointer"
                          onClick={() => setSelected(planet)}
                          onMouseEnter={() => setSelected(planet)}
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${planet.name} (${planet.transliteration})`}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelected(planet);
                            }
                          }}
                        >
                          {/* Selection aura halo */}
                          <circle
                            r={planet.size + (isActive ? 14 : 7)}
                            fill={planet.color}
                            opacity={isActive ? 0.28 : 0.14}
                          />
                          {/* Shani rings */}
                          {planet.hasRings && (
                            <ellipse
                              rx={planet.size * 1.95}
                              ry={planet.size * 0.56}
                              fill="none"
                              stroke="#9BB3EE"
                              strokeWidth="2.4"
                              opacity="0.82"
                              transform="rotate(-22)"
                            />
                          )}
                          {/* Planetary body */}
                          <circle
                            r={planet.size}
                            fill={`url(#planet-${planet.id})`}
                            stroke={isActive ? "#FFFFFF" : planet.color}
                            strokeWidth={isActive ? 1.8 : 0.8}
                            style={{
                              filter: `drop-shadow(0 0 ${isActive ? 14 : 8}px ${planet.glow})`,
                            }}
                          />
                          {/* Shadow eclipse accent for Rahu/Ketu */}
                          {planet.isShadow && (
                            <circle
                              r={planet.size * 0.62}
                              fill="#090B24"
                              opacity="0.72"
                            />
                          )}
                          {/* Crescent sheen for Chandra */}
                          {planet.isCrescent && (
                            <circle
                              cx={-planet.size * 0.28}
                              cy={-planet.size * 0.1}
                              r={planet.size * 0.68}
                              fill="#0F183D"
                              opacity="0.38"
                            />
                          )}
                        </g>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Orbit Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/35 bg-[#101535]/75 px-4 py-1.5 text-xs font-medium text-[#F7F3FF] transition hover:border-[#F5C76A] hover:text-[#F5C76A]"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5" /> Resume Orbits
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5" /> Pause Orbits
                  </>
                )}
              </button>
              <span className="text-[11px] text-[#B9B4D5]/75">
                Symbolic representation • Click any Graha to inspect
              </span>
            </div>
          </div>

          {/* Selected Planet Detail Glass Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="glass-cosmic relative overflow-hidden rounded-3xl p-7 sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-2xl"
                  style={{ background: selected.color }}
                />

                <div className="flex items-center gap-4">
                  <div
                    className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/25"
                    style={{
                      background: `radial-gradient(circle at 35% 30%, #FFFFFF, ${selected.color} 45%, ${selected.secondaryColor})`,
                      boxShadow: `0 0 28px ${selected.glow}`,
                    }}
                  >
                    {selected.isShadow && (
                      <div className="h-7 w-7 rounded-full bg-[#090B24]/75" />
                    )}
                  </div>
                  <div>
                    <p className="font-devanagari text-sm font-medium text-[#F5C76A]">
                      {selected.sanskrit} • {selected.transliteration}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F7F3FF] sm:text-3xl">
                      {selected.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#F7F3FF]/90">
                  {selected.significance}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#B9B4D5]">
                  {selected.detailedMeaning}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3">
                    <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                      Associated Day
                    </span>
                    <span className="mt-1 block font-semibold text-[#F5C76A]">
                      {selected.day}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3">
                    <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                      Primary Domain
                    </span>
                    <span className="mt-1 block font-semibold text-[#48D9E8]">
                      {selected.ruler}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3">
                    <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                      Element
                    </span>
                    <span className="mt-1 block font-semibold text-[#F7F3FF]">
                      {selected.element}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3">
                    <span className="block text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                      Traditional Gem
                    </span>
                    <span className="mt-1 block font-semibold text-[#F7F3FF]">
                      {selected.gemstone}
                    </span>
                  </div>
                </div>

                {/* Quick selector pills */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#B9B4D5]/15 pt-5">
                  {NAVGRAHAS.map((p) => {
                    const active = p.id === selected.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelected(p)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                          active
                            ? "border-[#F5C76A] bg-[#F5C76A]/18 text-[#F5C76A]"
                            : "border-[#B9B4D5]/20 bg-[#090B24]/50 text-[#B9B4D5] hover:border-[#F5C76A]/50 hover:text-[#F7F3FF]"
                        }`}
                      >
                        {p.name}
                      </button>
                    );
                  })}
                </div>

                {/* Direct link to full planet profile page */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/navgraha/${selected.id}`}
                    className="btn-divine-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-wider"
                  >
                    Explore {selected.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/navgraha"
                    className="text-xs font-medium text-[#48D9E8] transition hover:text-[#F7F3FF]"
                  >
                    Open Full Navgraha Module →
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
