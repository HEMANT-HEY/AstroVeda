import type { MetadataRoute } from "next";
import { NAVGRAHAS } from "@/data/astroData";
import { HOROSCOPE_ENTRIES } from "@/data/horoscopeData";
import { ASTRO_TOOLS } from "@/data/toolsData";
import { BLOG_ARTICLES } from "@/data/blogData";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://astroveda.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const coreRoutes = [
    "",
    "/kundli",
    "/matching",
    "/panchang",
    "/navgraha",
    "/horoscope",
    "/tools",
    "/blog",
    "/privacy-policy",
    "/terms",
    "/about",
    "/contact",
    "/disclaimer",
    "/cookie-policy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.9,
  }));

  const navgrahaRoutes = NAVGRAHAS.map((p) => ({
    url: `${SITE_URL}/navgraha/${p.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const horoscopeRoutes = HOROSCOPE_ENTRIES.map((e) => ({
    url: `${SITE_URL}/horoscope/${e.sign.id}`,
    lastModified,
    changeFrequency: "daily" as const,
    priority: 0.85,
  }));

  const toolRoutes = ASTRO_TOOLS.map((t) => ({
    url: `${SITE_URL}/tools/${t.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = BLOG_ARTICLES.map((a) => ({
    url: `${SITE_URL}/blog/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...coreRoutes,
    ...navgrahaRoutes,
    ...horoscopeRoutes,
    ...toolRoutes,
    ...blogRoutes,
  ];
}
