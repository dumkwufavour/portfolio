'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaDocker, FaAws, FaGoogle, FaMicrosoft, 
  FaGitAlt, FaJenkins, FaGithub, FaLinux, FaChartBar, 
  FaShieldAlt, FaRocket, FaTools, FaSyncAlt, FaEye 
} from 'react-icons/fa';
import { SiKubernetes } from 'react-icons/si';
import { SiTerraform, SiPrometheus, SiGrafana, SiApacheairflow, SiRedis, SiFastapi } from 'react-icons/si';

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
        { Icon: SiApacheairflow, label: "Apache Airflow", level: "Advanced" },
        { Icon: SiRedis, label: "Redis", level: "Advanced" },
        { Icon: SiFastapi, label: "FastAPI", level: "Advanced" },
        { Icon: FaGitAlt, label: "GitOps", level: "Advanced" },
    ];

    const tools = [
        "GitHub Actions", "CI/CD Pipelines", "ArgoCD", "Helm", 
        "Linux Administration", "Nginx", "PostgreSQL", "MongoDB",
        "ELK Stack", "OAuth2 / OIDC", "Secrets Management", "Infrastructure as Code"
    ];

    return (
        <section className="bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-16">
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
                        className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
                    >
                        I build reliable, scalable, and observable systems that let development teams ship faster with confidence.
                    </motion.p>
                </div>

                {/* Skills Grid */}
                <div>
                    <h2 className="text-2xl font-semibold text-cyan-300 mb-8 text-center">Core Technologies</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {coreSkills.map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.05 }}
                                className="group bg-slate-900/80 border border-slate-700 hover:border-cyan-400/50 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300"
                            >
                                <div className="w-16 h-16 flex items-center justify-center mb-4 text-4xl text-cyan-400 group-hover:text-white transition-colors">
                                    <skill.Icon />
                                </div>
                                <h3 className="font-semibold text-lg mb-1">{skill.label}</h3>
                                <p className="text-sm text-emerald-400 font-medium">{skill.level}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Additional Tools */}
                <div>
                    <h2 className="text-2xl font-semibold text-cyan-300 mb-6 text-center">Tools & Practices</h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {tools.map((tool, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.03 }}
                                className="bg-slate-900 text-gray-300 px-5 py-2.5 rounded-full text-sm border border-slate-700 hover:border-cyan-400/40 hover:text-cyan-300 transition-all"
                            >
                                {tool}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* Experience Narrative (Keep but cleaned up) */}
                <div className="max-w-4xl mx-auto space-y-10 text-lg leading-relaxed text-gray-300 mt-20">
                    {/* You can keep your existing story paragraphs here, just remove the old icon grid */}
                    {/* Paste your 5 story paragraphs here */}
                </div>
            </div>
        </section>
    );
}