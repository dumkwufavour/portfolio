'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaChartBar, FaDatabase, FaRobot, FaSearch } from 'react-icons/fa';

export default function DataPage() {
    return (
        <section className="bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-cyan-400 text-center"
                >
                    My Data Analysis & Data Science Journey
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 text-center"
                >
                    From collecting raw data on the field to transforming it into business insights, my data journey has been grounded in impact. With every dataset, I&apos;ve moved closer to the heart of decision-making, automating processes, improving accuracy, and unlocking value through analytics.
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaPython, FaDatabase, FaChartBar, FaRobot, FaSearch].map((Icon, index) => (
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

                {/* Timeline/Story */}
                <div className="space-y-16 mt-12 text-base leading-relaxed text-gray-300">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p>
                            My journey began at <span className="text-cyan-400 font-medium">Ipsos Nigeria</span>, where I worked on field and CATI surveys. I ensured over 95% data accuracy through strict validation protocols and improved respondent engagement. I also contributed to optimizing data collection processes by structuring the data storage for easier downstream analysis.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">MCDS</span>, I transitioned into a technical analyst role where I led data encoding automation using Python, standardized survey results for better comparison, and optimized data queries across both SQL and NoSQL databases. I also contributed to integrating APIs to streamline data ingestion and analysis.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <p>
                            At <span className="text-cyan-400 font-medium">GBF (Growing Businesses Foundation)</span>, I took a leadership role in managing national-scale data operations. I oversaw the collection and cleaning of over 10,000 survey responses, developed dynamic dashboards in Looker Studio, and provided analytical insights that shaped stakeholder decisions and funding strategies.
                        </p>
                        <br />
                        <p>
                            I also led the development of a <span className="text-cyan-400 font-medium">data collection and analysis tool</span> that integrated with Google Sheets and Looker Studio, allowing for real-time data visualization and reporting. This tool significantly reduced the time spent on manual data entry and reporting, enabling the team to focus on strategic analysis.
                        </p>
                        <br />
                        <p>
                            Additionally, I developed an <span className="text-cyan-400 font-medium">automated system using web scraping and NLP</span> to collect publicly available contact details from organizational websites. Using <code className="text-white bg-slate-800 px-1 py-0.5 rounded">BeautifulSoup</code>, <code className="text-white bg-slate-800 px-1 py-0.5 rounded">spaCy</code>, and <code className="text-white bg-slate-800 px-1 py-0.5 rounded">regex</code>, I enhanced outreach strategies and streamlined partner data collection into Excel. This tool became essential for engagement planning and CRM updates.

                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <p>
                            Today, I continue to harness data to tell stories and drive meaningful action. With tools like Python, SQL, Power BI, and Looker Studio, I transform raw information into insights that help organizations make confident, data-informed decisions.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
