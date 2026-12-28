import type { Metadata } from "next";
import { ShieldCheck, Sparkles } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import BirthDetailsForm from "@/components/BirthDetailsForm";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Free Janam Kundli Form | AstroVeda",
  description:
    "Enter your date, exact time, and birthplace coordinates using AstroVeda's local city dataset to prepare your Vedic Janam Kundli.",
};

export default function KundliFormPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/35 bg-[#101535]/75 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C76A]">
            <Sparkles className="h-3.5 w-3.5" />
            Free Janam Kundli
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-5xl">
            Prepare Your <span className="text-gold-gradient">Birth Chart</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B9B4D5] sm:text-base">
            Provide your accurate birth date, time, and birthplace. Search from
            our built-in city dataset or enter manual coordinates with full
            timezone control.
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#48D9E8]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Data stays strictly inside your local browser session.
          </p>
        </div>

        <BirthDetailsForm />
      </main>

      <Footer />
    </div>
  );
}
