'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaTools, FaDocker, FaServer, FaCodeBranch, FaChartBar } from 'react-icons/fa';

export default function CloudPage() {
    return (
        <section className="bg-grid-animate bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center"
                >
                    DevOps & Cloud Engineering
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 text-center"
                >
                    I specialize in building robust DevOps pipelines and managing cloud-native deployments. From CI/CD and monitoring to container orchestration and infrastructure automation, I deliver scalable and resilient systems that support high-performing engineering teams.
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaTools, FaDocker, FaServer, FaCodeBranch, FaChartBar].map((Icon, index) => (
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

                {/* DevOps Journey */}
                <div className="space-y-16 mt-12 text-base leading-relaxed text-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">Top Universe Africa</span>, I led the design and automation of CI/CD pipelines using GitHub Actions, containerized microservices with Docker, and set up Kubernetes manifests for multi-environment deployments. I introduced Redis for caching and implemented infrastructure monitoring for real-time health visibility.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">Betakopa</span>, I owned the DevOps lifecycle for a Node.js-based platform. I automated testing and deployment pipelines, managed secrets and container registries, and enhanced system reliability through improved observability tools and alert workflows.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">SearchOver</span>, I designed highly-available cloud microservices using GraphQL and Docker, managed Prometheus + Grafana for observability, and drove zero-downtime deployments with rolling updates. I built custom OAuth2 flows and participated in infrastructure cost optimization discussions.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">MCDS</span>, I transitioned from analyst to engineer. I built ETL pipelines using FastAPI and orchestrated them with Airflow. I deployed services to GCP via Kubernetes (GKE), automated infrastructure with Terraform, and enforced secure, repeatable deployments across environments.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">GBF</span>, I manage DevOps for data-intensive systems. I orchestrate Python-based ETL jobs, automate monitoring and alerting workflows, and drive dashboard integration to surface system metrics and pipeline health. My work powers large-scale infrastructure with reliability and speed.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
