import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageContext";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import QuickGuidanceWidget from "@/components/QuickGuidanceWidget";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://astroveda.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AstroVeda – Divine Cosmic Vedic Astrology, Free Kundli & Navgraha",
    template: "%s",
  },
  description:
    "Discover the divine wisdom of Vedic astrology with AstroVeda. Generate real Janam Kundli, Ashtakoota Kundli Matching, live Panchang, Navgraha guides, and daily horoscopes.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "AstroVeda",
    title: "AstroVeda – Divine Cosmic Vedic Astrology",
    description:
      "Real sidereal Lahiri Janam Kundli, 36-point Kundli Matching, live Panchang, Navgraha Cosmic Universe, and Zodiac horoscopes.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "AstroVeda – Divine Cosmic Vedic Astrology",
    description:
      "Explore your real Janam Kundli, Kundli Matching, Panchang, and the nine Navgrahas.",
  },
  keywords: [
    "Vedic Astrology",
    "AstroVeda",
    "Free Kundli",
    "Janam Kundli",
    "Kundli Matching",
    "Panchang",
    "Navgraha",
    "Horoscope",
    "Zodiac Signs",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${plusJakarta.variable} ${notoDevanagari.variable} dark`}
    >
      <body className="min-h-screen bg-[#FAF5EE] text-[#1E1338] antialiased selection:bg-[#B68A39]/25 selection:text-[#1E1338]">
        <LanguageProvider>
          {children}
          <CookieConsentBanner />
          <QuickGuidanceWidget />
        </LanguageProvider>
      </body>
    </html>
  );
}
