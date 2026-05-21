'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCode, FaServer, FaDatabase, FaLock, FaTools,
  FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt
} from 'react-icons/fa';
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiPostgresql,
  SiMongodb, SiRedis, SiFastapi, SiGraphql
} from 'react-icons/si';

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

  const coreSkills = [
    { Icon: FaNodeJs, label: "Node.js", category: "Backend" },
    { Icon: FaPython, label: "Python", category: "Backend" },
    { Icon: FaReact, label: "React / Next.js", category: "Frontend" },
    { Icon: SiTypescript, label: "TypeScript", category: "Language" },
    { Icon: FaDatabase, label: "SQL / PostgreSQL", category: "Database" },
    { Icon: SiMongodb, label: "MongoDB", category: "Database" },
    { Icon: SiRedis, label: "Redis", category: "Caching" },
    { Icon: FaDocker, label: "Docker", category: "DevOps" },
    { Icon: SiFastapi, label: "FastAPI", category: "Backend" },
    { Icon: SiGraphql, label: "GraphQL", category: "API" },
    { Icon: FaGitAlt, label: "Git & GitOps", category: "Tools" },
    { Icon: FaLock, label: "Authentication & Security", category: "Security" },
  ];

  const otherTools = [
    "NestJS", "Express.js", "Prisma ORM", "REST APIs", "CI/CD Pipelines",
    "Tailwind CSS", "Framer Motion", "WebSockets", "OAuth2 / JWT",
    "Unit & Integration Testing", "Linux Administration", "AWS / GCP Basics"
  ];

  return (
    <main>
      <section
        style={{
          backgroundPosition: `${50 + mousePos.x * 20}% ${50 + mousePos.y * 20}%`,
        }}
        className="bg-grid-animate relative bg-linear-to-br from-slate-950 to-slate-900 text-white px-4 md:px-10 py-20 transition-all duration-300 overflow-hidden"
      >
        {/* Keep your existing Binary Particles and Pulse Bars */}
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute text-green-400 text-sm select-none pointer-events-none animate-binary"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {Math.round(Math.random())}
          </span>
        ))}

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

        <div className="max-w-5xl mx-auto space-y-16 relative z-10">
          {/* Glitch Title */}
          <motion.h2
            data-text="Software Engineering"
            className="relative glitch text-4xl md:text-5xl font-bold text-cyan-400 text-center select-none"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Software Engineering
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-gray-300 text-center max-w-3xl mx-auto"
          >
            I build reliable, secure, and scalable software, from clean backend architectures to delightful full-stack experiences.
          </motion.p>

          {/* === SKILLS SECTION === */}
          <div className="space-y-12">
            <h3 className="text-2xl font-semibold text-center text-cyan-300">Core Skills</h3>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {coreSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group bg-slate-900/80 border border-slate-700 hover:border-cyan-400 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300"
                >
                  <div className="w-16 h-16 flex items-center justify-center text-5xl mb-4 text-cyan-400 group-hover:scale-110 transition-transform">
                    <skill.Icon />
                  </div>
                  <h4 className="font-semibold text-lg mb-1">{skill.label}</h4>
                  <p className="text-sm text-emerald-400">{skill.category}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Additional Tools */}
          <div>
            <h3 className="text-2xl font-semibold text-center text-cyan-300 mb-6">Other Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {otherTools.map((tool, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-slate-900 px-5 py-2.5 rounded-full text-sm border border-slate-700 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Keep your Story / Journey Section but make it shorter and cleaner */}
          <div className="space-y-12 mt-20 text-lg leading-relaxed text-gray-300 max-w-4xl mx-auto">
            <p>
              I specialize in building <span className="text-cyan-400">robust backend systems</span> and turning complex requirements into clean, maintainable code.
              Whether it's designing secure APIs, optimizing database queries, implementing real-time features, or deploying production-grade applications, I focus on reliability and developer experience.
            </p>

            {/* You can keep or adapt your existing 4 story blocks here if you like them */}
          </div>

          {/* Project Buttons */}
          <div className="flex justify-center flex-wrap gap-6 mt-16">
            <motion.a
              href="/software/backendpage"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 font-semibold text-white bg-cyan-500 hover:bg-cyan-600 rounded-xl shadow-lg transition-all"
            >
              View Backend Projects →
            </motion.a>

            <motion.a
              href="/software/frontendpage"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 font-semibold text-white bg-cyan-500 hover:bg-cyan-600 rounded-xl shadow-lg transition-all"
            >
              View Frontend & Full-Stack Projects →
            </motion.a>
          </div>
        </div>

        <style jsx global>{`
          @keyframes float {
            0% { transform: translateY(0); opacity: 0.3; }
            50% { opacity: 1; }
            100% { transform: translateY(-100vh); opacity: 0; }
          }
          .animate-binary { animation-name: float; animation-iteration-count: infinite; animation-timing-function: linear; }
          @keyframes pulseBar {
            0%, 100% { transform: scaleY(1); opacity: 0.6; }
            50% { transform: scaleY(2); opacity: 1; }
          }
          .animate-pulse-bar { animation: pulseBar 1.5s infinite ease-in-out; transform-origin: bottom; }
          .glitch { position: relative; color: #22d3ee; }
          .glitch::before,
          .glitch::after {
            content: attr(data-text);
            position: absolute;
            left: 0;
            width: 100%;
            overflow: hidden;
            clip: rect(0, 900px, 0, 0);
          }
          .glitch::before { text-shadow: 2px 0 red; animation: glitch 2s infinite linear alternate-reverse; top: 0; }
          .glitch::after { text-shadow: -2px 0 blue; animation: glitch 3s infinite linear alternate-reverse; top: 0; }
          @keyframes glitch {
            0% { clip: rect(0, 9999px, 0, 0); }
            5% { clip: rect(0, 9999px, 50px, 0); }
            10% { clip: rect(50px, 9999px, 100px, 0); }
            15% { clip: rect(0, 9999px, 0, 0); }
            100% { clip: rect(0, 9999px, 0, 0); }
          }
        `}</style>
      </section>
    </main>
  );
}
