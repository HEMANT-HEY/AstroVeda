export interface NavgrahaInfo {
  id: string;
  name: string;
  sanskrit: string;
  transliteration: string;
  day: string;
  ruler: string;
  element: string;
  gemstone: string;
  significance: string;
  detailedMeaning: string;
  color: string;
  glow: string;
  secondaryColor: string;
  orbitRadius: number; // SVG units around center (400, 400)
  size: number; // planet visual radius
  duration: number; // seconds per orbit
  startAngle: number; // degrees
  hasRings?: boolean;
  isCrescent?: boolean;
  isShadow?: boolean;
  direction?: 1 | -1;
  zodiacRulership: {
    ownSigns: string;
    exaltation: string;
    debilitation: string;
    note?: string;
  };
  astronomicalFacts: {
    classification: string;
    orbitalPeriod: string;
    distanceNote: string;
    summary: string;
  };
  educationalExplanation: string;
  beejaMantra: string;
}

export const NAVGRAHAS: NavgrahaInfo[] = [
  {
    id: "surya",
    name: "Surya",
    sanskrit: "सूर्य",
    transliteration: "The Sun",
    day: "Sunday (Ravivar)",
    ruler: "Soul & Vitality",
    element: "Agni (Fire)",
    gemstone: "Ruby (Manikya)",
    significance: "Represents the Atma (soul), leadership, authority, vitality, and inner radiance.",
    detailedMeaning:
      "In Jyotish Shastra, Surya is the king of the Navgrahas and the cosmic source of prana. A balanced Sun illuminates dharma, confidence, health, and clarity of purpose.",
    color: "#FDB813",
    glow: "rgba(253, 184, 19, 0.72)",
    secondaryColor: "#FFF3B0",
    orbitRadius: 82,
    size: 13,
    duration: 24,
    startAngle: 20,
    direction: 1,
    zodiacRulership: {
      ownSigns: "Simha (Leo)",
      exaltation: "Mesha (Aries)",
      debilitation: "Tula (Libra)",
    },
    astronomicalFacts: {
      classification: "G-type main-sequence star",
      orbitalPeriod: "Apparent annual zodiac cycle: ~365.25 days",
      distanceNote: "~1 AU (149.6 million km) from Earth",
      summary:
        "Astronomically, the Sun is the central star of our Solar System, providing heat and light through nuclear fusion rather than orbiting Earth.",
    },
    educationalExplanation:
      "In geocentric Vedic astronomy (Jyotish), Surya's apparent path along the ecliptic anchors the 12 solar months and the sidereal zodiac. While modern astrophysics places the Sun at the Solar System's center, Jyotish uses Earth as the observer's frame of reference to describe how solar cycles appear from our planet.",
    beejaMantra: "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः",
  },
  {
    id: "chandra",
    name: "Chandra",
    sanskrit: "चन्द्र",
    transliteration: "The Moon",
    day: "Monday (Somvar)",
    ruler: "Mind & Emotions",
    element: "Jala (Water)",
    gemstone: "Pearl (Moti)",
    significance: "Governs the Manas (mind), intuition, emotional depth, nurturing, and inner peace.",
    detailedMeaning:
      "Chandra shapes our emotional tides and lunar Nakshatra placement. In Vedic astrology, the Moon chart reveals how one experiences life, memory, and compassion.",
    color: "#DCE8FF",
    glow: "rgba(206, 226, 255, 0.65)",
    secondaryColor: "#93B4E8",
    orbitRadius: 116,
    size: 10.5,
    duration: 30,
    startAngle: 125,
    isCrescent: true,
    direction: 1,
    zodiacRulership: {
      ownSigns: "Karka (Cancer)",
      exaltation: "Vrishabha (Taurus)",
      debilitation: "Vrishchika (Scorpio)",
    },
    astronomicalFacts: {
      classification: "Earth's natural satellite",
      orbitalPeriod: "Sidereal month: ~27.32 days (Synodic: ~29.53 days)",
      distanceNote: "~384,400 km average distance from Earth",
      summary:
        "The Moon orbits Earth in ~27.3 days relative to the fixed stars and drives Earth's oceanic tides via gravitational pull.",
    },
    educationalExplanation:
      "Chandra's swift ~27.3-day sidereal orbit directly inspired the 27 Vedic Nakshatras (lunar mansions), with the Moon spending roughly one day in each. Traditional Jyotish honors Chandra as the indicator of emotional rhythms and mental composure.",
    beejaMantra: "ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः",
  },
  {
    id: "mangala",
    name: "Mangala",
    sanskrit: "मंगल",
    transliteration: "Mars",
    day: "Tuesday (Mangalvar)",
    ruler: "Courage & Drive",
    element: "Agni (Fire)",
    gemstone: "Red Coral (Moonga)",
    significance: "Embodies fearless energy, willpower, discipline, protection, and decisive action.",
    detailedMeaning:
      "Mangala is the celestial commander (Senapati). Harmonized Martian energy fuels perseverance, technical mastery, and righteous courage to overcome obstacles.",
    color: "#E85D4A",
    glow: "rgba(232, 93, 74, 0.68)",
    secondaryColor: "#9E2A22",
    orbitRadius: 150,
    size: 10,
    duration: 38,
    startAngle: 215,
    direction: 1,
    zodiacRulership: {
      ownSigns: "Mesha (Aries), Vrishchika (Scorpio)",
      exaltation: "Makara (Capricorn)",
      debilitation: "Karka (Cancer)",
    },
    astronomicalFacts: {
      classification: "Terrestrial (rocky) planet",
      orbitalPeriod: "~687 Earth days (~1.88 Earth years)",
      distanceNote: "~1.52 AU average distance from the Sun",
      summary:
        "Mars appears reddish due to iron oxide (rust) dust covering its surface and has two small moons, Phobos and Deimos.",
    },
    educationalExplanation:
      "Because of its distinctive ember-red glow visible to the naked eye, ancient observers associated Mangala with fire, vitality, and protective strength. In classical Vedic astrology, it teaches disciplined focus and constructive use of energy.",
    beejaMantra: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः",
  },
  {
    id: "budha",
    name: "Budha",
    sanskrit: "बुध",
    transliteration: "Mercury",
    day: "Wednesday (Budhvar)",
    ruler: "Intellect & Speech",
    element: "Prithvi (Earth)",
    gemstone: "Emerald (Panna)",
    significance: "Governs analytical wisdom, eloquence, commerce, mathematics, and learning.",
    detailedMeaning:
      "Budha is the swift prince of the planetary council, illuminating discernment, sacred study, communication, and adaptability in daily life.",
    color: "#3DD9A5",
    glow: "rgba(61, 217, 165, 0.62)",
    secondaryColor: "#148063",
    orbitRadius: 184,
    size: 9.5,
    duration: 44,
    startAngle: 310,
    direction: 1,
    zodiacRulership: {
      ownSigns: "Mithuna (Gemini), Kanya (Virgo)",
      exaltation: "Kanya (Virgo)",
      debilitation: "Meena (Pisces)",
    },
    astronomicalFacts: {
      classification: "Terrestrial (rocky) planet",
      orbitalPeriod: "~88 Earth days",
      distanceNote: "~0.39 AU average distance from the Sun",
      summary:
        "Mercury is the smallest and innermost planet of the Solar System, orbiting the Sun faster than any other planet.",
    },
    educationalExplanation:
      "Because Mercury stays close to the Sun from Earth's perspective, it appears briefly near dawn or dusk. Its rapid movement inspired traditional associations with agility of thought, language, calculation, and trade.",
    beejaMantra: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः",
  },
  {
    id: "guru",
    name: "Guru",
    sanskrit: "गुरु",
    transliteration: "Jupiter (Brihaspati)",
    day: "Thursday (Guruvar)",
    ruler: "Wisdom & Grace",
    element: "Akasha (Ether)",
    gemstone: "Yellow Sapphire (Pukhraj)",
    significance: "Signifies higher knowledge, dharma, spiritual expansion, abundance, and blessings.",
    detailedMeaning:
      "As the Devaguru (preceptor of the gods), Brihaspati expands fortune through virtue, philosophical clarity, mentoring, and unwavering optimism.",
    color: "#F5C76A",
    glow: "rgba(245, 199, 106, 0.72)",
    secondaryColor: "#B67E26",
    orbitRadius: 222,
    size: 14,
    duration: 56,
    startAngle: 62,
    direction: 1,
    zodiacRulership: {
      ownSigns: "Dhanu (Sagittarius), Meena (Pisces)",
      exaltation: "Karka (Cancer)",
      debilitation: "Makara (Capricorn)",
    },
    astronomicalFacts: {
      classification: "Gas giant planet",
      orbitalPeriod: "~11.86 Earth years",
      distanceNote: "~5.2 AU average distance from the Sun",
      summary:
        "Jupiter is the largest planet in our Solar System, more massive than all other planets combined, and completes one sidereal zodiac cycle in roughly 12 years.",
    },
    educationalExplanation:
      "Spending about one year in each zodiac sign, Guru's steady 12-year rhythm underpins several traditional Indian calendar cycles (such as the Kumbh Mela rhythm). In Jyotish, it represents wisdom, ethics, teaching, and benevolent growth.",
    beejaMantra: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः",
  },
  {
    id: "shukra",
    name: "Shukra",
    sanskrit: "शुक्र",
    transliteration: "Venus",
    day: "Friday (Shukravar)",
    ruler: "Harmony & Art",
    element: "Jala (Water)",
    gemstone: "Diamond (Heera)",
    significance: "Represents beauty, devotion, creative refinement, relationships, and prosperity.",
    detailedMeaning:
      "Shukra brings grace, aesthetic sensitivity, and emotional harmony. It guides love, artistic expression, luxury, and the joy of balanced living.",
    color: "#F5B8E1",
    glow: "rgba(245, 184, 225, 0.62)",
    secondaryColor: "#B374C7",
    orbitRadius: 258,
    size: 11,
    duration: 64,
    startAngle: 168,
    direction: 1,
    zodiacRulership: {
      ownSigns: "Vrishabha (Taurus), Tula (Libra)",
      exaltation: "Meena (Pisces)",
      debilitation: "Kanya (Virgo)",
    },
    astronomicalFacts: {
      classification: "Terrestrial (rocky) planet",
      orbitalPeriod: "~224.7 Earth days",
      distanceNote: "~0.72 AU average distance from the Sun",
      summary:
        "Shrouded in reflective sulfuric-acid clouds, Venus is the brightest natural object in Earth's night sky after the Moon.",
    },
    educationalExplanation:
      "Revered for its luminous brilliance as both the Morning Star and Evening Star, Shukra symbolizes beauty, music, diplomacy, and balanced relationships in classical Vedic tradition.",
    beejaMantra: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः",
  },
  {
    id: "shani",
    name: "Shani",
    sanskrit: "शनि",
    transliteration: "Saturn",
    day: "Saturday (Shanivar)",
    ruler: "Karma & Discipline",
    element: "Vayu (Air)",
    gemstone: "Blue Sapphire (Neelam)",
    significance: "The great teacher of patience, duty, endurance, justice, and karmic maturity.",
    detailedMeaning:
      "Shani rewards integrity, steady effort, and humility. Though slow and demanding, Saturn builds lasting foundations and profound spiritual resilience.",
    color: "#6B86D6",
    glow: "rgba(107, 134, 214, 0.65)",
    secondaryColor: "#2E3F7F",
    orbitRadius: 298,
    size: 12.5,
    duration: 78,
    startAngle: 268,
    hasRings: true,
    direction: 1,
    zodiacRulership: {
      ownSigns: "Makara (Capricorn), Kumbha (Aquarius)",
      exaltation: "Tula (Libra)",
      debilitation: "Mesha (Aries)",
    },
    astronomicalFacts: {
      classification: "Gas giant planet with prominent ring system",
      orbitalPeriod: "~29.46 Earth years",
      distanceNote: "~9.58 AU average distance from the Sun",
      summary:
        "Saturn is the most distant classical planet visible to the unaided eye, famed for its expansive icy ring system.",
    },
    educationalExplanation:
      "Taking nearly 2.5 years to traverse each zodiac sign (~30 years for a full circuit), Shani embodies patience and time. Crossing the three signs adjacent to one's natal Moon takes ~7.5 years, forming the traditional Sade Sati period.",
    beejaMantra: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः",
  },
  {
    id: "rahu",
    name: "Rahu",
    sanskrit: "राहु",
    transliteration: "North Lunar Node",
    day: "Saturday (Shadow Node)",
    ruler: "Ambition & Illusion",
    element: "Vayu (Air)",
    gemstone: "Hessonite (Gomed)",
    significance: "A mystic shadow node symbolizing innovation, worldly longing, and karmic leaps.",
    detailedMeaning:
      "Rahu marks the ascending lunar node where eclipses occur. In Jyotish, it awakens unconventional insight, mastery over illusion, and transformative ambition.",
    color: "#48D9E8",
    glow: "rgba(72, 217, 232, 0.68)",
    secondaryColor: "#1B3459",
    orbitRadius: 334,
    size: 10.5,
    duration: 86,
    startAngle: 12,
    isShadow: true,
    direction: -1,
    zodiacRulership: {
      ownSigns: "None (Chhaya Graha / Shadow Node)",
      exaltation: "Debated in classical texts (often Vrishabha / Mithuna)",
      debilitation: "Debated in classical texts (often Vrishchika / Dhanu)",
      note: "As a mathematical lunar node rather than a physical planet, classical treatises vary on Rahu's sign dignity.",
    },
    astronomicalFacts: {
      classification: "Ascending (North) lunar node — not a physical body",
      orbitalPeriod: "Retrograde nodal cycle: ~18.6 years",
      distanceNote: "Geometric intersection of the Moon's orbit and the ecliptic",
      summary:
        "Rahu is not a planet; it is the exact astronomical point where the Moon's inclined orbital path crosses upward through Earth's ecliptic plane.",
    },
    educationalExplanation:
      "When a New Moon or Full Moon occurs near the Rahu–Ketu nodal axis, solar and lunar eclipses happen. Vedic tradition personified this eclipse axis as Chhaya Grahas (shadow points) representing transformative karma.",
    beejaMantra: "ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः",
  },
  {
    id: "ketu",
    name: "Ketu",
    sanskrit: "केतु",
    transliteration: "South Lunar Node",
    day: "Tuesday (Shadow Node)",
    ruler: "Moksha & Intuition",
    element: "Agni (Fire)",
    gemstone: "Cat's Eye (Lehsunia)",
    significance: "The mystical liberator guiding detachment, spiritual awakening, and deep intuition.",
    detailedMeaning:
      "Opposite Rahu at the descending lunar node, Ketu carries past-life wisdom, quiet contemplation, and liberation from attachment toward inner truth.",
    color: "#A478E8",
    glow: "rgba(164, 120, 232, 0.68)",
    secondaryColor: "#3D1F6E",
    orbitRadius: 368,
    size: 10,
    duration: 94,
    startAngle: 192,
    isShadow: true,
    direction: -1,
    zodiacRulership: {
      ownSigns: "None (Chhaya Graha / Shadow Node)",
      exaltation: "Debated in classical texts (often Vrishchika / Dhanu)",
      debilitation: "Debated in classical texts (often Vrishabha / Mithuna)",
      note: "Ketu always sits exactly 180° opposite Rahu along the lunar nodal axis.",
    },
    astronomicalFacts: {
      classification: "Descending (South) lunar node — not a physical body",
      orbitalPeriod: "Retrograde nodal cycle: ~18.6 years",
      distanceNote: "180° opposite the Ascending Lunar Node (Rahu)",
      summary:
        "Ketu is a calculated orbital intersection where the Moon's path descends southward across the ecliptic plane — it has no physical mass or surface.",
    },
    educationalExplanation:
      "Together with Rahu, Ketu marks the eclipse corridor used by ancient astronomers to predict solar and lunar eclipses accurately. In Jyotish symbolism, Ketu reflects inward reflection, detachment, and spiritual intuition.",
    beejaMantra: "ॐ स्रां स्रीं स्रौं सः केतवे नमः",
  },
];

export interface ZodiacSign {
  id: string;
  name: string;
  hindi: string;
  symbol: string;
  element: "Fire" | "Earth" | "Air" | "Water";
  ruler: string;
  dates: string;
  description: string;
  accent: string;
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    id: "aries",
    name: "Aries",
    hindi: "मेष (Mesha)",
    symbol: "♈",
    element: "Fire",
    ruler: "Mangala",
    dates: "Apr 14 – May 14",
    description: "Bold pioneer driven by vitality, initiative, and fearless dharma.",
    accent: "#E86A58",
  },
  {
    id: "taurus",
    name: "Taurus",
    hindi: "वृषभ (Vrishabha)",
    symbol: "♉",
    element: "Earth",
    ruler: "Shukra",
    dates: "May 15 – Jun 15",
    description: "Grounded guardian of beauty, stability, patience, and devotion.",
    accent: "#6ED3A0",
  },
  {
    id: "gemini",
    name: "Gemini",
    hindi: "मिथुन (Mithuna)",
    symbol: "♊",
    element: "Air",
    ruler: "Budha",
    dates: "Jun 16 – Jul 16",
    description: "Curious thinker blessed with eloquence, agility, and bright intellect.",
    accent: "#48D9E8",
  },
  {
    id: "cancer",
    name: "Cancer",
    hindi: "कर्क (Karka)",
    symbol: "♋",
    element: "Water",
    ruler: "Chandra",
    dates: "Jul 17 – Aug 16",
    description: "Intuitive empath guided by lunar tides, care, and inner depth.",
    accent: "#A8C7FF",
  },
  {
    id: "leo",
    name: "Leo",
    hindi: "सिंह (Simha)",
    symbol: "♌",
    element: "Fire",
    ruler: "Surya",
    dates: "Aug 17 – Sep 16",
    description: "Radiant leader embodying solar dignity, creativity, and noble heart.",
    accent: "#F5C76A",
  },
  {
    id: "virgo",
    name: "Virgo",
    hindi: "कन्या (Kanya)",
    symbol: "♍",
    element: "Earth",
    ruler: "Budha",
    dates: "Sep 17 – Oct 17",
    description: "Discerning healer dedicated to precision, wisdom, and mindful service.",
    accent: "#72DFB8",
  },
  {
    id: "libra",
    name: "Libra",
    hindi: "तुला (Tula)",
    symbol: "♎",
    element: "Air",
    ruler: "Shukra",
    dates: "Oct 18 – Nov 16",
    description: "Graceful peacemaker seeking harmony, justice, and sacred balance.",
    accent: "#F0AEE8",
  },
  {
    id: "scorpio",
    name: "Scorpio",
    hindi: "वृश्चिक (Vrishchika)",
    symbol: "♏",
    element: "Water",
    ruler: "Mangala",
    dates: "Nov 17 – Dec 15",
    description: "Mystic seeker of depth, inner transformation, and fierce loyalty.",
    accent: "#C675E8",
  },
  {
    id: "sagittarius",
    name: "Sagittarius",
    hindi: "धनु (Dhanu)",
    symbol: "♐",
    element: "Fire",
    ruler: "Guru",
    dates: "Dec 16 – Jan 14",
    description: "Inspired philosopher pursuing truth, wisdom, and spiritual horizons.",
    accent: "#F7B35C",
  },
  {
    id: "capricorn",
    name: "Capricorn",
    hindi: "मकर (Makara)",
    symbol: "♑",
    element: "Earth",
    ruler: "Shani",
    dates: "Jan 15 – Feb 12",
    description: "Disciplined builder climbing toward mastery through patience and duty.",
    accent: "#7D9CE0",
  },
  {
    id: "aquarius",
    name: "Aquarius",
    hindi: "कुम्भ (Kumbha)",
    symbol: "♒",
    element: "Air",
    ruler: "Shani",
    dates: "Feb 13 – Mar 14",
    description: "Visionary reformer attuned to collective awakening and innovation.",
    accent: "#48D9E8",
  },
  {
    id: "pisces",
    name: "Pisces",
    hindi: "मीन (Meena)",
    symbol: "♓",
    element: "Water",
    ruler: "Guru",
    dates: "Mar 15 – Apr 13",
    description: "Compassionate dreamer connected to cosmic devotion and moksha.",
    accent: "#9C84F2",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Free Kundli", href: "/kundli" },
  { label: "Kundli Matching", href: "/matching" },
  { label: "Daily Horoscope", href: "/horoscope" },
  { label: "Panchang", href: "/panchang" },
  { label: "Navgraha", href: "/navgraha" },
  { label: "Zodiac Signs", href: "/horoscope" },
  { label: "Astrology Blog", href: "/blog" },
];

export const ASTRO_SERVICES_LIST = [
  {
    title: "Daily, Weekly & Yearly Horoscope",
    description: "Personalized lunar Rashi guidance aligned with ongoing Gochar transits.",
    icon: "sparkles",
    phase: "Live",
  },
  {
    title: "Nakshatra Finder",
    description: "Discover your birth star among the 27 sacred lunar mansions and its deity.",
    icon: "star",
    phase: "Live",
  },
  {
    title: "Rashi Finder",
    description: "Calculate your Vedic Moon sign (Chandra Rashi) and Lagna Ascendant.",
    icon: "moon",
    phase: "Live",
  },
  {
    title: "Mangal Dosha Analysis",
    description: "Accurate placement checks with traditional remedies and matching cancellation.",
    icon: "flame",
    phase: "Live",
  },
  {
    title: "Kaal Sarp Dosha",
    description: "Evaluate Rahu-Ketu axis alignment across all twelve classical variations.",
    icon: "orbit",
    phase: "Live",
  },
  {
    title: "Shani Sade Sati",
    description: "Track Saturn's 7.5-year transformative cycle relative to your natal Moon.",
    icon: "compass",
    phase: "Live",
  },
  {
    title: "Muhurat Finder",
    description: "Auspicious Vedic timings for marriage, griha pravesh, and new beginnings.",
    icon: "clock",
    phase: "Live",
  },
  {
    title: "Festival Calendar",
    description: "Sacred ekadashis, eclipses, and traditional Indian festivals by lunar month.",
    icon: "calendar",
    phase: "Live",
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Vedic Astrology",
  "Kundli Guide",
  "Navgraha",
  "Marriage Astrology",
  "Panchang",
];

export const BLOG_POSTS = [
  {
    id: "understanding-navgraha-orbits",
    category: "Navgraha",
    title: "Understanding the Nine Navgrahas: Symbolism Beyond Astronomy",
    excerpt:
      "How ancient Maharishis mapped consciousness, karma, and time through the nine celestial luminaries and lunar nodes.",
    readTime: "6 min read",
    author: "AstroVeda Editorial",
    date: "Dec 20, 2026",
  },
  {
    id: "north-vs-south-kundli",
    category: "Kundli Guide",
    title: "North Indian vs South Indian Kundli Charts Explained",
    excerpt:
      "Learn how diamond house charts and square sign charts present the exact same planetary sky through two sacred traditions.",
    readTime: "5 min read",
    author: "Vedic Research Desk",
    date: "Dec 22, 2026",
  },
  {
    id: "ashtakoota-guna-milan-guide",
    category: "Marriage Astrology",
    title: "The Eight Pillars of Ashtakoota Guna Milan (36 Points)",
    excerpt:
      "An accessible introduction to Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi compatibility.",
    readTime: "7 min read",
    author: "Jyotish Scholars",
    date: "Dec 25, 2026",
  },
];

export const DEMO_PANCHANG_FIELDS = [
  { label: "Tithi", value: "Shukla Paksha Dwitiya (Demo)" },
  { label: "Nakshatra", value: "Rohini (Demo)" },
  { label: "Yoga", value: "Siddha Yoga (Demo)" },
  { label: "Karana", value: "Balava (Demo)" },
  { label: "Month Amanta", value: "Pausha (Demo)" },
  { label: "Month Purnimanta", value: "Pausha (Demo)" },
  { label: "Vikram Samvat", value: "2083 (Demo)" },
];

export interface CosmicMetric {
  value: string;
  label: string;
  sublabel: string;
}

export const COSMIC_METRICS: CosmicMetric[] = [
  { value: "9", label: "Navgrahas", sublabel: "Planetary Forces" },
  { value: "12", label: "Rashis", sublabel: "Zodiac Signs" },
  { value: "27", label: "Nakshatras", sublabel: "Lunar Mansions" },
  { value: "36", label: "Gunas", sublabel: "Ashtakoota Scale" },
];

export interface PillarItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: "compass" | "shield" | "layers" | "sparkles";
}

export const WHY_ASTROVEDA_PILLARS: PillarItem[] = [
  {
    id: "vedic-lineage",
    title: "Rooted in Jyotish Shastra",
    subtitle: "Classical Principles",
    description:
      "Inspired by the sidereal wisdom of ancient Indian Maharishis, honoring Lahiri ayanamsa concepts, traditional houses, and planetary friendships.",
    icon: "sparkles",
  },
  {
    id: "dual-chart-traditions",
    title: "North & South Indian Charts",
    subtitle: "Universal Clarity",
    description:
      "Designed from the ground up to support both diamond-style North Indian Lagna charts and square South Indian Rashi diagrams seamlessly.",
    icon: "layers",
  },
  {
    id: "transparent-accuracy",
    title: "Honest Calculation Integrity",
    subtitle: "Zero Fake Data",
    description:
      "AstroVeda never disguises mock values as live planetary longitudes. Preview screens are clearly marked until the astronomical engine connects.",
    icon: "compass",
  },
  {
    id: "privacy-first",
    title: "Private & Serene Experience",
    subtitle: "No Clutter, No Distraction",
    description:
      "A calm cosmic interface crafted for contemplation, readability, and respect for your personal birth details across desktop and mobile.",
    icon: "shield",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "What makes AstroVeda different from traditional astrology portals?",
    answer:
      "AstroVeda pairs classical Vedic Jyotish wisdom with a serene, uncluttered cosmic design inspired by ancient Maharishis. Every module is structured for clarity, accessibility, and transparent astronomical accuracy without visual clutter.",
  },
  {
    question: "Are the Panchang values on the homepage live right now?",
    answer:
      "Yes. Today's Panchang is calculated live on our server using real astronomical rise/set timings, sidereal Lahiri longitudes, Tithi, Nakshatra, Yoga, Karana, and lunar months for your selected city.",
  },
  {
    question: "Does AstroVeda support both North Indian and South Indian Kundli charts?",
    answer:
      "Yes. Both North Indian diamond charts and South Indian square charts are available live on your Kundli result page, along with Moon, Navamsa (D9), and all 16 Shodashvarga divisional charts.",
  },
  {
    question: "How does Kundli Matching work on AstroVeda?",
    answer:
      "Our matching tool calculates both real birth charts and scores all eight classical Ashtakoota categories out of 36 points, alongside Mangal Dosha comparison.",
  },
  {
    question: "Are advertisements currently displayed on AstroVeda?",
    answer:
      "No. Future ad placement slots remain completely disabled so no fake or intrusive ads appear.",
  },
];
