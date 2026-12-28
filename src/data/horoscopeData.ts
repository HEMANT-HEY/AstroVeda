import { ZODIAC_SIGNS, type ZodiacSign } from "./astroData";

export type HoroscopePeriod = "daily" | "weekly" | "monthly" | "yearly";

export interface HoroscopeEntry {
  sign: ZodiacSign;
  modality: "Movable (Chara)" | "Fixed (Sthira)" | "Dual (Dwiswabhava)";
  rulerSlug: string;
  luckyColor: string;
  luckyDay: string;
  strengths: string[];
  growthAreas: string[];
  editorial: Record<
    HoroscopePeriod,
    {
      headline: string;
      overview: string;
      focus: string;
    }
  >;
}

const SIGN_META: Record<
  string,
  {
    modality: HoroscopeEntry["modality"];
    rulerSlug: string;
    luckyColor: string;
    luckyDay: string;
    strengths: string[];
    growthAreas: string[];
  }
> = {
  aries: {
    modality: "Movable (Chara)",
    rulerSlug: "mangala",
    luckyColor: "Crimson & Gold",
    luckyDay: "Tuesday",
    strengths: ["Courageous initiative", "Direct honesty", "High vitality"],
    growthAreas: ["Patience in pacing", "Active listening"],
  },
  taurus: {
    modality: "Fixed (Sthira)",
    rulerSlug: "shukra",
    luckyColor: "Ivory & Emerald",
    luckyDay: "Friday",
    strengths: ["Steadfast loyalty", "Aesthetic appreciation", "Calm endurance"],
    growthAreas: ["Embracing change", "Letting go of stubborn habits"],
  },
  gemini: {
    modality: "Dual (Dwiswabhava)",
    rulerSlug: "budha",
    luckyColor: "Mint & Celestial Cyan",
    luckyDay: "Wednesday",
    strengths: ["Quick intellect", "Adaptable communication", "Curiosity"],
    growthAreas: ["Sustained focus", "Grounding scattered ideas"],
  },
  cancer: {
    modality: "Movable (Chara)",
    rulerSlug: "chandra",
    luckyColor: "Silver & Moonlight White",
    luckyDay: "Monday",
    strengths: ["Deep intuition", "Protective care", "Emotional memory"],
    growthAreas: ["Healthy boundaries", "Releasing past worries"],
  },
  leo: {
    modality: "Fixed (Sthira)",
    rulerSlug: "surya",
    luckyColor: "Saffron & Divine Gold",
    luckyDay: "Sunday",
    strengths: ["Generous warmth", "Natural leadership", "Creative dignity"],
    growthAreas: ["Humility in teamwork", "Sharing the spotlight"],
  },
  virgo: {
    modality: "Dual (Dwiswabhava)",
    rulerSlug: "budha",
    luckyColor: "Forest Green & Cream",
    luckyDay: "Wednesday",
    strengths: ["Thoughtful precision", "Service-minded clarity", "Discernment"],
    growthAreas: ["Softening perfectionism", "Self-compassion"],
  },
  libra: {
    modality: "Movable (Chara)",
    rulerSlug: "shukra",
    luckyColor: "Lavender & Pearl",
    luckyDay: "Friday",
    strengths: ["Diplomatic grace", "Fair judgment", "Artistic harmony"],
    growthAreas: ["Decisive choices", "Honoring personal needs"],
  },
  scorpio: {
    modality: "Fixed (Sthira)",
    rulerSlug: "mangala",
    luckyColor: "Deep Indigo & Maroon",
    luckyDay: "Tuesday",
    strengths: ["Emotional depth", "Resilient focus", "Investigative insight"],
    growthAreas: ["Trust & openness", "Releasing resentment"],
  },
  sagittarius: {
    modality: "Dual (Dwiswabhava)",
    rulerSlug: "guru",
    luckyColor: "Amber & Saffron",
    luckyDay: "Thursday",
    strengths: ["Philosophical optimism", "Truth-seeking", "Expansive vision"],
    growthAreas: ["Attention to details", "Consistent follow-through"],
  },
  capricorn: {
    modality: "Movable (Chara)",
    rulerSlug: "shani",
    luckyColor: "Slate Blue & Charcoal",
    luckyDay: "Saturday",
    strengths: ["Disciplined mastery", "Responsibility", "Long-term patience"],
    growthAreas: ["Emotional warmth", "Resting without guilt"],
  },
  aquarius: {
    modality: "Fixed (Sthira)",
    rulerSlug: "shani",
    luckyColor: "Electric Cyan & Violet",
    luckyDay: "Saturday",
    strengths: ["Original thinking", "Humanitarian vision", "Objectivity"],
    growthAreas: ["Emotional presence", "Connecting heart to ideals"],
  },
  pisces: {
    modality: "Dual (Dwiswabhava)",
    rulerSlug: "guru",
    luckyColor: "Seafoam & Soft Gold",
    luckyDay: "Thursday",
    strengths: ["Compassionate empathy", "Spiritual imagination", "Devotion"],
    growthAreas: ["Practical structure", "Clear energetic boundaries"],
  },
};

export const HOROSCOPE_ENTRIES: HoroscopeEntry[] = ZODIAC_SIGNS.map((sign) => {
  const meta = SIGN_META[sign.id];
  return {
    sign,
    ...meta,
    editorial: {
      daily: {
        headline: `Mindful ${sign.element} Energy for ${sign.name}`,
        overview: `As a ${sign.element.toLowerCase()} sign guided by ${sign.ruler}, today favors calm intention over rushed reaction. Pause before major commitments and give extra attention to clear, honest conversations.`,
        focus: `Reflect on one practical habit aligned with your ${meta.strengths[0].toLowerCase()}.`,
      },
      weekly: {
        headline: `Balancing Effort & Reflection`,
        overview: `This week highlights themes connected to ${sign.ruler}: steady pacing, thoughtful communication, and aligning daily tasks with deeper values. Mid-week invites quiet reassessment before closing ongoing plans.`,
        focus: `Watch for moments to practice ${meta.growthAreas[0].toLowerCase()}.`,
      },
      monthly: {
        headline: `Steady Growth Across Your ${sign.hindi} Themes`,
        overview: `Across this lunar cycle, ${sign.name} natives may feel drawn to refine routines, strengthen trusted relationships, and invest energy into meaningful learning rather than scattered distractions.`,
        focus: `Review priorities early in the month and celebrate incremental milestones.`,
      },
      yearly: {
        headline: `Long-Term Wisdom & Purpose`,
        overview: `This year invites ${sign.name} to harmonize its natural ${meta.strengths[0].toLowerCase()} with greater patience and discernment. Major personal shifts benefit most from grounding, mentorship, and consistent dharma.`,
        focus: `Build durable foundations across career, family, and inner contemplation.`,
      },
    },
  };
});

export function getHoroscopeBySlug(slug: string): HoroscopeEntry | undefined {
  return HOROSCOPE_ENTRIES.find((entry) => entry.sign.id === slug);
}
