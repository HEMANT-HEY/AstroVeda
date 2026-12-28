import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { BLOG_ARTICLES } from "@/data/blogData";

export const metadata: Metadata = {
  title: "Vedic Astrology Blog & Knowledge Hub | AstroVeda",
  description:
    "Original, balanced articles on Jyotish Shastra, the nine Navgrahas, North vs South Indian Kundli charts, and Ashtakoota Guna Milan compatibility.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "AstroVeda Journal",
          description: "Original articles on Vedic astrology, Kundli charts, and Navgraha symbolism.",
        }}
      />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#B9B4D5]">
          <Link href="/" className="hover:text-[#F5C76A]">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-[#F5C76A]">Blog</span>
        </nav>

        <header className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5C76A]/35 bg-[#101535]/75 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5C76A]">
            <BookOpen className="h-3.5 w-3.5" />
            AstroVeda Journal
          </div>
          <h1 className="font-display text-3xl font-semibold text-[#F7F3FF] sm:text-5xl">
            Vedic Astrology <span className="text-gold-gradient">Articles</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#B9B4D5]">
            Clear, original educational guides bridging classical Jyotish wisdom
            and modern astronomical understanding.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="glass-cosmic group flex flex-col rounded-3xl p-6 transition hover:-translate-y-1"
            >
              <div className="mb-4 flex items-center justify-between text-[11px]">
                <span className="rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-3 py-0.5 text-[#48D9E8]">
                  {article.category}
                </span>
                <span className="text-[#B9B4D5]/75">{article.readTime}</span>
              </div>
              <h2 className="font-display text-lg font-semibold leading-snug text-[#F7F3FF]">
                {article.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B9B4D5]">
                {article.description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-[#B9B4D5]/12 pt-4 text-xs">
                <span className="text-[#B9B4D5]/80">{article.publishedAt}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#F5C76A]">
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
