import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { BLOG_ARTICLES, getArticleBySlug } from "@/data/blogData";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found | AstroVeda" };
  return {
    title: `${article.title} | AstroVeda`,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      authors: [article.author],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />
      <Navbar />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          datePublished: article.publishedAt,
          author: { "@type": "Organization", name: article.author },
          publisher: { "@type": "Organization", name: "AstroVeda" },
        }}
      />

      <main className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#B9B4D5]">
          <Link href="/" className="hover:text-[#F5C76A]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-[#F5C76A]">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-[#F5C76A]">{article.category}</span>
        </nav>

        <article className="glass-cosmic rounded-3xl p-7 sm:p-10">
          <header className="border-b border-[#B9B4D5]/15 pb-6">
            <span className="rounded-full border border-[#48D9E8]/35 bg-[#48D9E8]/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#48D9E8]">
              {article.category}
            </span>
            <h1 className="font-display mt-4 text-3xl font-semibold leading-tight text-[#F7F3FF] sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#B9B4D5] sm:text-base">
              {article.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#B9B4D5]/85">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#F5C76A]" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#48D9E8]" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#F5C76A]" />
                {article.readTime}
              </span>
            </div>
          </header>

          {/* Table of Contents */}
          <nav className="my-6 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-4 text-xs">
            <p className="mb-2 font-display text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
              Table of Contents
            </p>
            <ol className="list-decimal space-y-1 pl-5 text-[#48D9E8]">
              {article.toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="hover:underline">
                    {t.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Article Body */}
          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24">
                <h2 className="font-display text-xl font-semibold text-[#F7F3FF] sm:text-2xl">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#B9B4D5] sm:text-base">
                  {sec.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        {/* Related Articles */}
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-[#F7F3FF]">
              Related Articles
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#48D9E8] hover:text-[#F5C76A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Articles
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="glass-cosmic-soft group rounded-2xl p-5 transition hover:border-[#F5C76A]/45"
              >
                <p className="text-[10px] uppercase tracking-wider text-[#48D9E8]">
                  {r.category}
                </p>
                <h3 className="font-display mt-1 text-base font-semibold text-[#F7F3FF]">
                  {r.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C76A]">
                  Read More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
