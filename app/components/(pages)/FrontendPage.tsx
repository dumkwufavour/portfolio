'use client';

import { useEffect, useState } from "react";
import Card from "../ui/Card";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaGlobe, FaLeaf, FaBolt, FaMobileAlt, FaComment, FaUsers } from "react-icons/fa";
import Image from "next/image";

interface Feature {
    title: string;
    description: string;
}

interface Project {
    title: string;
    image: string;
    description: string;
    vision: string;
    tech: string;
    website: string;
    customBg?: string;
    badges?: string[];      // optional
    features?: Feature[];   // optional
}

export default function FrontendPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/projects.json")
            .then(res => res.json())
            .then(data => {
                setProjects(data.frontendProjects);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load projects.json:", err);
                setLoading(false);
            });
    }, []);

    if (loading)
        return <div className="min-h-screen flex items-center justify-center text-white">Loading projects...</div>;

    // Automatic icon selection based on title keywords
    const getIcon = (title: string) => {
        const lower = title.toLowerCase();
        if (lower.includes("growth") || lower.includes("design")) return <FaLeaf />;
        if (lower.includes("testimonial") || lower.includes("honest")) return <FaBolt />;
        if (lower.includes("engaging") || lower.includes("responsive")) return <FaMobileAlt />;
        if (lower.includes("anonymous") || lower.includes("client")) return <FaComment />;
        if (lower.includes("team") || lower.includes("community")) return <FaUsers />;
        return <FaGlobe />;
    };

    return (
        <div className="min-h-screen bg-grid-animate bg-slate-950 text-white py-20 px-4 sm:px-6 md:px-10">
            <div className="max-w-6xl mx-auto space-y-16">

                {projects.map((project, index) => (
                    <div key={index} className="space-y-16">

                        <motion.section
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="space-y-12"
                        >

                            {/* Title & Intro */}
                            <div className="text-center space-y-3">
                                <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-cyan-400 to-teal-400 text-transparent bg-clip-text py-2">
                                    {project.title}
                                </h1>
                                <p className="text-lg text-white/90 max-w-3xl mx-auto">{project.description}</p>
                            </div>

                            <Image
                                src={project.image}
                                alt={`${project.title} preview`}
                                width={1200}
                                height={750}
                                className="w-full h-auto rounded-xl object-cover"
                            />

                            {/* Website Link */}
                            <div className="text-right mt-8">
                                <Link
                                    href={project.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex gap-2 px-6 py-3 bg-white text-cyan-800 font-semibold rounded-xl hover:bg-cyan-300 hover:scale-[1.03] shadow-lg transition-all duration-300"
                                >
                                    <FaGlobe className="text-xl" />
                                    Visit Website
                                </Link>
                            </div>

                            {/* Vision & Tech */}
                            <div className="text-center text-white/90 leading-relaxed space-y-10 max-w-4xl mx-auto">
                                <div className="space-y-2">
                                    <h2 className="text-2xl sm:text-3xl font-semibold text-cyan-300">Vision</h2>
                                    <p className="text-base">{project.vision}</p>
                                </div>
                                <div className="space-y-2">
                                    <h2 className="text-2xl sm:text-3xl font-semibold text-cyan-300">Tech Stack</h2>
                                    <p className="text-base">{project.tech}</p>
                                </div>
                            </div>

                            {/* Feature Section */}
                            <div className={`rounded-2xl p-6 ${project.customBg || "bg-white/5"}`}>

                                {project.badges && project.badges.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.badges.map((badge: string, i: number) => (
                                            <span
                                                key={i}
                                                className="inline-block px-3 py-1 text-base font-medium bg-cyan-800/10 text-cyan-300 rounded-full border border-cyan-300/30"
                                            >
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                )}


                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {project.features?.map((feature: Feature, i: number) => (
                                        <Card
                                            key={i}
                                            icon={() => getIcon(feature.title)}  // ✅ wrap JSX in function
                                            title={feature.title}
                                            description={feature.description}
                                            delay={0.1 + i * 0.1}
                                        />
                                    ))}
                                </div>
                            </div>

                        </motion.section>

                        {/* Divider */}
                        {index !== projects.length - 1 && <hr className="border-t border-white/10 max-w-5xl mx-auto" />}
                    </div>
                ))}

            </div>
        </div>
    );
}
