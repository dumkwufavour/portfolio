"use client";

import { motion } from "framer-motion";
import { useNotification } from "@/hooks/useNotification";
import { NOTIFICATION } from "@/lib/notification";

export default function NotificationBanner() {
    const { show, close } = useNotification();

    if (!show) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-auto"
        >
            <div className="bg-slate-900 border border-teal-500 text-white px-4 sm:px-5 py-3 rounded-xl shadow-lg flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">

                {/* Message */}
                <p className="text-sm leading-snug text-center sm:text-left">
                    {NOTIFICATION.message}
                </p>

                {/* Close button */}
                <button
                    onClick={close}
                    className="self-end sm:self-auto text-gray-400 hover:text-white text-sm hover:cursor-pointer px-2 py-1"
                    aria-label="Close notification"
                >
                    ✕
                </button>

            </div>
        </motion.div>
    );
}