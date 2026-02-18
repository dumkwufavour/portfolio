'use client';

import { motion, cubicBezier } from 'framer-motion';
import { FaLaptopCode, FaDatabase, FaCloud, FaRobot, FaCogs } from 'react-icons/fa';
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
            delay: i * 0.12 + 0.6, // delayed after text
        },
    }),
};

export default function About() {
    const icons = [
        { Icon: FaLaptopCode, label: 'Engineering' },
        { Icon: FaDatabase, label: 'Data' },
        { Icon: FaCloud, label: 'Cloud' },
        { Icon: FaRobot, label: 'Automation' },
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
                    About Me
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
                        I'm a Data Engineer and Software Systems Architect with 7+ years of hands-on experience designing automated pipelines, scalable backend solutions, and analytical platforms that transform complex data into measurable business and social outcomes.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        My data analysis and engineering skills have consistently driven significant improvements across diverse organizations in FMCG, sustainability, healthcare, development, and EdTech. By optimizing ETL processes, integrating APIs, refining databases, and building real-time monitoring systems with Python, SQL, Power BI, Looker Studio, MongoDB/PostgreSQL, and modern web tools (Next.js/TypeScript, Express.js, Flask), I've delivered efficiency gains, cost reductions, and revenue growth for high-stakes initiatives.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        Key impacts include reducing data processing time by 65% on quarterly pipelines handling 15k–35k survey responses and 2.5M+ transactions (MCDS), cutting annual cloud costs by ₦4.2M through optimized MongoDB schemas, slashing manual data sourcing by 60% with custom web-scraping ETL pipelines (Circular Economy Innovation Partnership), boosting response rates from 42% to 62% and saving clients ₦18–25M per project in fieldwork costs (Ipsos Nigeria), and driving a 28% volume increase for PZ Cussons' Mamador brand relaunch through integrated consumer insights and analytics.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed text-gray-300 max-w-4xl mx-auto"
                    >
                        These enhancements—from executive dashboards used by the Gates Foundation, PZ Cussons leadership, Guinness, Coca-Cola Foundation, and GAIN Health, to blockchain-enabled MERL systems optimizing logistics for 25,000+ metric tons of plastic—have supported projects worth over $7M in annual revenue and initiatives reaching 20,000+ households. My recent certifications in MLOps for Generative AI, Backend Engineering, and AWS cloud technologies further strengthen my ability to build intelligent, scalable, future-ready systems.
                    </motion.p>

                    <motion.p
                        variants={textVariants}
                        className="text-lg md:text-xl leading-relaxed font-medium text-teal-300/90 max-w-4xl mx-auto"
                    >
                        Hi, I'm Favour Dumkwu — passionate about turning data into decisive advantage. Open to senior data engineering, backend development, AI integration, and cloud/DevOps roles, as well as impactful freelance and consulting opportunities.
                    </motion.p>
                </motion.div>

                {/* Animated & Interactive Icons – appear after text */}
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