"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  HeartHandshake,
  Loader2,
  MapPin,
  Sparkles,
  Sun,
} from "lucide-react";
import { LOCAL_CITIES } from "@/data/geoData";
import {
  BIRTH_DETAILS_STORAGE_KEY,
  type BirthDetails,
  type GenderOption,
} from "@/types/birthDetails";
import type { DailyPanchang } from "@/lib/astrology/PanchangService";
import { useLanguage } from "./LanguageContext";

export default function CoreServicesSection() {
  const router = useRouter();
  const { lang } = useLanguage();

  // Card 1: Real Free Kundli Quick Form
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState<GenderOption>("");
  const [day, setDay] = useState("15");
  const [month, setMonth] = useState("08");
  const [year, setYear] = useState("1995");
  const [hour, setHour] = useState("06");
  const [minute, setMinute] = useState("30");
  const [second, setSecond] = useState("");
  const [birthCity, setBirthCity] = useState("New Delhi");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Card 3: Real Live Panchang
  const [panchangCity, setPanchangCity] = useState("New Delhi");
  const [panchang, setPanchang] = useState<DailyPanchang | null>(null);
  const [loadingPanchang, setLoadingPanchang] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function loadLivePanchang() {
      setLoadingPanchang(true);
      try {
        const res = await fetch(
          `/api/panchang?city=${encodeURIComponent(panchangCity)}`
        );
        const data = await res.json();
        if (!cancelled && res.ok) {
          setPanchang(data as DailyPanchang);
        }
      } catch {
        // Leave null cleanly on network error
      } finally {
        if (!cancelled) setLoadingPanchang(false);
      }
    }
    loadLivePanchang();
    return () => {
      cancelled = true;
    };
  }, [panchangCity]);

  const handleKundliSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const d = Number(day);
    const m = Number(month);
    const y = Number(year);
    const h = Number(hour);
    const min = Number(minute);
    const sec = second.trim() === "" ? 0 : Number(second);

    if (
      !Number.isInteger(y) || y < 1900 || y > new Date().getFullYear() ||
      !Number.isInteger(m) || m < 1 || m > 12 ||
      !Number.isInteger(d) || d < 1 || d > 31 ||
      !Number.isInteger(h) || h < 0 || h > 23 ||
      !Number.isInteger(min) || min < 0 || min > 59 ||
      !Number.isInteger(sec) || sec < 0 || sec > 59
    ) {
      setFormError(
        lang === "hi"
          ? "कृपया सही जन्म तिथि और समय दर्ज करें।"
          : "Please enter a valid birth date and time."
      );
      return;
    }

    const birthDate = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const candidate = new Date(y, m - 1, d, h, min, sec);
    if (candidate > new Date()) {
      setFormError(
        lang === "hi"
          ? "जन्म तिथि भविष्य की नहीं हो सकती।"
          : "Date of birth cannot be in the future."
      );
      return;
    }

    const matchedCity =
      LOCAL_CITIES.find((c) => c.city === birthCity) ?? LOCAL_CITIES[0];

    const details: BirthDetails = {
      fullName: fullName.trim() || undefined,
      gender: gender || undefined,
      birthDate,
      birthHour: h,
      birthMinute: min,
      birthSecond: second.trim() === "" ? undefined : sec,
      city: matchedCity.city,
      state: matchedCity.state,
      country: matchedCity.country,
      latitude: matchedCity.latitude,
      longitude: matchedCity.longitude,
      timezone: matchedCity.timezone,
      submittedAt: new Date().toISOString(),
    };

    setSubmitting(true);
    try {
      window.localStorage.setItem(
        BIRTH_DETAILS_STORAGE_KEY,
        JSON.stringify(details)
      );
      router.push("/kundli/result");
    } catch {
      setFormError("Unable to save birth details. Please try the full Kundli page.");
      setSubmitting(false);
    }
  };

  return (
    <section id="services" className="relative z-20 -mt-10 pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#F5C76A]">
            {lang === "hi" ? "पवित्र वैदिक उपकरण" : "Sacred Vedic Tools"}
          </p>
          <h2
            className={`mt-2 text-3xl font-semibold text-[#F7F3FF] sm:text-4xl ${
              lang === "hi" ? "font-devanagari" : "font-display"
            }`}
          >
            {lang === "hi" ? (
              <>
                अपनी <span className="text-gold-gradient">ब्रह्मांडीय यात्रा</span> शुरू करें
              </>
            ) : (
              <>
                Begin Your <span className="text-gold-gradient">Cosmic Journey</span>
              </>
            )}
          </h2>
        </motion.div>

        {/* 3 Signature Glassmorphism Service Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* CARD 1: REAL FREE KUNDLI */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="glass-cosmic flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F5C76A]/35 bg-[#F5C76A]/12 text-[#F5C76A]">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <h3 className={`text-lg font-semibold tracking-wide text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
                    {lang === "hi" ? "मुफ्त कुंडली" : "Free Kundli"}
                  </h3>
                  <p className="text-xs text-[#B9B4D5]">
                    {lang === "hi" ? "वास्तविक जन्म पत्रिका" : "Live Birth Chart Generator"}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#3DD9A5]/35 bg-[#3DD9A5]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#3DD9A5]">
                Live Engine
              </span>
            </div>

            <form onSubmit={handleKundliSubmit} className="flex flex-1 flex-col gap-3.5">
              {formError && (
                <p className="rounded-lg border border-[#E85D4A]/45 bg-[#E85D4A]/12 px-3 py-2 text-[11px] text-[#FFD2CC]">
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="k-name" className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]/90">
                    {lang === "hi" ? "पूरा नाम" : "Full Name"}
                  </label>
                  <input
                    id="k-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === "hi" ? "नाम दर्ज करें" : "Enter name"}
                    className="cosmic-input"
                  />
                </div>
                <div>
                  <label htmlFor="k-gender" className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]/90">
                    {lang === "hi" ? "लिंग" : "Gender"}
                  </label>
                  <select
                    id="k-gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as GenderOption)}
                    className="cosmic-input"
                  >
                    <option value="" className="bg-[#090B24]">{lang === "hi" ? "चुनें" : "Select"}</option>
                    <option value="male" className="bg-[#090B24]">{lang === "hi" ? "पुरुष" : "Male"}</option>
                    <option value="female" className="bg-[#090B24]">{lang === "hi" ? "महिला" : "Female"}</option>
                    <option value="other" className="bg-[#090B24]">{lang === "hi" ? "अन्य" : "Other"}</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]/90">
                  {lang === "hi" ? "जन्म तिथि" : "Date of Birth"}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <input type="number" min={1} max={31} value={day} onChange={(e) => setDay(e.target.value)} placeholder="DD" aria-label="Birth Day" required className="cosmic-input text-center" />
                  <input type="number" min={1} max={12} value={month} onChange={(e) => setMonth(e.target.value)} placeholder="MM" aria-label="Birth Month" required className="cosmic-input text-center" />
                  <input type="number" min={1900} max={2100} value={year} onChange={(e) => setYear(e.target.value)} placeholder="YYYY" aria-label="Birth Year" required className="cosmic-input text-center" />
                </div>
              </div>

              <div>
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]/90">
                  {lang === "hi" ? "जन्म समय (24 घंटे)" : "Time of Birth (24h)"}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <input type="number" min={0} max={23} value={hour} onChange={(e) => setHour(e.target.value)} placeholder="HH" aria-label="Birth Hour" required className="cosmic-input text-center" />
                  <input type="number" min={0} max={59} value={minute} onChange={(e) => setMinute(e.target.value)} placeholder="MM" aria-label="Birth Minute" required className="cosmic-input text-center" />
                  <input type="number" min={0} max={59} value={second} onChange={(e) => setSecond(e.target.value)} placeholder="SS" aria-label="Birth Second" className="cosmic-input text-center" />
                </div>
              </div>

              <div>
                <label htmlFor="k-place" className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]/90">
                  {lang === "hi" ? "जन्म स्थान" : "Birth Place"}
                </label>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#48D9E8]/80" />
                  <select
                    id="k-place"
                    value={birthCity}
                    onChange={(e) => setBirthCity(e.target.value)}
                    className="cosmic-input pl-9"
                  >
                    {LOCAL_CITIES.map((c) => (
                      <option key={`${c.city}-${c.country}`} value={c.city} className="bg-[#090B24]">
                        {c.city}, {c.state} ({c.country})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-divine-gold mt-auto flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs uppercase tracking-wider disabled:opacity-70"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    {lang === "hi" ? "वास्तविक कुंडली देखें" : "Generate Free Kundli"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* CARD 2: KUNDLI MATCHING */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-cosmic flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F5B8E1]/35 bg-[#7139A8]/25 text-[#F5B8E1]">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <div>
                  <h3 className={`text-lg font-semibold tracking-wide text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
                    {lang === "hi" ? "कुंडली मिलान" : "Kundli Matching"}
                  </h3>
                  <p className="text-xs text-[#B9B4D5]">
                    {lang === "hi" ? "अष्टकूट गुण मिलान" : "Ashtakoota Guna Milan"}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[#F5C76A]/30 bg-[#F5C76A]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F5C76A]">
                36 Gunas
              </span>
            </div>

            <div className="flex-1 space-y-3 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-4 text-xs text-[#B9B4D5]">
              <p className={lang === "hi" ? "font-devanagari text-sm text-[#F7F3FF]" : "text-sm text-[#F7F3FF]"}>
                {lang === "hi"
                  ? "दोनों वास्तविक जन्म कुंडलियों के आधार पर 36 गुणों का संपूर्ण अष्टकूट मिलान एवं मंगल दोष तुलना प्राप्त करें।"
                  : "Calculate genuine 36-point Ashtakoota compatibility and Mangal Dosha comparison from both real birth charts."}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2">
                {["Varna (1)", "Vashya (2)", "Tara (3)", "Yoni (4)", "Graha Maitri (5)", "Gana (6)", "Bhakoot (7)", "Nadi (8)"].map((k) => (
                  <div key={k} className="rounded-lg bg-[#101535]/70 px-2.5 py-1.5 text-[11px] text-[#48D9E8]">
                    {k}
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/matching"
              className="btn-divine-gold mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs uppercase tracking-wider"
            >
              {lang === "hi" ? "कुंडली मिलान शुरू करें" : "Check Compatibility"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* CARD 3: REAL LIVE TODAY'S PANCHANG */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="glass-cosmic flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#48D9E8]/35 bg-[#48D9E8]/12 text-[#48D9E8]">
                  <Sun className="h-5 w-5" />
                </span>
                <div>
                  <h3 className={`text-lg font-semibold tracking-wide text-[#F7F3FF] ${lang === "hi" ? "font-devanagari" : "font-display"}`}>
                    {lang === "hi" ? "आज का पंचांग" : "Today's Panchang"}
                  </h3>
                  <p className="text-xs text-[#B9B4D5]">
                    {panchang ? `${panchang.vara}, ${panchang.date}` : "Live Astronomical Data"}
                  </p>
                </div>
              </div>
              <CalendarDays className="h-4 w-4 text-[#F5C76A]/80" />
            </div>

            {/* City Selector */}
            <div className="mb-3">
              <label htmlFor="p-city" className="sr-only">Select City for Panchang</label>
              <select
                id="p-city"
                value={panchangCity}
                onChange={(e) => setPanchangCity(e.target.value)}
                className="cosmic-input"
              >
                {LOCAL_CITIES.map((c) => (
                  <option key={`${c.city}-${c.country}`} value={c.city} className="bg-[#090B24]">
                    {c.city}, {c.country}
                  </option>
                ))}
              </select>
            </div>

            {/* Real Live Panchang Rows */}
            <div className="mb-5 flex-1 space-y-2 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-3.5 text-xs">
              {loadingPanchang || !panchang ? (
                <div className="flex items-center justify-center py-10 text-[#B9B4D5]">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#F5C76A]" />
                  {lang === "hi" ? "पंचांग गणना हो रही है..." : "Calculating live Panchang..."}
                </div>
              ) : (
                <>
                  <div className="flex justify-between border-b border-[#B9B4D5]/10 pb-1.5">
                    <span className="text-[#B9B4D5]">{lang === "hi" ? "तिथि" : "Tithi"}</span>
                    <span className="font-semibold text-[#F5C76A]">
                      {panchang.tithi.paksha.split(" ")[0]} {panchang.tithi.name}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#B9B4D5]/10 pb-1.5">
                    <span className="text-[#B9B4D5]">{lang === "hi" ? "नक्षत्र" : "Nakshatra"}</span>
                    <span className="font-semibold text-[#48D9E8]">{panchang.nakshatra.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#B9B4D5]/10 pb-1.5">
                    <span className="text-[#B9B4D5]">{lang === "hi" ? "योग" : "Yoga"}</span>
                    <span className="font-medium text-[#F7F3FF]">{panchang.yoga.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#B9B4D5]/10 pb-1.5">
                    <span className="text-[#B9B4D5]">{lang === "hi" ? "करण" : "Karana"}</span>
                    <span className="font-medium text-[#F7F3FF]">{panchang.karana}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#B9B4D5]/10 pb-1.5">
                    <span className="text-[#B9B4D5]">{lang === "hi" ? "अमांत / पूर्णिमांत" : "Amanta / Purnimanta"}</span>
                    <span className="font-medium text-[#F7F3FF]">
                      {panchang.amantaMonth} / {panchang.purnimantaMonth}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#B9B4D5]/10 pb-1.5">
                    <span className="text-[#B9B4D5]">{lang === "hi" ? "विक्रम संवत" : "Vikram Samvat"}</span>
                    <span className="font-semibold text-[#F5C76A]">{panchang.vikramSamvat}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#B9B4D5]">{lang === "hi" ? "सूर्योदय / सूर्यास्त" : "Sunrise / Sunset"}</span>
                    <span className="font-medium text-[#3DD9A5]">
                      {panchang.sunrise} / {panchang.sunset}
                    </span>
                  </div>
                </>
              )}
            </div>

            <Link
              href="/panchang"
              className="btn-divine-gold mt-auto flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs uppercase tracking-wider"
            >
              {lang === "hi" ? "संपूर्ण पंचांग देखें" : "View Complete Panchang"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
