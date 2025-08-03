'use client';

import { motion } from 'framer-motion';
import { BarChart2 } from 'lucide-react';

const dashboards = [
    {
        title: 'Social PUT Tech Journey Report',
        desc: 'Insights from tech surveys visualizing learner demographics and tech journey.',
        url: 'https://lookerstudio.google.com/embed/reporting/b9e28d48-7935-4e38-a7bb-6895a462f812/page/page_12345',
    },
    {
        title: 'CRM Sales Performance Dashboard',
        desc: 'Interactive dashboard analyzing sales opportunities, win rates, and agent performance across quarterly periods.',
        url:'https://docs.google.com/spreadsheets/d/e/2PACX-1vRqI7eMlcTUcximKiMhGGbEod23yWKwwTkkn-pimEAfyphcc2m2f2WpfbmRxuW3IWIAuyBvsbN8AwnQ/pubhtml?gid=777179571&single=true',
    }
];

export default function DataDashboard() {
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

                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-center text-cyan-100/80 text-lg max-w-3xl mx-auto"
                >
                    Explore some of the data dashboards I&apos;ve created using Looker Studio. More dashboards will be added soon. Some I&apos;ve already worked on are being prepared for public viewing.
                </motion.p>

                {/* Dashboard Cards with Dividers */}
                <div className="grid gap-10">
                    {dashboards.map((dashboard, idx) => (
                        <div key={idx} className="space-y-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 + idx * 0.2 }}
                                className="space-y-4 p-6 rounded-2xl border border-cyan-800/20 bg-white/5 backdrop-blur-md shadow-lg hover:shadow-cyan-600/30 transition-shadow duration-300"
                            >
                                <h2 className="flex items-center gap-2 text-xl font-semibold text-cyan-300">
                                    <BarChart2 className="w-5 h-5 text-cyan-400" />
                                    {dashboard.title}
                                </h2>

                                <p className="text-cyan-100/70">{dashboard.desc}</p>

                                <div className="aspect-[9/16] md:aspect-[16/9] rounded-lg overflow-hidden border border-cyan-700">
                                    <iframe
                                        src={dashboard.url}
                                        className="w-full h-full"
                                        loading="lazy"
                                        frameBorder="0"
                                        allowFullScreen
                                        sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                                    />
                                </div>
                            </motion.div>

                            {/* Divider */}
                            {idx !== dashboards.length - 1 && (
                                <hr className="border-t border-white/10 max-w-5xl mx-auto" />
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
