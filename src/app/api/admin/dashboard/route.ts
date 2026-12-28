import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin/auth";
import { readAdminStore } from "@/lib/admin/store";

export async function GET() {
  const auth = await requireAdminSession(["super_admin", "editor", "analyst"]);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const store = readAdminStore();
  return NextResponse.json(
    {
      session: { email: auth.session.email, role: auth.session.role },
      analytics: store.analytics,
      moduleCounts: Object.fromEntries(
        Object.entries(store.modules).map(([k, v]) => [k, v.length])
      ),
      auditLogs: store.auditLogs.slice(0, 20),
    },
    { status: 200 }
  );
}
