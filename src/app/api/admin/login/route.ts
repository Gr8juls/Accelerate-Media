import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCookieOptions,
  isAdminConfigured,
  verifyAdminPassword,
} from "@/lib/admin/auth";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin portal is not configured on the server (missing ADMIN_PASSWORD)." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as { password?: unknown };
    const candidate = typeof body.password === "string" ? body.password : "";

    if (!verifyAdminPassword(candidate)) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      return NextResponse.json(
        { error: "Incorrect password. Please try again." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken();
    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid login request." },
      { status: 400 }
    );
  }
}
