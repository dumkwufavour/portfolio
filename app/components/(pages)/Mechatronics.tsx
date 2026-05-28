"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    FaMicrochip,
    FaRobot,
    FaCogs,
    FaProjectDiagram,
    FaBolt,
    FaTools,
    FaLink,
} from "react-icons/fa";
import { SiArduino, SiStmicroelectronics, SiPython } from "react-icons/si";

export default function MechatronicsPage() {
    const coreSkills = [
        { Icon: FaMicrochip, label: "Microcontrollers", category: "Embedded Systems" },
        { Icon: SiArduino, label: "Arduino", category: "Embedded Systems" },
        { Icon: SiStmicroelectronics, label: "STM32", category: "Embedded Systems" },
        { Icon: FaRobot, label: "Robotics", category: "System Integration" },
        { Icon: FaCogs, label: "Control Systems", category: "Mechatronics" },
        { Icon: FaProjectDiagram, label: "System Integration", category: "Architecture" },
        { Icon: FaLink, label: "Embedded Programming", category: "Software" },
        { Icon: SiPython, label: "Python Automation", category: "Scripting" },
        { Icon: FaTools, label: "PLC & Automation", category: "Industrial" },
        { Icon: FaBolt, label: "Real-time Systems", category: "Performance" },
    ];

    const otherTools = [
        "Circuit Design",
        "PCB Layout",
        "ROS (Robot Operating System)",
        "PID Control",
        "Signal Processing",
        "Firmware Development",
        "IoT Integration",
        "CAD & Simulation",
        "Hardware-Software Co-design",
    ];

    return (
        <section className="relative bg-slate-950 text-white px-4 md:px-10 py-20 overflow-hidden">

            {/* =========================
                BACKGROUND PATTERN SYSTEM
            ========================= */}
            <div className="absolute inset-0 z-0 pointer-events-none">

                {/* DOT GRID */}
                <div
                    className="absolute inset-0 opacity-[0.12]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                    }}
                />

                {/* DIAGONAL TECH LINES */}
                <div
                    className="absolute inset-0 opacity-[0.10]"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(135deg, rgba(34,211,238,0.4) 0px, rgba(34,211,238,0.4) 1px, transparent 1px, transparent 40px)",
                    }}
                />

                {/* SOFT VIGNETTE */}
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-slate-950 opacity-90" />
            </div>

            {/* =========================
                SOFT AMBIENT GLOWS
            ========================= */}
            <div className="absolute inset-0 z-0 pointer-events-none">

                <motion.div
                    className="absolute w-100 h-100 rounded-full bg-cyan-400/10 blur-3xl"
                    animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                    transition={{ duration: 14, repeat: Infinity }}
                    style={{ top: "-10%", left: "-10%" }}
                />

                <motion.div
                    className="absolute w-87.5 h-87.5 rounded-full bg-emerald-400/10 blur-3xl"
                    animate={{ x: [0, -30, 0], y: [0, 50, 0] }}
                    transition={{ duration: 18, repeat: Infinity }}
                    style={{ bottom: "-10%", right: "-10%" }}
                />
            </div>

            {/* =========================
                CONTENT
            ========================= */}
            <div className="relative z-10 max-w-5xl mx-auto space-y-16">

                {/* TITLE */}
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-center text-teal-400"
                >
                    Mechatronics & Systems Integration
                </motion.h2>

                {/* INTRO */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-300 text-lg md:text-xl text-center max-w-3xl mx-auto"
                >
                    Mechatronics taught me how to bridge the physical and digital worlds.
                    That foundation in hardware, control systems, and integration now powers my work in software engineering, automation, and intelligent systems.
                </motion.p>

                {/* SKILLS */}
                <div className="space-y-12">
                    <h3 className="text-2xl font-semibold text-teal-300 text-center">
                        Core Mechatronics Skills
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {coreSkills.map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.05, y: -4 }}
                                className="group bg-slate-900/60 border border-slate-700 hover:border-teal-400 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300"
                            >
                                <div className="text-5xl mb-5 text-teal-400 group-hover:scale-110 transition-transform">
                                    <skill.Icon />
                                </div>
                                <h4 className="font-semibold text-lg mb-1">
                                    {skill.label}
                                </h4>
                                <p className="text-sm text-emerald-400">
                                    {skill.category}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* TOOLS */}
                <div>
                    <h3 className="text-2xl font-semibold text-teal-300 text-center mb-6">
                        Tools & Technologies
                    </h3>

                    <div className="flex flex-wrap justify-center gap-3">
                        {otherTools.map((tool, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.03 }}
                                className="bg-slate-900/60 px-5 py-3 rounded-full text-sm border border-slate-700 hover:border-teal-400 hover:text-teal-300 transition-all"
                            >
                                {tool}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* STORY */}
                <div className="space-y-12 max-w-4xl mx-auto text-lg leading-relaxed text-gray-300 mt-16">

                    <p>
                        During my Mechatronics Engineering studies at Yaba College of Technology, I gained deep hands-on experience
                        integrating mechanical systems, electronics, and software to build functional intelligent machines.
                    </p>

                    <p>
                        I worked extensively with <span className="text-teal-400">Arduino</span> and <span className="text-teal-400">STM32</span> microcontrollers,
                        writing embedded C and Python scripts to control motors, read sensors, and implement real-time control systems.
                    </p>

                    <p>
                        These projects taught me the critical skill of <span className="text-teal-400">system integration</span>, making hardware and software work together reliably under real-world constraints.
                    </p>

                    <p className="text-xl italic text-teal-300 text-center pt-8">
                        Today, this interdisciplinary mindset continues to shape how I approach software architecture,
                        automation pipelines, and building robust end-to-end systems.
                    </p>
                </div>

            </div>
        </section>
    );
}