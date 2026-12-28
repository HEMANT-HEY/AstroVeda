"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Loader2,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
} from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LOCAL_CITIES } from "@/data/geoData";
import type { DailyPanchang } from "@/lib/astrology/PanchangService";

function getOffsetDateStr(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function PanchangPage() {
  const [city, setCity] = useState("New Delhi");
  const [date, setDate] = useState(() => getOffsetDateStr(0));
  const [view, setView] = useState<"daily" | "monthly" | "festivals">("daily");
  const [daily, setDaily] = useState<DailyPanchang | null>(null);
  const [monthDays, setMonthDays] = useState<DailyPanchang[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        if (view === "daily") {
          const res = await fetch(
            `/api/panchang?city=${encodeURIComponent(city)}&date=${date}`
          );
          const json = await res.json();
          if (!cancelled) setDaily(json as DailyPanchang);
        } else {
          const res = await fetch(
            `/api/panchang?city=${encodeURIComponent(city)}&date=${date}&mode=month`
          );
          const json = await res.json();
          if (!cancelled) setMonthDays(json.days ?? []);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [city, date, view]);

  const festivalDays = monthDays.filter((d) => Boolean(d.observance));

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#48D9E8]">
            <Sun className="h-3.5 w-3.5" />
            Real Astronomical Panchang
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-5xl">
            Daily <span className="text-gold-gradient">Vedic Panchang</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B9B4D5]">
            Live sunrise, sunset, moonrise, moonset, Tithi, Nakshatra, Yoga,
            Karana, lunar months, and Vikram Samvat calculated for your exact
            city coordinates and timezone.
          </p>
        </div>

        {/* Controls Bar */}
        <section className="glass-cosmic mb-8 rounded-3xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#48D9E8]" />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="cosmic-input !w-auto min-w-[180px]"
                  aria-label="Select City"
                >
                  {LOCAL_CITIES.map((c) => (
                    <option
                      key={`${c.city}-${c.country}`}
                      value={c.city}
                      className="bg-[#090B24]"
                    >
                      {c.city} ({c.country})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#F5C76A]" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="cosmic-input !w-auto [color-scheme:dark]"
                  aria-label="Select Date"
                />
              </div>

              <div className="flex gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setView("daily");
                    setDate(getOffsetDateStr(0));
                  }}
                  className="rounded-full border border-[#B9B4D5]/25 px-3 py-1.5 text-[#B9B4D5] transition hover:border-[#F5C76A] hover:text-[#F5C76A]"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setView("daily");
                    setDate(getOffsetDateStr(1));
                  }}
                  className="rounded-full border border-[#B9B4D5]/25 px-3 py-1.5 text-[#B9B4D5] transition hover:border-[#F5C76A] hover:text-[#F5C76A]"
                >
                  Tomorrow
                </button>
              </div>
            </div>

            <div className="inline-flex rounded-xl border border-[#B9B4D5]/20 bg-[#090B24]/70 p-0.5 text-xs">
              {(
                [
                  { id: "daily", label: "Daily" },
                  { id: "monthly", label: "Monthly / Tithi" },
                  { id: "festivals", label: "Observances" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                    view === tab.id
                      ? "bg-[#25205B] text-[#F5C76A]"
                      : "text-[#B9B4D5] hover:text-[#F7F3FF]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {loading ? (
          <div className="glass-cosmic flex flex-col items-center justify-center rounded-3xl p-16 text-center">
            <Loader2 className="h-7 w-7 animate-spin text-[#F5C76A]" />
            <p className="mt-3 text-sm text-[#B9B4D5]">
              Calculating real astronomical Panchang for {city}...
            </p>
          </div>
        ) : view === "daily" && daily ? (
          <div className="space-y-6">
            {/* Sun & Moon Timings */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="glass-cosmic-soft rounded-2xl p-5 text-center">
                <Sunrise className="mx-auto h-5 w-5 text-[#F5C76A]" />
                <p className="mt-2 text-[11px] uppercase tracking-wider text-[#B9B4D5]">
                  Sunrise
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-[#F7F3FF]">
                  {daily.sunrise}
                </p>
              </div>
              <div className="glass-cosmic-soft rounded-2xl p-5 text-center">
                <Sunset className="mx-auto h-5 w-5 text-[#E88D4A]" />
                <p className="mt-2 text-[11px] uppercase tracking-wider text-[#B9B4D5]">
                  Sunset
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-[#F7F3FF]">
                  {daily.sunset}
                </p>
              </div>
              <div className="glass-cosmic-soft rounded-2xl p-5 text-center">
                <Moon className="mx-auto h-5 w-5 text-[#48D9E8]" />
                <p className="mt-2 text-[11px] uppercase tracking-wider text-[#B9B4D5]">
                  Moonrise
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-[#F7F3FF]">
                  {daily.moonrise}
                </p>
              </div>
              <div className="glass-cosmic-soft rounded-2xl p-5 text-center">
                <Moon className="mx-auto h-5 w-5 text-[#B9B4D5]" />
                <p className="mt-2 text-[11px] uppercase tracking-wider text-[#B9B4D5]">
                  Moonset
                </p>
                <p className="font-display mt-1 text-lg font-semibold text-[#F7F3FF]">
                  {daily.moonset}
                </p>
              </div>
            </div>

            {/* Five Limbs + Calendar Metadata */}
            <div className="glass-cosmic rounded-3xl p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#F7F3FF]">
                    {daily.vara}, {daily.date}
                  </h2>
                  <p className="text-xs text-[#48D9E8]">
                    {daily.location.city} • Lat {daily.location.latitude}°, Lng{" "}
                    {daily.location.longitude}° • {daily.location.timezone}
                  </p>
                </div>
                {daily.observance && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C76A]/45 bg-[#F5C76A]/15 px-3.5 py-1 text-xs font-semibold text-[#F5C76A]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {daily.observance}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 text-sm">
                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    Tithi & Paksha
                  </span>
                  <p className="mt-1 font-semibold text-[#F5C76A]">
                    {daily.tithi.paksha} {daily.tithi.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#B9B4D5]">
                    Ends approx. {daily.tithi.endsAt}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    Nakshatra
                  </span>
                  <p className="mt-1 font-semibold text-[#48D9E8]">
                    {daily.nakshatra.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#B9B4D5]">
                    Lord: {daily.nakshatra.lord} • Ends approx.{" "}
                    {daily.nakshatra.endsAt}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    Yoga
                  </span>
                  <p className="mt-1 font-semibold text-[#F7F3FF]">
                    {daily.yoga.name}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    Karana
                  </span>
                  <p className="mt-1 font-semibold text-[#F7F3FF]">
                    {daily.karana}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    Lunar Month (Amanta / Purnimanta)
                  </span>
                  <p className="mt-1 font-semibold text-[#F7F3FF]">
                    {daily.amantaMonth} / {daily.purnimantaMonth}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#F5C76A]">
                    Vikram Samvat {daily.vikramSamvat}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]">
                    Rahu Kaal (Local Daylight)
                  </span>
                  <p className="mt-1 font-semibold text-[#FF9C90]">
                    {daily.rahuKaal}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : view === "monthly" ? (
          <div className="glass-cosmic overflow-hidden rounded-3xl p-6 sm:p-8">
            <h2 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
              Monthly Panchang & Tithi Calendar ({date.slice(0, 7)}) — {city}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F5C76A]/25 text-[11px] uppercase tracking-wider text-[#F5C76A]">
                    <th className="py-3 pr-3">Date</th>
                    <th className="py-3 pr-3">Day</th>
                    <th className="py-3 pr-3">Tithi</th>
                    <th className="py-3 pr-3">Nakshatra</th>
                    <th className="py-3 pr-3">Sunrise</th>
                    <th className="py-3 pr-3">Sunset</th>
                    <th className="py-3">Observance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B9B4D5]/10 text-[#B9B4D5]">
                  {monthDays.map((d) => (
                    <tr key={d.date} className="hover:bg-[#101535]/55">
                      <td className="py-2.5 pr-3 font-mono text-[#F7F3FF]">
                        {d.date}
                      </td>
                      <td className="py-2.5 pr-3">{d.vara.slice(0, 3)}</td>
                      <td className="py-2.5 pr-3 text-[#F5C76A]">
                        {d.tithi.paksha.split(" ")[0]} {d.tithi.name}
                      </td>
                      <td className="py-2.5 pr-3 text-[#48D9E8]">
                        {d.nakshatra.name}
                      </td>
                      <td className="py-2.5 pr-3">{d.sunrise}</td>
                      <td className="py-2.5 pr-3">{d.sunset}</td>
                      <td className="py-2.5 text-[#3DD9A5]">
                        {d.observance ?? "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="glass-cosmic rounded-3xl p-6 sm:p-8">
            <h2 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
              Astronomically Detected Observances ({date.slice(0, 7)}) — {city}
            </h2>
            <p className="mb-5 text-xs text-[#B9B4D5]">
              Automatically derived from real lunar Tithis (Ekadashi, Pradosh,
              Purnima, Amavasya) at local sunrise.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {festivalDays.map((d) => (
                <div
                  key={d.date}
                  className="rounded-2xl border border-[#F5C76A]/25 bg-[#090B24]/60 p-4 text-xs"
                >
                  <p className="font-mono text-[#48D9E8]">{d.date} • {d.vara}</p>
                  <p className="font-display mt-1 text-base font-semibold text-[#F5C76A]">
                    {d.observance}
                  </p>
                  <p className="mt-1 text-[#B9B4D5]">
                    {d.tithi.paksha} {d.tithi.name} • {d.nakshatra.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
