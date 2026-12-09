import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

function databaseUrl() {
  if (process.env.VERCEL) {
    const tmp = "/tmp/nofiano.db";
    const bundled = path.join(process.cwd(), "prisma", "data.db");
    if (!fs.existsSync(tmp) && fs.existsSync(bundled)) {
      fs.copyFileSync(bundled, tmp);
    }
    return `file:${tmp}`;
  }
  return process.env.DATABASE_URL;
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: { db: { url: databaseUrl() } },
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

globalForPrisma.prisma = db;
