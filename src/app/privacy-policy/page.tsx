import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | AstroVeda",
  description: "How AstroVeda handles birth details, local browser storage, cookies, and privacy.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout title="Privacy Policy">
      <section>
        <h2 className="font-display text-lg font-semibold text-[#F7F3FF]">
          1. Local-First Birth Details
        </h2>
        <p className="mt-2">
          Birth details entered on the Free Janam Kundli form are stored locally
          inside your browser&apos;s <code>localStorage</code> and sent only to
          our calculation API endpoint when you request a live chart computation.
        </p>
      </section>
      <section>
        <h2 className="font-display text-lg font-semibold text-[#F7F3FF]">
          2. Future Advertising Disclosure
        </h2>
        <p className="mt-2">
          AstroVeda currently has all advertisement placements disabled. If
          Google AdSense or other partners are enabled in the future following
          review and approval, this policy will be updated to explain third-party
          cookies and opt-out controls.
        </p>
      </section>
      <section>
        <h2 className="font-display text-lg font-semibold text-[#F7F3FF]">
          3. Admin Security
        </h2>
        <p className="mt-2">
          Administrative sign-in uses encrypted, <code>HttpOnly</code> session
          cookies restricted to authorized administrators only.
        </p>
      </section>
    </PolicyPageLayout>
  );
}
