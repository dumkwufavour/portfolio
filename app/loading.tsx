'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Loading() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden text-white">
            {/* Animated Glow Background */}
            <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-0">
                <motion.div
                    className="w-[400px] h-[400px] bg-cyan-500 rounded-full blur-3xl opacity-30"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                />
            </div>

            {/* Spinner & Message */}
            <motion.div
                className="text-center space-y-6 relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <motion.div
                    className="w-16 h-16 border-[6px] border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto"
                    aria-label="Loading spinner"
                />
                <motion.p
                    className="text-xl font-semibold text-cyan-400"
                    animate={{ opacity: [1, 0.6, 1] }}
                    transition={{ repeat: Infinity, duration: 1.6 }}
                >
                    Just a sec... cooking up something awesome ✨
                </motion.p>
            </motion.div>
        </section>
    );
}
