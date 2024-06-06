import React from 'react';
import Image from "next/image"

const About = () => {
  return (
    <div className="flex flex-col md:flex-row min-h-screen hero pt-40 pb-40">
      <div className="flex-1 bg-gray-400 flex flex-col items-center justify-center mt-10 md:mt-0">
        <Image
          src="/me2.jpg"
          alt="Sample image"
          width={500}
          height={500}
          className="flex rounded-full shadow-inner"
        />
        <p className="mt-4 text-warm"></p>
      </div>
    </div>
  )
}

export default About
