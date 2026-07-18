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
 * Feature flags.
 * Toggle notifications on or off without modifying the UI.
 */
export const NOTIFICATION_FLAGS: Record<string, NotificationFeatureFlag> = {
    portfolio_ui_v3: {
        key: "portfolio_ui_v3",
        enabled: true,
    },
    testimonials_ui_v1: {
        key: "testimonials_ui_v1",
        enabled: true,
    },
    dashboard_ui_v1: {
        key: "dashboard_ui_v1",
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
 * Notification definitions.
 * These serve as the single source of truth before
 * feature flags and versioning are applied.
 */
const RAW_NOTIFICATIONS: Omit<NotificationItem, "version" | "enabled">[] = [
    {
        id: undefined,
        key: "portfolio_ui_v3",
        message:
            "🚀 My portfolio has been upgraded! Explore the new AI assistant, enjoy real-time chat streaming, and let AI help you draft an email directly to me.",
        durationMs: 10000,
        durationDays: 10,
        action: {
            label: "Chat with AI",
            href: "/chatbox",
        },
    },
    {
        id: undefined,
        key: "testimonials_ui_v1",
        message:
            "⭐ Testimonials are now live! Discover what clients, colleagues, and collaborators have to say about working with me.",
        durationMs: 10000,
        durationDays: 10,
        action: {
            label: "View Testimonials",
            href: "/#testimonials",
        },
    },
    {
        id: undefined,
        key: "dashboard_ui_v1",
        message:
            "📊 My dashboard portfolio has been refreshed with an improved design and interactive analytics projects. Explore each dashboard in full screen for the best experience.",
        durationMs: 10000,
        durationDays: 10,
        action: {
            label: "Explore Dashboards",
            href: "/data/dashboards",
        },
    },
    // {
    //     id: undefined,
    //     key: "ai_chat_mobile",
    //     message:
    //         "💬 AI Chat is now fully optimized for mobile, delivering a faster and smoother experience across all devices.",
    //     durationMs: 10000,
    //     durationDays: 10,
    //     action: {
    //         label: "Start Chatting",
    //         href: "/chatbox",
    //     },
    // },
];

/**
 * Generates a deterministic version number from a notification key.
 * This ensures the same notification always produces the same version
 * without relying on a database or in-memory storage.
 */
function getStableVersion(key: string): number {
    let hash = 0;

    for (let i = 0; i < key.length; i++) {
        hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }

    return hash % 1000;
}

/**
 * Notifications exposed to the UI after applying
 * feature flags and deterministic versioning.
 */
export const NOTIFICATIONS: NotificationItem[] = RAW_NOTIFICATIONS
    .map((notification) => {
        const flag = NOTIFICATION_FLAGS[notification.key];

        return {
            ...notification,
            enabled: flag?.enabled ?? true,
            version: getStableVersion(notification.key),
        };
    })
    .filter((notification) => notification.enabled);