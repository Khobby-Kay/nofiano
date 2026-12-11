import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { googleAuthUrl, googleConfigured, oauthStateCookieName, safeNext } from "@/lib/google-oauth";

export async function GET(req: NextRequest) {
  if (!googleConfigured()) {
    return NextResponse.redirect(new URL("/login?error=google_setup", req.url));
  }

  const next = safeNext(req.nextUrl.searchParams.get("next"));
  const origin = req.nextUrl.origin;
  const nonce = crypto.randomUUID();
  const store = await cookies();
  store.set(oauthStateCookieName(), JSON.stringify({ nonce, next, origin }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 10,
  });

  return NextResponse.redirect(googleAuthUrl(nonce, origin));
}
