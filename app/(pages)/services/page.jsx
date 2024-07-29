import React from "react";

const Services = () => {
  return (
    <>
      <div className="container justify-center items-center border border-warmOrange my-10 mx-10 rounded-md">
        <h1 className="text-warm flex justify-center items-center py-2 text-2xl tracking-widest animate-text font-bold">
          Services
        </h1>
        <div className="flex gap-10 my-10 justify-center items-center px-20 border border-warmOrange mx-10 rounded-md">
          <div className="flex-1 border border-warmDark my-5 rounded-lg">
            {/* Content for the first column */}
            <div className="bg-warmDark px-20 rounded-md"> 
              <h1 className="text-warm py-5 justify-center items-center pl-10 text-lg font-bold">
                Software Engineering
              </h1>
            </div>

            <div className="text-warm">
              <p className="">
                In my software engineering toolkit, each tool serves a crucial
                role, much like instruments in an orchestra harmonizing to
                create a masterpiece. Here are some of my trusted companions
                that streamline my development process and elevate the art of
                coding: 
              </p>
              <br />
              <p>
                <span>1. **Integrated Development Environments (IDEs)**:</span>{" "}
                Visual Studio Code and JetBrains IntelliJ IDEA are my go-to
                platforms. They provide a polished workspace where syntax
                highlighting, debugging, and version control seamlessly
                integrate. It's like having a well-organized studio where ideas
                flow freely and precision meets creativity.
              </p>
            </div>
          </div>
          <div className="flex-1 border border-warmDark justify-center items-center px-20">
            {/* Content for the second column */}
            <div className="flex border border-warmOrange my-5">
              <h1 className="text-warm">Hello second</h1>
            </div>

            <div className="flex border border-warmOrange my-5">
              <h1 className="text-warm"> hello grandchild</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
