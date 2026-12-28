import type { Metadata } from "next";
import PolicyPageLayout from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Cookie Policy | AstroVeda",
  description: "Details on essential session cookies, local storage, and future advertising cookie disclosure for AstroVeda.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <PolicyPageLayout title="Cookie Policy">
      <p>
        AstroVeda uses minimal essential storage:
      </p>
      <ul className="list-disc space-y-2 pl-5">
        <li>
          <strong>Browser <code>localStorage</code>:</strong> Keeps your birth
          details locally on your device for convenient Kundli chart generation
          and editing.
        </li>
        <li>
          <strong>Admin Session Cookie:</strong> An <code>HttpOnly</code>{" "}
          cookie used strictly when an authorized administrator signs into{" "}
          <code>/admin</code>.
        </li>
        <li>
          <strong>Advertising Cookies:</strong> None are active while AdSense
          placements remain disabled. Before enabling ads post-approval, a
          compliant consent banner will be activated where required by law.
        </li>
      </ul>
    </PolicyPageLayout>
  );
}
