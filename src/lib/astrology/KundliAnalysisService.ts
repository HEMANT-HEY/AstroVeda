import { ZODIAC_DATA } from "./NakshatraService";
import type { CalculatedBirthChart, PlanetPosition, VedicPlanetId } from "./types";

export interface BilingualText {
  en: string;
  hi: string;
}

export interface AnalysisSection {
  id: string;
  number: number;
  title: BilingualText;
  summary: BilingualText;
  factors: string[];
  tag?: "strength" | "caution" | "neutral";
}

export interface DetectedYoga {
  name: string;
  sanskrit: string;
  present: boolean;
  description: BilingualText;
  factors: string[];
}

export interface DetectedDosha {
  name: string;
  present: boolean;
  note: BilingualText;
  factors: string[];
}

export interface DignityEntry {
  planetId: VedicPlanetId;
  planetName: string;
  signName: string;
  status: "Exalted" | "Own Sign" | "Debilitated" | "Neutral";
}

export interface KundliAnalysisReport {
  dignities: DignityEntry[];
  yogas: DetectedYoga[];
  doshas: DetectedDosha[];
  sections: AnalysisSection[];
  disclaimer: BilingualText;
}

/**
 * Optional AI Explanation interface prepared for future integration.
 * No paid AI API is connected yet. Implementations MUST only interpret
 * verified calculated chart data — never invent coordinates or outcomes.
 */
export interface AIExplanationService {
  explainAnalysis(
    chart: CalculatedBirthChart,
    analysis: KundliAnalysisReport,
    language: "en" | "hi"
  ): Promise<{ status: "not-configured"; message: string }>;
}

const SIGN_LORDS: VedicPlanetId[] = [
  "mangala", // 0 Aries
  "shukra",  // 1 Taurus
  "budha",   // 2 Gemini
  "chandra", // 3 Cancer
  "surya",   // 4 Leo
  "budha",   // 5 Virgo
  "shukra",  // 6 Libra
  "mangala", // 7 Scorpio
  "guru",    // 8 Sagittarius
  "shani",   // 9 Capricorn
  "shani",   // 10 Aquarius
  "guru",    // 11 Pisces
];

const OWN_SIGNS: Partial<Record<VedicPlanetId, number[]>> = {
  surya: [4],
  chandra: [3],
  mangala: [0, 7],
  budha: [2, 5],
  guru: [8, 11],
  shukra: [1, 6],
  shani: [9, 10],
};

const EXALT_SIGN: Partial<Record<VedicPlanetId, number>> = {
  surya: 0,
  chandra: 1,
  mangala: 9,
  budha: 5,
  guru: 3,
  shukra: 11,
  shani: 6,
};

const DEBIL_SIGN: Partial<Record<VedicPlanetId, number>> = {
  surya: 6,
  chandra: 7,
  mangala: 3,
  budha: 11,
  guru: 9,
  shukra: 5,
  shani: 0,
};

function getPlanet(chart: CalculatedBirthChart, id: VedicPlanetId): PlanetPosition {
  return chart.planets.find((p) => p.id === id)!;
}

function getHouseSign(ascSignIndex: number, houseNumber: number): number {
  return (ascSignIndex + houseNumber - 1) % 12;
}

function getHouseLord(chart: CalculatedBirthChart, houseNumber: number): PlanetPosition {
  const signIdx = getHouseSign(chart.ascendant.sign.signIndex, houseNumber);
  return getPlanet(chart, SIGN_LORDS[signIdx]);
}

function getHouseOccupants(chart: CalculatedBirthChart, houseNumber: number): PlanetPosition[] {
  return chart.planets.filter((p) => p.house === houseNumber);
}

function fmtOccupants(planets: PlanetPosition[]): string {
  return planets.length > 0 ? planets.map((p) => p.name.split(" ")[0]).join(", ") : "None";
}

function isKendraFrom(baseSign: number, targetSign: number): boolean {
  const diff = (targetSign - baseSign + 12) % 12;
  return diff === 0 || diff === 3 || diff === 6 || diff === 9;
}

function getDignity(p: PlanetPosition): DignityEntry["status"] {
  if (EXALT_SIGN[p.id] === p.sign.signIndex) return "Exalted";
  if (OWN_SIGNS[p.id]?.includes(p.sign.signIndex)) return "Own Sign";
  if (DEBIL_SIGN[p.id] === p.sign.signIndex) return "Debilitated";
  return "Neutral";
}

function isBetweenArc(startDeg: number, endDeg: number, testDeg: number): boolean {
  const span = (endDeg - startDeg + 360) % 360;
  const dist = (testDeg - startDeg + 360) % 360;
  return dist > 0 && dist < span;
}

export function generateKundliAnalysis(chart: CalculatedBirthChart): KundliAnalysisReport {
  const sun = getPlanet(chart, "surya");
  const moon = getPlanet(chart, "chandra");
  const mars = getPlanet(chart, "mangala");
  const mercury = getPlanet(chart, "budha");
  const jupiter = getPlanet(chart, "guru");
  const venus = getPlanet(chart, "shukra");
  const saturn = getPlanet(chart, "shani");
  const rahu = getPlanet(chart, "rahu");
  const ketu = getPlanet(chart, "ketu");

  const dignities: DignityEntry[] = chart.planets.map((p) => ({
    planetId: p.id,
    planetName: p.name.split(" ")[0],
    signName: p.sign.sanskritName,
    status: getDignity(p),
  }));

  // --- YOGAS ---
  const gajaKesari = isKendraFrom(moon.sign.signIndex, jupiter.sign.signIndex);
  const budhaditya = sun.house === mercury.house;
  const chandraMangala = moon.house === mars.house;
  const mahapurushaChecks: Array<{ planet: PlanetPosition; name: string; sanskrit: string }> = [
    { planet: mars, name: "Ruchaka Mahapurusha Yoga", sanskrit: "रुचक योग" },
    { planet: mercury, name: "Bhadra Mahapurusha Yoga", sanskrit: "भद्र योग" },
    { planet: jupiter, name: "Hamsa Mahapurusha Yoga", sanskrit: "हंस योग" },
    { planet: venus, name: "Malavya Mahapurusha Yoga", sanskrit: "मालव्य योग" },
    { planet: saturn, name: "Shasha Mahapurusha Yoga", sanskrit: "शश योग" },
  ];

  const yogas: DetectedYoga[] = [
    {
      name: "Gaja Kesari Yoga",
      sanskrit: "गजकेसरी योग",
      present: gajaKesari,
      description: {
        en: gajaKesari
          ? "Traditionally associated with wisdom, thoughtful judgment, and steady social respect when supported by overall chart dignity."
          : "Jupiter is not in a Kendra (1st, 4th, 7th, or 10th) house from the Moon in this chart.",
        hi: gajaKesari
          ? "पारंपरिक ज्योतिष में यह योग विवेक, संतुलित सोच और सम्मान से जोड़ा जाता है।"
          : "इस कुंडली में गुरु चन्द्रमा से केंद्र (1, 4, 7, 10) में स्थित नहीं हैं।",
      },
      factors: [
        `Moon: ${moon.sign.sanskritName} (House ${moon.house})`,
        `Jupiter: ${jupiter.sign.sanskritName} (House ${jupiter.house})`,
      ],
    },
    {
      name: "Budhaditya Yoga",
      sanskrit: "बुधादित्य योग",
      present: budhaditya,
      description: {
        en: budhaditya
          ? "Sun and Mercury share a house, traditionally reflecting curiosity, analytical expression, and structured communication."
          : "Sun and Mercury occupy separate houses in this chart.",
        hi: budhaditya
          ? "सूर्य और बुध एक ही भाव में हैं, जो पारंपरिक रूप से विश्लेषण और संवाद क्षमता का संकेत माना जाता है।"
          : "इस कुंडली में सूर्य और बुध अलग-अलग भावों में हैं।",
      },
      factors: [
        `Sun: House ${sun.house} (${sun.sign.sanskritName})`,
        `Mercury: House ${mercury.house} (${mercury.sign.sanskritName})`,
      ],
    },
    {
      name: "Chandra-Mangala Yoga",
      sanskrit: "चन्द्र-मंगल योग",
      present: chandraMangala,
      description: {
        en: chandraMangala
          ? "Moon and Mars combine in the same house, traditionally symbolizing drive, initiative, and practical determination."
          : "Moon and Mars are placed in different houses.",
        hi: chandraMangala
          ? "चन्द्रमा और मंगल एक साथ हैं, जो पारंपरिक रूप से उत्साह और कर्मठता को दर्शाता है।"
          : "चन्द्रमा और मंगल अलग-अलग भावों में स्थित हैं।",
      },
      factors: [
        `Moon: House ${moon.house}`,
        `Mars: House ${mars.house}`,
      ],
    },
  ];

  for (const m of mahapurushaChecks) {
    const dignity = getDignity(m.planet);
    const inKendra = [1, 4, 7, 10].includes(m.planet.house);
    const present = inKendra && (dignity === "Own Sign" || dignity === "Exalted");
    if (present) {
      yogas.push({
        name: m.name,
        sanskrit: m.sanskrit,
        present: true,
        description: {
          en: `${m.planet.name.split(" ")[0]} is ${dignity} in Kendra House ${m.planet.house}, forming a classical Pancha Mahapurusha pattern reflecting its core constructive themes.`,
          hi: `${m.planet.sanskrit} केंद्र भाव ${m.planet.house} में ${dignity === "Exalted" ? "उच्च" : "स्वराशि"} होकर पंच महापुरुष योग बना रहे हैं।`,
        },
        factors: [
          `${m.planet.name}: ${m.planet.sign.sanskritName} (${dignity})`,
          `Placed in Kendra House ${m.planet.house}`,
        ],
      });
    }
  }

  // --- DOSHAS ---
  const mangalHouses = [1, 2, 4, 7, 8, 12];
  const isManglik = mangalHouses.includes(mars.house);

  const classicalPlanets = [sun, moon, mars, mercury, jupiter, venus, saturn];
  const allSideA = classicalPlanets.every((p) =>
    isBetweenArc(rahu.longitude, ketu.longitude, p.longitude)
  );
  const allSideB = classicalPlanets.every((p) =>
    isBetweenArc(ketu.longitude, rahu.longitude, p.longitude)
  );
  const isKaalSarp = allSideA || allSideB;

  const luminariesNearNodes =
    sun.house === rahu.house ||
    sun.house === ketu.house ||
    moon.house === rahu.house ||
    moon.house === ketu.house;

  const doshas: DetectedDosha[] = [
    {
      name: "Mangal Dosha (Kuja Dosha)",
      present: isManglik,
      note: {
        en: isManglik
          ? `Mars occupies House ${mars.house} from Lagna. Traditional astrology notes this for compatibility discussions, though classical texts list numerous cancellations and emphasize evaluating both charts as a whole.`
          : `Mars occupies House ${mars.house} from Lagna, outside the traditional Manglik houses (1, 2, 4, 7, 8, 12).`,
        hi: isManglik
          ? `मंगल लग्न से भाव ${mars.house} में हैं। पारंपरिक ज्योतिष में मिलान के समय इसे देखा जाता है, साथ ही कई परिहार (निरस्तीकरण) नियम भी माने जाते हैं।`
          : `मंगल लग्न से भाव ${mars.house} में हैं, जो पारंपरिक मांगलिक भावों से बाहर है।`,
      },
      factors: [`Mars: House ${mars.house} (${mars.sign.sanskritName} ${mars.sign.formattedDegree})`],
    },
    {
      name: "Kaal Sarp Pattern",
      present: isKaalSarp,
      note: {
        en: isKaalSarp
          ? "All seven classical planets fall on one side of the Rahu–Ketu nodal axis. Traditional commentators interpret this symbolically as intense focus or karmic swings rather than a fixed destiny."
          : "Classical planets are distributed across both sides of the Rahu–Ketu axis.",
        hi: isKaalSarp
          ? "सभी सात पारंपरिक ग्रह राहु-केतु अक्ष के एक ही ओर स्थित हैं। इसे पारंपरिक रूप से तीव्र एकाग्रता और कर्म संबंधी उतार-चढ़ाव का प्रतीक माना जाता है।"
          : "ग्रह राहु-केतु अक्ष के दोनों ओर वितरित हैं।",
      },
      factors: [
        `Rahu: House ${rahu.house} (${rahu.sign.sanskritName})`,
        `Ketu: House ${ketu.house} (${ketu.sign.sanskritName})`,
      ],
    },
    {
      name: "Nodal Axis Emphasis (Grahan Pattern)",
      present: luminariesNearNodes,
      note: {
        en: luminariesNearNodes
          ? "Sun or Moon shares a house with Rahu or Ketu, traditionally inviting mindful self-reflection and grounded clarity."
          : "Neither Sun nor Moon shares a house with Rahu or Ketu.",
        hi: luminariesNearNodes
          ? "सूर्य या चन्द्रमा राहु/केतु के साथ हैं, जो पारंपरिक रूप से आत्म-चिंतन और स्पष्टता के अभ्यास से जोड़ा जाता है।"
          : "सूर्य और चन्द्रमा दोनों राहु/केतु से अलग भावों में हैं।",
      },
      factors: [
        `Sun: House ${sun.house}, Moon: House ${moon.house}`,
        `Rahu: House ${rahu.house}, Ketu: House ${ketu.house}`,
      ],
    },
  ];

  // Current Dasha lookup
  const todayISO = new Date().toISOString().slice(0, 10);
  const currentMaha =
    chart.dashas.find((d) => todayISO >= d.startDate && todayISO <= d.endDate) ??
    chart.dashas[0];
  const currentAntar =
    currentMaha.antardashas.find(
      (a) => todayISO >= a.startDate && todayISO <= a.endDate
    ) ?? currentMaha.antardashas[0];

  const lord1 = getHouseLord(chart, 1);
  const lord2 = getHouseLord(chart, 2);
  const lord4 = getHouseLord(chart, 4);
  const lord5 = getHouseLord(chart, 5);
  const lord6 = getHouseLord(chart, 6);
  const lord7 = getHouseLord(chart, 7);
  const lord9 = getHouseLord(chart, 9);
  const lord10 = getHouseLord(chart, 10);
  const lord11 = getHouseLord(chart, 11);

  const h10Sign = ZODIAC_DATA[getHouseSign(chart.ascendant.sign.signIndex, 10)];
  const h7Sign = ZODIAC_DATA[getHouseSign(chart.ascendant.sign.signIndex, 7)];
  const h5Sign = ZODIAC_DATA[getHouseSign(chart.ascendant.sign.signIndex, 5)];
  const h2Sign = ZODIAC_DATA[getHouseSign(chart.ascendant.sign.signIndex, 2)];

  const sections: AnalysisSection[] = [
    {
      id: "personality",
      number: 1,
      title: { en: "Personality & Core Nature", hi: "व्यक्तित्व एवं मूल स्वभाव" },
      summary: {
        en: `Your Lagna falls in ${chart.ascendant.sign.sanskritName} (${chart.ascendant.sign.signName}) with Moon in ${moon.sign.sanskritName} (${moon.nakshatra.name} Nakshatra, Pada ${moon.nakshatra.pada}). Traditionally, the rising sign shapes outer approach while the Moon reflects emotional temperament and inner rhythm.`,
        hi: `आपका लग्न ${chart.ascendant.sign.hindiName} (${chart.ascendant.sign.sanskritName}) और चन्द्र राशि ${moon.sign.hindiName} (${moon.nakshatra.name} नक्षत्र, चरण ${moon.nakshatra.pada}) है। लग्न बाहरी दृष्टिकोण और चन्द्रमा आंतरिक भावनाओं का प्रतीक माना जाता है।`,
      },
      factors: [
        `Ascendant: ${chart.ascendant.sign.sanskritName} ${chart.ascendant.sign.formattedDegree}`,
        `Lagnesh (${lord1.name.split(" ")[0]}): House ${lord1.house}, ${lord1.sign.sanskritName}`,
        `1st House Occupants: ${fmtOccupants(getHouseOccupants(chart, 1))}`,
      ],
    },
    {
      id: "career",
      number: 2,
      title: { en: "Career & Calling", hi: "करियर एवं कर्म क्षेत्र" },
      summary: {
        en: `Your 10th house (Karma Bhava) is ${h10Sign.sanskrit} (${h10Sign.english}), ruled by ${lord10.name.split(" ")[0]} placed in House ${lord10.house}. In traditional Jyotish, this combination highlights the style of responsibility, discipline, and contribution you naturally gravitate toward.`,
        hi: `आपका दशम भाव ${h10Sign.hindi} (${h10Sign.sanskrit}) है और दशमेश ${lord10.sanskrit} भाव ${lord10.house} में हैं। यह पारंपरिक रूप से कार्यशैली और दायित्वों के क्षेत्र को दर्शाता है।`,
      },
      factors: [
        `10th House Sign: ${h10Sign.sanskrit}`,
        `10th Lord (${lord10.name.split(" ")[0]}): House ${lord10.house}`,
        `10th House Occupants: ${fmtOccupants(getHouseOccupants(chart, 10))}`,
      ],
    },
    {
      id: "business",
      number: 3,
      title: { en: "Business & Initiative", hi: "व्यवसाय एवं पहल" },
      summary: {
        en: `Independent ventures are traditionally read from the 7th house (partnerships), 10th house (action), and Mercury (${mercury.sign.sanskritName}, House ${mercury.house}). Rather than predicting outcomes, these placements reflect how you evaluate trade, negotiation, and strategy.`,
        hi: `व्यवसाय और साझेदारी को पारंपरिक रूप से सप्तम भाव, दशम भाव और बुध (${mercury.sign.hindiName}, भाव ${mercury.house}) से देखा जाता है। यह निर्णय और संवाद शैली को दर्शाता है।`,
      },
      factors: [
        `Mercury: ${mercury.sign.sanskritName} (House ${mercury.house})`,
        `7th Lord (${lord7.name.split(" ")[0]}): House ${lord7.house}`,
      ],
    },
    {
      id: "finance",
      number: 4,
      title: { en: "Finance & Resources", hi: "आर्थिक दृष्टिकोण एवं संसाधन" },
      summary: {
        en: `The 2nd house (${h2Sign.sanskrit}, ruled by ${lord2.name.split(" ")[0]} in House ${lord2.house}) and 11th house (ruled by ${lord11.name.split(" ")[0]} in House ${lord11.house}) symbolize traditional attitudes toward saving, value creation, and financial planning.`,
        hi: `द्वितीय भाव (${h2Sign.hindi}) और एकादश भाव पारंपरिक रूप से बचत, संसाधन प्रबंधन और लक्ष्यों की प्राप्ति के दृष्टिकोण से जोड़े जाते हैं।`,
      },
      factors: [
        `2nd Lord (${lord2.name.split(" ")[0]}): House ${lord2.house}`,
        `11th Lord (${lord11.name.split(" ")[0]}): House ${lord11.house}`,
        `Jupiter (Karaka): House ${jupiter.house} (${jupiter.sign.sanskritName})`,
      ],
    },
    {
      id: "marriage",
      number: 5,
      title: { en: "Marriage & Partnership Themes", hi: "विवाह एवं जीवनसाथी विचार" },
      summary: {
        en: `Your 7th house is ${h7Sign.sanskrit} (${h7Sign.english}), guided by ${lord7.name.split(" ")[0]} in House ${lord7.house}, with Venus in ${venus.sign.sanskritName} (House ${venus.house}). These placements traditionally describe communication styles and values sought in committed partnership.`,
        hi: `सप्तम भाव ${h7Sign.hindi} में है और सप्तमेश ${lord7.sanskrit} भाव ${lord7.house} में हैं, जबकि शुक्र ${venus.sign.hindiName} (भाव ${venus.house}) में स्थित हैं।`,
      },
      factors: [
        `7th House Sign: ${h7Sign.sanskrit}`,
        `7th Lord (${lord7.name.split(" ")[0]}): House ${lord7.house}`,
        `Venus: ${venus.sign.sanskritName} (House ${venus.house})`,
        `Mars (Mangal check): House ${mars.house}`,
      ],
    },
    {
      id: "relationships",
      number: 6,
      title: { en: "Relationships & Empathy", hi: "संबंध एवं भावनात्मक तालमेल" },
      summary: {
        en: `Moon in ${moon.sign.sanskritName} (${moon.nakshatra.name}) and Venus in House ${venus.house} traditionally reflect how you give and receive emotional warmth, harmony, and mutual understanding across friendships and close bonds.`,
        hi: `चन्द्रमा (${moon.sign.hindiName}, ${moon.nakshatra.name}) और शुक्र (भाव ${venus.house}) पारंपरिक रूप से स्नेह, सामंजस्य और आपसी समझ के स्वभाव को दर्शाते हैं।`,
      },
      factors: [
        `Moon: ${moon.sign.sanskritName}, ${moon.nakshatra.name}`,
        `Venus: House ${venus.house} (${venus.sign.sanskritName})`,
      ],
    },
    {
      id: "education",
      number: 7,
      title: { en: "Education & Learning Style", hi: "शिक्षा एवं अध्ययन शैली" },
      summary: {
        en: `Your 5th house (${h5Sign.sanskrit}, ruled by ${lord5.name.split(" ")[0]} in House ${lord5.house}) together with Mercury and Jupiter highlights curiosity, memory, and traditional inclinations toward structured or creative study.`,
        hi: `पंचम भाव (${h5Sign.hindi}), बुध और गुरु पारंपरिक रूप से सीखने की प्रवृत्ति, स्मरण शक्ति और अध्ययन रुचियों को दर्शाते हैं।`,
      },
      factors: [
        `5th House Sign: ${h5Sign.sanskrit}`,
        `5th Lord (${lord5.name.split(" ")[0]}): House ${lord5.house}`,
        `Mercury: House ${mercury.house}, Jupiter: House ${jupiter.house}`,
      ],
    },
    {
      id: "family",
      number: 8,
      title: { en: "Family & Home Foundations", hi: "परिवार एवं गृह सुख" },
      summary: {
        en: `The 2nd house (family lineage) and 4th house (home environment, ruled by ${lord4.name.split(" ")[0]} in House ${lord4.house}) traditionally depict emotional rootedness, domestic comfort, and shared traditions.`,
        hi: `द्वितीय और चतुर्थ भाव (चतुर्थेश ${lord4.sanskrit} भाव ${lord4.house} में) पारंपरिक रूप से पारिवारिक जुड़ाव और गृह वातावरण का संकेत देते हैं।`,
      },
      factors: [
        `2nd House Occupants: ${fmtOccupants(getHouseOccupants(chart, 2))}`,
        `4th Lord (${lord4.name.split(" ")[0]}): House ${lord4.house}`,
      ],
    },
    {
      id: "health-traditional",
      number: 9,
      title: {
        en: "Traditional Health-Related Astrology (Non-Medical)",
        hi: "पारंपरिक स्वास्थ्य संबंधी ज्योतिष विचार (गैर-चिकित्सीय)",
      },
      summary: {
        en: `In classical tradition only — NOT medical advice — vitality themes are symbolically linked to Lagna (${chart.ascendant.sign.sanskritName}), Sun (House ${sun.house}), Moon (House ${moon.house}), and the 6th house lord (${lord6.name.split(" ")[0]}). Always consult qualified healthcare professionals for any health concerns.`,
        hi: `यह केवल पारंपरिक ज्योतिषीय दृष्टिकोण है, चिकित्सीय सलाह नहीं। लग्न, सूर्य, चन्द्र और षष्ठेश (${lord6.sanskrit}) को परंपरागत रूप से दिनचर्या और ऊर्जा संतुलन से जोड़ा जाता है। स्वास्थ्य संबंधी किसी भी विषय हेतु चिकित्सक से परामर्श लें।`,
      },
      factors: [
        `Lagnesh (${lord1.name.split(" ")[0]}): House ${lord1.house}`,
        `6th Lord (${lord6.name.split(" ")[0]}): House ${lord6.house}`,
        `Sun: House ${sun.house}, Moon: House ${moon.house}`,
      ],
      tag: "caution",
    },
    {
      id: "spiritual",
      number: 10,
      title: { en: "Spiritual Development & Dharma", hi: "आध्यात्मिक विकास एवं धर्म" },
      summary: {
        en: `The 9th house (Dharma, lord ${lord9.name.split(" ")[0]} in House ${lord9.house}), 12th house (contemplation/moksha), Jupiter, and Ketu (House ${ketu.house}) reflect inner reflection, philosophical curiosity, and meditative growth.`,
        hi: `नवम भाव (धर्म), द्वादश भाव (ध्यान/मोक्ष), गुरु और केतु (भाव ${ketu.house}) पारंपरिक रूप से आत्म-चिंतन और आध्यात्मिक जिज्ञासा से जुड़े माने जाते हैं।`,
      },
      factors: [
        `9th Lord (${lord9.name.split(" ")[0]}): House ${lord9.house}`,
        `Ketu: House ${ketu.house} (${ketu.sign.sanskritName})`,
        `12th House Occupants: ${fmtOccupants(getHouseOccupants(chart, 12))}`,
      ],
      tag: "strength",
    },
    {
      id: "yogas-summary",
      number: 11,
      title: { en: "Yogas Overview", hi: "प्रमुख योग सारांश" },
      summary: {
        en: `${yogas.filter((y) => y.present).length} notable classical Yoga pattern(s) were detected directly from your calculated planetary positions. See the Yogas cards below for each factor.`,
        hi: `आपकी वास्तविक ग्रह स्थिति के आधार पर ${yogas.filter((y) => y.present).length} प्रमुख पारंपरिक योग पाए गए हैं।`,
      },
      factors: yogas.filter((y) => y.present).map((y) => y.name),
      tag: "strength",
    },
    {
      id: "doshas-summary",
      number: 12,
      title: { en: "Doshas Overview (Traditional Context)", hi: "दोष विचार (पारंपरिक संदर्भ)" },
      summary: {
        en: `Classical patterns checked from live positions include Mangal Dosha, Kaal Sarp pattern, and nodal emphasis. Remember these are traditional symbolic frameworks, not fixed predictions.`,
        hi: `मंगल दोष, काल सर्प पैटर्न और राहु-केतु अक्ष की स्थिति वास्तविक गणना से जांची गई है। ये पारंपरिक प्रतीक हैं, निश्चित भविष्यवाणी नहीं।`,
      },
      factors: doshas.map((d) => `${d.name}: ${d.present ? "Present" : "Not present"}`),
      tag: "neutral",
    },
    {
      id: "mahadasha",
      number: 13,
      title: { en: "Active Mahadasha Period", hi: "वर्तमान महादशा काल" },
      summary: {
        en: `Based on your birth Moon in ${chart.janmaNakshatra.name} (Pada ${chart.janmaNakshatra.pada}), your active Vimshottari Mahadasha is ${currentMaha.lordLabel} (${currentMaha.startDate} to ${currentMaha.endDate}).`,
        hi: `आपके जन्म नक्षत्र ${chart.janmaNakshatra.name} (चरण ${chart.janmaNakshatra.pada}) के आधार पर वर्तमान महादशा ${currentMaha.lordLabel} (${currentMaha.startDate} से ${currentMaha.endDate}) है।`,
      },
      factors: [
        `Janma Nakshatra: ${chart.janmaNakshatra.name} (${chart.janmaNakshatra.lordLabel})`,
        `Period: ${currentMaha.startDate} → ${currentMaha.endDate}`,
      ],
    },
    {
      id: "antardasha",
      number: 14,
      title: { en: "Active Antardasha Sub-Period", hi: "वर्तमान अंतर्दशा उप-काल" },
      summary: {
        en: `Within ${currentMaha.lordLabel} Mahadasha, the active Antardasha is ${currentAntar.lordLabel} (${currentAntar.startDate} to ${currentAntar.endDate}), coloring the shorter-term focus within your broader planetary chapter.`,
        hi: `${currentMaha.lordLabel} महादशा के अंतर्गत वर्तमान अंतर्दशा ${currentAntar.lordLabel} (${currentAntar.startDate} से ${currentAntar.endDate}) है।`,
      },
      factors: [
        `Combination: ${currentMaha.lordLabel} / ${currentAntar.lordLabel}`,
        `Period: ${currentAntar.startDate} → ${currentAntar.endDate}`,
      ],
    },
    {
      id: "combinations",
      number: 15,
      title: { en: "Important Planetary Combinations", hi: "महत्वपूर्ण ग्रह युतियाँ" },
      summary: {
        en: (() => {
          const groups = new Map<number, string[]>();
          for (const p of chart.planets) {
            const list = groups.get(p.house) ?? [];
            list.push(p.name.split(" ")[0]);
            groups.set(p.house, list);
          }
          const conjunctions = Array.from(groups.entries())
            .filter(([, arr]) => arr.length >= 2)
            .map(([h, arr]) => `House ${h}: ${arr.join(" + ")}`);
          return conjunctions.length > 0
            ? `Key multi-planet conjunctions (Yuti) in your chart: ${conjunctions.join(" • ")}.`
            : "Every planet occupies a distinct house in this chart, creating evenly distributed thematic focus.";
        })(),
        hi: `एक ही भाव में स्थित ग्रहों की युतियाँ जीवन के विशेष विषयों पर केंद्रित ध्यान का पारंपरिक संकेत मानी जाती हैं।`,
      },
      factors: chart.planets
        .filter((p) => getDignity(p) !== "Neutral")
        .map((p) => `${p.name.split(" ")[0]} (${getDignity(p)} in ${p.sign.sanskritName})`),
    },
  ];

  return {
    dignities,
    yogas,
    doshas,
    sections,
    disclaimer: {
      en: "Traditional Vedic astrology interpretations are belief-based cultural frameworks — not scientifically established predictions. AstroVeda never makes deterministic claims about health, death, marriage, or financial outcomes.",
      hi: "पारंपरिक वैदिक ज्योतिष विश्लेषण आस्था एवं सांस्कृतिक ज्ञान-परंपरा पर आधारित है, यह वैज्ञानिक रूप से प्रमाणित भविष्यवाणी नहीं है। AstroVeda स्वास्थ्य, मृत्यु, विवाह या आर्थिक परिणामों के विषय में कोई निश्चित दावा नहीं करता।",
    },
  };
}
