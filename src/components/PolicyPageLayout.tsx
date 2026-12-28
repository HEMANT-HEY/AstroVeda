import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CosmicBackground from "./CosmicBackground";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PolicyPageLayout({
  title,
  updatedAt = "December 2026",
  children,
}: {
  title: string;
  updatedAt?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/70 px-4 py-1.5 text-xs font-medium text-[#B9B4D5] transition hover:border-[#F5C76A]/60 hover:text-[#F5C76A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <article className="glass-cosmic rounded-3xl p-7 sm:p-10">
          <header className="border-b border-[#B9B4D5]/15 pb-5">
            <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2 text-xs text-[#48D9E8]">
              Last updated: {updatedAt}
            </p>
          </header>

          <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#B9B4D5]">
            {children}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
