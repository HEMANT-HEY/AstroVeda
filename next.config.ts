import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/free-kundli", destination: "/kundli", permanent: true },
      { source: "/kundli-matching", destination: "/matching", permanent: true },
      { source: "/daily-horoscope", destination: "/horoscope", permanent: true },
      { source: "/weekly-horoscope", destination: "/horoscope", permanent: true },
      { source: "/monthly-horoscope", destination: "/horoscope", permanent: true },
      { source: "/nakshatra", destination: "/tools/nakshatra-finder", permanent: true },
      { source: "/mangal-dosha", destination: "/tools/mangal-dosha", permanent: true },
      { source: "/shani-sade-sati", destination: "/tools/shani-sade-sati", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
