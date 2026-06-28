'use client';

import { motion } from 'framer-motion';
import { Code, Database, Cloud, Server } from 'lucide-react'; // Replaced Settings with Server for DevOps feel
import Image from 'next/image';
import Link from 'next/link';
import { FaGithub } from 'react-icons/fa';
import React from 'react';
import FeaturedAppearances from '../Featured_Appearances';

export default function HomePage() {
  const cardData = [
    {
      Icon: Database,
      title: 'Data Analyst & Engineer',
      desc: 'Designing automated pipelines, ETL processes, and analytics platforms delivering actionable insights.',
      link: '/data',
    },
    {
      Icon: Code,
      title: 'Backend Software Engineer',
      desc: 'Building high-performance, scalable APIs and services with clean, maintainable architecture.',
      link: '/software',
    },
    {
      Icon: Cloud,
      title: 'Cloud & DevOps Engineer',
      desc: 'Architecting secure, automated cloud infrastructure with Docker, CI/CD, and GCP/AWS.',
      link: '/cloud',
    },
    {
      Icon: Server,
      title: 'Systems Integration',
      desc: 'Creating reliable end-to-end solutions connecting data, APIs, cloud, and intelligent features.',
      link: '/mechatronics',
    },
  ];

  return (
    <main className="relative min-h-screen bg-linear-to-br from-gray-950 via-gray-900 to-slate-900 text-white px-6 py-24 flex flex-col items-center justify-center overflow-hidden">
      {/* Subtle background grid */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.06)_1px,transparent_1px)] bg-size-[32px_32px] pointer-events-none" />

      {/* Glow orbs - toned down opacity */}
      {/* <div className="absolute top-[-15%] left-[-15%] w-100 h-100 bg-cyan-600/10 rounded-full blur-3xl animate-pulse-slow z-0" />
      <div className="absolute bottom-[-15%] right-[-15%] w-100 h-100 bg-teal-600/10 rounded-full blur-3xl animate-pulse-slow z-0" /> */}

      {/* Profile image - slightly larger, cleaner shadow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
        className="relative w-70 h-70 md:w-100 md:h-100 rounded-full overflow-hidden mb-8 border-4 border-cyan-500/40 shadow-2xl shadow-cyan-500/20 z-10"
      >
        <Image
          src="/new_favour.jpg"
          fill
          sizes="(max-width: 768px) 280px, (max-width: 1200px) 400px, 400px"
          alt="Favour Dumkwu"
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Name - gradient refined */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.215, 0.61, 0.355, 1] }}
        className="text-5xl md:text-7xl font-extrabold text-center tracking-tight bg-linear-to-r from-cyan-300 via-teal-300 to-cyan-400 bg-clip-text text-transparent z-10"
      >
        Favour Dumkwu
      </motion.h1>


      {/* GitHub Profile */}
      <motion.a
        href="https://github.com/dumkwufavour"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="mt-5 z-10 group"
      >
        <div
          className="
      flex items-center gap-3 
      px-5 py-3 
      rounded-full
      bg-slate-900/70
      backdrop-blur-md
      border border-slate-700/60
      hover:border-cyan-400/50
      hover:bg-slate-800/80
      transition-all duration-300
      shadow-lg shadow-black/20
    "
        >
          <FaGithub
            size={22}
            className="
        text-cyan-400 
        group-hover:text-cyan-300
        transition-colors
      "
          />

          <span className="text-sm md:text-base text-gray-200 font-medium">
            github.com/dumkwufavour
          </span>

          <span
            className="
        text-cyan-400 
        group-hover:translate-x-1
        transition-transform
      "
          >
            →
          </span>
        </div>
      </motion.a>
      {/* Professional tagline */}
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-4 text-xl md:text-2xl font-medium text-cyan-200/90 text-center max-w-full z-10"
      >
        Data Science • Software Engineering • Cloud & Systems Architect
      </motion.p>

      {/* Intro paragraphs – staggered, clean */}
      <motion.div
        className="mt-12 max-w-3xl text-center space-y-6 z-10"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.25, delayChildren: 0.5 },
          },
        }}
      >
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } },
          }}
          className="text-lg md:text-xl leading-relaxed text-gray-200 font-medium"
        >
          Building intelligent data pipelines, scalable analytics platforms, and cloud-native infrastructure that turn large-scale data into real-time insights and business value.
        </motion.p>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } },
          }}
          className="text-base md:text-lg leading-relaxed text-gray-300"
        >
          Specializing in Python, SQL/NoSQL, Excel, LookerStudio, Colab, Google Sheet, Node.js/TypeScript, FastAPI, Docker, CI/CD, GCP/AWS, and ML integrations.
        </motion.p>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } },
          }}
          className="text-base md:text-lg leading-relaxed text-gray-300"
        >
          I create reliable, high-throughput solutions for processing large-scale data and enabling real-time decisions.
        </motion.p>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1] } },
          }}
          className="text-base md:text-lg leading-relaxed italic font-medium text-cyan-300/80 mt-4"
        >
          Open to Data roles, software engineering roles, freelance projects, and strategic collaborations.
        </motion.p>
      </motion.div>

      {/* Cards – cleaner, more professional */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 w-full max-w-6xl z-10"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 1.0 },
          },
        }}
      >
        {cardData.map(({ Icon, title, desc, link }, i) => (
          <Link key={i} href={link} className="group block">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 25 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
              }}
              whileHover={{
                y: -6,
                scale: 1.03,
                boxShadow: '0 20px 40px -10px rgba(34, 211, 238, 0.25)',
                transition: { type: 'spring', stiffness: 400, damping: 20 },
              }}
              className="h-full p-6 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-slate-700/60 hover:border-cyan-500/40 transition-all duration-300 shadow-xl shadow-black/30"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-cyan-950/50 group-hover:bg-cyan-900/60 transition-colors">
                  <Icon size={32} className="text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                </div>
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {title}
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{desc}</p>
              <div className="text-sm text-cyan-400 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                Explore <span className="text-base">→</span>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </main>
  );
}