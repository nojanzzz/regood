// Prisma Client Singleton
// This file only works AFTER running `npx prisma generate`.
// If Prisma hasn't been generated, the API routes will 
// use in-memory fallback mode automatically.

let prisma = null;

export function getPrisma() {
  if (prisma) return prisma;

  try {
    // Dynamic require to avoid build-time errors when Prisma
    // client hasn't been generated yet
    const { PrismaClient } = require("../generated/prisma");
    const globalForPrisma = globalThis;
    prisma = globalForPrisma.__prisma ?? new PrismaClient();
    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.__prisma = prisma;
    }
    return prisma;
  } catch {
    return null;
  }
}

export default prisma;
