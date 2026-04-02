'use client';

import { motion } from 'framer-motion'; // Assuming Framer Motion is installed/used elsewhere on your site
import Link from 'next/link';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: "easeInOut" as any },
    },
};

export default function FeaturedAppearances() {
    return (
        <section className="py-16 px-6 bg-slate-950 text-white border-t border-teal-500/20">
            <div className="max-w-5xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl md:text-4xl font-bold text-teal-400 mb-10"
                >
                    Featured Appearances
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="space-y-8"
                >
                    <motion.div
                        variants={itemVariants}
                        className="bg-slate-900/60 backdrop-blur-sm rounded-xl p-6 border border-teal-500/30 shadow-lg hover:border-teal-400/50 transition-all duration-300"
                    >
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            {/* Flyer image from Google Drive */}
                            <img
                                src="https://drive.google.com/thumbnail?id=1eeYsxhrl9AyD-T6jhPdrbf-AYYnzf7gD&sz=w1000"
                                alt="Favour Dumkwu as Guest Speaker at Mentorship Session AMDOR 2026 Flyer"
                                className="w-full md:w-64 rounded-lg shadow-md object-cover"
                                loading="lazy" // Improves performance
                            />

                            <div className="text-left">
                                <h3 className="text-xl font-semibold text-teal-300 mb-2">
                                    Guest Speaker – Mentorship Session AMDOR 2026
                                </h3>
                                <p className="text-gray-300 mb-3">
                                    2026 – Sharing insights on data-driven solutions, scalable pipelines, and AI for impact in sustainability and development.
                                </p>
                                <p className="text-gray-400 text-sm">
                                    Invited to speak on real-world applications of data engineering, analytics, and intelligent systems to solve community and business challenges.
                                </p>
                                {/* Optional: Add links if available */}
                                <div className="mt-4 flex gap-4">
                                    <Link
                                        href="https://drive.google.com/file/d/1eeYsxhrl9AyD-T6jhPdrbf-AYYnzf7gD/view" // Or event page/LinkedIn post
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-teal-400 hover:text-teal-300 underline text-sm"
                                    >
                                        View Flyer
                                    </Link>
                                    {/* Add more if you have event photos, video, or LinkedIn post */}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Placeholder for future events */}
                    {/* <motion.div variants={itemVariants}> ... add more cards here ... </motion.div> */}
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-10 text-gray-400 text-sm"
                >
                    More speaking engagements and appearances coming soon.
                </motion.p>
            </div>
        </section>
    );
}