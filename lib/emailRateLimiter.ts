// lib/emailRateLimiter.ts

type EmailLimitRecord = {
    count: number;
    resetTime: number;
};

const emailLimitStore = new Map<string, EmailLimitRecord>();

const MAX_EMAILS_PER_HOUR = 3;
const WINDOW_MS = 60 * 60 * 1000; // 1 hour

export function emailRateLimiter(identifier: string) {
    const now = Date.now();

    const existing = emailLimitStore.get(identifier);

    // First request OR expired window
    if (!existing || now > existing.resetTime) {
        emailLimitStore.set(identifier, {
            count: 1,
            resetTime: now + WINDOW_MS,
        });

        return true;
    }

    // Block if limit exceeded
    if (existing.count >= MAX_EMAILS_PER_HOUR) {
        return false;
    }

    // Increment count
    existing.count++;

    emailLimitStore.set(identifier, existing);

    return true;
}