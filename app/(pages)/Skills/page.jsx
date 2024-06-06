import React from "react";
import Image from "next/image";
import { skills } from "@/app/utils/index";

const Skills = () => {
  return (
    <>
      <div className="flex-col justify-center items-center bg-radial-gradient">
        <h1 className="flex text-warm text-5xl font-extrabold font-serif tracking-widest pt-16 justify-center items-center pl-24">
          Skills and Expertise
        </h1>
        <div className="flex flex-col md:flex-row min-h-screen pt-40 sm:-mt-36 pb-40 lg:mt-2">
          <div className="flex-1 bg-gray-400 flex flex-col items-center justify-center mt-10 md:mt-0">
            <Image
              src="/goran-ivos-iOykDIkZLQw-unsplash.jpg"
              alt="Sample image"
              width={600}
              height={600}
              className="rounded-full shadow-inner mb-20"
            />
          </div>
          <div className="flex-1 bg-gray-200 flex flex-col items-start justify-center pl-10 pr-10">
            <ul className="space-y-8 transition duration-500 ease-in-out transform hover:scale-105 cursor-pointer">
              {skills.map((skill, index) => (
                <li
                  key={index}
                  className="flex items-start space-x-4"
                >
                  <img
                    src="/availability-svgrepo-com.svg"
                    alt="Icon"
                    className="w-10 h-10"
                  />
                  <div className="flex flex-col transition duration-500 ease-in-out transform hover:scale-105 cursor-pointer">
                    <h1 className="text-warm font-semibold tracking-widest text-xl">
                      {skill.title}
                    </h1>
                    <p className="text-warm mt-2 text-lg">
                      {skill.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Skills;
