import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { createSession } from "@/lib/auth";
import { exchangeGoogleCode, oauthStateCookieName, safeNext } from "@/lib/google-oauth";

function fail(req: NextRequest, reason: string) {
  return NextResponse.redirect(new URL(`/login?error=${reason}`, req.url));
}

export async function GET(req: NextRequest) {
  const url = req.nextUrl;
  if (url.searchParams.get("error")) return fail(req, "google_denied");

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (!code || !state) return fail(req, "google_failed");

  const store = await cookies();
  const raw = store.get(oauthStateCookieName())?.value;
  store.delete(oauthStateCookieName());
  if (!raw) return fail(req, "google_expired");

  let next = "/account";
  try {
    const parsed = JSON.parse(raw) as { nonce?: string; next?: string };
    if (parsed.nonce !== state) return fail(req, "google_failed");
    next = safeNext(parsed.next);
  } catch {
    return fail(req, "google_failed");
  }

  try {
    const profile = await exchangeGoogleCode(code);
    const email = profile.email?.toLowerCase().trim();
    if (!email || !profile.email_verified) return fail(req, "google_email");
    if (!profile.sub) return fail(req, "google_failed");

    let user = await db.user.findFirst({
      where: { OR: [{ googleId: profile.sub }, { email }] },
    });

    if (!user) {
      user = await db.user.create({
        data: {
          email,
          name: profile.name?.trim() || email.split("@")[0],
          googleId: profile.sub,
          role: "CUSTOMER",
        },
      });
    } else if (!user.googleId) {
      user = await db.user.update({
        where: { id: user.id },
        data: { googleId: profile.sub },
      });
    } else if (user.googleId !== profile.sub) {
      return fail(req, "google_failed");
    }

    await createSession({ id: user.id, email: user.email, name: user.name, role: user.role });
    return NextResponse.redirect(new URL(next, req.url));
  } catch {
    return fail(req, "google_failed");
  }
}
