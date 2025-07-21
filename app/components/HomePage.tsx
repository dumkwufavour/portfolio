'use client';

import { motion } from 'framer-motion';
import { Code, Database, Cloud, Settings } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const cardData = [
    {
      Icon: Code,
      title: 'Software Engineer',
      desc: 'Crafting scalable, elegant web applications.',
      link: '/software',
    },
    {
      Icon: Database,
      title: 'Data Analyst & Scientist',
      desc: 'Extracting insights from raw data using ML and stats.',
      link: '/data',
    },
    {
      Icon: Cloud,
      title: 'DevOps & Cloud Engineer',
      desc: 'Deploying secure, cloud-native infrastructures.',
      link: '/cloud',
    },
    {
      Icon: Settings,
      title: 'Mechatronics Engineer',
      desc: 'Fusing hardware & software into smart systems.',
      link: '/mechatronics',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-slate-800 text-white px-6 py-20 flex flex-col items-center justify-center">
      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-32 h-32 rounded-full overflow-hidden mb-6"
      >
        <Image
          src="/Favour.png"
          height={500}
          width={500}
          alt="Dumkwu Isioma Favour"
          className="object-cover w-full h-full"
        />
      </motion.div>

      {/* Header Section */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-sky-500"
      >
        Favour Isioma Dumkwu
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="mt-6 text-center text-lg md:text-xl max-w-2xl text-gray-300"
      >
        Building impactful solutions at the intersection of Software, Data, and Intelligent Machines.
      </motion.p>

      {/* Card Grid Section */}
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
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14 w-full max-w-4xl"
      >
        {cardData.map(({ Icon, title, desc, link }, i) => (
          <Link key={i} href={link} className="group">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{
                scale: 1.03,
                rotate: 0.5,
                transition: { type: 'spring', stiffness: 300 },
              }}
              whileTap={{ scale: 0.97 }}
              className="flex items-start gap-4 bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-lg transition-all duration-300 group-hover:bg-sky-800 group-hover:shadow-sky-500/30 active:scale-[0.97]"
            >
              <motion.div
                animate={{
                  y: [0, -2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="p-2 rounded-full bg-slate-800 group-hover:bg-sky-600 transition duration-300"
              >
                <Icon size={28} className="text-sky-400 group-hover:text-white transition duration-300" />
              </motion.div>

              <div className="flex-1">
                <h3 className="text-xl font-semibold relative transition duration-300 group-hover:text-sky-400">
                  <span className="relative z-10">{title}</span>
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-sky-500 group-hover:w-full transition-all duration-300"></span>
                </h3>
                <p className="text-gray-400 text-sm mt-1">{desc}</p>

                {/* View More Link */}
                <div className="mt-4 text-sm text-sky-400 flex items-center gap-1">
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
