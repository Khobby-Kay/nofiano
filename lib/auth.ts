import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "./db";
import type { Role } from "@prisma/client";

const COOKIE = "nofiano_session";

function secret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET || "dev-secret");
}

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
};

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function createSession(user: SessionUser) {
  const token = await new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("14d")
    .sign(secret());

  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return {
      id: String(payload.id),
      email: String(payload.email),
      name: String(payload.name),
      role: payload.role as Role,
    };
  } catch {
    return null;
  }
}

export async function requireUser() {
  const user = await getSession();
  if (!user) return null;
  return db.user.findUnique({ where: { id: user.id } });
}

export async function requireSession(next = "/account") {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(next)}`);
  return session;
}

export function isStaff(role: Role) {
  return role !== "CUSTOMER";
}

export function canAccessAdmin(role: Role) {
  return isStaff(role);
}

export function canManageStaff(role: Role) {
  return role === "SUPER_ADMIN";
}

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  CUSTOMER: [],
  SUPER_ADMIN: ["*"],
  STORE_MANAGER: ["products", "orders", "inventory", "categories"],
  SOURCING_MANAGER: ["requests", "quotations", "shipments", "preorders"],
  FARM_MANAGER: ["farm", "farm-orders", "slots"],
  FINANCE_OFFICER: ["payments", "refunds", "reports"],
  CUSTOMER_SUPPORT: ["customers", "orders", "requests"],
  DELIVERY_MANAGER: ["delivery", "dispatch"],
};

export function hasPermission(role: Role, permission: string) {
  const allowed = ROLE_PERMISSIONS[role] ?? [];
  return allowed.includes("*") || allowed.includes(permission);
}
