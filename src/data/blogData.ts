export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string; // YYYY-MM-DD
  readTime: string;
  toc: Array<{ id: string; heading: string }>;
  sections: Array<{ id: string; heading: string; paragraphs: string[] }>;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "understanding-navgraha-symbolism",
    category: "Navgraha",
    title: "Understanding the Nine Navgrahas: Symbolism Beyond Astronomy",
    description:
      "Learn how classical Indian Jyotish differentiates the nine Navgrahas — luminaries, physical planets, and shadow lunar nodes — from modern orbital astronomy.",
    author: "AstroVeda Editorial Desk",
    publishedAt: "2026-12-20",
    readTime: "6 min read",
    toc: [
      { id: "three-groups", heading: "Three Categories of Navgrahas" },
      { id: "geocentric-frame", heading: "Why Jyotish Uses a Geocentric Frame" },
      { id: "nodes", heading: "Rahu and Ketu as Eclipse Nodes" },
    ],
    sections: [
      {
        id: "three-groups",
        heading: "Three Categories of Navgrahas",
        paragraphs: [
          "The word Navgraha literally translates to 'nine celestial influencers.' Rather than claiming all nine are planets in the modern astrophysical sense, classical Jyotish observes three distinct categories visible from Earth: two luminaries (Surya and Chandra), five classical naked-eye planets (Mangala, Budha, Guru, Shukra, and Shani), and two calculated lunar nodes (Rahu and Ketu).",
          "Recognizing this distinction helps modern readers appreciate Vedic astronomy accurately while respecting traditional symbolic interpretations.",
        ],
      },
      {
        id: "geocentric-frame",
        heading: "Why Jyotish Uses a Geocentric Frame",
        paragraphs: [
          "Modern astrophysics centers the Solar System on the Sun (heliocentric). Vedic astrology uses Earth as the observer's coordinate origin (geocentric) simply because every human birth occurs on Earth's surface.",
          "Using sidereal longitudes adjusted by the Lahiri ayanamsa, astronomical engines compute exact rising signs, Nakshatras, and apparent retrograde motion as viewed from the birthplace.",
        ],
      },
      {
        id: "nodes",
        heading: "Rahu and Ketu as Eclipse Nodes",
        paragraphs: [
          "Rahu (North Node) and Ketu (South Node) are not physical spheres. They mark the exact geometric intersections where the Moon's inclined orbital plane crosses Earth's ecliptic plane.",
          "Because they lie exactly 180 degrees apart and regress slowly across the zodiac over ~18.6 years, ancient astronomers tracked them precisely to forecast solar and lunar eclipses.",
        ],
      },
    ],
  },
  {
    slug: "north-vs-south-indian-kundli",
    category: "Kundli Guide",
    title: "North Indian vs South Indian Kundli Charts Explained",
    description:
      "Compare the diamond-shaped North Indian Lagna chart and the square South Indian Rashi chart — two sacred ways to visualize the exact same sky.",
    author: "AstroVeda Research Team",
    publishedAt: "2026-12-22",
    readTime: "5 min read",
    toc: [
      { id: "same-data", heading: "Same Astronomical Data, Different Layouts" },
      { id: "north-style", heading: "Reading the North Indian Diamond Chart" },
      { id: "south-style", heading: "Reading the South Indian Square Chart" },
    ],
    sections: [
      {
        id: "same-data",
        heading: "Same Astronomical Data, Different Layouts",
        paragraphs: [
          "Beginners often worry that switching chart styles changes their birth chart. It does not. Planetary longitudes, signs, houses, Nakshatras, and Dashas remain mathematically identical across both layouts.",
        ],
      },
      {
        id: "north-style",
        heading: "Reading the North Indian Diamond Chart",
        paragraphs: [
          "In the North Indian style, the twelve houses (Bhavas) are fixed in position. The top central diamond is always the 1st house (Lagna), and houses progress counter-clockwise from 1 to 12. The numbers written inside each house indicate the zodiac sign (1 = Aries/Mesha through 12 = Pisces/Meena).",
        ],
      },
      {
        id: "south-style",
        heading: "Reading the South Indian Square Chart",
        paragraphs: [
          "In the South Indian style, the twelve zodiac signs are fixed around a 4×4 perimeter. Pisces occupies the top-left corner, followed clockwise by Aries, Taurus, and so on. A diagonal mark indicates the Ascendant (Lagna) sign.",
        ],
      },
    ],
  },
  {
    slug: "ashtakoota-guna-milan-explained",
    category: "Marriage Astrology",
    title: "The Eight Pillars of Ashtakoota Guna Milan (36 Points)",
    description:
      "A clear, balanced overview of Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi compatibility in classical Vedic matching.",
    author: "AstroVeda Editorial Desk",
    publishedAt: "2026-12-25",
    readTime: "7 min read",
    toc: [
      { id: "eight-kootas", heading: "Understanding the 36-Point Scale" },
      { id: "holistic-view", heading: "Why Numbers Alone Are Never the Whole Story" },
    ],
    sections: [
      {
        id: "eight-kootas",
        heading: "Understanding the 36-Point Scale",
        paragraphs: [
          "Ashtakoota means 'eightfold.' Each koota carries an ascending maximum weight summing cleanly to 36: Varna (1), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7), and Nadi (8).",
          "All eight comparisons derive strictly from both individuals' true sidereal Moon longitudes and Janma Nakshatras.",
        ],
      },
      {
        id: "holistic-view",
        heading: "Why Numbers Alone Are Never the Whole Story",
        paragraphs: [
          "Traditional scholars emphasize evaluating planetary strength, Navamsa (D9), mutual communication, and shared life values alongside Ashtakoota scoring. It is a cultural reflection framework — not a deterministic forecast.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
