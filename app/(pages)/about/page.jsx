import React from "react";
import Image from "next/image";
import { skills } from "@/app/utils/index";

const Skills = () => {
  return (
    <>
      <div className="relative min-h-screen">
      <video
          autoPlay
          loop
          muted
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/background-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="flex justify-center items-center mt-20 ml-28">
          <h1 className="text-warm text-5xl font-extrabold font-serif tracking-widest">
            Skills and Expertise
          </h1>
        </div>
        <div className="flex flex-col md:flex-row min-h-screen pt-40 pb-40">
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
            <ul className="space-y-8">
              {skills.map((skill, index) => (
                <li
                  key={index}
                  className="flex items-start space-x-4 transition duration-500 ease-in-out transform hover:scale-105 cursor-pointer"
                >
                  <img
                    src="/availability-svgrepo-com.svg"
                    alt="Icon"
                    className="w-10 h-10"
                  />
                  <div className="flex flex-col transition duration-500 ease-in-out transform hover:scale-105 cursor-pointer">
                    <h1 className="text-warm font-semibold tracking-widest text-3xl">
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
