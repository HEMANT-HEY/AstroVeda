# Google Search Console Verification Guide

## 1. Set Production URL
Set `NEXT_PUBLIC_SITE_URL` in your hosting environment variables to your verified live HTTPS domain (e.g. `https://astroveda.com`).

Both `src/app/sitemap.ts` and `src/app/robots.ts` automatically read `NEXT_PUBLIC_SITE_URL`.

## 2. Verify Ownership in Google Search Console
1. Sign in to [Google Search Console](https://search.google.com/search-console).
2. Add a **Domain** or **URL-prefix** property for your live site.
3. Choose either:
   - **DNS TXT Record** (recommended for whole-domain properties), OR
   - **HTML Meta Tag** — add `verification: { google: "YOUR_CODE" }` in `src/app/layout.tsx`.

## 3. Submit XML Sitemap
Once verified, navigate to **Sitemaps** in Search Console and submit:
```
https://YOUR-DOMAIN/sitemap.xml
```

## 4. Verify `robots.txt` & Canonical URLs
- Confirm `https://YOUR-DOMAIN/robots.txt` allows public pages and disallows `/admin` and `/api/`.
- Confirm alias URLs (`/free-kundli`, `/kundli-matching`, `/daily-horoscope`, `/weekly-horoscope`, `/monthly-horoscope`, `/nakshatra`, `/mangal-dosha`, `/shani-sade-sati`) permanently redirect (`301`) to their single canonical route to prevent duplicate-content penalties.
