'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    FaCode,
    FaLock,
    FaTools,
    FaProjectDiagram,
} from 'react-icons/fa';

const experienceItems = [
    {
        company: 'SearchOver',
        role: 'Software Engineer',
        period: 'Apr 2023 - Present',
        location: 'Remote',
        bullets: [
            'Built REST & GraphQL APIs in Node.js/TypeScript microservices.',
            'Configured CI/CD with GitHub Actions and Docker.',
            'Implemented Prometheus/Grafana monitoring and OAuth2/JWT auth.',
            'Led system designs and mentored engineers.',
        ],
    },
    {
        company: 'Top Universe Africa',
        role: 'Backend Engineer',
        period: 'Dec 2022 – Jan 2024',
        location: 'Remote',
        bullets: [
            'Developed secure REST APIs with RBAC using JWT, Passport.js.',
            'Automated testing, logging, error handling, and validation.',
            'Managed deployments with Docker & Kubernetes.',
        ],
    },
    {
        company: 'Betakopa',
        role: 'Backend Engineer',
        period: 'Dec 2022 – Jan 2024',
        location: 'Remote',
        bullets: [
            'Built Node.js APIs with caching, logging, and monitoring.',
            'Mentored interns and wrote OpenAPI docs.',
        ],
    },
];

const iconCards = [
    { icon: FaCode, label: 'Backend Development' },
    { icon: FaLock, label: 'Auth & Security' },
    { icon: FaTools, label: 'DevOps & Tooling' },
    { icon: FaProjectDiagram, label: 'System Design' },
];

export default function SoftwarePage() {
    return (
        <section className="bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-6xl mx-auto space-y-12">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-teal-400 text-center"
                >
                    Software Engineering Journey
                </motion.h2>

                {/* Summary Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-300 text-lg md:text-xl text-center"
                >
                    <p>
                        <span className="text-sky-400"> Software Engineer</span> passionate about building reliable backend systems,
                        designing scalable APIs, and automating workflows with clean, maintainable code.
                        I thrive in remote environments and excel at collaborative problem-solving.
                    </p>
                </motion.div>

                {/* Skills Icons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 justify-items-center">
                    {iconCards.map(({ icon: Icon, label }, i) => (
                        <motion.div
                            key={label}
                            whileHover={{ scale: 1.1, rotate: 3 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                            className="flex flex-col items-center bg-slate-900 rounded-xl p-4 shadow-md hover:shadow-teal-400/50"
                        >
                            <Icon className="text-sky-400 text-3xl mb-2 hover:text-white transition duration-300 drop-shadow-md" />
                            <span className="text-sm text-gray-300">{label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Work Experience */}
                <div className="space-y-10 mt-14">
                    {experienceItems.map(({ company, role, period, location, bullets }) => (
                        <motion.div
                            key={company}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-slate-900 p-6 rounded-2xl shadow-md hover:shadow-cyan-500/40"
                        >
                            <div className="flex flex-col md:flex-row justify-between md:items-center mb-2">
                                <h3 className="text-xl font-semibold text-white">{role}</h3>
                                <span className="text-sm text-gray-400 italic">{period}</span>
                            </div>
                            <div className="text-sm text-teal-300 mb-1">{company} • {location}</div>
                            <ul className="list-disc list-inside text-gray-300 mt-2 space-y-1 text-sm">
                                {bullets.map((b, idx) => (
                                    <li key={idx}>{b}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
