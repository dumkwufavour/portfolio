'use client';

import { motion, cubicBezier } from 'framer-motion';
import { FaDatabase, FaRobot, FaLaptopCode, FaCloud, FaCogs } from 'react-icons/fa';
import SectionWrapper from "../ui/SectionWrapper";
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
        { Icon: FaDatabase, label: 'Data Engineering' },
        { Icon: FaRobot, label: 'AI & Automation' },
        { Icon: FaLaptopCode, label: 'Software Engineering' },
        { Icon: FaCloud, label: 'Cloud & DevOps' },
        { Icon: FaCogs, label: 'Systems Integration' },
    ];

    return (
        <SectionWrapper>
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
                    className="space-y-8"
                >
                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        It started with Mechatronics Engineering, learning how sensors, actuators, and code come together to make machines intelligent.
                        That systems-thinking mindset eventually led me to data. I became obsessed with one question:
                        <span className="text-teal-300"> How can we turn messy, real-world data into stories that drive real change?</span>
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        Over the past 7+ years in Nigeria and beyond, I&apos;ve worked across FMCG, sustainability, and EdTech.
                        I&apos;ve cleaned and analyzed massive datasets, from 15k–35k quarterly survey responses to over 2.5 million transactions and logistics for thousands of tons of materials.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        The results speak for themselves: I reduced data processing time by <span className="text-emerald-400 font-medium">65%</span>,
                        cut annual cloud costs by <span className="text-emerald-400 font-medium">₦4.2M</span>, automated manual processes to save 60% in fieldwork costs,
                        boosted survey response rates from 42% to 62%, and delivered insights that helped drive a <span className="text-emerald-400 font-medium">28% sales increase</span> for a major brand relaunch.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        Today, I build end-to-end solutions, robust ETL pipelines with Airflow, scalable backends with FastAPI and Node.js,
                        cloud-native infrastructure on GCP/AWS, real-time dashboards, and intelligent automation systems.
                        My mechatronics roots still shape how I approach every project: making complex systems reliable, integrated, and impactful.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed font-medium text-teal-300/90 max-w-4xl mx-auto"
                    >
                        Hi, I&apos;m Favour Dumkwu.
                        I love turning hidden signals in data into decisive, AI-powered advantage, whether it&apos;s saving costs, optimizing supply chains,
                        or building tools that improve lives across Africa.
                        I&apos;m currently open to senior roles, impactful consulting, and collaborations in data engineering, MLOps, backend systems, and cloud architecture.
                    </motion.p>
                </motion.div>

                {/* Updated icon labels for better clarity */}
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
                            <Icon className="text-teal-400 text-5xl mb-3 drop-shadow-md" />
                            <span className="text-sm font-medium text-gray-300 tracking-wide">{label}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </SectionWrapper>
    );
}