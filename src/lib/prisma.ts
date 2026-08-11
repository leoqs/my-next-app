import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

// 将 prisma 扩展到 globalThis 全局对象类型中，防止 TypeScript 报错
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);

// 如果全局存在 prisma 实例则直接复用，不存在则新建
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    // 在开发环境下开启 query 日志，方便调试 SQL
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

// 在开发环境下，将 prisma 实例挂载到 globalThis 上，避免热重载 (HMR) 重新创建连接
if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

