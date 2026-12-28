import crypto from "node:crypto";
import { cookies } from "next/headers";

export type AdminRole = "super_admin" | "editor" | "analyst";

export interface AdminSession {
  email: string;
  role: AdminRole;
  exp: number; // unix ms
}

export const SESSION_COOKIE_NAME = "astroveda_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function getSecret(): string | null {
  const s = process.env.ADMIN_SESSION_SECRET?.trim();
  return s && s.length >= 16 ? s : null;
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
      process.env.ADMIN_PASSWORD?.trim() &&
      getSecret()
  );
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export function verifyAdminCredentials(
  email: string,
  password: string
): { ok: true; role: AdminRole; email: string } | { ok: false; reason: string } {
  if (!isAdminAuthConfigured()) {
    return {
      ok: false,
      reason:
        "Admin authentication is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET (min 16 chars) in environment variables.",
    };
  }

  const expectedEmail = process.env.ADMIN_EMAIL!.trim().toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD!.trim();

  const emailMatch = timingSafeEqualStr(email.trim().toLowerCase(), expectedEmail);
  const passwordMatch = timingSafeEqualStr(password, expectedPassword);

  if (!emailMatch || !passwordMatch) {
    return { ok: false, reason: "Invalid email or password." };
  }

  return { ok: true, role: "super_admin", email: expectedEmail };
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payloadB64).digest("base64url");
}

export function createSessionToken(email: string, role: AdminRole): string {
  const secret = getSecret();
  if (!secret) {
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }
  const session: AdminSession = {
    email,
    role,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const sig = signPayload(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const secret = getSecret();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64, secret);

  if (!timingSafeEqualStr(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as AdminSession;
    if (!parsed.email || !parsed.role || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requireAdminSession(
  allowedRoles?: AdminRole[]
): Promise<{ session: AdminSession } | { error: string; status: 401 | 403 }> {
  const session = await getAdminSession();
  if (!session) {
    return { error: "Unauthorized. Admin sign-in required.", status: 401 };
  }
  if (allowedRoles && !allowedRoles.includes(session.role)) {
    return { error: "Forbidden. Insufficient role permissions.", status: 403 };
  }
  return { session };
}
