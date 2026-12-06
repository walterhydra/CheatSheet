import { PrismaClient } from "@prisma/client";

const TRANSIENT_ERROR_CODES = new Set(["P1001", "P1002", "P1017", "P2024"]);
const TRANSIENT_MESSAGE_PATTERN =
  /Error in PostgreSQL connection|kind:\s*Closed|Server has closed the connection|Can't reach database server|Timed out fetching a new connection|ECONNRESET|ETIMEDOUT/i;

function isTransientConnectionError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const code = "code" in error ? (error as { code?: unknown }).code : undefined;
  if (typeof code === "string" && TRANSIENT_ERROR_CODES.has(code)) {
    return true;
  }
  const message = error instanceof Error ? error.message : String(error);
  return TRANSIENT_MESSAGE_PATTERN.test(message);
}

function withConnectionRetry(baseClient: PrismaClient) {
  return baseClient.$extends({
    query: {
      $allModels: {
        async $allOperations({ args, query }) {
          const maxAttempts = 3;
          for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
              return await query(args);
            } catch (error) {
              if (attempt === maxAttempts || !isTransientConnectionError(error)) {
                throw error;
              }
              await baseClient.$disconnect().catch(() => {});
              await new Promise((resolve) => setTimeout(resolve, attempt * 250));
            }
          }
          return query(args);
        },
      },
    },
  });
}

const globalForPrisma = globalThis as unknown as {
  basePrisma: PrismaClient | undefined;
};

const basePrisma =
  globalForPrisma.basePrisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.basePrisma = basePrisma;
}

export const prisma = withConnectionRetry(basePrisma);
