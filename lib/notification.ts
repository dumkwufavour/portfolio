export type NotificationItem = {
    id: string;
    message: string;
    durationMs: number;
    durationDays: number;
    action?: {
        label: string;
        href: string;
    };
};

export const NOTIFICATIONS: NotificationItem[] = [
    {
        id: "v1",
        message: "🚀 Portfolio UI redesigned for a smoother experience. Swipe or tap ✕ to dismiss.",
        durationMs: 10000,
        durationDays: 10,
    },
    {
        id: "v2",
        message: "📬 Contact form is now live, messages are delivered directly via email.",
        durationMs: 9000,
        durationDays: 10,
        action: {
            label: "Contact me",
            href: "/contact"
        }
    },
    {
        id: "v3",
        message: "💼 Open for freelance work and collaborations.",
        durationMs: 8000,
        durationDays: 10,
    },
];