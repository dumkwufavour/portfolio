'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaPython, FaChartBar, FaDatabase, FaRobot, FaSearch } from 'react-icons/fa';

export default function DataPage() {
    // Generate nodes for network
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

    // Generate edges between nodes
    const edges = React.useMemo(() => {
        const conns = [];
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 30) {
                    conns.push([nodes[i], nodes[j]]);
                }
            }
        }
        return conns;
    }, [nodes]);

    // Bar chart data
    const bars = React.useMemo(() => {
        return Array.from({ length: 30 }).map(() => ({
            height: 10 + Math.random() * 30,
            delay: Math.random() * 5,
        }));
    }, []);

    return (
        <section className="bg-grid-animate relative bg-slate-950 text-white px-4 md:px-10 py-20 overflow-hidden">
            {/* BACKGROUND ANIMATIONS */}
            <div className="absolute inset-0 z-0 pointer-events-none">

                {/* Subtle pulsing bar chart */}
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

                {/* Floating glowing data dots */}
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

                {/* Animated network of connecting dots */}
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="xMidYMid meet"
                >
                    {/* Edges */}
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
                    {/* Nodes */}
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

                {/* Scanning horizontal line */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-30 animate-scanLine" />

            </div>

            {/* MAIN CONTENT */}
            <div className="relative max-w-5xl mx-auto space-y-14 z-10">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center drop-shadow-[0_0_6px_#22d3ee88]"
                >
                    My Data Analysis & Data Science Journey
                </motion.h2>
                
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-cyan-100/80 text-center"
                >
                    From collecting raw data on the field to transforming it into business insights, my data journey has been grounded in impact. With every dataset, I&apos;ve moved closer to the heart of decision-making, automating processes, improving accuracy, and unlocking value through analytics.
                </motion.p>

                {/* ICONS */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaPython, FaDatabase, FaChartBar, FaRobot, FaSearch].map((Icon, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.15, rotate: 3 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                            className="flex flex-col items-center bg-slate-900 rounded-xl p-4 shadow-md hover:shadow-cyan-400/50"
                        >
                            <Icon className="text-cyan-400 text-3xl mb-2 hover:text-white transition duration-300 drop-shadow" />
                        </motion.div>
                    ))}
                </div>

                {/* TIMELINE */}
                <div className="space-y-16 mt-12 text-xl leading-relaxed text-cyan-100/80">
                    {[
                        {
                            delay: 0,
                            content: `My journey began at <span class="text-cyan-400 font-medium">Ipsos Nigeria</span>, where I worked on field and CATI surveys. I ensured over 95% data accuracy through strict validation protocols and improved respondent engagement. I also contributed to optimizing data collection processes by structuring the data storage for easier downstream analysis.`
                        },
                        {
                            delay: 0.2,
                            content: `At <span class="text-cyan-400 font-medium">MCDS</span>, I transitioned into a technical analyst role where I led data encoding automation using Python, standardized survey results for better comparison, and optimized data queries across both SQL and NoSQL databases. I also contributed to integrating APIs to streamline data ingestion and analysis.`
                        },
                        {
                            delay: 0.4,
                            content: `At <span class="text-cyan-400 font-medium">GBF (Growing Businesses Foundation)</span>, I took a leadership role in managing national-scale data operations. I oversaw the collection and cleaning of over 10,000 survey responses, developed dynamic dashboards in Looker Studio, and provided analytical insights that shaped stakeholder decisions and funding strategies.
              <br/><br/>
              I also led the development of a <span class="text-cyan-400 font-medium">data collection and analysis tool</span> that integrated with Google Sheets and Looker Studio, allowing for real-time data visualization and reporting. This tool significantly reduced the time spent on manual data entry and reporting, enabling the team to focus on strategic analysis.
              <br/><br/>
              Additionally, I developed an <span class="text-cyan-400 font-medium">automated system using web scraping and NLP</span> to collect publicly available contact details from organizational websites. Using <code class="text-white bg-slate-800 px-1 py-0.5 rounded">BeautifulSoup</code>, <code class="text-white bg-slate-800 px-1 py-0.5 rounded">spaCy</code>, and <code class="text-white bg-slate-800 px-1 py-0.5 rounded">regex</code>, I enhanced outreach strategies and streamlined partner data collection into Excel.`
                        },
                        {
                            delay: 0.6,
                            content: `Today, I continue to harness data to tell stories and drive meaningful action. With tools like Python, SQL, Power BI, and Looker Studio, I transform raw information into insights that help organizations make confident, data-informed decisions.`
                        }
                    ].map((block, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: block.delay }}
                            dangerouslySetInnerHTML={{ __html: block.content }}
                        />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="text-center mt-16"
                >
                    <p className="text-lg text-cyan-200 mb-3">
                        Curious to see how I visualize data?
                    </p>
                    <Link
                        href="/data/dashboards"
                        className="inline-block px-6 py-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold shadow-md transition"
                    >
                        View My Dashboards →
                    </Link>
                </motion.div>

            </div>

            {/* CSS Animations */}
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
          0% {
            transform: translateX(-100%);
            opacity: 0.3;
          }
          50% {
            opacity: 0.7;
          }
          100% {
            transform: translateX(100%);
            opacity: 0.3;
          }
        }

        .animate-pulseEdge {
          animation: pulseEdge 3s ease-in-out infinite;
        }
        .animate-pulseNode {
          animation: pulseNode 4s ease-in-out infinite;
        }
        .animate-scanLine {
          animation: scanLine 5s linear infinite;
        }
      `}</style>
        </section>
    );
}

//