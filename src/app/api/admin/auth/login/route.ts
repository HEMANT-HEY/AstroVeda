import { NextResponse } from "next/server";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  verifyAdminCredentials,
} from "@/lib/admin/auth";
import { appendAuditLog } from "@/lib/admin/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? "");
    const password = String(body?.password ?? "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const result = verifyAdminCredentials(email, password);
    if (!result.ok) {
      return NextResponse.json({ error: result.reason }, { status: 401 });
    }

    const token = createSessionToken(result.email, result.role);
    appendAuditLog(result.email, result.role, "LOGIN", "auth", "Admin signed in.");

    const response = NextResponse.json(
      { ok: true, email: result.email, role: result.role },
      { status: 200 }
    );

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 8 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to process sign-in request." },
      { status: 500 }
    );
  }
}
