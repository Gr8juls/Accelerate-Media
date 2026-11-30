import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "am_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const PLACEHOLDER_PASSWORDS = new Set([
  "",
  "your-admin-password",
  "changeme",
  "admin",
]);

function getConfiguredAdminPassword(): string {
  const raw = process.env.ADMIN_PASSWORD?.trim() || "";
  return PLACEHOLDER_PASSWORDS.has(raw) ? "" : raw;
}

function getSigningSecret(): Buffer {
  const base =
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    `${getConfiguredAdminPassword()}:${process.env.NEXTAUTH_SECRET?.trim() || "accelerate-media-admin-v1"}`;
  return crypto.createHash("sha256").update(base).digest();
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function isAdminConfigured(): boolean {
  return Boolean(getConfiguredAdminPassword());
}

export function verifyAdminPassword(candidate: string): boolean {
  const configured = getConfiguredAdminPassword();
  if (!configured || typeof candidate !== "string") return false;
  return safeEqualStrings(candidate.trim(), configured);
}

export function createAdminSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      v: 1,
      role: "admin",
      exp: Date.now() + ADMIN_SESSION_MAX_AGE_SECONDS * 1000,
    }),
    "utf8"
  ).toString("base64url");

  const signature = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${signature}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token || !isAdminConfigured()) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadB64)
    .digest("base64url");

  if (!safeEqualStrings(providedSig, expectedSig)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { role?: string; exp?: number };
    return (
      parsed.role === "admin" &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(sessionCookie);
}

export function getAdminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  };
}
