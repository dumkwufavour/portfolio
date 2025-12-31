'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaTools, FaDocker, FaServer, FaCodeBranch, FaChartBar, FaRocket, FaShieldAlt, FaBolt, FaEye, FaSyncAlt } from 'react-icons/fa';

export default function CloudPage() {
    const icons = [FaTools, FaDocker, FaServer, FaCodeBranch, FaChartBar, FaRocket, FaShieldAlt, FaBolt, FaEye, FaSyncAlt];

    return (
        <section className="bg-grid-animate bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center"
                >
                    DevOps & Cloud Engineering
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 text-center max-w-3xl mx-auto leading-relaxed"
                >
                    For me, DevOps isn&apos;t just about tools or pipelines, it&apos;s about removing friction so teams can move fast without breaking things. It&apos;s the quiet engine that turns chaotic deployments into smooth, predictable releases and gives everyone confidence that the system will hold up when it matters most.
                </motion.p>

                <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-6 mt-10 justify-items-center">
                    {icons.map((Icon, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, type: 'spring', stiffness: 300 }}
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            className="flex flex-col items-center bg-slate-900 rounded-xl p-5 shadow-md hover:shadow-cyan-400/60 transition-shadow duration-300"
                        >
                            <Icon className="text-cyan-400 text-3xl hover:text-white transition duration-300 drop-shadow-md" />
                        </motion.div>
                    ))}
                </div>

                {/* Story-like Narrative */}
                <div className="mt-16 space-y-12 text-lg leading-relaxed text-gray-300">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        One of the first times I truly felt the power of automation was when I took a messy, manual deployment process and turned it into something reliable. I built CI/CD pipelines from the ground up using GitHub Actions, wrapped microservices in Docker containers, and wrote Kubernetes manifests that let us roll out changes across multiple environments without a hitch. Adding Redis for caching and setting up real-time monitoring meant the team could finally see exactly how the system was behaving, and catch issues long before they became problems.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        Later, I got the chance to own an entire DevOps lifecycle for a Node.js platform. It was rewarding to connect all the dots: automating tests, managing secrets securely, pushing images to registries, and layering in observability tools that sent alerts the moment something looked off. Suddenly, deployments weren&apos;t events that kept everyone on edge, they became routine, and the platform grew more stable with every release.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        I&apos;ve also designed cloud-native microservices that needed to stay available no matter what. Using GraphQL and Docker as the foundation, I set up Prometheus and Grafana dashboards that gave us deep insight into performance. Rolling updates meant zero downtime for users, custom OAuth2 flows kept things secure, and we even found ways to trim infrastructure costs without sacrificing reliability.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        Transitioning deeper into cloud orchestration, I started building ETL pipelines with FastAPI and scheduling them reliably using Apache Airflow. Deploying everything to Google Kubernetes Engine, automating infrastructure with Terraform, and enforcing consistent practices across environments turned what used to be fragile setups into repeatable, secure processes anyone on the team could trust.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Today, much of my focus is on large-scale, data-intensive systems. I orchestrate complex Python ETL workflows, automate monitoring and alerting, and tie everything into dashboards that make pipeline health immediately visible. The result is infrastructure that handles thousands of daily processes smoothly, fast incident response when needed, and peace of mind the rest of the time.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-xl italic text-cyan-300 text-center pt-8"
                    >
                        At its core, my DevOps journey is about building bridges between development and operations, between ambition and stability, and between ideas and real-world systems that just work.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}