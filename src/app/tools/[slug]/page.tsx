import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, HelpCircle } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolRunnerClient from "@/components/ToolRunnerClient";
import { ASTRO_TOOLS, getToolBySlug } from "@/data/toolsData";

export function generateStaticParams() {
  return ASTRO_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool Not Found | AstroVeda" };
  return {
    title: `${tool.title} | AstroVeda`,
    description: tool.intro,
  };
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const related = ASTRO_TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 3);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <Link
          href="/tools"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#B9B4D5]/25 bg-[#101535]/70 px-4 py-1.5 text-xs font-medium text-[#B9B4D5] transition hover:border-[#F5C76A]/60 hover:text-[#F5C76A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All 10 Astrology Tools
        </Link>

        <header className="mb-8">
          <span className="rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#48D9E8]">
            {tool.category} • Live Astronomical Tool
          </span>
          <h1 className="font-display mt-3 text-3xl font-semibold text-[#F7F3FF] sm:text-5xl">
            {tool.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B9B4D5] sm:text-base">
            {tool.intro}
          </p>
        </header>

        <ToolRunnerClient
          slug={tool.slug}
          inputMode={tool.inputMode}
          interpretationNote={tool.interpretationNote}
        />

        {/* Tool FAQs */}
        <section className="mt-10 space-y-3">
          <h2 className="font-display inline-flex items-center gap-2 text-xl font-semibold text-[#F7F3FF]">
            <HelpCircle className="h-5 w-5 text-[#F5C76A]" />
            Frequently Asked Questions
          </h2>
          {tool.faq.map((item) => (
            <div key={item.q} className="glass-cosmic-soft rounded-2xl p-5 text-sm">
              <p className="font-semibold text-[#F7F3FF]">{item.q}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#B9B4D5]">{item.a}</p>
            </div>
          ))}
        </section>

        {/* Related Tools */}
        <section className="mt-12">
          <h2 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
            Related Tools
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/tools/${r.slug}`}
                className="glass-cosmic-soft group rounded-2xl p-5 transition hover:border-[#F5C76A]/45"
              >
                <p className="font-display text-sm font-semibold text-[#F7F3FF]">
                  {r.shortTitle}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#48D9E8]">
                  Open
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
