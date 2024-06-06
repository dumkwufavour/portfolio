import React from "react";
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
        <div className="flex justify-center items-center mt-20 ml-28 z-10">
          <h1 className="text-warm text-5xl font-extrabold font-serif tracking-widest">
            Skills and Expertise
          </h1>
        </div>
        <div className="flex flex-col md:flex-row pt-40 pb-40 z-10">
          {/* Rest of your content */}
        </div>
      </div>
    </>
  );
};

export default Skills;
