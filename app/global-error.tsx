"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    AlertTriangle,
    ArrowRight,
    RefreshCw,
} from "lucide-react";

export default function GlobalError({
    reset,
}: {
    reset: () => void;
}) {
    return (
        <html lang="en">
            <body>
                <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-6 text-white">

                    {/* Background Glow */}
                    <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
                    <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

                    {/* Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[60px_60px]" />

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative z-10 w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
                    >
                        {/* Icon */}
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 120,
                                delay: 0.2,
                            }}
                            className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-cyan-500/10"
                        >
                            <AlertTriangle className="h-10 w-10 text-cyan-400" />
                        </motion.div>

                        {/* Text */}
                        <div className="mt-8 text-center">
                            <h1 className="text-4xl font-bold sm:text-5xl">
                                Application Error
                            </h1>

                            <p className="mt-4 text-gray-400">
                                Something unexpected happened while loading
                                the application.
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">

                            <button
                                onClick={() => reset()}
                                className="group flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-black transition hover:scale-[1.02] hover:cursor-pointer"
                            >
                                <RefreshCw className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                                Retry
                            </button>

                            <Link
                                href="/"
                                className="group flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-semibold transition hover:bg-white/10"
                            >
                                Home
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>

                        </div>
                    </motion.div>
                </div>
            </body>
        </html>
    );
}