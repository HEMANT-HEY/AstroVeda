import { formatDMS, normalizeDeg } from "./AyanamsaService";
import type { NakshatraInfo, VedicPlanetId, ZodiacPlacement } from "./types";

export const ZODIAC_DATA: Array<{
  english: string;
  sanskrit: string;
  hindi: string;
}> = [
  { english: "Aries", sanskrit: "Mesha", hindi: "मेष" },
  { english: "Taurus", sanskrit: "Vrishabha", hindi: "वृषभ" },
  { english: "Gemini", sanskrit: "Mithuna", hindi: "मिथुन" },
  { english: "Cancer", sanskrit: "Karka", hindi: "कर्क" },
  { english: "Leo", sanskrit: "Simha", hindi: "सिंह" },
  { english: "Virgo", sanskrit: "Kanya", hindi: "कन्या" },
  { english: "Libra", sanskrit: "Tula", hindi: "तुला" },
  { english: "Scorpio", sanskrit: "Vrishchika", hindi: "वृश्चिक" },
  { english: "Sagittarius", sanskrit: "Dhanu", hindi: "धनु" },
  { english: "Capricorn", sanskrit: "Makara", hindi: "मकर" },
  { english: "Aquarius", sanskrit: "Kumbha", hindi: "कुम्भ" },
  { english: "Pisces", sanskrit: "Meena", hindi: "मीन" },
];

export const NAKSHATRA_LIST: Array<{
  name: string;
  lord: VedicPlanetId;
  lordLabel: string;
}> = [
  { name: "Ashwini", lord: "ketu", lordLabel: "Ketu" },
  { name: "Bharani", lord: "shukra", lordLabel: "Shukra (Venus)" },
  { name: "Krittika", lord: "surya", lordLabel: "Surya (Sun)" },
  { name: "Rohini", lord: "chandra", lordLabel: "Chandra (Moon)" },
  { name: "Mrigashira", lord: "mangala", lordLabel: "Mangala (Mars)" },
  { name: "Ardra", lord: "rahu", lordLabel: "Rahu" },
  { name: "Punarvasu", lord: "guru", lordLabel: "Guru (Jupiter)" },
  { name: "Pushya", lord: "shani", lordLabel: "Shani (Saturn)" },
  { name: "Ashlesha", lord: "budha", lordLabel: "Budha (Mercury)" },
  { name: "Magha", lord: "ketu", lordLabel: "Ketu" },
  { name: "Purva Phalguni", lord: "shukra", lordLabel: "Shukra (Venus)" },
  { name: "Uttara Phalguni", lord: "surya", lordLabel: "Surya (Sun)" },
  { name: "Hasta", lord: "chandra", lordLabel: "Chandra (Moon)" },
  { name: "Chitra", lord: "mangala", lordLabel: "Mangala (Mars)" },
  { name: "Swati", lord: "rahu", lordLabel: "Rahu" },
  { name: "Vishakha", lord: "guru", lordLabel: "Guru (Jupiter)" },
  { name: "Anuradha", lord: "shani", lordLabel: "Shani (Saturn)" },
  { name: "Jyeshtha", lord: "budha", lordLabel: "Budha (Mercury)" },
  { name: "Mula", lord: "ketu", lordLabel: "Ketu" },
  { name: "Purva Ashadha", lord: "shukra", lordLabel: "Shukra (Venus)" },
  { name: "Uttara Ashadha", lord: "surya", lordLabel: "Surya (Sun)" },
  { name: "Shravana", lord: "chandra", lordLabel: "Chandra (Moon)" },
  { name: "Dhanishta", lord: "mangala", lordLabel: "Mangala (Mars)" },
  { name: "Shatabhisha", lord: "rahu", lordLabel: "Rahu" },
  { name: "Purva Bhadrapada", lord: "guru", lordLabel: "Guru (Jupiter)" },
  { name: "Uttara Bhadrapada", lord: "shani", lordLabel: "Shani (Saturn)" },
  { name: "Revati", lord: "budha", lordLabel: "Budha (Mercury)" },
];

const NAKSHATRA_SPAN_DEG = 360 / 27; // 13°20' = 13.333333°

/**
 * NakshatraService
 * Resolves Zodiac sign, degree inside sign, Nakshatra (27), lord, and Pada (1–4).
 */
export class NakshatraService {
  getZodiacPlacement(longitude: number): ZodiacPlacement {
    const lon = normalizeDeg(longitude);
    const signIndex = Math.floor(lon / 30) % 12;
    const degreeInSign = lon - signIndex * 30;
    const meta = ZODIAC_DATA[signIndex];

    return {
      signIndex,
      signName: meta.english,
      sanskritName: meta.sanskrit,
      hindiName: meta.hindi,
      degreeInSign,
      formattedDegree: formatDMS(degreeInSign),
    };
  }

  getNakshatra(longitude: number): NakshatraInfo {
    const lon = normalizeDeg(longitude);
    const rawIdx = lon / NAKSHATRA_SPAN_DEG;
    const index = Math.floor(rawIdx) % 27;
    const progressFraction = rawIdx - Math.floor(rawIdx);
    const pada = (Math.floor(progressFraction * 4) + 1) as 1 | 2 | 3 | 4;
    const meta = NAKSHATRA_LIST[index];

    return {
      index,
      name: meta.name,
      lord: meta.lord,
      lordLabel: meta.lordLabel,
      pada,
      progressFraction,
    };
  }
}

export const nakshatraService = new NakshatraService();
