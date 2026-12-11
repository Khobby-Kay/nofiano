import { appUrl } from "@/lib/app-url";

const STATE_COOKIE = "nofiano_oauth_state";

export function googleConfigured() {
  return Boolean(process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim());
}

export { appUrl };

const LOCAL_ORIGINS = new Set(["http://localhost:3000", "http://127.0.0.1:3000"]);

export function allowedOAuthOrigin(origin: string) {
  const host = origin.replace(/\/$/, "");
  if (LOCAL_ORIGINS.has(host)) return true;
  if (host === "https://www.nofiano.com" || host === "https://nofiano.com") return true;
  try {
    const url = new URL(host);
    return url.protocol === "https:" && url.hostname.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

export function googleCallbackUrl(origin?: string | null) {
  const base = origin && allowedOAuthOrigin(origin) ? origin.replace(/\/$/, "") : appUrl();
  return `${base}/api/auth/google/callback`;
}

export function googleAuthUrl(state: string, origin?: string | null) {
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID || "",
    redirect_uri: googleCallbackUrl(origin),
    response_type: "code",
    scope: "openid email profile",
    prompt: "select_account",
    state,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

export function safeNext(value: string | null | undefined) {
  if (!value) return "/account";
  if (!value.startsWith("/") || value.startsWith("//") || value.startsWith("/admin")) {
    return "/account";
  }
  return value;
}

export function oauthStateCookieName() {
  return STATE_COOKIE;
}

export type GoogleProfile = {
  sub: string;
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
};

export async function exchangeGoogleCode(code: string, origin?: string | null): Promise<GoogleProfile> {
  const body = new URLSearchParams({
    code,
    client_id: process.env.GOOGLE_CLIENT_ID || "",
    client_secret: process.env.GOOGLE_CLIENT_SECRET || "",
    redirect_uri: googleCallbackUrl(origin),
    grant_type: "authorization_code",
  });
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!tokenRes.ok) {
    throw new Error("token_exchange_failed");
  }
  const tokens = (await tokenRes.json()) as { access_token?: string };
  if (!tokens.access_token) throw new Error("token_exchange_failed");

  const profileRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  if (!profileRes.ok) throw new Error("profile_failed");
  return (await profileRes.json()) as GoogleProfile;
}
