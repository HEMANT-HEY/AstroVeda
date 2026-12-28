import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "About Us | AstroVeda",
  description: "Learn about AstroVeda's mission to pair ancient Vedic wisdom with transparent astronomical calculation engines.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PolicyPageLayout title="About AstroVeda">
      <p>
        AstroVeda is a modern Vedic astrology platform inspired by the serene
        wisdom of ancient Indian Maharishis and classical Jyotish Shastra.
      </p>
      <p>
        Unlike cluttered portals that hide behind vague claims, AstroVeda
        separates empirical astronomy from traditional astrological symbolism.
        Our Kundli, matching, and Panchang calculations run live using the
        MIT-licensed <code>astronomy-engine</code> library (VSOP87 / ELP2000-82B
        standards) with Lahiri ayanamsa.
      </p>
      <p>
        Every design decision aims to provide calm clarity, mobile accessibility,
        and honest transparency.
      </p>
    </PolicyPageLayout>
  );
}
