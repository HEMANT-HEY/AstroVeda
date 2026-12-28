export type ToolSlug =
  | "nakshatra-finder"
  | "rashi-finder"
  | "mangal-dosha"
  | "kaal-sarp-dosha"
  | "shani-sade-sati"
  | "planetary-transit"
  | "muhurat-finder"
  | "festival-calendar"
  | "dasha-calculator"
  | "yoga-finder";

export interface ToolMeta {
  slug: ToolSlug;
  title: string;
  shortTitle: string;
  category: "Identity" | "Dosha & Yoga" | "Transit & Time" | "Calendar";
  inputMode: "birth" | "transit" | "city-date";
  intro: string;
  interpretationNote: string;
  faq: Array<{ q: string; a: string }>;
}

export const ASTRO_TOOLS: ToolMeta[] = [
  {
    slug: "nakshatra-finder",
    title: "Nakshatra Finder",
    shortTitle: "Nakshatra Finder",
    category: "Identity",
    inputMode: "birth",
    intro:
      "Calculate your exact Janma Nakshatra (birth star among the 27 lunar mansions), Pada (quarter 1–4), and ruling Vimshottari planet using your real birth Moon longitude.",
    interpretationNote:
      "Janma Nakshatra anchors Vimshottari Dasha timing and traditional Vedic naming/temperament associations.",
    faq: [
      {
        q: "How is Nakshatra calculated?",
        a: "Each Nakshatra spans 13°20' (360° ÷ 27) of the sidereal zodiac using Lahiri ayanamsa. The Moon's longitude at your exact birth time determines the star and Pada.",
      },
      {
        q: "Why does exact birth time matter?",
        a: "The Moon moves roughly 13° per day (~1° every 2 hours), so even a short time shift can change the Nakshatra or Pada.",
      },
    ],
  },
  {
    slug: "rashi-finder",
    title: "Rashi (Moon Sign) Finder",
    shortTitle: "Rashi Finder",
    category: "Identity",
    inputMode: "birth",
    intro:
      "Discover both your Vedic Chandra Rashi (Moon Sign) and Lagna (Ascendant) calculated live using our sidereal Lahiri ephemeris engine.",
    interpretationNote:
      "In Vedic astrology, daily horoscopes and transit interpretations are traditionally read from Chandra Rashi (Moon sign) rather than the Western Sun sign.",
    faq: [
      {
        q: "How does Rashi differ from Western zodiac signs?",
        a: "Vedic Rashi uses the sidereal zodiac (subtracting the Lahiri ayanamsa) and focuses on the Moon's sign rather than the tropical Sun sign.",
      },
    ],
  },
  {
    slug: "mangal-dosha",
    title: "Mangal Dosha Calculator",
    shortTitle: "Mangal Dosha",
    category: "Dosha & Yoga",
    inputMode: "birth",
    intro:
      "Evaluate Mars (Mangala) house placement relative to your Ascendant to check the traditional houses (1, 2, 4, 7, 8, and 12) associated with Kuja/Mangal Dosha.",
    interpretationNote:
      "Traditional Jyotish evaluates Mangal Dosha alongside classical cancellation rules and both partners' overall charts rather than as an isolated verdict.",
    faq: [
      {
        q: "Which houses are checked for Mangal Dosha?",
        a: "Classical traditions commonly check Mars in houses 1, 2, 4, 7, 8, or 12 from Lagna (with regional variations regarding house 2).",
      },
    ],
  },
  {
    slug: "kaal-sarp-dosha",
    title: "Kaal Sarp Dosha Analysis",
    shortTitle: "Kaal Sarp Dosha",
    category: "Dosha & Yoga",
    inputMode: "birth",
    intro:
      "Check whether all seven classical planets (Sun through Saturn) fall strictly on one side of your real calculated Rahu–Ketu nodal axis.",
    interpretationNote:
      "Kaal Sarp is a modern-popularized traditional pattern symbolic of focus and life intensity — not a deterministic curse.",
    faq: [
      {
        q: "Which planets are included in the check?",
        a: "The seven classical visible bodies: Surya, Chandra, Mangala, Budha, Guru, Shukra, and Shani relative to the Rahu–Ketu axis.",
      },
    ],
  },
  {
    slug: "shani-sade-sati",
    title: "Shani Sade Sati Calculator",
    shortTitle: "Shani Sade Sati",
    category: "Transit & Time",
    inputMode: "birth",
    intro:
      "Compare today's live sidereal Saturn (Shani) position against your natal Moon sign to check whether you are currently experiencing the 7.5-year Sade Sati cycle.",
    interpretationNote:
      "Rising (12th), Peak (1st), and Setting (2nd) phases traditionally invite patience, discipline, and steady effort rather than fear.",
    faq: [
      {
        q: "What are the three phases of Sade Sati?",
        a: "12th house from Moon (Rising), 1st house/same sign as Moon (Peak), and 2nd house from Moon (Setting) — each lasting roughly 2.5 years.",
      },
    ],
  },
  {
    slug: "planetary-transit",
    title: "Live Planetary Transit (Gochar)",
    shortTitle: "Planetary Transit",
    category: "Transit & Time",
    inputMode: "transit",
    intro:
      "Inspect the real-time sidereal (Lahiri) positions, zodiac signs, degrees, Nakshatras, and retrograde status of all nine Navgrahas right now.",
    interpretationNote:
      "Computed live server-side via astronomy-engine for the selected city and current timestamp.",
    faq: [
      {
        q: "What is Gochar?",
        a: "Gochar refers to the ongoing real-time movement of planets through the zodiac compared against a person's natal Moon chart.",
      },
    ],
  },
  {
    slug: "muhurat-finder",
    title: "Daily Muhurat & Rahu Kaal Finder",
    shortTitle: "Muhurat Finder",
    category: "Calendar",
    inputMode: "city-date",
    intro:
      "Calculate your selected city's exact local Sunrise, Sunset, Tithi, Nakshatra, Yoga, Karana, and Rahu Kaal window for mindful daily planning.",
    interpretationNote:
      "Full marriage/Griha Pravesh Muhurat selection requires matching both individuals' charts with a qualified Vedic scholar.",
    faq: [
      {
        q: "How is Rahu Kaal computed?",
        a: "Rahu Kaal divides actual local daylight (Sunrise to Sunset) into 8 equal parts and selects the classical weekday slot.",
      },
    ],
  },
  {
    slug: "festival-calendar",
    title: "Lunar Festival & Vrat Calendar",
    shortTitle: "Festival Calendar",
    category: "Calendar",
    inputMode: "city-date",
    intro:
      "View all astronomically detected lunar observances (Ekadashi, Pradosh, Purnima, Amavasya) for any month and city.",
    interpretationNote:
      "Computed live from exact lunar elongation (Tithi) at local sunrise.",
    faq: [
      {
        q: "Why can Ekadashi dates vary by city?",
        a: "Vedic observances are anchored to the Tithi prevailing at local sunrise, which shifts slightly across longitudes and timezones.",
      },
    ],
  },
  {
    slug: "dasha-calculator",
    title: "Vimshottari Dasha Calculator",
    shortTitle: "Dasha Calculator",
    category: "Transit & Time",
    inputMode: "birth",
    intro:
      "Calculate your complete 120-year Vimshottari Mahadasha and Antardasha timeline directly from your real birth Moon Nakshatra balance.",
    interpretationNote:
      "Traditional planetary periods highlight shifting thematic chapters over a lifetime.",
    faq: [
      {
        q: "What determines the starting Mahadasha?",
        a: "The ruling planet of your Janma Nakshatra (birth Moon star) sets the starting Mahadasha, prorated by remaining progress inside that star.",
      },
    ],
  },
  {
    slug: "yoga-finder",
    title: "Classical Yoga Finder",
    shortTitle: "Yoga Finder",
    category: "Dosha & Yoga",
    inputMode: "birth",
    intro:
      "Scan your real calculated birth chart for classical Jyotish Yogas including Gaja Kesari, Budhaditya, Chandra-Mangala, and Pancha Mahapurusha Yogas.",
    interpretationNote:
      "Yogas represent traditional planetary patterns read alongside overall chart dignity and Dasha timing.",
    faq: [
      {
        q: "Does a detected Yoga guarantee specific events?",
        a: "No. In classical Vedic astrology, Yogas are symbolic patterns whose expression depends on overall chart balance and personal choices.",
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolMeta | undefined {
  return ASTRO_TOOLS.find((t) => t.slug === slug);
}
