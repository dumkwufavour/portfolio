'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2 } from 'lucide-react';
import { dataProjects } from "@/utils/datacards";

export default function DataDashboard() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const ua = navigator.userAgent;
        const mobileCheck = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(ua);
        setIsMobile(mobileCheck);
    }, []);

    return (
        <main className="min-h-screen bg-slate-950 text-white px-6 py-20 bg-grid-animate">
            <div className="max-w-5xl mx-auto space-y-12">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
                >
                    Data Dashboards
                </motion.h1>

                {/* ⚠️ Show warning only on mobile */}
                {isMobile && (
                    <h6 className="text-center text-yellow-400">
                        ⚠️ For the best experience, please view on Desktop or Laptop.
                    </h6>
                )}

                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center text-cyan-100/80 text-lg max-w-3xl mx-auto"
                >
                    Explore a selection of data dashboards I&apos;ve built using Looker Studio.<br />
                    Additional dashboards will be added soon. Please note that some projects I&apos;ve completed
                    cannot be shared publicly due to strict confidentiality agreements with previous clients and employers.
                </motion.p>

                {/* Dashboard Cards with Dividers */}
                <div className="grid gap-10">
                    {dataProjects.map((dataProjects, idx) => (
                        <div key={idx} className="space-y-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 + idx * 0.2 }}
                                className="space-y-4 p-6 rounded-2xl border border-cyan-800/20 bg-white/5 backdrop-blur-md shadow-lg hover:shadow-cyan-600/30 transition-shadow duration-300"
                            >
                                <h2 className="flex items-center gap-2 text-xl font-semibold text-cyan-300">
                                    <BarChart2 className="w-5 h-5 text-cyan-400" />
                                    {dataProjects.title}
                                </h2>

                                <p className="text-cyan-100/70">{dataProjects.desc}</p>

                                <div className="aspect-[9/16] md:aspect-[16/9] rounded-lg overflow-hidden border border-cyan-700">
                                    <iframe
                                        src={dataProjects.url}
                                        className="w-full h-full"
                                        loading="lazy"
                                        frameBorder="0"
                                        allowFullScreen
                                        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                                    />
                                </div>
                            </motion.div>

                            {/* Divider */}
                            <hr className="border-t border-white/10 max-w-5xl mx-auto" />
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
