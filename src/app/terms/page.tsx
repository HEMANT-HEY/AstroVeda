import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Terms and Conditions | AstroVeda",
  description: "Terms of use for accessing AstroVeda's Vedic astrology tools, charts, and educational content.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPageLayout title="Terms and Conditions">
      <p>
        By accessing AstroVeda, you agree to use its astronomical charts,
        Panchang timings, and educational astrology articles for personal,
        cultural, and informational purposes only.
      </p>
      <p>
        You agree not to scrape, automate abuse against, or disrupt our
        calculation endpoints. All original content, artwork, and code remain
        the intellectual property of AstroVeda.
      </p>
      <p>
        Traditional astrology interpretations are provided &ldquo;as is&rdquo;
        without warranties of predictive accuracy.
      </p>
    </PolicyPageLayout>
  );
}
