'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    FaPython, FaDatabase, FaChartBar, FaRobot,
    FaTable, FaBrain, FaCloud
} from 'react-icons/fa';
import {
    SiPandas, SiNumpy, SiScikitlearn, SiTensorflow,
    SiApacheairflow, SiTableau, SiPostgresql
} from 'react-icons/si';

export default function DataPage() {
    const nodes = React.useMemo(() => {
        const arr = [];
        for (let i = 0; i < 20; i++) {
            arr.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                r: 2 + Math.random() * 2,
                delay: Math.random() * 5,
            });
        }
        return arr;
    }, []);

    const edges = React.useMemo(() => {
        const conns = [];
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 30) conns.push([nodes[i], nodes[j]]);
            }
        }
        return conns;
    }, [nodes]);

    const bars = React.useMemo(() => {
        return Array.from({ length: 30 }).map(() => ({
            height: 10 + Math.random() * 30,
            delay: Math.random() * 5,
        }));
    }, []);

    // === NEW SKILLS DATA ===
    const coreSkills = [
        { Icon: FaPython, label: "Python", category: "Core Language" },
        { Icon: SiPandas, label: "Pandas", category: "Data Manipulation" },
        { Icon: SiNumpy, label: "NumPy", category: "Numerical Computing" },
        { Icon: SiScikitlearn, label: "Scikit-learn", category: "Machine Learning" },
        { Icon: SiTensorflow, label: "TensorFlow", category: "Deep Learning" },
        { Icon: FaDatabase, label: "SQL / PostgreSQL", category: "Databases" },
        { Icon: FaTable, label: "ETL Pipelines", category: "Data Engineering" },
        { Icon: SiApacheairflow, label: "Apache Airflow", category: "Orchestration" },
        { Icon: FaChartBar, label: "Data Visualization", category: "Storytelling" },
        { Icon: SiTableau, label: "Tableau / Power BI", category: "BI Tools" },
        { Icon: FaBrain, label: "Statistical Analysis", category: "Analytics" },
        { Icon: FaCloud, label: "Cloud Data (GCP/AWS)", category: "Infrastructure" },
    ];

    const otherTools = [
        "Matplotlib & Seaborn", "Jupyter Notebooks", "Web Scraping (BeautifulSoup + Scrapy)",
        "NLP Techniques", "A/B Testing", "BigQuery", "Data Warehousing",
        "Dashboard Development", "Predictive Modeling", "Feature Engineering"
    ];

    return (
        <section className="relative bg-slate-950 text-white px-4 md:px-10 py-20 overflow-hidden">
            {/* Keep your beautiful background animations exactly as they are */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* ... your bars, floating dots, and SVG network ... */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-1 opacity-20">
                    {bars.map((bar, i) => (
                        <motion.div
                            key={i}
                            className="bg-cyan-400 rounded-sm"
                            style={{ width: 4 }}
                            animate={{ height: [bar.height, bar.height * 1.6, bar.height] }}
                            transition={{
                                duration: 4,
                                ease: "easeInOut",
                                repeat: Infinity,
                                repeatType: "loop",
                                delay: bar.delay,
                            }}
                        />
                    ))}
                </div>

                <div className="absolute inset-0">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <span
                            key={i}
                            className="absolute bg-cyan-400 rounded-full opacity-20"
                            style={{
                                width: 3 + Math.random() * 3,
                                height: 3 + Math.random() * 3,
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animation: `floatDots ${3 + Math.random() * 5}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 5}s`,
                            }}
                        />
                    ))}
                </div>

                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
                    {edges.map(([nodeA, nodeB], idx) => (
                        <line
                            key={idx}
                            x1={nodeA.x}
                            y1={nodeA.y}
                            x2={nodeB.x}
                            y2={nodeB.y}
                            stroke="rgba(34, 211, 238, 0.3)"
                            strokeWidth="0.2"
                            className="animate-pulseEdge"
                            style={{ animationDelay: `${(idx % 10) * 0.2}s` }}
                        />
                    ))}
                    {nodes.map((node) => (
                        <circle
                            key={node.id}
                            cx={node.x}
                            cy={node.y}
                            r={node.r}
                            fill="rgba(34, 211, 238, 0.6)"
                            className="animate-pulseNode"
                            style={{ animationDelay: `${node.delay}s` }}
                        />
                    ))}
                </svg>

                <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-30 animate-scanLine" />
            </div>

            {/* MAIN CONTENT */}
            <div className="relative max-w-5xl mx-auto space-y-16 z-10">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center drop-shadow-[0_0_6px_#22d3ee88]"
                >
                    Data Science & Analytics
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-cyan-100/80 text-center max-w-3xl mx-auto"
                >
                    I turn raw data into actionable insights and build end-to-end data systems, from robust ETL pipelines to interactive dashboards that drive real business decisions.
                </motion.p>

                {/* === IMPROVED SKILLS SECTION === */}
                <div className="space-y-12">
                    <h3 className="text-2xl font-semibold text-cyan-300 text-center">Core Skills</h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {coreSkills.map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.06, y: -4 }}
                                className="group bg-slate-900/80 border border-slate-700 hover:border-cyan-400 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300"
                            >
                                <div className="w-16 h-16 flex items-center justify-center text-5xl mb-5 text-cyan-400 group-hover:scale-110 transition-transform">
                                    <skill.Icon />
                                </div>
                                <h4 className="font-semibold text-lg mb-1 tracking-tight">{skill.label}</h4>
                                <p className="text-sm text-emerald-400 font-medium">{skill.category}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Additional Tools */}
                <div>
                    <h3 className="text-2xl font-semibold text-cyan-300 text-center mb-6">Tools & Techniques</h3>
                    <div className="flex flex-wrap justify-center gap-3">
                        {otherTools.map((tool, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.03 }}
                                className="bg-slate-900 px-5 py-3 rounded-full text-sm border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 transition-all"
                            >
                                {tool}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* Journey / Experience (Shortened & Cleaner) */}
                <div className="space-y-10 mt-20 max-w-4xl mx-auto text-lg leading-relaxed text-cyan-100/80">
                    <p>
                        My data journey began with meticulous collection and cleaning, then evolved into building automated pipelines that turn messy data into reliable insights.
                    </p>
                    <p>
                        I specialize in <span className="text-cyan-400">Python-based data engineering</span>, creating ETL workflows with Airflow, building interactive dashboards, and applying machine learning where it adds real value.
                    </p>
                    <p>
                        Today, I focus on delivering full-stack data solutions, combining strong backend pipelines with intuitive frontends so stakeholders can easily explore and act on data.
                    </p>
                </div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="text-center mt-16"
                >
                    <p className="text-lg text-cyan-200 mb-4">
                        Want to see these skills in action?
                    </p>
                    <Link
                        href="/data/dashboards"
                        className="inline-block px-8 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold shadow-lg transition-all"
                    >
                        Explore My Dashboards & Projects →
                    </Link>
                </motion.div>
            </div>

            {/* Keep your existing CSS animations */}
            <style jsx>{`
                @keyframes floatDots {
                    0%, 100% { transform: translateY(0) scale(1); opacity: 0.2; }
                    50% { transform: translateY(-20px) scale(1.3); opacity: 0.4; }
                }
                @keyframes pulseEdge {
                    0%, 100% { opacity: 0.15; }
                    50% { opacity: 0.35; }
                }
                @keyframes pulseNode {
                    0%, 100% { opacity: 0.5; }
                    50% { opacity: 1; }
                }
                @keyframes scanLine {
                    0% { transform: translateX(-100%); opacity: 0.3; }
                    50% { opacity: 0.7; }
                    100% { transform: translateX(100%); opacity: 0.3; }
                }

                .animate-pulseEdge { animation: pulseEdge 3s ease-in-out infinite; }
                .animate-pulseNode { animation: pulseNode 4s ease-in-out infinite; }
                .animate-scanLine { animation: scanLine 5s linear infinite; }
            `}</style>
        </section>
    );
}