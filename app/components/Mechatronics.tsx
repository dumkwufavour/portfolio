'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    FaMicrochip,
    FaRobot,
    FaCogs,
    FaProjectDiagram,
    FaBolt,
} from 'react-icons/fa';

export default function MechatronicsPage() {
    return (
        <section className=" bg-grid-animate bg-slate-950 text-white px-4 md:px-10 py-20">
            <div className="max-w-5xl mx-auto space-y-14">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl md:text-5xl font-bold text-teal-400 text-center"
                >
                    My Mechatronics Engineering Journey
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-300 text-lg md:text-xl text-center"
                >
                    <p>
                        Mechatronics was the perfect launchpad. It taught me how systems interact, how sensors sense, how actuators respond, and how code brings it all to life. That same systems thinking now fuels my work in software, cloud, and intelligent automation.
                    </p>
                </motion.div>

                {/* Animated Mechatronics Icons */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaMicrochip, FaRobot, FaCogs, FaBolt, FaProjectDiagram].map((Icon, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.1, rotate: 3 }}
                            transition={{ type: 'spring', stiffness: 300 }}
                            className="flex flex-col items-center bg-slate-900 rounded-xl p-4 shadow-md hover:shadow-sky-400/50"
                        >
                            <Icon className="text-sky-400 text-3xl mb-2 hover:text-white transition duration-300 drop-shadow-md" />
                        </motion.div>
                    ))}
                </div>

                {/* Timeline Story */}
                <div className="space-y-16">
                    {/* Foundation in Mechatronics */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            I studied <span className="text-teal-300 font-medium">Mechatronics Engineering</span> at Yaba College of Technology,
                            where I learned to blend electronics, mechanics, control systems, and computing.
                            Whether I was building robotic arms or simulating circuits, I was always drawn to how software could make machines smarter.
                        </p>
                    </motion.div>

                    {/* Transition into Code */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            During my projects, I started writing embedded C and Python to control microcontrollers like the Arduino and STM32.
                            The real thrill came when I saw code influencing the physical world, blinking LEDs, controlling motors, reading sensors.
                            This hands-on experience helped me understand how important automation and integration were to real-world engineering.
                        </p>
                    </motion.div>

                    {/* Evolving Into Software Systems */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            Eventually, my curiosity in building smarter systems led me into backend development, data processing,
                            and deploying real-time dashboards for real users. Mechatronics gave me the foundation; software and data turned it into scale.
                        </p>
                    </motion.div>

                    {/* Engineering for Africa */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-gray-300 text-base leading-relaxed"
                    >
                        <p>
                            Now, I apply this interdisciplinary mindset to solve problems in Africa, whether it&apos;s clean energy monitoring,
                            smart business systems, or automation for sustainable development. With every system I build, I carry my
                            <span className="text-sky-400 font-medium"> Mechatronics roots</span> with me.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
