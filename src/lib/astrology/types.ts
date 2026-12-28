import type { BirthDetails } from "@/types/birthDetails";

export type AyanamsaSystem = "lahiri" | "raman" | "kp";
export type ZodiacMode = "sidereal" | "tropical";
export type HouseSystem = "whole-sign" | "equal";

export interface CalculationConfig {
  zodiacMode: ZodiacMode;
  ayanamsaSystem: AyanamsaSystem;
  houseSystem: HouseSystem;
  nodeType: "mean";
}

export const DEFAULT_CALCULATION_CONFIG: CalculationConfig = {
  zodiacMode: "sidereal",
  ayanamsaSystem: "lahiri",
  houseSystem: "whole-sign",
  nodeType: "mean",
};

export type VedicPlanetId =
  | "surya"
  | "chandra"
  | "mangala"
  | "budha"
  | "guru"
  | "shukra"
  | "shani"
  | "rahu"
  | "ketu";

export interface ZodiacPlacement {
  signIndex: number; // 0 = Aries (Mesha) ... 11 = Pisces (Meena)
  signName: string; // English name
  sanskritName: string; // Sanskrit name
  hindiName: string;
  degreeInSign: number; // 0..30
  formattedDegree: string; // e.g. 14° 22' 08"
}

export interface NakshatraInfo {
  index: number; // 0..26
  name: string;
  lord: VedicPlanetId;
  lordLabel: string;
  pada: 1 | 2 | 3 | 4;
  progressFraction: number; // 0..1 progress through this Nakshatra
}

export interface PlanetPosition {
  id: VedicPlanetId;
  name: string;
  sanskrit: string;
  longitude: number; // 0..360 sidereal (or tropical per config)
  tropicalLongitude: number; // 0..360
  dailyMotionDeg: number; // negative => retrograde
  isRetrograde: boolean;
  sign: ZodiacPlacement;
  house: number; // 1..12
  nakshatra: NakshatraInfo;
}

export interface AscendantInfo {
  longitude: number; // 0..360 sidereal (or tropical per config)
  tropicalLongitude: number;
  sign: ZodiacPlacement;
  nakshatra: NakshatraInfo;
  localSiderealTimeHours: number;
  obliquityDeg: number;
}

export interface AntardashaPeriod {
  lord: VedicPlanetId;
  lordLabel: string;
  startDate: string; // ISO date YYYY-MM-DD
  endDate: string;
  years: number;
}

export interface DashaPeriod {
  lord: VedicPlanetId;
  lordLabel: string;
  startDate: string; // ISO date YYYY-MM-DD
  endDate: string;
  durationYears: number;
  isBirthBalance: boolean;
  antardashas: AntardashaPeriod[];
}

export interface CalculatedBirthChart {
  engine: {
    name: string;
    license: string;
    precisionNote: string;
  };
  birthDetails: BirthDetails;
  utcTimestamp: string;
  julianDayUT: number;
  config: CalculationConfig;
  ayanamsaDeg: number;
  ayanamsaFormatted: string;
  ascendant: AscendantInfo;
  planets: PlanetPosition[];
  moonRashi: ZodiacPlacement;
  janmaNakshatra: NakshatraInfo;
  dashas: DashaPeriod[];
  calculatedAt: string;
}
