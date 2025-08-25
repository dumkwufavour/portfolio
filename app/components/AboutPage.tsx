'use client';

import { motion } from 'framer-motion';
import {
    FaLaptopCode,
    FaDatabase,
    FaCloud,
    FaRobot,
    FaCogs,
} from 'react-icons/fa';
import React from 'react';

const iconVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.3 },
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
            <div className="max-w-5xl mx-auto text-center space-y-8">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-teal-400"
                >
                    About Me
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    I&apos;m <span className="text-white font-semibold">Favour Isioma Dumkwu</span>, a systems-oriented software and data engineer with a strong foundation in <span className="text-sky-400 font-medium">Mechatronics Engineering</span> and over <span className="font-semibold text-white">8 years of practical experience</span> spanning <span className="text-white font-medium">backend development, data engineering, cloud automation, and analytics</span>.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    I&apos;ve built scalable, maintainable systems for internal HR tools, research pipelines, EdTech platforms, and NGOs using tools like <span className="text-white font-medium">Node.js, Python, Express, PostgreSQL, MongoDB, Redis, Docker, and GCP</span>. My work bridges backend systems, automated data pipelines, and meaningful insights for real-world users.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    I thrive where engineering meets human needs, translating complex challenges into resilient, fast, and thoughtful solutions, especially for <span className="text-white font-medium">African SMEs, underserved communities, and global remote teams</span>. Driven by clarity, purpose, and lifelong learning, I don&apos;t just code. I solve, secure, and scale.
                </motion.p>

                {/* Animated & Interactive Icons */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-14 justify-items-center">
                    {icons.map(({ Icon, label }, i) => (
                        <motion.div
                            key={label}
                            custom={i}
                            initial="hidden"
                            animate="visible"
                            variants={iconVariants}
                            whileHover={{
                                scale: 1.1,
                                rotate: 3,
                                transition: { type: 'spring', stiffness: 300 },
                            }}
                            className="flex flex-col items-center text-center bg-slate-900 rounded-xl p-4 shadow-lg hover:shadow-cyan-500/50 transition duration-300 cursor-pointer"
                        >
                            <Icon className="text-sky-400 text-4xl mb-2 drop-shadow-md hover:text-white transition duration-300" />
                            <span className="text-sm text-gray-300">{label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
