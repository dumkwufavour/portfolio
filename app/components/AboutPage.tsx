'use client';

import { motion } from 'framer-motion';
import {
    FaLaptopCode,
    FaDatabase,
    FaRobot,
    FaCloud,
    FaLeaf,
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
        { Icon: FaLaptopCode, label: 'Software Development' },
        { Icon: FaDatabase, label: 'Data Analytics' },
        { Icon: FaCloud, label: 'Cloud Engineering' },
        { Icon: FaRobot, label: 'Intelligent Systems' },
        { Icon: FaLeaf, label: 'Clean Energy & Sustainability' },
    ];

    return (
        <section className="bg-slate-950 text-white py-20 px-6">
            <div className="max-w-5xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-teal-400 mb-6"
                >
                    About Me
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed text-gray-300"
                >
                    I&rsquo;m <span className="text-white font-semibold">Dumkwu Isioma Favour</span>, a passionate{' '}
                    <span className="text-sky-400 font-medium">Software Engineer</span> and{' '}
                    <span className="text-sky-400 font-medium">Data Analyst</span> based in Lagos, Nigeria.
                    With a background in <span className="text-white">Mechatronics Engineering</span>,
                    I blend technology, innovation, and purpose to deliver meaningful software and data-driven solutions.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed mt-6 text-gray-300"
                >
                    My toolkit includes <span className="text-white">Python, JavaScript, Next.js, FastAPI, SQL</span>,
                    and cloud technologies like <span className="text-white">GCP</span>. I enjoy solving problems at the
                    intersection of <span className="text-sky-400 font-medium">Software</span>,{' '}
                    <span className="text-sky-400 font-medium">Data</span>, and{' '}
                    <span className="text-sky-400 font-medium">Automation</span>.
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                    className="text-lg md:text-xl leading-relaxed mt-6 text-gray-300"
                >
                    I&rsquo;m particularly excited about <span className="text-white">clean energy innovations</span> and how{' '}
                    <span className="text-white">intelligent systems</span> can drive sustainability,
                    efficiency, and economic growth across Africa and beyond.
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
