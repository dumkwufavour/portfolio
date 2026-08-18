// lib/rateLimiter.ts

import { Ratelimit } from "@upstash/ratelimit";
import { redis } from "@/lib/redis";

const rateLimiters = {
    api: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(5, "10 m"),
        analytics: true,
        prefix: "ratelimit:api",
    }),

    chat: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(5, "10 m"),
        analytics: true,
        prefix: "ratelimit:chat",
    }),

    email: new Ratelimit({
        redis,
        limiter: Ratelimit.slidingWindow(5, "30 m"),
        analytics: true,
        prefix: "ratelimit:email",
    }),
};

export type RateLimitType = keyof typeof rateLimiters;

export async function rateLimiter(
    identifier: string,
    type: RateLimitType = "api"
) {
    const limiter = rateLimiters[type];

    const result = await limiter.limit(identifier);

    return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset: result.reset,
    };
}