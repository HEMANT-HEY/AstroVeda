import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { AdminRole } from "./auth";

export type AdminModuleKey =
  | "blogs"
  | "articles"
  | "categories"
  | "zodiac"
  | "horoscopes"
  | "navgraha"
  | "banners"
  | "faqs"
  | "pages"
  | "seo"
  | "ads"
  | "feedback"
  | "settings";

export const ADMIN_MODULES: Array<{ key: AdminModuleKey; label: string }> = [
  { key: "blogs", label: "Blog" },
  { key: "articles", label: "Articles" },
  { key: "categories", label: "Categories" },
  { key: "zodiac", label: "Zodiac Signs" },
  { key: "horoscopes", label: "Horoscope Content" },
  { key: "navgraha", label: "Navgraha Content" },
  { key: "banners", label: "Banners" },
  { key: "faqs", label: "FAQs" },
  { key: "pages", label: "Website Pages" },
  { key: "seo", label: "SEO Metadata" },
  { key: "ads", label: "Ad Placements" },
  { key: "feedback", label: "Feedback" },
  { key: "settings", label: "Site Config" },
];

export interface CmsRecord {
  id: string;
  title: string;
  status: "published" | "draft" | "disabled";
  summary: string;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  role: AdminRole;
  action: "CREATE" | "UPDATE" | "DELETE" | "LOGIN";
  module: string;
  summary: string;
}

export interface AnalyticsCounters {
  visitors: number;
  kundliGenerations: number;
  matchingRequests: number;
  panchangViews: number;
  horoscopeViews: number;
  blogViews: number;
}

export interface AdminStoreData {
  analytics: AnalyticsCounters;
  modules: Record<AdminModuleKey, CmsRecord[]>;
  auditLogs: AuditLogEntry[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "admin-store.json");

function createInitialStore(): AdminStoreData {
  const now = new Date().toISOString();
  return {
    analytics: {
      visitors: 0,
      kundliGenerations: 0,
      matchingRequests: 0,
      panchangViews: 0,
      horoscopeViews: 0,
      blogViews: 0,
    },
    modules: {
      blogs: [
        { id: "blog-1", title: "Understanding the Nine Navgrahas", status: "draft", summary: "Symbolism beyond astronomy", updatedAt: now },
      ],
      articles: [
        { id: "art-1", title: "North vs South Indian Kundli Charts", status: "draft", summary: "Visual comparison guide", updatedAt: now },
      ],
      categories: [
        { id: "cat-1", title: "Vedic Astrology", status: "published", summary: "Core Jyotish guides", updatedAt: now },
        { id: "cat-2", title: "Navgraha", status: "published", summary: "Planetary studies", updatedAt: now },
      ],
      zodiac: [
        { id: "zod-1", title: "12 Rashis (Aries – Pisces)", status: "published", summary: "Managed via src/data/horoscopeData.ts", updatedAt: now },
      ],
      horoscopes: [
        { id: "hor-1", title: "Editorial Daily / Weekly / Monthly / Yearly", status: "published", summary: "General sign reflections", updatedAt: now },
      ],
      navgraha: [
        { id: "nav-1", title: "Nine Navgraha Profiles", status: "published", summary: "Astronomical & Vedic panels separated", updatedAt: now },
      ],
      banners: [
        { id: "ban-1", title: "Maharishi Cosmic Hero", status: "published", summary: "Primary homepage hero artwork", updatedAt: now },
      ],
      faqs: [
        { id: "faq-1", title: "Calculation Integrity FAQ", status: "published", summary: "Explains real ephemeris vs previews", updatedAt: now },
      ],
      pages: [
        { id: "pg-1", title: "Privacy / Terms / Disclaimer / About / Contact / Cookies", status: "draft", summary: "Scheduled in Phase 15", updatedAt: now },
      ],
      seo: [
        { id: "seo-1", title: "Global Metadata & OG Defaults", status: "published", summary: "Ready for Phase 14 sitemap & JSON-LD", updatedAt: now },
      ],
      ads: [
        { id: "ad-1", title: "Header Advertisement Slot", status: "disabled", summary: "Disabled by default", updatedAt: now },
        { id: "ad-2", title: "Homepage Banner Slot", status: "disabled", summary: "Disabled by default", updatedAt: now },
        { id: "ad-3", title: "Between Sections Slot", status: "disabled", summary: "Disabled by default", updatedAt: now },
      ],
      feedback: [],
      settings: [
        { id: "set-1", title: "Default Ayanamsa: Lahiri (Sidereal Whole-Sign)", status: "published", summary: "Engine: astronomy-engine (MIT)", updatedAt: now },
      ],
    },
    auditLogs: [],
  };
}

export function readAdminStore(): AdminStoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      const initial = createInitialStore();
      fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    return JSON.parse(fs.readFileSync(STORE_PATH, "utf8")) as AdminStoreData;
  } catch {
    return createInitialStore();
  }
}

export function writeAdminStore(data: AdminStoreData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
}

export function appendAuditLog(
  actor: string,
  role: AdminRole,
  action: AuditLogEntry["action"],
  moduleName: string,
  summary: string
): void {
  const store = readAdminStore();
  store.auditLogs.unshift({
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    actor,
    role,
    action,
    module: moduleName,
    summary,
  });
  store.auditLogs = store.auditLogs.slice(0, 100);
  writeAdminStore(store);
}

export function isValidModuleKey(key: string): key is AdminModuleKey {
  return ADMIN_MODULES.some((m) => m.key === key);
}
