import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Astrology Disclaimer | AstroVeda",
  description: "Important disclaimer explaining that Vedic astrology interpretations on AstroVeda are traditional belief-based frameworks, not scientific predictions.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <PolicyPageLayout title="Astrology Disclaimer">
      <p>
        While planetary longitudes, Ascendant degrees, Nakshatras, and sunrise/sunset
        timings are computed astronomically, traditional Vedic astrology
        interpretations (including Yogas, Doshas, Ashtakoota Guna Milan, and
        editorial horoscopes) are <strong>belief-based cultural frameworks</strong> —
        not scientifically established predictions.
      </p>
      <p>
        AstroVeda never provides medical, legal, psychological, or financial
        advice, and makes no deterministic claims about health, death, marriage,
        or wealth outcomes. Always consult qualified licensed professionals for
        important life decisions.
      </p>
    </PolicyPageLayout>
  );
}
