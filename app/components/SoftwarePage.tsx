'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaServer, FaCogs, FaLock, FaTools } from 'react-icons/fa';

export default function SoftwarePage() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({
                x: e.clientX / window.innerWidth - 0.5,
                y: e.clientY / window.innerHeight - 0.5,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section
            style={{
                backgroundPosition: `${50 + mousePos.x * 20}% ${50 + mousePos.y * 20}%`,
            }}
            className="bg-grid-animate relative bg-gradient-to-br from-slate-950 to-slate-900 text-white px-4 md:px-10 py-20 transition-all duration-300 overflow-hidden"
        >
            {/* Binary Floating Particles */}
            {Array.from({ length: 40 }).map((_, i) => (
                <span
                    key={i}
                    className="absolute text-green-400 text-sm select-none pointer-events-none animate-binary"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 5}s`,
                        animationDuration: `${3 + Math.random() * 4}s`,
                        userSelect: 'none',
                    }}
                >
                    {Math.round(Math.random())}
                </span>
            ))}

            {/* Pulse Bars Background */}
            <div className="absolute inset-0 -z-10 flex justify-around items-end opacity-10 pointer-events-none">
                {Array.from({ length: 30 }).map((_, i) => (
                    <div
                        key={i}
                        className="w-1 bg-cyan-400 animate-pulse-bar"
                        style={{
                            height: `${10 + Math.random() * 60}px`,
                            animationDelay: `${i * 0.1}s`,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-5xl mx-auto space-y-14 relative z-10">
                {/* Glitch Title */}
                <motion.h2
                    data-text="My Software Engineering Journey"
                    className="relative glitch text-4xl md:text-5xl font-bold text-cyan-400 text-center select-none"
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    My Software Engineering Journey
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-gray-300 text-center"
                >
                    From building scalable backend systems to designing secure infrastructure, my software engineering path has been driven by performance, maintainability, and user impact. Each role sharpened my ability to solve real-world problems through clean, modular code.
                </motion.p>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10 justify-items-center">
                    {[FaCode, FaServer, FaCogs, FaLock, FaTools].map((Icon, index) => (
                        <motion.div
                             key={index}
                            whileHover={{ scale: 1.15, rotate: 3 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                            className="flex flex-col items-center bg-slate-900 rounded-xl p-4 shadow-md hover:shadow-cyan-400/50"
                        >
                            <Icon className="text-cyan-400 text-3xl mb-2 hover:text-white transition duration-300 drop-shadow-md" />
                        </motion.div>
                    ))}
                </div>

                {/* Timeline/Story */}
                <div className="space-y-16 mt-12 text-base leading-relaxed text-gray-300">
                    {[
                        {
                            company: 'TopUniverse Africa',
                            text: `I built and maintained backend systems in Node.js, working with MongoDB and Express to deliver fast, scalable APIs. I implemented secure authentication flows and contributed to a modular codebase that handled thousands of concurrent requests.`,
                        },
                        {
                            company: 'Betakopa',
                            text: `I focused on performance optimization, caching strategies, and asynchronous workflows using Python and Celery. I built RESTful APIs, managed CI/CD pipelines, and improved the reliability of backend services used by hundreds of users.`,
                        },
                        {
                            company: 'SearchOver',
                            text: `I engineered backend architecture using Flask and FastAPI, designed reusable microservices, and integrated third-party APIs for features like location search and semantic matching. I also worked with Docker and Postgres to ensure portability and consistency across environments.`,
                        },
                        {
                            company: 'GBF',
                            text: `I created internal tooling and backend services that supported automated workflows, user access control, and secure file handling. These tools increased internal efficiency and supported key operational goals for the tech team.`,
                        },
                    ].map(({ company, text }, idx) => (
                        <motion.div
                            key={company}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.2 }}
                        >
                            <p>
                                At <span className="text-cyan-400 font-medium">{company}</span>, {text}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style jsx global>{`
        @keyframes float {
          0% {
            transform: translateY(0);
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh);
            opacity: 0;
          }
        }
        .animate-binary {
          animation-name: float;
          animation-iteration-count: infinite;
          animation-timing-function: linear;
        }
        @keyframes pulseBar {
          0%,
          100% {
            transform: scaleY(1);
            opacity: 0.6;
          }
          50% {
            transform: scaleY(2);
            opacity: 1;
          }
        }
        .animate-pulse-bar {
          animation: pulseBar 1.5s infinite ease-in-out;
          transform-origin: bottom;
        }
        /* Glitch effect */
        .glitch {
          position: relative;
          color: #22d3ee;
        }
        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          left: 0;
          width: 100%;
          overflow: hidden;
          clip: rect(0, 900px, 0, 0);
        }
        .glitch::before {
          text-shadow: 2px 0 red;
          animation: glitch 2s infinite linear alternate-reverse;
          top: 0;
        }
        .glitch::after {
          text-shadow: -2px 0 blue;
          animation: glitch 3s infinite linear alternate-reverse;
          top: 0;
        }
        @keyframes glitch {
          0% {
            clip: rect(0, 9999px, 0, 0);
          }
          5% {
            clip: rect(0, 9999px, 50px, 0);
          }
          10% {
            clip: rect(50px, 9999px, 100px, 0);
          }
          15% {
            clip: rect(0, 9999px, 0, 0);
          }
          100% {
            clip: rect(0, 9999px, 0, 0);
          }
        }
      `}</style>
        </section>
    );
}
