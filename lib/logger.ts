// lib/logger.ts
type LogLevel = "INFO" | "WARN" | "ERROR";

export function log({
    level,
    message,
    meta = {},
}: {
    level: LogLevel;
    message: string;
    meta?: Record<string, any>;
}) {
    const logEntry = {
        level,
        message,
        time: new Date().toISOString(),
        ...meta,
    };

    if (process.env.NODE_ENV === "development") {
        console.log(`[${level}] ${message}`, meta);
    } else {
        if (level === "ERROR") {
            console.error(JSON.stringify(logEntry));
        } else {
            console.log(JSON.stringify(logEntry));
        }
    }
}