// lib/rateLimiter.ts
const rateLimitWindowMs = 30 * 60 * 1000; // 30 minute
const maxRequestsPerWindow = 5;

const ipRequestMap = new Map<string, { count: number; lastRequest: number }>();

export function rateLimiter(ip: string): boolean {
    const currentTime = Date.now();
    const entry = ipRequestMap.get(ip);

    if (entry) {
        if (currentTime - entry.lastRequest < rateLimitWindowMs) {
            if (entry.count >= maxRequestsPerWindow) {
                return false;
            }
            entry.count++;
        } else {
            entry.count = 1;
            entry.lastRequest = currentTime;
        }
    } else {
        ipRequestMap.set(ip, { count: 1, lastRequest: currentTime });
    }

    return true;
}
