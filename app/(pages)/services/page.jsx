"use client"

import React from "react";
import Projects from "../../components/Projects"
const Services = () => {
  return (
    <div className="container mx-auto my-10 p-5">
      <h1 className="text-warm text-center py-2 text-3xl tracking-widest font-bold">
        Services
      </h1>
      <div className="flex flex-col md:flex-row gap-10 my-10 justify-center items-stretch">
        <div className="flex-1 border border-warmDark rounded-lg p-5">
          {/* Content for the first column */}
          <div className="bg-warmDark p-4 rounded-t-lg text-center">
            <h2 className="text-warm text-lg font-bold">
              Software Engineering
            </h2>
          </div>
          <div className="text-warm p-4">
            <p>
              In my software engineering toolkit, each tool serves a crucial
              role, much like instruments in an orchestra harmonizing to create
              a masterpiece. Here are some of my trusted companions that
              streamline my development process and elevate the art of coding:
            </p>
            <br />
            <p>
              <span className="font-bold">
                1. Integrated Development Environments (IDEs):
              </span>
              Visual Studio Code and JetBrains IntelliJ IDEA are my go-to
              platforms. They provide a polished workspace where syntax
              highlighting, debugging, and version control seamlessly integrate.
              It&apos;s like having a well-organized studio where ideas flow freely
              and precision meets creativity.
            </p>
          </div>
        </div>
        <div className="flex-1 border border-warmDark rounded-lg p-5">
          {/* Content for the second column */}
          <div className="bg-warmDark p-4 rounded-t-lg text-center">
            <h2 className="text-warm text-lg font-bold">Other Services</h2>
          </div>
          <div className="text-warm p-4">
            <p>Details about other services can go here.</p>
            <br />
            <div className="border border-warmOrange p-4 rounded-lg my-5">
              <h2 className="text-warm text-center">Hello second</h2>
            </div>
          </div>
        </div>
      </div>
      <Projects />
    </div>
  );
};

export default Services;
