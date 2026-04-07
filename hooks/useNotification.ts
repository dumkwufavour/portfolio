"use client";

import { useEffect, useState } from "react";
import { NOTIFICATION } from "@/lib/notification";

export function useNotification() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const dismissedId = localStorage.getItem("notif_dismissed_id");
        const lastShown = localStorage.getItem("notif_last_shown");

        const now = Date.now();
        const expiry = NOTIFICATION.durationDays * 24 * 60 * 60 * 1000;

        const isExpired = lastShown ? now - Number(lastShown) > expiry : false;
        const isDismissed = dismissedId === NOTIFICATION.id;

        if (!isExpired && !isDismissed) {
            setShow(true);
            localStorage.setItem("notif_last_shown", now.toString());
        }
    }, []);

    const close = () => {
        localStorage.setItem("notif_dismissed_id", NOTIFICATION.id);
        setShow(false);
    };

    return { show, close };
}