"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useNotificationQueue } from "@/hooks/useNotification";
import { useRef } from "react";
import { X } from "lucide-react";
import Link from "next/link";

export default function NotificationBanner() {
    const { current, goNext } = useNotificationQueue();
    const startX = useRef(0);

    const handleTouchStart = (e: React.TouchEvent) => {
        startX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        const endX = e.changedTouches[0].clientX;

        const diff = startX.current - endX;

        // 👈 swipe left threshold
        if (diff > 60) {
            goNext();
        }
    };

    return (
        <AnimatePresence>
            {current && (
                <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] sm:w-auto"
                >
                    <div
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        className="bg-slate-900 border border-teal-500 text-white px-4 py-3 rounded-xl shadow-lg flex items-center justify-between gap-4"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">

                            <p className="text-sm text-center sm:text-left">
                                {current.message}
                            </p>

                            {current.action && (
                                <Link
                                    href={current.action.href}
                                    className="w-full sm:w-auto text-center text-sm px-4 py-2 rounded-md bg-teal-600 hover:bg-teal-500 transition">
                                    {current.action.label}
                                </Link>
                            )}

                        </div>

                        <button
                            onClick={goNext}
                            className="text-gray-400 hover:bg-white text-sm p-2 hover:text-gray-800 rounded transition hover:cursor-pointer"
                        >
                            <X size={16} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}