"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Info, Loader2, Sparkles } from "lucide-react";
import { LOCAL_CITIES } from "@/data/geoData";
import type { ToolSlug } from "@/data/toolsData";
import type { CalculatedBirthChart } from "@/lib/astrology/types";
import type { DailyPanchang } from "@/lib/astrology/PanchangService";
import { generateKundliAnalysis } from "@/lib/astrology/KundliAnalysisService";

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function ToolRunnerClient({
  slug,
  inputMode,
  interpretationNote,
}: {
  slug: ToolSlug;
  inputMode: "birth" | "transit" | "city-date";
  interpretationNote: string;
}) {
  const [city, setCity] = useState("New Delhi");
  const [date, setDate] = useState(() => (inputMode === "birth" ? "1995-08-15" : todayStr()));
  const [hour, setHour] = useState("06");
  const [minute, setMinute] = useState("30");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [birthChart, setBirthChart] = useState<CalculatedBirthChart | null>(null);
  const [transitChart, setTransitChart] = useState<CalculatedBirthChart | null>(null);
  const [panchang, setPanchang] = useState<DailyPanchang | null>(null);
  const [monthDays, setMonthDays] = useState<DailyPanchang[]>([]);

  const runTool = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError(null);
    const cityObj = LOCAL_CITIES.find((c) => c.city === city) ?? LOCAL_CITIES[0];

    try {
      if (inputMode === "transit") {
        const now = new Date();
        const res = await fetch("/api/kundli/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            birthDetails: {
              birthDate: todayStr(),
              birthHour: now.getHours(),
              birthMinute: now.getMinutes(),
              birthSecond: now.getSeconds(),
              city: cityObj.city,
              state: cityObj.state,
              country: cityObj.country,
              latitude: cityObj.latitude,
              longitude: cityObj.longitude,
              timezone: cityObj.timezone,
            },
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Transit calculation failed.");
        setTransitChart(data as CalculatedBirthChart);
      } else if (inputMode === "city-date") {
        const mode = slug === "festival-calendar" ? "month" : "day";
        const res = await fetch(
          `/api/panchang?city=${encodeURIComponent(city)}&date=${date}&mode=${mode}`
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Panchang calculation failed.");
        if (mode === "month") {
          setMonthDays(data.days ?? []);
        } else {
          setPanchang(data as DailyPanchang);
        }
      } else {
        const res = await fetch("/api/kundli/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            birthDetails: {
              birthDate: date,
              birthHour: Number(hour),
              birthMinute: Number(minute),
              birthSecond: 0,
              city: cityObj.city,
              state: cityObj.state,
              country: cityObj.country,
              latitude: cityObj.latitude,
              longitude: cityObj.longitude,
              timezone: cityObj.timezone,
            },
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Calculation failed.");
        setBirthChart(data as CalculatedBirthChart);

        if (slug === "shani-sade-sati") {
          const now = new Date();
          const tRes = await fetch("/api/kundli/calculate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              birthDetails: {
                birthDate: todayStr(),
                birthHour: now.getHours(),
                birthMinute: now.getMinutes(),
                birthSecond: 0,
                city: cityObj.city,
                state: cityObj.state,
                country: cityObj.country,
                latitude: cityObj.latitude,
                longitude: cityObj.longitude,
                timezone: cityObj.timezone,
              },
            }),
          });
          const tData = await tRes.json();
          if (tRes.ok) setTransitChart(tData as CalculatedBirthChart);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to calculate.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (inputMode === "transit") {
      void runTool();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const analysis = birthChart ? generateKundliAnalysis(birthChart) : null;

  // Sade Sati real comparison
  const sadeSatiStatus = (() => {
    if (slug !== "shani-sade-sati" || !birthChart || !transitChart) return null;
    const moonSign = birthChart.moonRashi.signIndex;
    const saturnNow = transitChart.planets.find((p) => p.id === "shani")!;
    const dist = (saturnNow.sign.signIndex - moonSign + 12) % 12;
    if (dist === 11) return { active: true, phase: "Rising Phase (1st 2.5 years — 12th from Moon)", saturnNow };
    if (dist === 0) return { active: true, phase: "Peak Phase (Middle 2.5 years — over Moon sign)", saturnNow };
    if (dist === 1) return { active: true, phase: "Setting Phase (Final 2.5 years — 2nd from Moon)", saturnNow };
    return { active: false, phase: "Not currently in Sade Sati", saturnNow };
  })();

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <form onSubmit={runTool} className="glass-cosmic rounded-3xl p-6 sm:p-7">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {inputMode !== "transit" && (
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                {inputMode === "birth" ? "Date of Birth" : "Select Date"}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="cosmic-input [color-scheme:dark]"
              />
            </div>
          )}

          {inputMode === "birth" && (
            <>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                  Hour (0–23)
                </label>
                <input
                  type="number"
                  min={0}
                  max={23}
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  required
                  className="cosmic-input text-center"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                  Minute (0–59)
                </label>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={minute}
                  onChange={(e) => setMinute(e.target.value)}
                  required
                  className="cosmic-input text-center"
                />
              </div>
            </>
          )}

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
              City (Local Dataset)
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="cosmic-input"
            >
              {LOCAL_CITIES.map((c) => (
                <option key={`${c.city}-${c.country}`} value={c.city} className="bg-[#090B24]">
                  {c.city} ({c.country})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-divine-gold mt-5 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-wider disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Calculating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Calculate Live Result
            </>
          )}
        </button>

        {error && (
          <p className="mt-4 text-xs text-[#FF9C90]">{error}</p>
        )}
      </form>

      {/* RESULTS BY TOOL */}
      {slug === "nakshatra-finder" && birthChart && (
        <div className="glass-cosmic rounded-3xl p-7">
          <p className="text-xs uppercase tracking-wider text-[#48D9E8]">Calculated Janma Nakshatra</p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[#F5C76A]">
            {birthChart.janmaNakshatra.name} — Pada {birthChart.janmaNakshatra.pada}
          </h2>
          <p className="mt-2 text-sm text-[#B9B4D5]">
            Ruling Planet: <strong className="text-[#F7F3FF]">{birthChart.janmaNakshatra.lordLabel}</strong> • Moon Sign:{" "}
            <strong className="text-[#48D9E8]">{birthChart.moonRashi.sanskritName} ({birthChart.moonRashi.signName})</strong>
          </p>
        </div>
      )}

      {slug === "rashi-finder" && birthChart && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="glass-cosmic rounded-3xl p-7">
            <p className="text-xs uppercase tracking-wider text-[#48D9E8]">Moon Sign (Chandra Rashi)</p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[#F5C76A]">
              {birthChart.moonRashi.sanskritName}
            </h2>
            <p className="mt-1 text-sm text-[#B9B4D5]">
              {birthChart.moonRashi.signName} ({birthChart.moonRashi.hindiName}) • {birthChart.moonRashi.formattedDegree}
            </p>
          </div>
          <div className="glass-cosmic rounded-3xl p-7">
            <p className="text-xs uppercase tracking-wider text-[#48D9E8]">Ascendant (Lagna)</p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[#F7F3FF]">
              {birthChart.ascendant.sign.sanskritName}
            </h2>
            <p className="mt-1 text-sm text-[#B9B4D5]">
              {birthChart.ascendant.sign.signName} • {birthChart.ascendant.sign.formattedDegree}
            </p>
          </div>
        </div>
      )}

      {slug === "mangal-dosha" && analysis && (
        <div className="glass-cosmic rounded-3xl p-7">
          {analysis.doshas
            .filter((d) => d.name.includes("Mangal"))
            .map((d) => (
              <div key={d.name}>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#090B24]/70 px-3.5 py-1 text-xs font-semibold">
                  {d.present ? (
                    <AlertTriangle className="h-4 w-4 text-[#F5C76A]" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-[#3DD9A5]" />
                  )}
                  <span className={d.present ? "text-[#F5C76A]" : "text-[#3DD9A5]"}>
                    {d.present ? "Traditional Manglik Factor Present" : "No Traditional Mangal Dosha"}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B9B4D5]">{d.note.en}</p>
                <p className="mt-2 text-xs text-[#48D9E8]">{d.factors.join(" • ")}</p>
              </div>
            ))}
        </div>
      )}

      {slug === "kaal-sarp-dosha" && analysis && (
        <div className="glass-cosmic rounded-3xl p-7">
          {analysis.doshas
            .filter((d) => d.name.includes("Kaal Sarp"))
            .map((d) => (
              <div key={d.name}>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#090B24]/70 px-3.5 py-1 text-xs font-semibold">
                  {d.present ? (
                    <AlertTriangle className="h-4 w-4 text-[#F5C76A]" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-[#3DD9A5]" />
                  )}
                  <span className={d.present ? "text-[#F5C76A]" : "text-[#3DD9A5]"}>
                    {d.present ? "Kaal Sarp Pattern Present" : "Not Present"}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B9B4D5]">{d.note.en}</p>
                <p className="mt-2 text-xs text-[#48D9E8]">{d.factors.join(" • ")}</p>
              </div>
            ))}
        </div>
      )}

      {slug === "shani-sade-sati" && sadeSatiStatus && birthChart && (
        <div className="glass-cosmic rounded-3xl p-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#090B24]/70 px-3.5 py-1 text-xs font-semibold">
            {sadeSatiStatus.active ? (
              <AlertTriangle className="h-4 w-4 text-[#F5C76A]" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-[#3DD9A5]" />
            )}
            <span className={sadeSatiStatus.active ? "text-[#F5C76A]" : "text-[#3DD9A5]"}>
              {sadeSatiStatus.phase}
            </span>
          </div>
          <p className="mt-3 text-sm text-[#B9B4D5]">
            Natal Moon Sign: <strong className="text-[#F7F3FF]">{birthChart.moonRashi.sanskritName} ({birthChart.moonRashi.signName})</strong> • Current Transit Saturn:{" "}
            <strong className="text-[#48D9E8]">{sadeSatiStatus.saturnNow.sign.sanskritName} ({sadeSatiStatus.saturnNow.sign.formattedDegree})</strong>
          </p>
        </div>
      )}

      {slug === "planetary-transit" && transitChart && (
        <div className="glass-cosmic overflow-x-auto rounded-3xl p-6">
          <h2 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
            Current Sidereal Gochar ({transitChart.utcTimestamp.slice(0, 16)} UTC)
          </h2>
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#F5C76A]/25 text-[11px] uppercase tracking-wider text-[#F5C76A]">
                <th className="py-2.5 pr-3">Planet</th>
                <th className="py-2.5 pr-3">Sign</th>
                <th className="py-2.5 pr-3">Degree</th>
                <th className="py-2.5 pr-3">Nakshatra</th>
                <th className="py-2.5">Motion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#B9B4D5]/12 text-[#B9B4D5]">
              {transitChart.planets.map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5 pr-3 font-semibold text-[#F7F3FF]">{p.name}</td>
                  <td className="py-2.5 pr-3">{p.sign.sanskritName} ({p.sign.signName})</td>
                  <td className="py-2.5 pr-3 font-mono text-[#48D9E8]">{p.sign.formattedDegree}</td>
                  <td className="py-2.5 pr-3">{p.nakshatra.name} P{p.nakshatra.pada}</td>
                  <td className="py-2.5">{p.isRetrograde ? "Retrograde" : "Direct"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {slug === "muhurat-finder" && panchang && (
        <div className="glass-cosmic grid grid-cols-1 gap-4 rounded-3xl p-6 sm:grid-cols-3 text-xs">
          <div className="rounded-2xl bg-[#090B24]/60 p-4">
            <span className="text-[#B9B4D5]">Sunrise / Sunset</span>
            <p className="mt-1 font-semibold text-[#F5C76A]">{panchang.sunrise} – {panchang.sunset}</p>
          </div>
          <div className="rounded-2xl bg-[#090B24]/60 p-4">
            <span className="text-[#B9B4D5]">Rahu Kaal (Avoid Starting)</span>
            <p className="mt-1 font-semibold text-[#FF9C90]">{panchang.rahuKaal}</p>
          </div>
          <div className="rounded-2xl bg-[#090B24]/60 p-4">
            <span className="text-[#B9B4D5]">Tithi & Nakshatra</span>
            <p className="mt-1 font-semibold text-[#48D9E8]">{panchang.tithi.paksha.split(" ")[0]} {panchang.tithi.name} • {panchang.nakshatra.name}</p>
          </div>
        </div>
      )}

      {slug === "festival-calendar" && monthDays.length > 0 && (
        <div className="glass-cosmic rounded-3xl p-6">
          <h2 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
            Lunar Observances — {city} ({date.slice(0, 7)})
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {monthDays
              .filter((d) => Boolean(d.observance))
              .map((d) => (
                <div key={d.date} className="rounded-2xl border border-[#F5C76A]/25 bg-[#090B24]/60 p-4">
                  <p className="font-mono text-[#48D9E8]">{d.date} ({d.vara})</p>
                  <p className="font-display mt-1 text-base font-semibold text-[#F5C76A]">{d.observance}</p>
                  <p className="mt-1 text-[#B9B4D5]">{d.tithi.paksha} {d.tithi.name}</p>
                </div>
              ))}
          </div>
        </div>
      )}

      {slug === "dasha-calculator" && birthChart && (
        <div className="glass-cosmic rounded-3xl p-6 space-y-2">
          <h2 className="font-display mb-3 text-xl font-semibold text-[#F7F3FF]">
            120-Year Vimshottari Mahadasha
          </h2>
          {birthChart.dashas.map((d, i) => (
            <div key={i} className="flex flex-wrap items-center justify-between rounded-xl bg-[#090B24]/60 px-4 py-2.5 text-xs">
              <span className="font-semibold text-[#F5C76A]">
                {d.lordLabel} {d.isBirthBalance ? "(Birth Balance)" : ""}
              </span>
              <span className="font-mono text-[#B9B4D5]">
                {d.startDate} → {d.endDate} ({d.durationYears}y)
              </span>
            </div>
          ))}
        </div>
      )}

      {slug === "yoga-finder" && analysis && (
        <div className="glass-cosmic grid grid-cols-1 gap-3 rounded-3xl p-6 sm:grid-cols-2">
          {analysis.yogas.map((y) => (
            <div key={y.name} className="rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-semibold text-[#F7F3FF]">
                  {y.name} <span className="font-devanagari text-[#F5C76A]">({y.sanskrit})</span>
                </span>
                <span className={y.present ? "font-semibold text-[#3DD9A5]" : "text-[#B9B4D5]"}>
                  {y.present ? "Present" : "Absent"}
                </span>
              </div>
              <p className="mt-2 text-[#B9B4D5]">{y.description.en}</p>
            </div>
          ))}
        </div>
      )}

      {/* Interpretation Note */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-[#F5C76A]/28 bg-[#F5C76A]/8 p-4 text-xs text-[#B9B4D5]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
        <span>{interpretationNote}</span>
      </div>
    </div>
  );
}
