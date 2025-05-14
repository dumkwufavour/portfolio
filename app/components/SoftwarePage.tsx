'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaServer, FaCogs, FaLock, FaTools } from 'react-icons/fa';

export default function SoftwarePage() {
    return (
        <section className="bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center"
                >
                    My Software Engineering Journey
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 text-center"
                >
                    From building scalable backend systems to designing secure infrastructure, my software engineering path has been driven by performance, maintainability, and user impact. Each role sharpened my ability to solve real-world problems through clean, modular code.
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaCode, FaServer, FaCogs, FaLock, FaTools].map((Icon, index) => (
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
                            At <span className="text-cyan-400 font-medium">TopUniverse Africa</span>, I built and maintained backend systems in Node.js, working with MongoDB and Express to deliver fast, scalable APIs. I implemented secure authentication flows and contributed to a modular codebase that handled thousands of concurrent requests.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">Betakopa</span>, I focused on performance optimization, caching strategies, and asynchronous workflows using Python and Celery. I built RESTful APIs, managed CI/CD pipelines, and improved the reliability of backend services used by hundreds of users.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">SearchOver</span>, I engineered backend architecture using Flask and FastAPI, designed reusable microservices, and integrated third-party APIs for features like location search and semantic matching. I also worked with Docker and Postgres to ensure portability and consistency across environments.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">GBF</span>, I created internal tooling and backend services that supported automated workflows, user access control, and secure file handling. These tools increased internal efficiency and supported key operational goals for the tech team.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
