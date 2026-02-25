'use client';

import { motion, cubicBezier } from 'framer-motion';
import { FaDatabase, FaRobot, FaLaptopCode, FaCloud, FaCogs } from 'react-icons/fa';
import React from 'react';

const easeOut = cubicBezier(0.215, 0.61, 0.355, 1);

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.3,
        },
    },
};

const textVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: easeOut,
        },
    },
};

const iconVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.92 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.7,
            ease: easeOut,
            delay: i * 0.12 + 0.6,
        },
    }),
};

export default function About() {
    const icons = [
        { Icon: FaDatabase, label: 'Data' },
        { Icon: FaRobot, label: 'AI & ML' },
        { Icon: FaLaptopCode, label: 'Engineering' },
        { Icon: FaCloud, label: 'Cloud' },
        { Icon: FaCogs, label: 'Systems' },
    ];

    return (
        <section className="bg-grid-animate bg-slate-950 text-white py-20 px-6">
            <div className="max-w-5xl mx-auto text-center space-y-10">
                <motion.h2
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: [0.215, 0.61, 0.355, 1] }}
                    className="text-4xl md:text-5xl font-bold text-teal-400"
                >
                    My Story
                </motion.h2>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="space-y-7"
                >
                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        It all started with a simple fascination: how can hidden patterns in messy, real-world data tell stories that actually change things? Over the past 7+ years, that question has pulled me deep into the world of data analysis and engineering across FMCG brands, life-changing sustainability projects, healthcare missions, development initiatives, and EdTech communities right here in Nigeria and beyond.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        I've spent countless nights cleaning, exploring, and modeling massive datasets, quarterly batches of 15k–35k survey responses, over 2.5 million transactions, logistics for thousands of tons of materials. The payoff? Turning raw chaos into clear, actionable clarity. I slashed data processing time by 65%, cut annual cloud costs by ₦4.2M with optimized schemas, reduced manual data gathering by 60% through smart ETL pipelines, improved survey response rates from 42% to 62% (saving significant fieldwork costs), and powered a 28% sales volume increase for a major consumer brand relaunch with precise insights.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        Along the way, I've crafted dashboards that executives at global foundations, leading brands, and health organizations actually rely on. I've optimized supply chains handling 25,000+ metric tons with secure, blockchain-backed tracking. These aren't just stats, they've fueled initiatives worth over $7M annually and positively impacted 20,000+ households.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        Behind the scenes, my software engineering roots keep everything running smoothly: scalable backends, cloud-native infrastructure on GCP/AWS, Dockerized services, CI/CD flows, FastAPI, Next.js/TypeScript, and more. Data doesn't just sit there, it flows, it learns, it decides.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed font-medium text-teal-300/90 max-w-4xl mx-auto"
                    >
                        Hi, I'm Favour Dumkwu. I love turning hidden signals into decisive, AI-powered advantage, whether that's saving costs, lifting communities, or building the next intelligent system. If you're working on bold data, AI/ML, MLOps, backend, or cloud challenges, let's talk. I'm open to senior roles, impactful consulting, and collaborations that move the needle.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-16 justify-items-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                >
                    {icons.map(({ Icon, label }, i) => (
                        <motion.div
                            key={label}
                            custom={i}
                            variants={iconVariants}
                            whileHover={{
                                scale: 1.08,
                                y: -4,
                                transition: { type: 'spring', stiffness: 400, damping: 15 },
                            }}
                            className="flex flex-col items-center text-center bg-slate-900/60 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-slate-800/50 hover:border-teal-500/40 transition-all duration-300 cursor-pointer"
                        >
                            <Icon className="text-teal-400 text-5xl mb-3 drop-shadow-md group-hover:text-white transition-colors duration-300" />
                            <span className="text-sm font-medium text-gray-300 tracking-wide">{label}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}