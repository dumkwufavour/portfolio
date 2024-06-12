"use client";

import React from "react";
import { skills, tools } from "@/app/utils/index";
import { motion } from "framer-motion";

const sliderVariants = {
  animate: {
    x: ["100%", "-100%"],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 40,
        ease: "linear",
      },
    },
  },
};

const Skills = () => {
  return (
    <div className="container mx-auto p-4">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="animate-gradient-x rounded-md shadow-lg shadow-warmOrange">
          <h1 className="text-warm text-2xl font-bold mb-4 bg-primary px-4 py-2 rounded-md shadow-md shadow-warmDark border border-warmDark text-center">
            Who I Am
          </h1>
          <p className="text-warm text-gray-700 px-4 py-10 space-y-28  tracking-widest">
            I am a results-oriented Software Engineer with extensive expertise
            in the JavaScript Ecosystem and Python, along with proficiency in
            databases such as MongoDB and PostgreSQL. Committed to delivering
            scalable and efficient solutions that foster business growth, I
            thrive in dynamic environments and excel at collaborating with
            cross-functional teams to effectively address challenges.
            Furthermore, I possess strong data analysis skills using Python and
            Excel, and I am proficient in leveraging various analysis tools,
            including Tableau, Power BI, and Jupyter Notebooks, to extract
            valuable insights. Currently pursuing a diploma in Mechatronics
            Engineering, I apply these tools to enhance decision-making
            processes and drive innovation within the tech industry.
          </p>
        </div>
        <div className="animate-gradient-x rounded-md shadow-lg shadow-warmOrange">
          <h1 className="text-warm text-2xl font-bold mb-4 bg-primary px-4 py-2 rounded-md shadow-md shadow-warmDark border border-warmDark text-center">
            Skills
          </h1>
          <ul className="px-4 py-2">
            {skills.map((skill, index) => (
              <li key={index} className="flex items-center mb-4">
                <div className="text-2xl mr-4">{skill.icon}</div>
                <div>
                  <h2 className="text-xl font-semibold">{skill.title}</h2>
                  <p className="text-warm text-gray-700">{skill.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container flex overflow-hidden animate-gradient-x justify-center items-center rounded-md mt-10 mx-auto shadow-md shadow-warmDark mb-5">
        <motion.div
          className="flex"
          variants={sliderVariants}
          animate="animate"
        >
          <ul className="flex">
            {tools.map((tool, index) => (
              <li key={index} className="flex justify-center items-center mr-8">
                <div className="text-2xl mr-4">{tool.icon}</div>
                <div>
                  <h2 className="text-xl font-semibold">{tool.title}</h2>
                </div>
              </li>
            ))}
          </ul>
          <ul className="flex">
            {tools.map((tool, index) => (
              <li key={index} className="flex justify-center items-center mr-8">
                <div className="text-2xl mr-4">{tool.icon}</div>
                <div>
                  <h2 className="text-xl font-semibold">{tool.title}</h2>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
