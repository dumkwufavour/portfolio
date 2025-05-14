'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaCloud, FaDocker, FaCogs, FaChartLine, FaNetworkWired } from 'react-icons/fa';

export default function CloudPage() {
    return (
        <section className="bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center"
                >
                    My Cloud Engineering Journey
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 text-center"
                >
                    I didn&apos;t just learn the cloud — I built in it. My journey into cloud engineering started with automating deployments, containerizing APIs, and managing scalable infrastructure. What began as backend development grew into full-stack cloud architecture.
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaCloud, FaDocker, FaNetworkWired, FaCogs, FaChartLine].map((Icon, index) => (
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

                {/* Journey timeline */}
                <div className="space-y-16 mt-12 text-base leading-relaxed text-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">MCDS</span>, I transitioned from analyst to engineer. I built production-grade data pipelines using FastAPI and orchestrated them with Airflow. I containerized services with Docker and deployed to GCP using Kubernetes (GKE), handling secrets, load balancing, and autoscaling. I also wrote Terraform scripts to manage infrastructure as code.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">Top Universe Africa</span> and <span className="text-cyan-400 font-medium">Betakopa</span>, I led the DevOps side of backend engineering. I introduced CI/CD pipelines using GitHub Actions, built containerized Node.js apps, and configured Kubernetes manifests to support scalable deployments. I implemented Redis for caching and monitored service health.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">SearchOver</span>, I took cloud engineering to the next level. I set up monitoring with Prometheus and Grafana, tracked app performance metrics, and designed fault-tolerant GraphQL microservices. I enabled zero-downtime deployments, integrated OAuth2 authentication, and drove discussions around horizontal scaling and load strategies.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <p>
                            Today, at <span className="text-cyan-400 font-medium">GBF</span>, I apply cloud principles to large-scale data systems, orchestrating ETL pipelines with Python, automating monitoring and alerting workflows, and delivering visual insights through dashboards. My cloud work enables thousands of users and data points to flow seamlessly across tools, APIs, and infrastructure.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
