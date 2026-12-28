"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
} from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BIRTH_DETAILS_STORAGE_KEY,
  type BirthDetails,
} from "@/types/birthDetails";

export default function KundliPreparePage() {
  const [details, setDetails] = useState<BirthDetails | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BIRTH_DETAILS_STORAGE_KEY);
      if (saved) {
        setDetails(JSON.parse(saved) as BirthDetails);
      }
    } catch {
      setDetails(null);
    } finally {
      setLoaded(true);
    }
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <Link
          href="/kundli"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/70 px-4 py-1.5 text-xs font-medium text-[#B9B4D5] transition hover:border-[#F5C76A]/60 hover:text-[#F5C76A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Edit Birth Details
        </Link>

        {!loaded ? (
          <div className="glass-cosmic rounded-3xl p-10 text-center text-sm text-[#B9B4D5]">
            Loading saved birth details...
          </div>
        ) : !details ? (
          <div className="glass-cosmic rounded-3xl p-10 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#F7F3FF]">
              No Birth Details Found
            </h1>
            <p className="mt-3 text-sm text-[#B9B4D5]">
              Please complete the Janam Kundli birth details form first to enter
              the calculation flow.
            </p>
            <Link
              href="/kundli"
              className="btn-divine-gold mt-6 inline-flex rounded-full px-6 py-3 text-xs uppercase tracking-wider"
            >
              Open Birth Details Form
            </Link>
          </div>
        ) : (
          <div className="glass-cosmic rounded-3xl p-7 sm:p-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3DD9A5]/35 bg-[#3DD9A5]/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3DD9A5]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Birth Details Verified & Stored Locally
            </div>

            <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-4xl">
              Ready for{" "}
              <span className="text-gold-gradient">Kundli Calculation</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B4D5]">
              Your validated birth details are stored locally and ready for our
              astronomical calculation engine.
            </p>

            {/* Summary grid */}
            <div className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/60 p-5 text-sm sm:grid-cols-2">
              {details.fullName && (
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                    Full Name
                  </span>
                  <p className="mt-0.5 font-semibold text-[#F7F3FF]">
                    {details.fullName}
                  </p>
                </div>
              )}
              {details.gender && (
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                    Gender
                  </span>
                  <p className="mt-0.5 font-semibold capitalize text-[#F7F3FF]">
                    {details.gender}
                  </p>
                </div>
              )}
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                    Date of Birth
                  </span>
                  <p className="font-semibold text-[#F7F3FF]">
                    {details.birthDate}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#48D9E8]" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                    Time of Birth (24h)
                  </span>
                  <p className="font-semibold text-[#F7F3FF]">
                    {pad(details.birthHour)}:{pad(details.birthMinute)}
                    {details.birthSecond !== undefined
                      ? `:${pad(details.birthSecond)}`
                      : ""}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 sm:col-span-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#B9B4D5]/75">
                    Birthplace, Coordinates & Timezone
                  </span>
                  <p className="font-semibold text-[#F7F3FF]">
                    {details.city}, {details.state}, {details.country}
                  </p>
                  <p className="mt-0.5 text-xs text-[#48D9E8]">
                    Lat {details.latitude}° • Lng {details.longitude}° •{" "}
                    {details.timezone}
                  </p>
                </div>
              </div>
            </div>

            {/* Honest no-fake-results banner */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F5C76A]/35 bg-[#F5C76A]/10 p-4 text-xs leading-relaxed text-[#F7F3FF]/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
              <div>
                <p className="font-semibold text-[#3DD9A5]">
                  Live Astronomical Engine Connected
                </p>
                <p className="mt-1 text-[#B9B4D5]">
                  Click <strong>Generate Live Kundli Chart</strong> below to run
                  our real server-side Lahiri sidereal calculation engine and
                  explore your North/South Indian charts, all 16 Shodashvarga
                  divisional charts, planetary table, and Vimshottari Dasha.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/kundli/result"
                className="btn-divine-gold inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs uppercase tracking-wider"
              >
                Generate Live Kundli Chart
              </Link>
              <Link
                href="/kundli"
                className="btn-celestial inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold"
              >
                Modify Birth Details
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
