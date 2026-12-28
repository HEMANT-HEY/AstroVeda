"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BarChart3,
  Loader2,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import AstroVedaLogo from "@/components/AstroVedaLogo";
import type {
  AdminModuleKey,
  AnalyticsCounters,
  AuditLogEntry,
  CmsRecord,
} from "@/lib/admin/store";

const MODULE_TABS: Array<{ key: AdminModuleKey; label: string }> = [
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

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<{ email: string; role: string } | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsCounters | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [activeMod, setActiveMod] = useState<AdminModuleKey>("blogs");
  const [items, setItems] = useState<CmsRecord[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newStatus, setNewStatus] = useState<CmsRecord["status"]>("draft");
  const [saving, setSaving] = useState(false);

  const loadDashboard = useCallback(async () => {
    const res = await fetch("/api/admin/dashboard");
    if (res.status === 401) {
      router.replace("/admin/login");
      return false;
    }
    const data = await res.json();
    setSession(data.session);
    setAnalytics(data.analytics);
    setAuditLogs(data.auditLogs ?? []);
    return true;
  }, [router]);

  const loadModule = useCallback(async (mod: AdminModuleKey) => {
    const res = await fetch(`/api/admin/cms/${mod}`);
    if (res.ok) {
      const data = await res.json();
      setItems(data.items ?? []);
    }
  }, []);

  useEffect(() => {
    async function init() {
      const ok = await loadDashboard();
      if (ok) await loadModule("blogs");
      setLoading(false);
    }
    init();
  }, [loadDashboard, loadModule]);

  const switchModule = async (mod: AdminModuleKey) => {
    setActiveMod(mod);
    await loadModule(mod);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/cms/${activeMod}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          summary: newSummary,
          status: newStatus,
        }),
      });
      if (res.ok) {
        setNewTitle("");
        setNewSummary("");
        await loadModule(activeMod);
        await loadDashboard();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/cms/${activeMod}?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      await loadModule(activeMod);
      await loadDashboard();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  if (loading) {
    return (
      <div className="relative flex min-h-screen items-center justify-center">
        <CosmicBackground />
        <Loader2 className="h-8 w-8 animate-spin text-[#F5C76A]" />
      </div>
    );
  }

  const kpis = [
    { label: "Website Visitors", value: analytics?.visitors ?? 0 },
    { label: "Kundli Generations", value: analytics?.kundliGenerations ?? 0 },
    { label: "Matching Requests", value: analytics?.matchingRequests ?? 0 },
    { label: "Panchang Views", value: analytics?.panchangViews ?? 0 },
    { label: "Horoscope Views", value: analytics?.horoscopeViews ?? 0 },
    { label: "Blog Performance", value: analytics?.blogViews ?? 0 },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CosmicBackground />

      <header className="sticky top-0 z-40 border-b border-[#F5C76A]/20 bg-[#090B24]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <AstroVedaLogo compact />
            </Link>
            <div>
              <h1 className="font-display text-lg font-semibold text-[#F7F3FF]">
                AstroVeda Admin
              </h1>
              <p className="inline-flex items-center gap-1 text-[11px] text-[#48D9E8]">
                <ShieldCheck className="h-3 w-3" />
                {session?.email} ({session?.role})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-medium text-[#B9B4D5] hover:text-[#F5C76A]"
            >
              View Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="btn-celestial inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
        {/* Analytics KPIs */}
        <section>
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F5C76A]">
            <BarChart3 className="h-4 w-4" />
            Platform Telemetry Counters (Live Store — Zero Fabricated Numbers)
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="glass-cosmic-soft rounded-2xl p-4">
                <span className="text-[11px] text-[#B9B4D5]">{kpi.label}</span>
                <p className="font-display mt-1 text-2xl font-semibold text-[#F5C76A]">
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 13 CMS Modules Tabs + Editor */}
        <section className="glass-cosmic rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap gap-2">
            {MODULE_TABS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => switchModule(m.key)}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  activeMod === m.key
                    ? "border-[#F5C76A] bg-[#F5C76A]/18 text-[#F5C76A]"
                    : "border-[#B9B4D5]/20 bg-[#090B24]/60 text-[#B9B4D5] hover:text-[#F7F3FF]"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleCreate}
            className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55 p-4 sm:grid-cols-12"
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="New entry title..."
              required
              className="cosmic-input sm:col-span-4"
            />
            <input
              type="text"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Short summary..."
              className="cosmic-input sm:col-span-4"
            />
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as CmsRecord["status"])}
              className="cosmic-input sm:col-span-2"
            >
              <option value="draft" className="bg-[#090B24]">Draft</option>
              <option value="published" className="bg-[#090B24]">Published</option>
              <option value="disabled" className="bg-[#090B24]">Disabled</option>
            </select>
            <button
              type="submit"
              disabled={saving}
              className="btn-divine-gold inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs uppercase sm:col-span-2"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>

          <div className="space-y-2.5">
            {items.length === 0 ? (
              <p className="rounded-xl bg-[#090B24]/50 p-5 text-center text-xs text-[#B9B4D5]">
                No entries in this module yet.
              </p>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/55 px-4 py-3 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#F7F3FF]">{item.title}</p>
                    <p className="text-[#B9B4D5]">{item.summary || "—"}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#25205B] px-2.5 py-0.5 text-[10px] uppercase text-[#48D9E8]">
                      {item.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="rounded-lg p-1.5 text-[#B9B4D5] hover:bg-[#E85D4A]/15 hover:text-[#FF9C90]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Audit Log */}
        <section className="glass-cosmic rounded-3xl p-6 sm:p-8">
          <h2 className="font-display mb-4 text-xl font-semibold text-[#F7F3FF]">
            Recent Audit Log
          </h2>
          {auditLogs.length === 0 ? (
            <p className="text-xs text-[#B9B4D5]">No admin changes recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#F5C76A]/25 text-[10px] uppercase tracking-wider text-[#F5C76A]">
                    <th className="py-2 pr-3">Time</th>
                    <th className="py-2 pr-3">Actor</th>
                    <th className="py-2 pr-3">Action</th>
                    <th className="py-2 pr-3">Module</th>
                    <th className="py-2">Summary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B9B4D5]/12 text-[#B9B4D5]">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2 pr-3 font-mono">{log.timestamp.slice(0, 19).replace("T", " ")}</td>
                      <td className="py-2 pr-3">{log.actor}</td>
                      <td className="py-2 pr-3 font-semibold text-[#48D9E8]">{log.action}</td>
                      <td className="py-2 pr-3">{log.module}</td>
                      <td className="py-2">{log.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
