import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Contact Us | AstroVeda",
  description: "Contact the AstroVeda team for feedback, calculation questions, or editorial inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PolicyPageLayout title="Contact Us">
      <p>
        We welcome feedback on calculation clarity, accessibility, educational
        articles, and feature requests.
      </p>
      <div className="rounded-2xl border border-[#F5C76A]/25 bg-[#090B24]/60 p-5 text-xs">
        <p className="font-semibold text-[#F5C76A]">Editorial & Support Email</p>
        <p className="mt-1 text-[#F7F3FF]">support@astroveda.example.com</p>
        <p className="mt-2 text-[#B9B4D5]/80">
          Replace this placeholder contact address with your active domain
          inbox before submitting for Google AdSense review.
        </p>
      </div>
    </PolicyPageLayout>
  );
}
