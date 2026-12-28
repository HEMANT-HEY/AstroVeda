"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

const COOKIE_KEY = "astroveda:cookie-consent";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const decide = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and Privacy Preferences"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-[#DFCEB2] bg-[#FFFDF9]/98 p-4 shadow-[0_18px_48px_rgba(36,22,69,0.16)] backdrop-blur-md print:hidden"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4ECE0] text-[#9E7326]">
            <ShieldCheck className="h-4.5 w-4.5" />
          </span>
          <div className="text-xs leading-relaxed text-[#4A4158]">
            <p className="font-semibold text-[#1E1338]">
              Cookie & Privacy Preferences
            </p>
            <p className="mt-0.5">
              Essential storage keeps your birth details local. No non-essential
              advertising cookies are active without consent.{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-[#241645] underline"
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>

        <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="flex-1 rounded-full border border-[#D9C7AB] bg-white px-4 py-2 text-xs font-semibold text-[#241645] transition hover:bg-[#F5EDE1] sm:flex-none"
          >
            Reject non-essential
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="flex-1 rounded-full bg-[#241645] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#352163] sm:flex-none"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
