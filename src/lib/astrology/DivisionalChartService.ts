import { ZODIAC_DATA } from "./NakshatraService";
import type { AscendantInfo, PlanetPosition, VedicPlanetId } from "./types";

export type VargaCode =
  | "D1"
  | "D2"
  | "D3"
  | "D4"
  | "D7"
  | "D9"
  | "D10"
  | "D12"
  | "D16"
  | "D20"
  | "D24"
  | "D27"
  | "D30"
  | "D40"
  | "D45"
  | "D60";

export interface VargaMeta {
  code: VargaCode;
  name: string;
  sanskrit: string;
  focus: string;
}

export const SHODASHVARGA_LIST: VargaMeta[] = [
  { code: "D1", name: "Rashi (Lagna)", sanskrit: "राशि", focus: "Overall life & physical body" },
  { code: "D2", name: "Hora", sanskrit: "होरा", focus: "Wealth & resources" },
  { code: "D3", name: "Drekkana", sanskrit: "द्रेक्काण", focus: "Siblings, courage & effort" },
  { code: "D4", name: "Chaturthamsa", sanskrit: "चतुर्थांश", focus: "Home, property & fortune" },
  { code: "D7", name: "Saptamsa", sanskrit: "सप्तांश", focus: "Children & creative legacy" },
  { code: "D9", name: "Navamsa", sanskrit: "नवांश", focus: "Marriage, dharma & inner strength" },
  { code: "D10", name: "Dashamsa", sanskrit: "दशांश", focus: "Career, status & karma" },
  { code: "D12", name: "Dwadashamsa", sanskrit: "द्वादशांश", focus: "Parents & ancestry" },
  { code: "D16", name: "Shodashamsa", sanskrit: "षोडशांश", focus: "Comforts, vehicles & joy" },
  { code: "D20", name: "Vimshamsa", sanskrit: "विंशांश", focus: "Spiritual practice & upasana" },
  { code: "D24", name: "Chaturvimshamsa", sanskrit: "चतुर्विंशांश", focus: "Education & higher learning" },
  { code: "D27", name: "Saptavimshamsa", sanskrit: "सप्तविंशांश", focus: "Strength & vitality" },
  { code: "D30", name: "Trimshamsa", sanskrit: "त्रिंशांश", focus: "Challenges & resilience" },
  { code: "D40", name: "Khavedamsa", sanskrit: "खवेदांश", focus: "Maternal lineage & auspiciousness" },
  { code: "D45", name: "Akshavedamsa", sanskrit: "अक्षवेदांश", focus: "Paternal lineage & character" },
  { code: "D60", name: "Shashtiamsa", sanskrit: "षष्ट्यांश", focus: "Subtle past karma & fine synthesis" },
];

export const PLANET_SHORT: Record<VedicPlanetId | "lagna", string> = {
  lagna: "As",
  surya: "Su",
  chandra: "Mo",
  mangala: "Ma",
  budha: "Me",
  guru: "Ju",
  shukra: "Ve",
  shani: "Sa",
  rahu: "Ra",
  ketu: "Ke",
};

/**
 * Compute classical Parashari varga sign index (0=Aries ... 11=Pisces)
 * for any sidereal longitude [0, 360).
 */
export function getVargaSignIndex(longitude: number, code: VargaCode): number {
  const lon = ((longitude % 360) + 360) % 360;
  const sign = Math.floor(lon / 30); // 0..11
  const deg = lon - sign * 30; // 0..30
  const isOddSign = sign % 2 === 0; // Aries (0), Gemini (2), ... are odd signs in Jyotish

  switch (code) {
    case "D1":
      return sign;

    case "D2": {
      // Parashari Hora: Odd sign 0-15 Sun (Leo=4), 15-30 Moon (Cancer=3); Even sign reversed
      const firstHalf = deg < 15;
      if (isOddSign) return firstHalf ? 4 : 3;
      return firstHalf ? 3 : 4;
    }

    case "D3": {
      const part = Math.floor(deg / 10); // 0,1,2
      return (sign + part * 4) % 12;
    }

    case "D4": {
      const part = Math.floor(deg / 7.5); // 0..3
      return (sign + part * 3) % 12;
    }

    case "D7": {
      const part = Math.floor(deg / (30 / 7)); // 0..6
      const start = isOddSign ? sign : (sign + 6) % 12;
      return (start + part) % 12;
    }

    case "D9": {
      // Navamsa: Movable -> same, Fixed -> 9th, Dual -> 5th
      const part = Math.floor(deg / (30 / 9)); // 0..8
      const mod = sign % 3;
      const start = mod === 0 ? sign : mod === 1 ? (sign + 8) % 12 : (sign + 4) % 12;
      return (start + part) % 12;
    }

    case "D10": {
      const part = Math.floor(deg / 3); // 0..9
      const start = isOddSign ? sign : (sign + 8) % 12;
      return (start + part) % 12;
    }

    case "D12": {
      const part = Math.floor(deg / 2.5); // 0..11
      return (sign + part) % 12;
    }

    case "D16": {
      const part = Math.floor(deg / (30 / 16));
      const mod = sign % 3;
      const start = mod === 0 ? 0 : mod === 1 ? 4 : 8; // Aries, Leo, Sagittarius
      return (start + part) % 12;
    }

    case "D20": {
      const part = Math.floor(deg / 1.5);
      const mod = sign % 3;
      const start = mod === 0 ? 0 : mod === 1 ? 8 : 4; // Aries, Sagittarius, Leo
      return (start + part) % 12;
    }

    case "D24": {
      const part = Math.floor(deg / (30 / 24));
      const start = isOddSign ? 4 : 3; // Leo for odd, Cancer for even
      return (start + part) % 12;
    }

    case "D27": {
      const part = Math.floor(deg / (30 / 27));
      const elementStart = [0, 3, 6, 9][sign % 4]; // Fire=Aries, Earth=Cancer, Air=Libra, Water=Capricorn
      return (elementStart + part) % 12;
    }

    case "D30": {
      // Parashari Trimshamsa unequal divisions
      if (isOddSign) {
        if (deg < 5) return 0; // Mars / Aries
        if (deg < 10) return 10; // Saturn / Aquarius
        if (deg < 18) return 8; // Jupiter / Sagittarius
        if (deg < 25) return 2; // Mercury / Gemini
        return 6; // Venus / Libra
      } else {
        if (deg < 5) return 1; // Venus / Taurus
        if (deg < 12) return 5; // Mercury / Virgo
        if (deg < 20) return 11; // Jupiter / Pisces
        if (deg < 25) return 9; // Saturn / Capricorn
        return 7; // Mars / Scorpio
      }
    }

    case "D40": {
      const part = Math.floor(deg / (30 / 40));
      const start = isOddSign ? 0 : 6; // Aries for odd, Libra for even
      return (start + part) % 12;
    }

    case "D45": {
      const part = Math.floor(deg / (30 / 45));
      const mod = sign % 3;
      const start = mod === 0 ? 0 : mod === 1 ? 4 : 8; // Aries, Leo, Sagittarius
      return (start + part) % 12;
    }

    case "D60": {
      const part = Math.floor(deg / 0.5);
      return (sign + part) % 12;
    }
  }
}

export interface ChartOccupant {
  id: VedicPlanetId | "lagna";
  label: string;
  isRetrograde?: boolean;
  signIndex: number;
  house: number; // 1..12 relative to chart's ascendant sign
}

export interface DivisionalChartData {
  code: VargaCode | "MOON";
  title: string;
  subtitle: string;
  ascSignIndex: number;
  ascSignName: string;
  occupants: ChartOccupant[];
}

export function buildDivisionalChart(
  code: VargaCode,
  ascendant: AscendantInfo,
  planets: PlanetPosition[]
): DivisionalChartData {
  const meta = SHODASHVARGA_LIST.find((m) => m.code === code)!;
  const ascSignIndex = getVargaSignIndex(ascendant.longitude, code);

  const occupants: ChartOccupant[] = [
    {
      id: "lagna",
      label: PLANET_SHORT.lagna,
      signIndex: ascSignIndex,
      house: 1,
    },
    ...planets.map((p) => {
      const signIndex = getVargaSignIndex(p.longitude, code);
      const house = ((signIndex - ascSignIndex + 12) % 12) + 1;
      return {
        id: p.id,
        label: PLANET_SHORT[p.id],
        isRetrograde: p.isRetrograde,
        signIndex,
        house,
      };
    }),
  ];

  return {
    code,
    title: `${meta.code} – ${meta.name}`,
    subtitle: meta.focus,
    ascSignIndex,
    ascSignName: `${ZODIAC_DATA[ascSignIndex].sanskrit} (${ZODIAC_DATA[ascSignIndex].english})`,
    occupants,
  };
}

export function buildMoonChart(planets: PlanetPosition[]): DivisionalChartData {
  const moon = planets.find((p) => p.id === "chandra")!;
  const ascSignIndex = moon.sign.signIndex;

  const occupants: ChartOccupant[] = planets.map((p) => {
    const signIndex = p.sign.signIndex;
    const house = ((signIndex - ascSignIndex + 12) % 12) + 1;
    return {
      id: p.id,
      label: PLANET_SHORT[p.id],
      isRetrograde: p.isRetrograde,
      signIndex,
      house,
    };
  });

  return {
    code: "MOON",
    title: "Chandra (Moon) Chart",
    subtitle: "Lunar perspective for emotional rhythms, mind, and transit timing",
    ascSignIndex,
    ascSignName: `${ZODIAC_DATA[ascSignIndex].sanskrit} (${ZODIAC_DATA[ascSignIndex].english})`,
    occupants,
  };
}
