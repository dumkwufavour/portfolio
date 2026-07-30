// "use client";

// import { useEffect, useState } from "react";
// import { NOTIFICATION } from "@/lib/notification";

// export function useNotification() {
//     const [show, setShow] = useState(false);

//     useEffect(() => {
//         const dismissedId = localStorage.getItem("notif_dismissed_id");
//         const lastShown = localStorage.getItem("notif_last_shown");

//         const now = Date.now();
//         const expiry = NOTIFICATION.durationDays * 24 * 60 * 60 * 1000;

//         const isExpired = lastShown ? now - Number(lastShown) > expiry : false;
//         const isDismissed = dismissedId === NOTIFICATION.id;

//         if (!isExpired && !isDismissed) {
//             setShow(true);
//             localStorage.setItem("notif_last_shown", now.toString());
//         }
//     }, []);

//     const close = () => {
//         localStorage.setItem("notif_dismissed_id", NOTIFICATION.id);
//         setShow(false);
//     };

//     return { show, close };
// }


// "use client";

// import { useEffect, useState } from "react";
// import { NOTIFICATION } from "@/lib/notification";

// export function useNotification() {
//     const [show, setShow] = useState(false);

//     useEffect(() => {
//         const lastShown = localStorage.getItem("notif_last_shown");

//         const now = Date.now();
//         const expiry = NOTIFICATION.durationDays * 24 * 60 * 60 * 1000;

//         const isExpired = lastShown
//             ? now - Number(lastShown) > expiry
//             : false;

//         if (!isExpired) {
//             setShow(true);
//             localStorage.setItem("notif_last_shown", now.toString());
//         }
//     }, []);

//     const close = () => {
//         setShow(false);
//         // ❌ DO NOT store dismissal anymore
//     };

//     return { show, close };
// }

"use client";

import { useEffect, useState, useRef } from "react";
import { NOTIFICATIONS } from "@/lib/notification";

const STORAGE_PREFIX = "notif_seen_";

export function useNotificationQueue() {
    const [index, setIndex] = useState(0);
    const [queue, setQueue] = useState<typeof NOTIFICATIONS>([]);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        const now = Date.now();

        const valid = NOTIFICATIONS.filter((n) => {
            const seenAt = localStorage.getItem(STORAGE_PREFIX + String(n.id));

            const expired =
                seenAt &&
                now - Number(seenAt) > n.durationDays * 24 * 60 * 60 * 1000;

            return !expired;
        });

        setQueue(valid);
    }, []);

    const current = queue[index] || null;

    const goNext = () => {
        if (!current) return;

        localStorage.setItem(
            STORAGE_PREFIX + String(current.id),
            Date.now().toString()
        );

        setIndex((prev) => prev + 1);
    };

    // ⏱ PER-NOTIFICATION TIMER
    useEffect(() => {
        if (!current) return;

        if (timerRef.current) clearTimeout(timerRef.current);

        const duration = current.durationMs ?? 6000; // fallback

        timerRef.current = setTimeout(() => {
            goNext();
        }, duration);

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [current]);

    return { current, goNext };
}