'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Custom404() {
    return (
        <section className="bg-slate-900 text-white min-h-screen flex items-center justify-center px-4 py-16">
            <div className="text-center">
                <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-6xl md:text-8xl font-extrabold text-cyan-400"
                >
                    404
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl md:text-3xl text-gray-300 mt-4"
                >
                    Well, this is awkward... the page you&apos;re looking for is nowhere to be found!
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-lg text-gray-400 mt-6"
                >
                    Looks like you&apos;ve hit a little digital roadblock. Don&apos;t worry, though – just click below and we&apos;ll get you back on track.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-8"
                >
                    <Link
                        href="/"
                        className="inline-block py-3 px-6 text-xl font-semibold text-slate-900 bg-cyan-400 hover:bg-cyan-500 rounded-full transition duration-300 transform hover:scale-105"
                    >
                        Take me home, please!
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
