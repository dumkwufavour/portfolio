"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    FaDocker,
    FaAws,
    FaGoogle,
    FaMicrosoft,
    FaGitAlt,
} from "react-icons/fa";
import {
    SiKubernetes,
    SiTerraform,
    SiPrometheus,
    SiGrafana,
    SiApacheairflow,
    SiRedis,
    SiFastapi,
} from "react-icons/si";

export default function CloudPage() {
    const coreSkills = [
        { Icon: FaDocker, label: "Docker", level: "Advanced" },
        { Icon: SiKubernetes, label: "Kubernetes", level: "Advanced" },
        { Icon: SiTerraform, label: "Terraform", level: "Advanced" },
        { Icon: FaAws, label: "AWS", level: "Intermediate" },
        { Icon: FaGoogle, label: "GCP / GKE", level: "Advanced" },
        { Icon: FaMicrosoft, label: "Azure", level: "Intermediate" },
        { Icon: SiPrometheus, label: "Prometheus", level: "Advanced" },
        { Icon: SiGrafana, label: "Grafana", level: "Advanced" },
        { Icon: SiApacheairflow, label: "Airflow", level: "Advanced" },
        { Icon: SiRedis, label: "Redis", level: "Advanced" },
        { Icon: SiFastapi, label: "FastAPI", level: "Advanced" },
        { Icon: FaGitAlt, label: "GitOps", level: "Advanced" },
    ];

    const tools = [
        "GitHub Actions",
        "CI/CD Pipelines",
        "ArgoCD",
        "Helm",
        "Linux Administration",
        "Nginx",
        "PostgreSQL",
        "MongoDB",
        "ELK Stack",
        "OAuth2 / OIDC",
        "Secrets Management",
        "Infrastructure as Code",
    ];

    return (
        <section className="relative min-h-screen text-white px-4 md:px-10 py-20 overflow-hidden bg-slate-950">

            {/* =========================
    BACKGROUND SYSTEM (IMPROVED VISIBILITY)
========================= */}
            <div className="absolute inset-0 z-0 pointer-events-none">

                {/* DARK BASE LAYER (adds depth) */}
                <div className="absolute inset-0 bg-[#050816]" />

                {/* STRONG GRID (now visible but not noisy) */}
                <motion.div
                    className="absolute inset-0 opacity-[0.25]"
                    animate={{ y: [0, 40, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                {/* SECONDARY SMALL GRID (gives tech depth) */}
                <div
                    className="absolute inset-0 opacity-[1.10]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle, rgba(34,211,238,0.25) 1px, transparent 1px)",
                        backgroundSize: "22px 22px",
                    }}
                />

                {/* CYAN GLOW (stronger, more focused) */}
                <motion.div
                    className="absolute w-125 h-125 rounded-full bg-cyan-400/20 blur-[120px]"
                    animate={{ x: [0, 180, 120], y: [0, 50, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    style={{ top: "-15%", left: "-10%" }}
                />

                {/* BLUE GLOW (stronger contrast) */}
                <motion.div
                    className="absolute w-112.5 h-112.5 rounded-full bg-blue-500/20 blur-[120px]"
                    animate={{ x: [0, -60, 0], y: [0, 70, 0] }}
                    transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                    style={{ bottom: "-20%", right: "-10%" }}
                />

                {/* TOP VIGNETTE (focuses content) */}
                <div className="absolute inset-0 bg-linear-to-b from-slate-950 via-transparent to-slate-950" />
            </div>

            {/* =========================
          CONTENT
      ========================= */}
            <div className="relative z-10 max-w-6xl mx-auto space-y-20">

                {/* HEADER */}
                <div className="text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-cyan-400"
                    >
                        DevOps & Cloud Engineering
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
                    >
                        I design scalable, observable, and resilient infrastructure systems
                        that power modern applications and enable fast, safe deployments.
                    </motion.p>
                </div>

                {/* SKILLS */}
                <div>
                    <h2 className="text-2xl font-semibold text-cyan-300 text-center mb-10">
                        Core Technologies
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {coreSkills.map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.04 }}
                                whileHover={{ scale: 1.06, y: -5 }}
                                className="group relative bg-slate-900/60 border border-slate-700 hover:border-cyan-400/50 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 overflow-hidden"
                            >
                                {/* glow overlay */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-cyan-400/5 transition" />

                                <div className="text-4xl mb-4 text-cyan-400 group-hover:text-white transition">
                                    <skill.Icon />
                                </div>

                                <h3 className="font-semibold text-lg">{skill.label}</h3>
                                <p className="text-sm text-emerald-400 mt-1">
                                    {skill.level}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* TOOLS */}
                <div>
                    <h2 className="text-2xl font-semibold text-cyan-300 text-center mb-6">
                        Tools & Practices
                    </h2>

                    <div className="flex flex-wrap justify-center gap-3">
                        {tools.map((tool, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.02 }}
                                className="bg-slate-900/60 px-5 py-2.5 rounded-full text-sm border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 transition-all"
                            >
                                {tool}
                            </motion.span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}