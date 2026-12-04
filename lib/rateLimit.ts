import { getPrisma } from "@/lib/db";

export async function allowUploadSignature(userId: string) {
    const now = Date.now();
    const windows = [{ ms: 60_000, limit: 5 }, { ms: 3_600_000, limit: 20 }];
    const prisma = getPrisma();
    return prisma.$transaction(async (tx) => {
        const counters = [];
        for (const { ms, limit } of windows) {
            const start = Math.floor(now / ms) * ms;
            const key = `upload-sign:${ms}:${start}:${userId}`;
            const expiresAt = new Date(start + ms);
            const rows = await tx.$queryRaw<{ count: number }[]>`
                INSERT INTO "RateLimit" ("key", "count", "expiresAt")
                VALUES (${key}, 0, ${expiresAt})
                ON CONFLICT ("key") DO UPDATE SET "key" = EXCLUDED."key"
                RETURNING "count"
            `;
            counters.push({ key, count: rows[0].count, limit, expiresAt });
        }
        const blocked = counters.filter(c => c.count >= c.limit);
        if (blocked.length) return { allowed: false, retryAfter: Math.max(1, ...blocked.map(c => Math.ceil((c.expiresAt.getTime() - now) / 1000))) };
        for (const { key } of counters) {
            await tx.rateLimit.update({ where: { key }, data: { count: { increment: 1 } } });
        }
        return { allowed: true, retryAfter: 0 };
    });
}
