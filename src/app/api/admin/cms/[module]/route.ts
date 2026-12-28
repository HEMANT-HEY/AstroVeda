import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/admin/auth";
import {
  appendAuditLog,
  isValidModuleKey,
  readAdminStore,
  writeAdminStore,
  type CmsRecord,
} from "@/lib/admin/store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ module: string }> }
) {
  const auth = await requireAdminSession(["super_admin", "editor", "analyst"]);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { module: mod } = await context.params;
  if (!isValidModuleKey(mod)) {
    return NextResponse.json({ error: "Unknown admin module." }, { status: 404 });
  }

  const store = readAdminStore();
  return NextResponse.json({ items: store.modules[mod] }, { status: 200 });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ module: string }> }
) {
  const auth = await requireAdminSession(["super_admin", "editor"]);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { module: mod } = await context.params;
  if (!isValidModuleKey(mod)) {
    return NextResponse.json({ error: "Unknown admin module." }, { status: 404 });
  }

  try {
    const body = await request.json();
    const title = String(body?.title ?? "").trim();
    const summary = String(body?.summary ?? "").trim();
    const status = (["published", "draft", "disabled"].includes(body?.status)
      ? body.status
      : "draft") as CmsRecord["status"];

    if (title.length < 2) {
      return NextResponse.json(
        { error: "Title must be at least 2 characters." },
        { status: 400 }
      );
    }

    const store = readAdminStore();
    const newItem: CmsRecord = {
      id: `${mod}-${crypto.randomUUID().slice(0, 8)}`,
      title,
      summary,
      status,
      updatedAt: new Date().toISOString(),
    };
    store.modules[mod].unshift(newItem);
    writeAdminStore(store);

    appendAuditLog(
      auth.session.email,
      auth.session.role,
      "CREATE",
      mod,
      `Created item "${title}" (${status})`
    );

    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ module: string }> }
) {
  const auth = await requireAdminSession(["super_admin"]);
  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { module: mod } = await context.params;
  if (!isValidModuleKey(mod)) {
    return NextResponse.json({ error: "Unknown admin module." }, { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Item id required." }, { status: 400 });
  }

  const store = readAdminStore();
  const before = store.modules[mod].length;
  store.modules[mod] = store.modules[mod].filter((item) => item.id !== id);
  if (store.modules[mod].length === before) {
    return NextResponse.json({ error: "Item not found." }, { status: 404 });
  }

  writeAdminStore(store);
  appendAuditLog(
    auth.session.email,
    auth.session.role,
    "DELETE",
    mod,
    `Deleted item ${id}`
  );

  return NextResponse.json({ ok: true }, { status: 200 });
}
