import type { CalculatedBirthChart, VedicPlanetId } from "./types";

export interface KootaScore {
  name: string;
  sanskrit: string;
  boyValue: string;
  girlValue: string;
  score: number;
  maxScore: number;
  explanation: string;
}

export interface MatchingReport {
  boyChart: CalculatedBirthChart;
  girlChart: CalculatedBirthChart;
  kootas: KootaScore[];
  totalScore: number;
  maxTotal: 36;
  compatibilityBand: string;
  traditionalSummary: string;
  mangalComparison: {
    boyManglik: boolean;
    boyMarsHouse: number;
    girlManglik: boolean;
    girlMarsHouse: number;
    note: string;
  };
  moonCompatibility: string;
  nakshatraCompatibility: string;
  disclaimer: string;
}

// 1. VARNA (by Moon sign index 0..11) — 4: Brahmin, 3: Kshatriya, 2: Vaishya, 1: Shudra
const SIGN_VARNA_RANK: number[] = [3, 2, 1, 4, 3, 2, 1, 4, 3, 2, 1, 4];
const VARNA_LABEL: Record<number, string> = {
  4: "Brahmin",
  3: "Kshatriya",
  2: "Vaishya",
  1: "Shudra",
};

// 2. VASHYA (by Moon sign index 0..11)
type VashyaGroup = "Chatushpada" | "Manava" | "Jalachara" | "Vanachara" | "Keeta";
const SIGN_VASHYA: VashyaGroup[] = [
  "Chatushpada", // Aries
  "Chatushpada", // Taurus
  "Manava",      // Gemini
  "Jalachara",   // Cancer
  "Vanachara",   // Leo
  "Manava",      // Virgo
  "Manava",      // Libra
  "Keeta",       // Scorpio
  "Manava",      // Sagittarius (simplified dominant half)
  "Chatushpada", // Capricorn (simplified dominant half)
  "Manava",      // Aquarius
  "Jalachara",   // Pisces
];

function scoreVashya(b: VashyaGroup, g: VashyaGroup): number {
  if (b === g) return 2;
  const pair = [b, g].sort().join("-");
  if (pair === "Chatushpada-Manava") return 1;
  if (pair === "Jalachara-Manava") return 0.5;
  if (pair === "Keeta-Manava") return 0.5;
  if (pair === "Chatushpada-Jalachara") return 1;
  if (pair === "Keeta-Vanachara") return 0;
  return 0.5;
}

// 4. YONI (27 Nakshatras 0..26 -> 14 animal types)
const NAKSHATRA_YONI: string[] = [
  "Horse",    // 0 Ashwini
  "Elephant", // 1 Bharani
  "Sheep",    // 2 Krittika
  "Serpent",  // 3 Rohini
  "Serpent",  // 4 Mrigashira
  "Dog",      // 5 Ardra
  "Cat",      // 6 Punarvasu
  "Sheep",    // 7 Pushya
  "Cat",      // 8 Ashlesha
  "Rat",      // 9 Magha
  "Rat",      // 10 Purva Phalguni
  "Cow",      // 11 Uttara Phalguni
  "Buffalo",  // 12 Hasta
  "Tiger",    // 13 Chitra
  "Buffalo",  // 14 Swati
  "Tiger",    // 15 Vishakha
  "Hare",     // 16 Anuradha
  "Hare",     // 17 Jyeshtha
  "Dog",      // 18 Mula
  "Monkey",   // 19 Purva Ashadha
  "Mongoose", // 20 Uttara Ashadha
  "Monkey",   // 21 Shravana
  "Lion",     // 22 Dhanishta
  "Horse",    // 23 Shatabhisha
  "Lion",     // 24 Purva Bhadrapada
  "Cow",      // 25 Uttara Bhadrapada
  "Elephant", // 26 Revati
];

const YONI_ENEMIES: Array<[string, string]> = [
  ["Horse", "Buffalo"],
  ["Elephant", "Lion"],
  ["Sheep", "Monkey"],
  ["Serpent", "Mongoose"],
  ["Dog", "Hare"],
  ["Cat", "Rat"],
  ["Cow", "Tiger"],
];

function scoreYoni(y1: string, y2: string): number {
  if (y1 === y2) return 4;
  const isEnemy = YONI_ENEMIES.some(
    ([a, b]) => (a === y1 && b === y2) || (a === y2 && b === y1)
  );
  if (isEnemy) return 0;
  return 2; // standard neutral baseline for non-identical, non-enemy pairs
}

// 5. GRAHA MAITRI (classical sign lord friendships)
const SIGN_LORDS: VedicPlanetId[] = [
  "mangala", "shukra", "budha", "chandra", "surya", "budha",
  "shukra", "mangala", "guru", "shani", "shani", "guru",
];

type Relation = "F" | "N" | "E"; // Friend, Neutral, Enemy
const PLANET_FRIENDSHIP: Record<string, Partial<Record<string, Relation>>> = {
  surya:   { chandra: "F", mangala: "F", guru: "F", budha: "N", shukra: "E", shani: "E" },
  chandra: { surya: "F", budha: "F", mangala: "N", guru: "N", shukra: "N", shani: "N" },
  mangala: { surya: "F", chandra: "F", guru: "F", shukra: "N", shani: "N", budha: "E" },
  budha:   { surya: "F", shukra: "F", mangala: "N", guru: "N", shani: "N", chandra: "E" },
  guru:    { surya: "F", chandra: "F", mangala: "F", shani: "N", budha: "E", shukra: "E" },
  shukra:  { budha: "F", shani: "F", mangala: "N", guru: "N", surya: "E", chandra: "E" },
  shani:   { budha: "F", shukra: "F", guru: "N", surya: "E", chandra: "E", mangala: "E" },
};

function scoreGrahaMaitri(l1: VedicPlanetId, l2: VedicPlanetId): number {
  if (l1 === l2) return 5;
  const r1 = PLANET_FRIENDSHIP[l1]?.[l2] ?? "N";
  const r2 = PLANET_FRIENDSHIP[l2]?.[l1] ?? "N";
  if (r1 === "F" && r2 === "F") return 5;
  if ((r1 === "F" && r2 === "N") || (r1 === "N" && r2 === "F")) return 4;
  if (r1 === "N" && r2 === "N") return 3;
  if ((r1 === "F" && r2 === "E") || (r1 === "E" && r2 === "F")) return 1;
  if ((r1 === "N" && r2 === "E") || (r1 === "E" && r2 === "N")) return 0.5;
  return 0;
}

// 6. GANA (27 Nakshatras -> Deva, Manushya, Rakshasa)
type GanaType = "Deva" | "Manushya" | "Rakshasa";
const NAKSHATRA_GANA: GanaType[] = [
  "Deva", "Manushya", "Rakshasa", "Manushya", "Deva", "Manushya",
  "Deva", "Deva", "Rakshasa", "Rakshasa", "Manushya", "Manushya",
  "Deva", "Rakshasa", "Deva", "Rakshasa", "Deva", "Rakshasa",
  "Rakshasa", "Manushya", "Manushya", "Deva", "Rakshasa", "Rakshasa",
  "Manushya", "Manushya", "Deva",
];

function scoreGana(b: GanaType, g: GanaType): number {
  if (b === g) return 6;
  if ((b === "Deva" && g === "Manushya") || (b === "Manushya" && g === "Deva")) return 5;
  if (b === "Rakshasa" && g === "Deva") return 1;
  if (b === "Deva" && g === "Rakshasa") return 0;
  return 0; // Manushya + Rakshasa
}

// 8. NADI (27 Nakshatras -> Adi, Madhya, Antya)
type NadiType = "Adi" | "Madhya" | "Antya";
const NAKSHATRA_NADI: NadiType[] = [
  "Adi", "Madhya", "Antya", "Antya", "Madhya", "Adi",
  "Adi", "Madhya", "Antya", "Antya", "Madhya", "Adi",
  "Adi", "Madhya", "Antya", "Antya", "Madhya", "Adi",
  "Adi", "Madhya", "Antya", "Antya", "Madhya", "Adi",
  "Adi", "Madhya", "Antya",
];

export function calculateAshtakoota(
  boyChart: CalculatedBirthChart,
  girlChart: CalculatedBirthChart
): MatchingReport {
  const bSign = boyChart.moonRashi.signIndex;
  const gSign = girlChart.moonRashi.signIndex;
  const bNak = boyChart.janmaNakshatra.index;
  const gNak = girlChart.janmaNakshatra.index;

  // 1. Varna (Max 1)
  const bVarnaRank = SIGN_VARNA_RANK[bSign];
  const gVarnaRank = SIGN_VARNA_RANK[gSign];
  const varnaScore = bVarnaRank >= gVarnaRank ? 1 : 0;

  // 2. Vashya (Max 2)
  const bVashya = SIGN_VASHYA[bSign];
  const gVashya = SIGN_VASHYA[gSign];
  const vashyaScore = scoreVashya(bVashya, gVashya);

  // 3. Tara (Max 3)
  const gToB = ((bNak - gNak + 27) % 27) + 1;
  const bToG = ((gNak - bNak + 27) % 27) + 1;
  const isGoodTara = (count: number) => ![3, 5, 7].includes(count % 9);
  const taraScore = (isGoodTara(gToB) ? 1.5 : 0) + (isGoodTara(bToG) ? 1.5 : 0);

  // 4. Yoni (Max 4)
  const bYoni = NAKSHATRA_YONI[bNak];
  const gYoni = NAKSHATRA_YONI[gNak];
  const yoniScore = scoreYoni(bYoni, gYoni);

  // 5. Graha Maitri (Max 5)
  const bLord = SIGN_LORDS[bSign];
  const gLord = SIGN_LORDS[gSign];
  const maitriScore = scoreGrahaMaitri(bLord, gLord);

  // 6. Gana (Max 6)
  const bGana = NAKSHATRA_GANA[bNak];
  const gGana = NAKSHATRA_GANA[gNak];
  const ganaScore = scoreGana(bGana, gGana);

  // 7. Bhakoot (Max 7)
  const signDist = ((bSign - gSign + 12) % 12) + 1;
  const inauspiciousBhakoot = [2, 5, 6, 8, 9, 12].includes(signDist);
  const bhakootScore = inauspiciousBhakoot ? 0 : 7;

  // 8. Nadi (Max 8)
  const bNadi = NAKSHATRA_NADI[bNak];
  const gNadi = NAKSHATRA_NADI[gNak];
  const nadiScore = bNadi !== gNadi ? 8 : 0;

  const kootas: KootaScore[] = [
    {
      name: "Varna",
      sanskrit: "वर्ण",
      boyValue: VARNA_LABEL[bVarnaRank],
      girlValue: VARNA_LABEL[gVarnaRank],
      score: varnaScore,
      maxScore: 1,
      explanation: "Reflects traditional spiritual temperament and mutual respect.",
    },
    {
      name: "Vashya",
      sanskrit: "वश्य",
      boyValue: bVashya,
      girlValue: gVashya,
      score: vashyaScore,
      maxScore: 2,
      explanation: "Traditional indicator of mutual comfort and natural rapport.",
    },
    {
      name: "Tara",
      sanskrit: "तारा",
      boyValue: `${boyChart.janmaNakshatra.name} (${gToB % 9 || 9})`,
      girlValue: `${girlChart.janmaNakshatra.name} (${bToG % 9 || 9})`,
      score: taraScore,
      maxScore: 3,
      explanation: "Counts birth star harmony across both directions of the lunar cycle.",
    },
    {
      name: "Yoni",
      sanskrit: "योनि",
      boyValue: bYoni,
      girlValue: gYoni,
      score: yoniScore,
      maxScore: 4,
      explanation: "Symbolic compatibility of instinctive warmth and closeness.",
    },
    {
      name: "Graha Maitri",
      sanskrit: "ग्रह मैत्री",
      boyValue: bLord.toUpperCase(),
      girlValue: gLord.toUpperCase(),
      score: maitriScore,
      maxScore: 5,
      explanation: "Classical planetary friendship between both Moon sign rulers.",
    },
    {
      name: "Gana",
      sanskrit: "गण",
      boyValue: bGana,
      girlValue: gGana,
      score: ganaScore,
      maxScore: 6,
      explanation: "Reflects alignment of emotional temperament and worldview.",
    },
    {
      name: "Bhakoot",
      sanskrit: "भकूट",
      boyValue: boyChart.moonRashi.sanskritName,
      girlValue: girlChart.moonRashi.sanskritName,
      score: bhakootScore,
      maxScore: 7,
      explanation: "Evaluates the relative Moon sign axis (relative position: " + signDist + ").",
    },
    {
      name: "Nadi",
      sanskrit: "नाड़ी",
      boyValue: bNadi,
      girlValue: gNadi,
      score: nadiScore,
      maxScore: 8,
      explanation: "Traditional energetic polarity; different Nadis score full points.",
    },
  ];

  const totalScore = Number(
    kootas.reduce((sum, k) => sum + k.score, 0).toFixed(1)
  );

  let compatibilityBand = "Moderate / Review Carefully";
  let traditionalSummary =
    "A traditional score below 18 suggests discussing both charts holistically with a qualified scholar, considering overall dignity and personal understanding.";

  if (totalScore >= 28) {
    compatibilityBand = "High Traditional Harmony";
    traditionalSummary =
      "This Ashtakoota score reflects strong traditional alignment across multiple pillars. Real relationships also thrive on communication, respect, and shared values.";
  } else if (totalScore >= 18) {
    compatibilityBand = "Favorable Traditional Match";
    traditionalSummary =
      "In classical convention, 18 or more Gunas is generally viewed as a favorable baseline for matching alongside holistic chart review.";
  }

  // Mangal Dosha comparison
  const mangalHouses = [1, 2, 4, 7, 8, 12];
  const boyMarsHouse = boyChart.planets.find((p) => p.id === "mangala")!.house;
  const girlMarsHouse = girlChart.planets.find((p) => p.id === "mangala")!.house;
  const boyManglik = mangalHouses.includes(boyMarsHouse);
  const girlManglik = mangalHouses.includes(girlMarsHouse);

  const mangalNote =
    boyManglik === girlManglik
      ? boyManglik
        ? "Both charts show Mars in a traditional Manglik house; classical texts commonly treat this as balanced."
        : "Neither chart places Mars in the traditional Manglik houses (1, 2, 4, 7, 8, 12)."
      : "One chart shows Mars in a traditional Manglik house while the other does not. Traditional practice checks classical cancellation rules before drawing conclusions.";

  return {
    boyChart,
    girlChart,
    kootas,
    totalScore,
    maxTotal: 36,
    compatibilityBand,
    traditionalSummary,
    mangalComparison: {
      boyManglik,
      boyMarsHouse,
      girlManglik,
      girlMarsHouse,
      note: mangalNote,
    },
    moonCompatibility: `${boyChart.moonRashi.sanskritName} (${boyChart.moonRashi.signName}) & ${girlChart.moonRashi.sanskritName} (${girlChart.moonRashi.signName}) — relative sign axis ${signDist}.`,
    nakshatraCompatibility: `${boyChart.janmaNakshatra.name} (Pada ${boyChart.janmaNakshatra.pada}) & ${girlChart.janmaNakshatra.name} (Pada ${girlChart.janmaNakshatra.pada}).`,
    disclaimer:
      "Ashtakoota Guna Milan and Mangal Dosha are traditional belief-based frameworks — not deterministic predictions of marriage happiness or outcomes.",
  };
}
