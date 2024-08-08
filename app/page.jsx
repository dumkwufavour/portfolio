"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "./components/ui/Button";
import Skills from "./(pages)/Skills/page";
import Head from "next/head";
import { motion } from "framer-motion";

// Animation variants
const container = {
  hidden: { opacity: 1, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delayChildren: 1,
      staggerChildren: 1,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export default function Home() {
  return (
    <>
      <Head>
        <link
          rel="icon"
          href="/favicon.ico"
          className="rounded-full border-4 border-warmDark"
        />
        <title>Favourite</title>
        <meta
          name="description"
          content="Favour Isioma Dumkwu's personal website"
        />
      </Head>
      <div className="flex flex-col -mt-20 md:flex-row min-h-screen hero pt-20 md:pt-40 pb-20 md:pb-40 bg-opacity-5">
        <motion.div
          className="flex-1 flex items-center mt-10 justify-center md:justify-start ml-12 md:mt-0 shadow-sm transition duration-500 ease-in-out transform hover:scale-105"
          initial="hidden"
          animate="visible"
          variants={container}
        >
          
          <motion.div
            variants={item}
            className="flex flex-col items-center justify-center text-center md:text-left"
          >
            <Image
              src="/me2.jpg"
              alt="Sample image"
              width={350}
              height={350}
              className="rounded-full border-4 border-warmDark shadow-lg shadow-warmDark"
            />
            <motion.p
              className="text-warm shadow shadow-warmDark mt-4 tracking-wider font-bold text-sm md:text-base lg:text-lg py-2 lg:px-1"
              variants={item}
            >
              Software Solution Engineer | Cloud Engineer | Data Scientist
            </motion.p>
          </motion.div>
          
        </motion.div>

        <motion.div
          className="flex-1 flex items-center justify-center md:justify-start"
          initial="hidden"
          animate="visible"
          variants={container}
        >
          <div className="flex-1 flex flex-col pl-4 md:pl-10 ">
            <motion.h1
              className="text-warm text-3xl mt-20 md:text-5xl lg:text-6xl animate-gradient-x overflow-hidden tracking-wide shadow-md shadow-warmDark bg-warmDark rounded-md md:mr-20 pb-2 text-center md:text-left pl-1 lg:pl-10 mr-10 lg:mr-20 "
              variants={item}
            >
              Favour Isioma <span className="lg:pl-20">Dumkwu</span>
            </motion.h1>
            <motion.p
              className="text-warm space-x-3 animate-gradient-x px-2 rounded-md text-center mt-4 md:text-left pb-2 mr-10 shadow-md shadow-warmDark"
              variants={item}
            >
              I&apos;m a Software Engineer with expertise in JavaScript, Python,
              MongoDB, and PostgreSQL. Proficient in data analysis using Python,
              Excel, Tableau, Power BI, and Jupyter Notebooks.
              <p className="pt-2">
                Delivering scalable and smart solutions to drive business
                growth.
              </p>
            </motion.p>
            <motion.div
              className="flex justify-center md:justify-start"
              variants={item}
            >
              <Button className="text-warm shadow-md shadow-warmOrange bg-warmDark px-4 md:px-10 py-2 md:py-3 mt-4 rounded-md tracking-wider hover:bg-warmOrange">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <Skills />
    </>
  );
}
