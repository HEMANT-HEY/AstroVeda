"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Lock, ShieldCheck } from "lucide-react";
import CosmicBackground from "@/components/CosmicBackground";
import AstroVedaLogo from "@/components/AstroVedaLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Sign-in failed.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <CosmicBackground />

      <div className="glass-cosmic w-full max-w-md rounded-3xl p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <AstroVedaLogo />
          <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#48D9E8]/30 bg-[#48D9E8]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#48D9E8]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected Admin Portal
          </div>
          <h1 className="font-display mt-3 text-2xl font-semibold text-[#F7F3FF]">
            Administrator Sign In
          </h1>
          <p className="mt-1 text-xs text-[#B9B4D5]">
            Credentials are validated server-side via environment variables.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-[#E85D4A]/45 bg-[#E85D4A]/12 px-4 py-3 text-xs text-[#FFD2CC]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="cosmic-input"
              placeholder="you@domain.com"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="cosmic-input"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-divine-gold mt-2 flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs uppercase tracking-wider disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4" />
                Sign In Securely
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#B9B4D5]">
          <Link href="/" className="hover:text-[#F5C76A]">
            ← Return to AstroVeda Public Website
          </Link>
        </p>
      </div>
    </div>
  );
}
