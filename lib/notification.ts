import { Key } from "react";

export type NotificationFeatureFlag = {
    key: string;
    enabled: boolean;
};

export type NotificationItem = {
    id: Key | null | undefined;
    key: string;
    message: string;
    durationMs: number;
    durationDays: number;
    action?: {
        label: string;
        href: string;
    };
    enabled?: boolean;
    version?: number;
};

/**
 * Feature flags — control visibility without touching UI code
 */
export const NOTIFICATION_FLAGS: Record<string, NotificationFeatureFlag> = {
    portfolio_ui_v4: {
        key: "portfolio_ui_v3",
        enabled: true,
    },
    ai_chat_mobile: {
        key: "ai_chat_mobile",
        enabled: true,
    },
    contact_ai_email: {
        key: "contact_ai_email",
        enabled: true,
    },
};

/**
 * Raw notifications (source of truth)
 */
const RAW_NOTIFICATIONS: Omit<NotificationItem, "version" | "enabled">[] = [
    {
        key: "portfolio_ui_v3",
        message: "🚀 Portfolio upgraded with AI assistant, real-time chat streaming, and improved performance.",
        durationMs: 10000,
        durationDays: 10,
        id: undefined
    },
    {
        key: "testimonials_ui_v1",
        message: "Testimonials now available! Check out what others are saying about my work, scroll down to see them.",
        durationMs: 10000,
        durationDays: 10,
        // action: {
        //     label: "Try it out",
        //     href: "/chatbox",
        // },
        id: undefined
    },
    // {
    //     key: "ai_chat_mobile",
    //     message: "💬 AI chat is now fully responsive on mobile with improved UX and stability.",
    //     durationMs: 10000,
    //     durationDays: 10,
    //     id: undefined
    // },
];

/**
 * Deterministic versioning (no memory, no DB, no Map)
 * Same key ALWAYS returns same version
 */
function getStableVersion(key: string): number {
    let hash = 0;

    for (let i = 0; i < key.length; i++) {
        hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }

    // keep version readable
    return hash % 1000;
}

/**
 * Final processed notifications list
 */
export const NOTIFICATIONS: NotificationItem[] = RAW_NOTIFICATIONS
    .map((n) => {
        const flag = NOTIFICATION_FLAGS[n.key];

        return {
            ...n,
            enabled: flag?.enabled ?? true,
            version: getStableVersion(n.key),
        };
    })
    .filter((n) => n.enabled);