'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    FaCode,
    FaServer,
    FaTools,
    FaLock,
    FaDatabase,
} from 'react-icons/fa';

export default function SoftwarePage() {
    return (
        <section className="bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-teal-400 text-center"
                >
                    My Software Engineering Journey
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-300 text-lg md:text-xl text-center"
                >
                    <p>
                        My path through software engineering has been shaped by building systems that solve real-world problems — from research data pipelines to secure education platforms. Here’s the story of how I grew from a curious developer into a systems-thinking engineer.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaCode, FaServer, FaDatabase, FaTools, FaLock].map((Icon, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.1, rotate: 3 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                            className="flex flex-col items-center bg-slate-900 rounded-xl p-4 shadow-md hover:shadow-teal-400/50"
                        >
                            <Icon className="text-sky-400 text-3xl mb-2 hover:text-white transition duration-300 drop-shadow-md" />
                        </motion.div>
                    ))}
                </div>

                {/* Story Journey Timeline */}
                <div className="space-y-16">
                    {/* Early Start */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            My journey began at <span className="text-sky-400 font-medium">Ipsos Nigeria</span> in 2019, where I was collecting field data with accuracy and integrity. Though my title was <span className="text-teal-300">Data Entry Specialist</span>, I taught myself Python and built scripts to automate and clean data collection workflows. I even created a Flask app to help field agents submit and validate data in real time — it was my first taste of turning code into tools that made a real difference.
                        </p>
                    </motion.div>

                    {/* Expansion into Backend and Data */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            That foundation led me to <span className="text-sky-400 font-medium">MCDS</span> in 2022, where I evolved into a hybrid <span className="text-teal-300">Backend Engineer and Data Analyst</span>. I automated complex data pipelines using FastAPI and Airflow, modeled relational and NoSQL databases, and deployed microservices to the cloud with Terraform and GKE. I was no longer just writing code — I was architecting systems😉.
                        </p>
                    </motion.div>

                    {/* Technical Scaling */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            Around that time, I joined <span className="text-sky-400 font-medium">Top Universe Africa</span> and <span className="text-sky-400 font-medium">Betakopa</span> as a <span className="text-teal-300">Backend Engineer</span>, tackling authentication, performance, and deployment in real-world EdTech platforms. I implemented RBAC with JWT and Passport.js, improved system performance with Redis, and automated CI/CD with Docker and Kubernetes. I also mentored junior developers, reinforcing my own principles of clean, testable code.
                        </p>
                    </motion.div>

                    {/* Maturity and Impact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            At <span className="text-sky-400 font-medium">SearchOver</span>, I stepped into full-stack architecture. I built scalable microservices with Node.js and TypeScript, integrated OAuth2 flows, and monitored production performance with Prometheus and Grafana. I designed system diagrams, drove agile sprints, and enforced quality through code reviews and GitHub Actions automation.
                        </p>
                    </motion.div>

                    {/* Leading Innovation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            Now at <span className="text-sky-400 font-medium">GBF (Growing Businesses Foundation)</span>, I&apos;m leading data engineering efforts at scale, from automating survey pipelines for 10,000+ responses to designing Looker Studio dashboards and real-time alerts. I collaborate with business teams, define schemas and contracts, and write Python code that&apos;s robust, testable, and production-ready. This is where engineering meets impact.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
