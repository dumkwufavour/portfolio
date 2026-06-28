'use client';

import { backendProjects } from '@/utils/projectcard';
import Card from '../ui/Card';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';

export default function BackendPage() {
    return (
        <div className="min-h-screen bg-grid-animate bg-slate-950 text-white py-20 px-4 sm:px-6 md:px-10">
            <div className="max-w-6xl mx-auto space-y-10">
                {backendProjects.map((project, index) => (
                    <div key={index} className="space-y-10">
                        <motion.section
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="space-y-10"
                        >
                            {/* Title & Intro */}
                            <div className="text-center space-y-2">
                                <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-cyan-400 to-teal-400 text-transparent bg-clip-text py-2">
                                    {project.data.title}
                                </h1>
                                <p className="text-lg text-white/90 max-w-3xl mx-auto">{project.data.Para1}</p>
                            </div>

                            {/* Subheadings & Paragraphs */}
                            <div className="text-center text-white/90 leading-relaxed space-y-10 max-w-4xl mx-auto">
                                <div className="space-y-2">
                                    <h2 className="text-2xl sm:text-3xl font-semibold text-cyan-300">
                                        📌 {project.data.subheading1}
                                    </h2>
                                    <p className="text-base">{project.data.subpara1}</p>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl sm:text-3xl font-semibold text-cyan-300">
                                        🔧 {project.data.subheading2}
                                    </h2>
                                    <p className="text-base">{project.data.subpara2}</p>
                                </div>
                            </div>

                            {/* Feature Cards */}
                            {/* Feature Section with Optional Custom Background */}
                            <div
                                className={`rounded-2xl p-6 transition-all duration-500 ${project.customBg || 'bg-white/5'
                                    }`}
                            >
                                {/* 🔖 Badges */}
                                {project.badges && project.badges.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.badges.map((badge, i) => (
                                            <span
                                                key={i}
                                                className="inline-block px-3 py-1 text-sm font-medium bg-cyan-800/10 text-cyan-300 rounded-full border border-cyan-300/30 animate-gradient-border hover:bg-cyan-800/20 transition duration-300"
                                            >
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Feature Cards */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {project.features.map((feature, i) => (
                                        <Card
                                            key={i}
                                            icon={feature.icon}
                                            title={feature.title}
                                            description={feature.description}
                                            delay={0.1 + i * 0.1}
                                        />
                                    ))}
                                </div>
                            </div>


                            {/* GitHub Link */}
                            <div className="text-center mt-8">
                                <Link
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-cyan-800 font-semibold rounded-xl hover:bg-cyan-300 hover:scale-[1.03] shadow-lg transition-all duration-300"
                                >
                                    <FaGithub className="text-xl" />
                                    View Project on GitHub
                                </Link>
                            </div>
                        </motion.section>

                        {/* Divider */}
                        {index !== backendProjects.length - 1 && (
                            <hr className="border-t border-white/10 max-w-5xl mx-auto" />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
