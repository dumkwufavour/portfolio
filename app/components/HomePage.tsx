'use client';

import { motion } from 'framer-motion';
import { Code, Database, Cloud, Settings } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function HomePage() {
  const cardData = [
    {
      Icon: Code,
      title: 'Software Engineer',
      desc: 'Builds reliable, high-performance web apps with clean architecture.',
      link: '/software',
    },
    {
      Icon: Database,
      title: 'Data Analyst & Engineer',
      desc: 'Designs clean pipelines and delivers actionable insights with Python, SQL, and ML.',
      link: '/data',
    },
    {
      Icon: Cloud,
      title: 'DevOps & Cloud Engineer',
      desc: 'Deploys secure, automated infrastructure using Docker, CI/CD, and cloud-native tools.',
      link: '/cloud',
    },
    {
      Icon: Settings,
      title: 'Mechatronics Engineer',
      desc: 'Brings a mechatronics foundation and deep passion for intelligent physical systems and embedded development.',
      link: '/mechatronics',
    },
  ];

  return (
    <main className="relative min-h-screen bg-grid-animate text-white px-6 py-20 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-slate-800">
      {/* Dotted background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle,_1px,_transparent_1px)] bg-[length:20px_20px] opacity-10 pointer-events-none" />

      {/* Glow backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] bg-teal-500 rounded-full blur-3xl opacity-20 animate-pulse z-0"></div>

      {/* Profile image */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-90 h-90 rounded-full overflow-hidden mb-6 border-4 border-cyan-500 shadow-cyan-500/35 shadow-lg z-10"
      >
        <Image
          src="/Favour.png"
          height={1000}
          width={1000}
          alt="Dumkwu Isioma Favour"
          className="object-cover w-full h-full"
        />
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-sky-500 z-10 text-shadow-lg  "
      >
        Favour Isioma Dumkwu
      </motion.h1>

      {/* Entry Intro Paragraphs */}
      <div className="mt-8 max-w-3xl text-center space-y-6 z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl leading-relaxed text-gray-300"
        >
          I build systems that bridge the gap between the physical and digital worlds, turning real-world sensors into real-time decisions that create impact.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl leading-relaxed text-gray-300"
        >
          With a strong mechatronics foundation and a genuine passion for embedded systems, I design automated pipelines processing millions of signals, engineer scalable applications and secure infrastructure, and create intelligent connections between physical devices and digital platforms.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-lg md:text-xl leading-relaxed text-gray-300"
        >
          I’m a full-stack builder driven by integration, automation, and meaningful outcomes.
        </motion.p>
      </div>

      {/* Card section */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { delayChildren: 0.4, staggerChildren: 0.2 },
          },
        }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14 w-full max-w-4xl z-10"
      >
        {cardData.map(({ Icon, title, desc, link }, i) => (
          <Link key={i} href={link} className="group">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{
                scale: 1.02,
                rotate: 0.3,
                transition: { type: 'spring', stiffness: 300 },
              }}
              whileTap={{ scale: 0.97 }}
              className="flex items-start gap-4 p-6 rounded-xl bg-transparent backdrop-blur-[4px] shadow-2xl border-2 border-slate-900/50 transition-all duration-300 hover:shadow-cyan-500/50"
            >
              <div className="p-2 rounded-full bg-slate-800 group-hover:bg-cyan-500 transition duration-300 shadow-inner shadow-slate-700">
                <Icon size={28} className="text-cyan-400 group-hover:text-white transition duration-300" />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition duration-300 relative">
                  {title}
                  <span className="block h-[2px] w-0 bg-cyan-400 group-hover:w-full transition-all duration-300 mt-1" />
                </h3>
                <p className="text-gray-400 text-sm mt-1">{desc}</p>

                <div className="mt-4 text-sm text-cyan-400 flex items-center gap-1">
                  <span>View more</span>
                  <motion.span
                    initial={{ x: 0 }}
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
                  >
                    →
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </main>
  );
}