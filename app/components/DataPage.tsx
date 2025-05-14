'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaChartBar, FaDatabase, FaRobot, FaSearch } from 'react-icons/fa';

export default function DataPage() {
    return (
        <section className="bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center"
                >
                    My Data Analysis & Science Journey
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 text-center"
                >
                    From collecting raw data on the field to transforming it into business insights, my data journey has been grounded in impact. With every dataset, I&apos;ve moved closer to the heart of decision-making, automating processes, improving accuracy, and unlocking value through analytics.
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaPython, FaDatabase, FaChartBar, FaRobot, FaSearch].map((Icon, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.1 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                            className="flex flex-col items-center bg-slate-900 rounded-xl p-4 shadow-md hover:shadow-cyan-400/50"
                        >
                            <Icon className="text-cyan-400 text-3xl mb-2 hover:text-white transition duration-300 drop-shadow-md" />
                        </motion.div>
                    ))}
                </div>

                {/* Timeline/Story */}
                <div className="space-y-16 mt-12 text-base leading-relaxed text-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p>
                            My journey began at <span className="text-cyan-400 font-medium">Ipsos Nigeria</span>, where I engaged in face-to-face and CATI surveys, delivering 95% data accuracy. I moved beyond data entry by creating validation protocols, increasing response rates, and even designing SQL/NoSQL storage solutions to handle real-time input efficiently.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">MCDS</span>, I evolved into a technical analyst, leading teams, automating encoding with Python, integrating third-party APIs, and optimising databases for query performance. I even built backend apps and automated survey workflows, which cut manual workloads by 40% and boosted efficiency.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">GBF</span>, I took a leadership role in data operations. I led the collection of over 10,000 responses in a six-month survey. I cleaned, processed, and visualised datasets with Python and Looker Studio, building dynamic dashboards used by partners and executives to drive key program strategies.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <p>
                            Today, I combine my backend and analytics skills to bridge raw data and real-world decisions, using tools like Python, SQL, Power BI, and Looker Studio. I believe good data tells a story, and my role is to help uncover it, validate it, and make it actionable.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
