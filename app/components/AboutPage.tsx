'use client';

import { motion } from 'framer-motion';
import { FaLaptopCode, FaDatabase, FaCloud, FaRobot, FaCogs } from 'react-icons/fa';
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
            <div className="max-w-5xl mx-auto text-center space-y-10">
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
                    Too often, the digital and physical worlds feel disconnected. Sensors collect valuable data, but it gets stuck in silos. Cloud pipelines run efficiently in isolation, yet fail to influence real-world decisions. Dashboards look impressive, but the insights never reach the people who need them most. This fragmentation wastes potential and limits real impact.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    My approach is to make everything talk to each other. Over the past 7+ years, I&apos;ve built full-stack systems that bridge devices, applications, remote infrastructure, and information flows, whether automating pipelines that handle thousands of survey responses, engineering scalable backend services, connecting remote platforms to physical sensors on recycling bins, or creating dashboards that power nationwide initiatives.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    The result? Systems that don&apos;t just collect or display data, they interact, adapt, and create meaningful change. From pipelines handling millions of data points to real-time interfaces between the physical and digital worlds, these solutions turn raw information into actionable impact for organizations and communities.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    I believe great technology doesn&apos;t just solve today&apos;s problems, it anticipates tomorrow&apos;s needs, connects people across boundaries, and amplifies human impact. Every project is a puzzle, and my goal is to design thoughtful, efficient, and scalable systems that blend innovation with real-world purpose.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    Hi, I&apos;m <span className="text-white font-semibold">Favour Dumkwu</span>, a builder and problem-solver passionate about creating integrated systems where devices, applications, information, and remote platforms work seamlessly together to drive lasting impact.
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