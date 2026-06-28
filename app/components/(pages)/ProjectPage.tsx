"use client";

import { motion } from 'framer-motion';
import DataDashboard from './DataDashboard';
import FrontendPage from './FrontendPage'
import BackendPage from './BackendPage';

export default function ProjectPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-20 bg-grid-animate">
      <div className="max-w-5xl mx-auto ">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl underline md:text-5xl font-bold text-center bg-linear-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent py-2">
          Data Analysis/Visualization Projects
        </motion.h1>
        <DataDashboard />


        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl underline md:text-5xl font-bold text-center bg-linear-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent py-2">
          Web Development Projects
        </motion.h1>
        <FrontendPage />

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl underline md:text-5xl font-bold text-center bg-linear-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent py-2">
          Backend Development Projects
        </motion.h1>
        <BackendPage />

      </div>
    </main>
  )
}
