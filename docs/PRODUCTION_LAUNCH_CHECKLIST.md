# AstroVeda Production Launch Checklist

Last audited: 2026-12-28

## 1. Completed & Verified in Codebase
- [x] Next.js 16.5.3 + React 19.3.1 + TypeScript strict build passes (`64/64` static/SSG routes + `7` dynamic API routes).
- [x] Complete cosmic design system, Maharishi hero artwork, reduced-motion accessibility support.
- [x] Real MIT-licensed `astronomy-engine` calculation engine (`EphemerisService`, `AyanamsaService`, `AscendantService`, `NakshatraService`, `PlanetaryPositionService`, `DashaService`, `BirthChartService`).
- [x] Full Kundli form with local 36-city dataset & validation (`/kundli`, `/kundli/prepare`).
- [x] Interactive Kundli result with North/South Indian SVG charts, `D1–D60` Shodashvarga, 15-section bilingual analysis, Yogas/Doshas, Vimshottari Dasha (`/kundli/result`).
- [x] Printable / PDF-ready Kundli report with `@page` pagination, Table of Contents, and Share (`/kundli/report`).
- [x] Real two-person Ashtakoota Guna Milan matching & Mangal Dosha comparison (`/matching`).
- [x] Real location-based daily/monthly Panchang & lunar observances (`/panchang`).
- [x] All 12 Horoscope & Zodiac pages (`/horoscope`, `/horoscope/[sign]`).
- [x] All 10 live Astrology Tools (`/tools`, `/tools/[slug]`).
- [x] Original Astrology Blog (`/blog`, `/blog/[slug]`) with JSON-LD `Article` schema.
- [x] Dynamic `sitemap.xml`, `robots.txt`, canonical 301 redirects, Open Graph & Twitter metadata.
- [x] All 6 legal/trust pages (`/privacy-policy`, `/terms`, `/about`, `/contact`, `/disclaimer`, `/cookie-policy`).
- [x] Policy-safe `AdUnit` component (all 7 slots disabled by default; zero fake ads).
- [x] Protected Admin Panel (`/admin/login`, `/admin`) with HMAC-SHA256 HttpOnly cookie auth, RBAC, and audit logging.

---

## 2. Pending Owner Actions Before Public Launch (Not Yet Done)
- [ ] **Environment Variables**: Create `.env.local` / hosting secrets for `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` (min 16–32 random chars), and `NEXT_PUBLIC_SITE_URL` (your real HTTPS domain).
- [ ] **Production Database**: Replace local JSON file store (`data/admin-store.json`) with a managed database (PostgreSQL / Supabase / Neon / Drizzle) for multi-instance serverless deployments and automated backups.
- [ ] **Hosting & HTTPS**: Deploy to Vercel, Netlify, or Cloudflare Workers with custom domain and enforced HTTPS.
- [ ] **Contact Email**: Replace `support@astroveda.example.com` in `/contact` with your active monitored email inbox.
- [ ] **Error Monitoring**: Connect Sentry or hosting log drains for runtime 5xx monitoring.
- [ ] **Privacy-Friendly Analytics**: Wire Plausible / Umami / GA4 (with cookie consent where legally required) to populate live visitor counters.
- [ ] **Google Search Console**: Verify domain ownership and submit `https://YOUR-DOMAIN/sitemap.xml` (see `docs/SEO_SEARCH_CONSOLE.md`).
- [ ] **Cross-Browser / Device Manual QA**: Verify interactively on real **Chrome, Firefox, Safari, Android, and iOS** devices (automated Chrome DevTools QA was unavailable locally without remote debugging enabled).
- [ ] **Ephemeris Cross-Check**: Spot-check additional historical reference charts against NASA JPL Horizons or the Indian Astronomical Ephemeris before paid offerings.
- [ ] **AdSense Submission**: Only enable `AdUnit` slots via `/admin` after Google AdSense review & approval (approval is never guaranteed).
