"use client";

import React, { useState, useRef } from "react";

const About = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const togglePlayPause = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <div className="flex m-4 md:m-10 lg:m-20 justify-center items-center relative w-full max-w-5xl">
          <video
            ref={videoRef}
            autoPlay
            loop
            className="w-full h-auto rounded-md border border-warmOrange"
          >
            <source src="/Untitled Video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 flex justify-center items-center">
            <button
              onClick={togglePlayPause}
              className="text-primary text-xl md:text-2xl p-2 rounded-full bg-warmOrange z-10"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </div>

        <div className="flex mt-6 md:mt-10 mb-10  border-t-4 border-warmOrange w-full max-w-5xl relative">
          <video
            autoPlay
            loop
            muted
            className="flex w-full h-full object-cover opacity-10 absolute inset-0 pb-80"
          >
            <source src="/1111938515-preview.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="relative z-10 p-4 md:p-10  border-b-4 border-warmOrange">
            <p className="text-warm text-base md:text-2xl lg:text-4xl font-light mx-4 md:mx-10 tracking-widest font-serif text-center">
              I am a results-oriented Software Engineer with extensive expertise
              in the JavaScript Ecosystem, Python, and proficiency in databases
              including MongoDB and PostgreSQL. I am dedicated to delivering
              scalable and efficient solutions that drive business growth, and I
              excel in dynamic environments, collaborating with cross-functional
              teams to tackle challenges effectively. In addition to my strong
              data analysis skills using Python and Excel, I am adept at using
              various analysis tools to extract valuable insights. Some of the
              tools I frequently utilize include Tableau, Power BI, and Jupyter
              Notebooks. I am currently working as a junior data analyst and
              software engineer, where I leverage these tools to enhance
              decision-making and drive innovation in the tech industry.
            </p>
          </div>
        </div>
      </div>

      {/* Working Experience Section */}
      <div className="flex flex-col items-center justify-center my-10 lg:my-20 mb-80 border-t-4 border-warmDark">
        <h2 className="text-2xl lg:text-4xl font-bold text-warm mb-4">
          Working Experience
        </h2>
        {/* Add your working experience content here */}
        <p className="text-base lg:text-xl text-warm font-light mx-4 md:mx-10 tracking-widest font-serif text-center">
          Coming soon...
        </p>
      </div>
      <div className="flex flex-col items-center justify-center my-10 lg:my-20 mb-80 border-t-4 border-warmDark">
        <h2 className="text-2xl lg:text-4xl font-bold text-warm mb-4">
          Working Experience
        </h2>
        <p className="text-base lg:text-xl text-warm font-light tracking-widest font-serif text-center">
          Coming soon...
        </p>
      </div>
    </>
  );
};

export default About;
